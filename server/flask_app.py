"""
Phase 7 - Flask server.

Receives sensor data from the ESP32 (or generates mock data until the
DHT22 hardware arrives), accepts leaf image uploads from the Streamlit
UI, runs the full multimodal pipeline, and returns predictions with
Grad-CAM overlays.

Endpoints:
    GET  /                  health check
    POST /sensor            ESP32 posts JSON {temperature, humidity, soil_moisture}
    GET  /latest_sensor     returns the most recent sensor reading
    POST /predict           accepts 'image' multipart file -> JSON prediction

Usage:
    venv/Scripts/python.exe server/flask_app.py
    Server listens on http://localhost:5000
"""

import os
os.environ.setdefault("KMP_DUPLICATE_LIB_OK", "TRUE")
os.environ.setdefault("TF_CPP_MIN_LOG_LEVEL", "2")

import io  # noqa: E402
import sys  # noqa: E402
import time  # noqa: E402
import uuid  # noqa: E402
import random  # noqa: E402
import threading  # noqa: E402
from datetime import datetime  # noqa: E402
from pathlib import Path  # noqa: E402

# Make 'src' importable when running this file directly
PROJECT_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(PROJECT_ROOT))

import cv2  # noqa: E402
from flask import Flask, jsonify, request, send_from_directory  # noqa: E402
from flask_cors import CORS  # noqa: E402
from PIL import Image  # noqa: E402

from src import config  # noqa: E402
from src.predict import MultimodalPredictor  # noqa: E402


# ---------------------------------------------------------------------------
# Flask app + config
# ---------------------------------------------------------------------------
app = Flask(__name__, static_folder=str(PROJECT_ROOT / "server" / "static"))
CORS(app)

GRADCAM_DIR = PROJECT_ROOT / "server" / "static" / "gradcam"
GRADCAM_DIR.mkdir(parents=True, exist_ok=True)

# Lazy-loaded predictor so the first request waits but subsequent ones are fast
_predictor: MultimodalPredictor | None = None
_predictor_lock = threading.Lock()


def get_predictor() -> MultimodalPredictor:
    global _predictor
    with _predictor_lock:
        if _predictor is None:
            _predictor = MultimodalPredictor()
    return _predictor


# ---------------------------------------------------------------------------
# Sensor state (shared between mock thread and ESP32 POSTs)
# ---------------------------------------------------------------------------
_sensor_state = {
    "temperature": 25.0,
    "humidity": 65.0,
    "soil_moisture": 55.0,
    "timestamp": None,
    "source": "mock",  # "mock" or "esp32"
}
_sensor_lock = threading.Lock()
USE_MOCK_SENSOR = True  # Flip to False once the ESP32 is wired up


def _mock_sensor_loop():
    """
    Simulate a slowly drifting DHT22 + soil sensor so the UI has something
    to display before real hardware arrives. Values drift within healthy
    greenhouse ranges.
    """
    while USE_MOCK_SENSOR:
        with _sensor_lock:
            if _sensor_state["source"] == "esp32":
                # A real reading came in recently; don't overwrite.
                pass
            else:
                _sensor_state["temperature"] = round(
                    max(15, min(35, _sensor_state["temperature"] + random.uniform(-0.3, 0.3))), 2
                )
                _sensor_state["humidity"] = round(
                    max(30, min(95, _sensor_state["humidity"] + random.uniform(-0.8, 0.8))), 2
                )
                _sensor_state["soil_moisture"] = round(
                    max(20, min(90, _sensor_state["soil_moisture"] + random.uniform(-0.5, 0.5))), 2
                )
                _sensor_state["timestamp"] = datetime.utcnow().isoformat() + "Z"
                _sensor_state["source"] = "mock"
        time.sleep(5)


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------
@app.route("/", methods=["GET"])
def health():
    return jsonify({
        "status": "ok",
        "service": "multimodal-crop-disease-prediction",
        "predictor_loaded": _predictor is not None,
        "sensor_source": _sensor_state["source"],
    })


@app.route("/sensor", methods=["POST"])
def receive_sensor():
    """ESP32 posts {"temperature": ..., "humidity": ..., "soil_moisture": ...}."""
    data = request.get_json(silent=True) or {}
    required = ["temperature", "humidity", "soil_moisture"]
    missing = [k for k in required if k not in data]
    if missing:
        return jsonify({"error": f"missing fields: {missing}"}), 400
    try:
        t = float(data["temperature"])
        h = float(data["humidity"])
        s = float(data["soil_moisture"])
    except (TypeError, ValueError):
        return jsonify({"error": "fields must be numeric"}), 400

    with _sensor_lock:
        _sensor_state["temperature"] = t
        _sensor_state["humidity"] = h
        _sensor_state["soil_moisture"] = s
        _sensor_state["timestamp"] = datetime.utcnow().isoformat() + "Z"
        _sensor_state["source"] = "esp32"
    return jsonify({"status": "ok", "stored": _sensor_state})


@app.route("/latest_sensor", methods=["GET"])
def latest_sensor():
    with _sensor_lock:
        return jsonify(dict(_sensor_state))


@app.route("/predict", methods=["POST"])
def predict():
    if "image" not in request.files:
        return jsonify({"error": "missing 'image' file upload"}), 400

    file = request.files["image"]
    try:
        pil_img = Image.open(io.BytesIO(file.read()))
    except Exception as e:
        return jsonify({"error": f"could not read image: {e}"}), 400

    # Snapshot the latest sensor reading for this prediction
    with _sensor_lock:
        sensor_reading = {
            "temperature": _sensor_state["temperature"],
            "humidity": _sensor_state["humidity"],
            "soil_moisture": _sensor_state["soil_moisture"],
        }

    predictor = get_predictor()
    result = predictor.predict(pil_img, sensor_reading, do_gradcam=True)

    # Save Grad-CAM overlay as PNG
    gradcam_id = uuid.uuid4().hex[:12]
    gradcam_filename = f"{gradcam_id}.png"
    gradcam_path = GRADCAM_DIR / gradcam_filename
    cv2.imwrite(str(gradcam_path), result.pop("gradcam_bgr"))
    # Drop the raw arrays from the JSON response
    result.pop("gradcam_rgb", None)
    result.pop("heatmap", None)
    result["gradcam_url"] = f"/static/gradcam/{gradcam_filename}"

    # LLM treatment advisory
    try:
        from src.llm_advisory import get_llm_advice
        llm_result = get_llm_advice(result)
        if llm_result:
            result["llm_advice"] = llm_result["llm_advice"]
    except Exception as e:
        print(f"[server] LLM advisory failed: {e}")

    # Check severity for Telegram alert
    severity = result.get("severity", {})
    if severity.get("level") in ("Moderate", "Severe"):
        try:
            from src.telegram_alert import send_alert
            send_alert(result, gradcam_path)
        except Exception as e:
            print(f"[server] Telegram alert failed: {e}")

    return jsonify(result)


@app.route("/static/gradcam/<path:filename>")
def serve_gradcam(filename: str):
    return send_from_directory(GRADCAM_DIR, filename)


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------
def main():
    # Start mock sensor thread
    if USE_MOCK_SENSOR:
        t = threading.Thread(target=_mock_sensor_loop, daemon=True)
        t.start()
        print("[server] Mock sensor loop started")

    # Warm up predictor so the first /predict request isn't slow
    print("[server] Warming up models (one-time)...")
    get_predictor()
    print(f"[server] Listening on http://{config.FLASK_HOST}:{config.FLASK_PORT}")
    app.run(host=config.FLASK_HOST, port=config.FLASK_PORT, debug=False, use_reloader=False)


if __name__ == "__main__":
    main()
