"""
Generate a labeled mockup of how the final IoT device should look
once enclosed in a project box.

Run:
    venv/Scripts/python.exe firmware/device_mockup.py
Output:
    reports/figures/device_mockup.png
"""

from pathlib import Path
import matplotlib.pyplot as plt
import matplotlib.patches as patches

OUT = Path("reports/figures/device_mockup.png")
OUT.parent.mkdir(parents=True, exist_ok=True)

fig, ax = plt.subplots(figsize=(12, 8), dpi=150)
ax.set_xlim(0, 12)
ax.set_ylim(0, 8)
ax.set_aspect("equal")
ax.axis("off")
ax.set_facecolor("#f5f5f0")

# Title
ax.text(6, 7.6, "Multimodal Crop Disease Predictor — IoT Sensor Unit",
        ha="center", fontsize=15, fontweight="bold", color="#2C5F2D")
ax.text(6, 7.25, "(Final enclosed device)", ha="center",
        fontsize=10, style="italic", color="#555")

# ============================================================
# Main enclosure box
# ============================================================
box = patches.FancyBboxPatch(
    (3, 2.5), 5, 3.5,
    boxstyle="round,pad=0.05,rounding_size=0.15",
    linewidth=2.5, edgecolor="#333", facecolor="#5a8dee",
    alpha=0.9,
)
ax.add_patch(box)

# Box label
ax.text(5.5, 4.2, "ESP32\nIoT Unit",
        ha="center", va="center", fontsize=14, fontweight="bold",
        color="white")
ax.text(5.5, 3.3, "v1.0",
        ha="center", va="center", fontsize=9, color="white", style="italic")

# A small "vent" pattern on box to show it's plastic
for i in range(5):
    ax.plot([3.3 + i * 0.15, 3.3 + i * 0.15], [2.7, 2.95],
            color="#244", lw=0.8)

# ============================================================
# DHT22 sensor (sticks out the top)
# ============================================================
# DHT22 body
dht = patches.FancyBboxPatch(
    (5.0, 6.0), 1.0, 0.7,
    boxstyle="round,pad=0.02,rounding_size=0.05",
    linewidth=1.5, edgecolor="#333", facecolor="#ffffff",
)
ax.add_patch(dht)
# DHT22 mesh (the active sensor face)
mesh = patches.Rectangle((5.15, 6.1), 0.7, 0.5,
                          linewidth=0.8, edgecolor="#333",
                          facecolor="#dddddd", hatch="////")
ax.add_patch(mesh)
ax.text(5.5, 6.35, "DHT22",
        ha="center", va="center", fontsize=8, fontweight="bold")

# Wire from DHT22 down into box
ax.plot([5.5, 5.5], [6.0, 5.5], color="#666", lw=1.5)

# Annotation arrow
ax.annotate("DHT22 sensor\n(temperature + humidity)\nsticks OUTSIDE the box\nfor airflow",
            xy=(6.0, 6.4), xytext=(8.5, 6.7),
            fontsize=9.5, color="#222",
            arrowprops=dict(arrowstyle="->", color="#222", lw=1.2),
            ha="left")

# ============================================================
# Soil moisture sensor on a tether wire
# ============================================================
# Wire exiting box
ax.plot([8.0, 9.5, 10.5, 10.5], [3.5, 3.5, 3.0, 1.5],
        color="#6b3", lw=2)

# Soil sensor PCB
soil = patches.FancyBboxPatch(
    (10.2, 0.4), 0.6, 1.5,
    boxstyle="round,pad=0.02,rounding_size=0.05",
    linewidth=1.5, edgecolor="#333", facecolor="#1a1a1a",
)
ax.add_patch(soil)
# Sensor metal/PCB tip (the part that goes in soil)
tip = patches.Rectangle((10.27, 0.4), 0.46, 0.7,
                         linewidth=0.8, edgecolor="#666",
                         facecolor="#caa455")
ax.add_patch(tip)
# Sensor connector/IC
ax.add_patch(patches.Rectangle((10.32, 1.55), 0.36, 0.2,
                                linewidth=0.5, edgecolor="#333",
                                facecolor="#888"))

# Soil
soil_ground = patches.FancyBboxPatch(
    (9.3, 0.0), 2.5, 0.5,
    boxstyle="round,pad=0.0,rounding_size=0.03",
    linewidth=0, facecolor="#6b4423",
)
ax.add_patch(soil_ground)
# Grass on top
for x in [9.5, 9.8, 10.1, 10.9, 11.2, 11.5]:
    ax.plot([x, x], [0.45, 0.7], color="#3c7d22", lw=1.5)

ax.annotate("Capacitive soil moisture\nsensor on a 30cm tether wire\n(stick into a pot or ground)",
            xy=(10.5, 1.2), xytext=(7.0, 0.6),
            fontsize=9.5, color="#222",
            arrowprops=dict(arrowstyle="->", color="#222", lw=1.2),
            ha="left")

# ============================================================
# USB cable to power bank
# ============================================================
# USB cable exiting bottom-left
ax.plot([3.0, 2.0, 1.5, 1.5], [3.5, 3.5, 3.0, 1.5],
        color="#222", lw=2.5)

# Power bank
pb = patches.FancyBboxPatch(
    (0.5, 0.5), 2.0, 1.0,
    boxstyle="round,pad=0.02,rounding_size=0.1",
    linewidth=1.5, edgecolor="#222", facecolor="#444",
)
ax.add_patch(pb)
ax.text(1.5, 1.15, "POWER",
        ha="center", va="center", fontsize=9, fontweight="bold",
        color="#0f0")
ax.text(1.5, 0.85, "BANK",
        ha="center", va="center", fontsize=9, fontweight="bold",
        color="#0f0")
# LED indicators
for x in [0.8, 1.0, 1.2, 1.4]:
    ax.plot(x, 0.65, marker="o", markersize=3, color="#0f0")

ax.annotate("USB power bank\n(or wall adapter)\nfor portable power",
            xy=(1.5, 1.5), xytext=(0.4, 2.7),
            fontsize=9.5, color="#222",
            arrowprops=dict(arrowstyle="->", color="#222", lw=1.2),
            ha="left")

# ============================================================
# Status LED on box
# ============================================================
ax.plot(7.5, 5.7, marker="o", markersize=10,
        markerfacecolor="#00d4ff", markeredgecolor="#005",
        markeredgewidth=1)
ax.text(7.5, 5.4, "LED",
        ha="center", va="top", fontsize=7, color="white",
        fontweight="bold")
ax.annotate("Wi-Fi status LED\n(blink = data sent OK)",
            xy=(7.7, 5.7), xytext=(8.5, 5.0),
            fontsize=9, color="#222",
            arrowprops=dict(arrowstyle="->", color="#222", lw=1.0),
            ha="left")

# ============================================================
# Wi-Fi indicator
# ============================================================
import numpy as np
# Wi-Fi waves emanating from box
for r, alpha in [(0.3, 0.8), (0.5, 0.5), (0.7, 0.3)]:
    arc = patches.Arc((4.0, 5.3), r, r, angle=0,
                       theta1=110, theta2=160,
                       linewidth=2, color="#0a4", alpha=alpha)
    ax.add_patch(arc)
ax.text(3.5, 6.0, "Wi-Fi", fontsize=9, color="#0a4",
        fontweight="bold", style="italic")

# ============================================================
# Specs box (bottom-left annotation)
# ============================================================
ax.text(0.3, -0.5,
        "Components: ESP32 DevKit V1  |  DHT22  |  Capacitive Soil Moisture v1.2  |  10000 mAh power bank  |  Plastic enclosure ~10x7x4 cm",
        fontsize=8, color="#444", style="italic",
        transform=ax.transData)

plt.tight_layout()
fig.savefig(OUT, dpi=150, bbox_inches="tight", facecolor=fig.get_facecolor())
print(f"[mockup] Saved: {OUT}")
plt.close(fig)
