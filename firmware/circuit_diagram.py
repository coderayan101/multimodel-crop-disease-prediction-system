"""
Generate a clean circuit diagram showing ESP32 + DHT22 + Soil Moisture Sensor wiring.
Saves to reports/figures/circuit_diagram.png
"""

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.patches as patches
from matplotlib.patches import FancyArrowPatch
from pathlib import Path

fig, ax = plt.subplots(1, 1, figsize=(14, 9))
ax.set_xlim(0, 14)
ax.set_ylim(0, 9)
ax.set_aspect("equal")
ax.axis("off")
fig.patch.set_facecolor("#FAFAFA")

# =====================================================================
# TITLE
# =====================================================================
ax.text(7, 8.5, "ESP32 + DHT22 + Soil Moisture Sensor — Circuit Diagram",
        ha="center", va="center", fontsize=16, fontweight="bold",
        color="#1A3A1C", fontfamily="sans-serif")
ax.text(7, 8.1, "Multimodal Crop Disease Prediction — IoT Sensing Unit",
        ha="center", va="center", fontsize=10, color="#636E72", fontfamily="sans-serif")

# =====================================================================
# ESP32 Board (Center)
# =====================================================================
esp_x, esp_y, esp_w, esp_h = 4.5, 2.5, 3.0, 4.5
esp_rect = patches.FancyBboxPatch(
    (esp_x, esp_y), esp_w, esp_h,
    boxstyle="round,pad=0.1", linewidth=2,
    edgecolor="#2C5F2D", facecolor="#E8F5E9"
)
ax.add_patch(esp_rect)

# ESP32 label
ax.text(esp_x + esp_w/2, esp_y + esp_h - 0.35, "ESP32",
        ha="center", va="center", fontsize=16, fontweight="bold", color="#2C5F2D")
ax.text(esp_x + esp_w/2, esp_y + esp_h - 0.7, "DevKit V1",
        ha="center", va="center", fontsize=10, color="#2C5F2D")

# USB port at bottom
usb_rect = patches.FancyBboxPatch(
    (esp_x + esp_w/2 - 0.35, esp_y - 0.15), 0.7, 0.2,
    boxstyle="round,pad=0.05", linewidth=1.5,
    edgecolor="#555", facecolor="#DDD"
)
ax.add_patch(usb_rect)
ax.text(esp_x + esp_w/2, esp_y - 0.05, "USB", ha="center", va="center", fontsize=6, color="#555")

# --- ESP32 Pin labels (left side) ---
left_pins = [
    ("3V3", 6.3, "#D63031"),
    ("GND", 5.7, "#2D3436"),
    ("GPIO 4", 5.1, "#0984E3"),
    ("GPIO 34", 4.5, "#6C5CE7"),
    ("GPIO 2", 3.9, "#FDCB6E"),
]

for label, y, color in left_pins:
    # Pin dot
    ax.plot(esp_x, y, "o", color=color, markersize=8, zorder=5)
    # Pin label inside board
    ax.text(esp_x + 0.2, y, label, ha="left", va="center",
            fontsize=9, fontweight="bold", color=color, fontfamily="monospace")

# --- ESP32 Pin labels (right side, for reference) ---
right_pins = [
    ("3V3", 6.3, "#D63031"),
    ("GND", 5.7, "#2D3436"),
    ("GPIO 16", 5.1, "#999"),
    ("GPIO 17", 4.5, "#999"),
    ("GPIO 5", 3.9, "#999"),
]

for label, y, color in right_pins:
    ax.plot(esp_x + esp_w, y, "o", color=color if color != "#999" else "#CCC",
            markersize=6, zorder=5)
    ax.text(esp_x + esp_w - 0.2, y, label, ha="right", va="center",
            fontsize=7, color="#AAA", fontfamily="monospace")

# Built-in LED note
ax.text(esp_x + esp_w/2, 3.5, "Built-in LED\n(GPIO 2)",
        ha="center", va="center", fontsize=7, color="#E17055",
        style="italic", bbox=dict(boxstyle="round,pad=0.2", facecolor="#FFF3E0", edgecolor="#E17055", linewidth=0.5))

# =====================================================================
# DHT22 Sensor (Left)
# =====================================================================
dht_x, dht_y, dht_w, dht_h = 0.5, 4.0, 2.5, 3.2
dht_rect = patches.FancyBboxPatch(
    (dht_x, dht_y), dht_w, dht_h,
    boxstyle="round,pad=0.1", linewidth=2,
    edgecolor="#0984E3", facecolor="#E3F2FD"
)
ax.add_patch(dht_rect)

ax.text(dht_x + dht_w/2, dht_y + dht_h - 0.3, "DHT22",
        ha="center", va="center", fontsize=14, fontweight="bold", color="#0984E3")
ax.text(dht_x + dht_w/2, dht_y + dht_h - 0.65, "(AM2302)",
        ha="center", va="center", fontsize=9, color="#0984E3")

# DHT22 specs
dht_specs = [
    "Temp: -40 to 80°C",
    "Humidity: 0-100% RH",
    "Accuracy: ±0.5°C, ±2%",
]
for i, spec in enumerate(dht_specs):
    ax.text(dht_x + dht_w/2, dht_y + dht_h - 1.1 - i*0.35, spec,
            ha="center", va="center", fontsize=8, color="#636E72")

# DHT22 pins at bottom
dht_pins = [
    ("VCC", dht_x + 0.4, "#D63031"),
    ("DATA", dht_x + dht_w/2, "#0984E3"),
    ("GND", dht_x + dht_w - 0.4, "#2D3436"),
]
for label, x, color in dht_pins:
    ax.plot(x, dht_y, "s", color=color, markersize=8, zorder=5)
    ax.text(x, dht_y + 0.2, label, ha="center", va="center",
            fontsize=7, fontweight="bold", color=color)

# =====================================================================
# Soil Moisture Sensor (Right)
# =====================================================================
soil_x, soil_y, soil_w, soil_h = 9.5, 4.0, 3.5, 3.2
soil_rect = patches.FancyBboxPatch(
    (soil_x, soil_y), soil_w, soil_h,
    boxstyle="round,pad=0.1", linewidth=2,
    edgecolor="#6C5CE7", facecolor="#EDE7F6"
)
ax.add_patch(soil_rect)

ax.text(soil_x + soil_w/2, soil_y + soil_h - 0.3, "Soil Moisture",
        ha="center", va="center", fontsize=14, fontweight="bold", color="#6C5CE7")
ax.text(soil_x + soil_w/2, soil_y + soil_h - 0.65, "(Capacitive v1.2)",
        ha="center", va="center", fontsize=9, color="#6C5CE7")

soil_specs = [
    "Type: Capacitive (no rust)",
    "Output: Analog 0-3.3V",
    "Range: 0-100% mapped",
]
for i, spec in enumerate(soil_specs):
    ax.text(soil_x + soil_w/2, soil_y + soil_h - 1.1 - i*0.35, spec,
            ha="center", va="center", fontsize=8, color="#636E72")

# Soil sensor pins at bottom
soil_pins = [
    ("VCC", soil_x + 0.6, "#D63031"),
    ("GND", soil_x + soil_w/2, "#2D3436"),
    ("AOUT", soil_x + soil_w - 0.6, "#6C5CE7"),
]
for label, x, color in soil_pins:
    ax.plot(x, soil_y, "s", color=color, markersize=8, zorder=5)
    ax.text(x, soil_y + 0.2, label, ha="center", va="center",
            fontsize=7, fontweight="bold", color=color)

# =====================================================================
# 10K Pull-up Resistor
# =====================================================================
res_x, res_y = 3.2, 5.7
res_rect = patches.FancyBboxPatch(
    (res_x - 0.35, res_y - 0.15), 0.7, 0.3,
    boxstyle="round,pad=0.05", linewidth=1.5,
    edgecolor="#E17055", facecolor="#FFEAA7"
)
ax.add_patch(res_rect)
ax.text(res_x, res_y, "10KΩ", ha="center", va="center",
        fontsize=7, fontweight="bold", color="#E17055")

# =====================================================================
# WIRING (colored lines)
# =====================================================================

# --- DHT22 VCC -> ESP32 3V3 (red) ---
ax.annotate("", xy=(esp_x, 6.3), xytext=(dht_x + 0.4, dht_y),
            arrowprops=dict(arrowstyle="-", color="#D63031", lw=2.0,
                           connectionstyle="arc3,rad=-0.15"))

# --- DHT22 GND -> ESP32 GND (black) ---
ax.annotate("", xy=(esp_x, 5.7), xytext=(dht_x + dht_w - 0.4, dht_y),
            arrowprops=dict(arrowstyle="-", color="#2D3436", lw=2.0,
                           connectionstyle="arc3,rad=0.2"))

# --- DHT22 DATA -> ESP32 GPIO 4 (blue) ---
ax.annotate("", xy=(esp_x, 5.1), xytext=(dht_x + dht_w/2, dht_y),
            arrowprops=dict(arrowstyle="-", color="#0984E3", lw=2.0,
                           connectionstyle="arc3,rad=-0.1"))

# --- Pull-up resistor: from DATA wire to 3V3 ---
# DATA line to resistor
ax.plot([dht_x + dht_w/2, res_x], [dht_y - 0.05, res_y - 0.15],
        color="#E17055", lw=1.5, linestyle="--", zorder=3)
# Resistor to 3V3 line
ax.plot([res_x, res_x, esp_x + 0.1], [res_y + 0.15, 6.3, 6.3],
        color="#E17055", lw=1.5, linestyle="--", zorder=3)
ax.text(3.5, 6.5, "Pull-up to 3.3V", ha="center", va="center",
        fontsize=7, color="#E17055", style="italic")

# --- Soil VCC -> ESP32 3V3 (red) ---
ax.annotate("", xy=(esp_x + esp_w, 6.3), xytext=(soil_x + 0.6, soil_y),
            arrowprops=dict(arrowstyle="-", color="#D63031", lw=2.0,
                           connectionstyle="arc3,rad=0.15"))

# --- Soil GND -> ESP32 GND (black) ---
ax.annotate("", xy=(esp_x + esp_w, 5.7), xytext=(soil_x + soil_w/2, soil_y),
            arrowprops=dict(arrowstyle="-", color="#2D3436", lw=2.0,
                           connectionstyle="arc3,rad=-0.2"))

# --- Soil AOUT -> ESP32 GPIO 34 (purple) ---
ax.annotate("", xy=(esp_x + esp_w, 4.5), xytext=(soil_x + soil_w - 0.6, soil_y),
            arrowprops=dict(arrowstyle="-", color="#6C5CE7", lw=2.0,
                           connectionstyle="arc3,rad=-0.1"))

# =====================================================================
# WIRE LABELS
# =====================================================================
ax.text(2.8, 4.7, "DATA\n(GPIO 4)", ha="center", va="center",
        fontsize=7, fontweight="bold", color="#0984E3",
        bbox=dict(boxstyle="round,pad=0.15", facecolor="white", edgecolor="#0984E3", lw=0.5))

ax.text(2.3, 5.5, "GND", ha="center", va="center",
        fontsize=7, fontweight="bold", color="#2D3436",
        bbox=dict(boxstyle="round,pad=0.15", facecolor="white", edgecolor="#2D3436", lw=0.5))

ax.text(2.0, 6.5, "3.3V", ha="center", va="center",
        fontsize=7, fontweight="bold", color="#D63031",
        bbox=dict(boxstyle="round,pad=0.15", facecolor="white", edgecolor="#D63031", lw=0.5))

ax.text(9.0, 6.5, "3.3V", ha="center", va="center",
        fontsize=7, fontweight="bold", color="#D63031",
        bbox=dict(boxstyle="round,pad=0.15", facecolor="white", edgecolor="#D63031", lw=0.5))

ax.text(9.2, 5.3, "GND", ha="center", va="center",
        fontsize=7, fontweight="bold", color="#2D3436",
        bbox=dict(boxstyle="round,pad=0.15", facecolor="white", edgecolor="#2D3436", lw=0.5))

ax.text(9.5, 4.3, "AOUT\n(GPIO 34)", ha="center", va="center",
        fontsize=7, fontweight="bold", color="#6C5CE7",
        bbox=dict(boxstyle="round,pad=0.15", facecolor="white", edgecolor="#6C5CE7", lw=0.5))

# =====================================================================
# LEGEND
# =====================================================================
legend_y = 1.5
ax.text(0.5, legend_y + 0.6, "Wire Color Legend:", fontsize=9,
        fontweight="bold", color="#2D3436")

legend_items = [
    ("Red — 3.3V Power (VCC)", "#D63031"),
    ("Black — Ground (GND)", "#2D3436"),
    ("Blue — DHT22 Data (GPIO 4)", "#0984E3"),
    ("Purple — Soil Analog Out (GPIO 34)", "#6C5CE7"),
    ("Orange dashed — 10KΩ Pull-up Resistor", "#E17055"),
]
for i, (label, color) in enumerate(legend_items):
    y = legend_y + 0.3 - i * 0.35
    style = "--" if "dashed" in label else "-"
    ax.plot([0.5, 1.2], [y, y], color=color, lw=2.5, linestyle=style)
    ax.text(1.4, y, label, ha="left", va="center", fontsize=8, color="#2D3436")

# =====================================================================
# DATA FLOW NOTE
# =====================================================================
flow_rect = patches.FancyBboxPatch(
    (5.5, 0.3), 8.0, 1.2,
    boxstyle="round,pad=0.15", linewidth=1.5,
    edgecolor="#2C5F2D", facecolor="#E8F5E9"
)
ax.add_patch(flow_rect)
ax.text(9.5, 1.1, "Data Flow", ha="center", va="center",
        fontsize=10, fontweight="bold", color="#2C5F2D")
ax.text(9.5, 0.65, "ESP32 reads sensors → JSON via Wi-Fi HTTP POST → Flask /sensor → Streamlit Dashboard",
        ha="center", va="center", fontsize=8, color="#2C5F2D")

# =====================================================================
# SAVE
# =====================================================================
out_dir = Path("E:/Major Project/Final Project/crop-disease-multimodal/reports/figures")
out_dir.mkdir(parents=True, exist_ok=True)
out_path = out_dir / "circuit_diagram.png"
fig.savefig(str(out_path), dpi=200, bbox_inches="tight", facecolor="#FAFAFA")
plt.close(fig)
print(f"Circuit diagram saved -> {out_path}")
