/*
 * Final Presentation — Multimodal Crop Disease Prediction (MCA, Adamas University)
 *
 * Run:
 *   cd presentation
 *   node create_final_ppt.js
 *
 * Output:
 *   Final_Presentation.pptx
 *
 * Design philosophy: SIMPLE
 *   - White background
 *   - Single accent color (forest green)
 *   - Plenty of white space
 *   - Sans-serif font
 *   - Minimal decoration
 */

const PptxGenJS = require("pptxgenjs");
const path = require("path");
const fs = require("fs");

const pres = new PptxGenJS();

// ---- Layout ----
pres.layout = "LAYOUT_WIDE";          // 13.33 x 7.5 inches
const W = 13.33;
const H = 7.5;

// ---- Color palette (simple) ----
const C = {
  text:    "222222",
  body:    "444444",
  light:   "888888",
  accent:  "2C5F2D",     // forest green
  accent2: "0984E3",     // soft blue (sparingly)
  bg:      "FFFFFF",
  divider: "DDDDDD",
};

// ---- Fonts ----
const F = {
  title:  "Calibri",
  body:   "Calibri",
};

// ---- Footer (used on every slide except title) ----
function addFooter(slide, pageNum) {
  slide.addText(
    "Multimodal Crop Disease Prediction  |  MCA Final Project  |  Adamas University, Kolkata",
    { x: 0.4, y: 7.1, w: 10, h: 0.3, fontFace: F.body, fontSize: 9,
      color: C.light, align: "left" }
  );
  slide.addText(
    String(pageNum),
    { x: 12.6, y: 7.1, w: 0.5, h: 0.3, fontFace: F.body, fontSize: 9,
      color: C.light, align: "right" }
  );
  slide.addShape(pres.ShapeType.line,
    { x: 0.4, y: 7.05, w: 12.5, h: 0, line: { color: C.divider, width: 0.5 } }
  );
}

// ---- Helper to add a slide title ----
function addTitle(slide, title) {
  slide.addText(title, {
    x: 0.6, y: 0.4, w: 12, h: 0.7,
    fontFace: F.title, fontSize: 28, bold: true, color: C.accent,
    align: "left",
  });
  slide.addShape(pres.ShapeType.line,
    { x: 0.6, y: 1.15, w: 12, h: 0, line: { color: C.accent, width: 1.5 } }
  );
}

// =====================================================================
// Slide 1 — Title
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };

  // Logo placeholder
  s.addText("ADAMAS UNIVERSITY", {
    x: 0.5, y: 0.4, w: 12.3, h: 0.4,
    fontFace: F.title, fontSize: 13, bold: true, color: C.accent, align: "center",
  });
  s.addText("School of Engineering & Technology, Kolkata", {
    x: 0.5, y: 0.85, w: 12.3, h: 0.3,
    fontFace: F.body, fontSize: 11, color: C.light, align: "center",
  });

  // Big title
  s.addText("Multimodal Crop Disease Prediction", {
    x: 0.5, y: 2.2, w: 12.3, h: 1.0,
    fontFace: F.title, fontSize: 40, bold: true, color: C.text, align: "center",
  });
  s.addText("Using Deep Learning and IoT Sensor Fusion", {
    x: 0.5, y: 3.2, w: 12.3, h: 0.7,
    fontFace: F.title, fontSize: 24, color: C.body, align: "center", italic: true,
  });

  // Divider
  s.addShape(pres.ShapeType.line,
    { x: 5, y: 4.2, w: 3.3, h: 0, line: { color: C.accent, width: 2 } }
  );

  // Submitted by
  s.addText("Final Year Major Project — MCA  |  Jan 2026 – June 2026", {
    x: 0.5, y: 4.5, w: 12.3, h: 0.4,
    fontFace: F.body, fontSize: 14, color: C.body, align: "center",
  });

  // Team
  s.addText("Submitted by:", {
    x: 0.5, y: 5.2, w: 12.3, h: 0.3,
    fontFace: F.body, fontSize: 12, color: C.light, align: "center", italic: true,
  });
  s.addText(
    "Ayan Maity   |   Prithwish Parial   |   Bittu Kumar   |   Md Shaheumam Ansari",
    { x: 0.5, y: 5.5, w: 12.3, h: 0.4,
      fontFace: F.body, fontSize: 14, bold: true, color: C.text, align: "center" }
  );

  // Guides
  s.addText("Under the guidance of", {
    x: 0.5, y: 6.1, w: 12.3, h: 0.3,
    fontFace: F.body, fontSize: 11, color: C.light, align: "center", italic: true,
  });
  s.addText(
    "Dr. Vivek Priyadarshi Dash  &  Mr. Toufique Ahammad Gazi",
    { x: 0.5, y: 6.4, w: 12.3, h: 0.4,
      fontFace: F.body, fontSize: 13, bold: true, color: C.accent, align: "center" }
  );
}

// =====================================================================
// Slide 2 — Team & Guides
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Team and Guides");

  // Students column
  s.addText("Students", {
    x: 0.6, y: 1.5, w: 6, h: 0.4,
    fontFace: F.title, fontSize: 18, bold: true, color: C.accent2,
  });
  const students = [
    "Ayan Maity                            (PG/SOET/28/24/031)",
    "Prithwish Parial                  (PG/SOET/28/24/007)",
    "Bittu Kumar                         (PG/SOET/28/24/003)",
    "Md Shaheumam Ansari       (PG/SOET/28/24/037)",
  ];
  students.forEach((stu, i) => {
    s.addText(stu, {
      x: 0.6, y: 2.0 + i * 0.6, w: 6.5, h: 0.5,
      fontFace: F.body, fontSize: 14, color: C.text,
    });
  });

  // Guides column
  s.addText("Project Guides", {
    x: 7.2, y: 1.5, w: 6, h: 0.4,
    fontFace: F.title, fontSize: 18, bold: true, color: C.accent2,
  });
  const guides = [
    { name: "Dr. Vivek Priyadarshi Dash", role: "Assistant Professor" },
    { name: "Mr. Toufique Ahammad Gazi", role: "Assistant Professor" },
  ];
  guides.forEach((g, i) => {
    s.addText(g.name, {
      x: 7.2, y: 2.0 + i * 1.0, w: 6, h: 0.4,
      fontFace: F.body, fontSize: 14, bold: true, color: C.text,
    });
    s.addText(g.role + ", Dept. of CSE, Adamas University", {
      x: 7.2, y: 2.4 + i * 1.0, w: 6, h: 0.4,
      fontFace: F.body, fontSize: 12, color: C.light, italic: true,
    });
  });

  s.addText("Department of Computer Science & Engineering, Adamas University", {
    x: 0.6, y: 6.4, w: 12, h: 0.4,
    fontFace: F.body, fontSize: 12, color: C.light, align: "center", italic: true,
  });

  addFooter(s, 2);
}

// =====================================================================
// Slide 3 — Agenda
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Agenda");

  const items = [
    "1.  Problem Statement & Motivation",
    "2.  Objectives",
    "3.  Literature Review",
    "4.  System Architecture",
    "5.  Dataset",
    "6.  Methodology — Image, Sensor, Fusion Models",
    "7.  IoT Hardware (ESP32 + Sensors + OLED)",
    "8.  Novelty Modules — Severity, LLM Advisory, Telegram",
    "9.  Results & Analysis",
    "10. Conclusion & Future Work",
  ];
  items.forEach((it, i) => {
    s.addText(it, {
      x: 1.5, y: 1.7 + i * 0.5, w: 11, h: 0.4,
      fontFace: F.body, fontSize: 16, color: C.text,
    });
  });

  addFooter(s, 3);
}

// =====================================================================
// Slide 4 — Problem Statement
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Problem Statement");

  s.addText(
    "Crop diseases reduce annual yield by 20–40% globally.",
    { x: 0.6, y: 1.5, w: 12, h: 0.5, fontFace: F.body, fontSize: 18,
      bold: true, color: C.text }
  );
  s.addText(
    "Traditional disease identification is slow, subjective, and largely\n" +
    "unavailable to small farmers in remote regions.",
    { x: 0.6, y: 2.1, w: 12, h: 0.8, fontFace: F.body, fontSize: 15,
      color: C.body }
  );

  s.addText("Limitations of existing image-only systems:", {
    x: 0.6, y: 3.2, w: 12, h: 0.4,
    fontFace: F.body, fontSize: 16, bold: true, color: C.accent,
  });
  const issues = [
    "Visually similar early-stage symptoms confuse the model.",
    "Field-taken photos differ from clean studio images (domain shift).",
    "No environmental context is used (temperature, humidity, soil).",
    "Most academic systems stop at a CNN — never reach deployment.",
  ];
  issues.forEach((iss, i) => {
    s.addText("•   " + iss, {
      x: 1.0, y: 3.7 + i * 0.5, w: 11.5, h: 0.4,
      fontFace: F.body, fontSize: 14, color: C.text,
    });
  });

  s.addText(
    "How can image-based prediction be made more accurate and useful through fusion with IoT sensor data?",
    { x: 0.6, y: 6.1, w: 12, h: 0.6, fontFace: F.body, fontSize: 14,
      italic: true, color: C.accent }
  );

  addFooter(s, 4);
}

// =====================================================================
// Slide 5 — Motivation
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Motivation");

  // Three colored stat boxes
  const boxes = [
    { val: "20–40%",  lab: "Global crop yield lost\nto pests & diseases", c: C.accent },
    { val: "≥50%",    lab: "Of India's workforce\ndepends on agriculture",  c: C.accent2 },
    { val: "Rare",    lab: "Trained agronomists\nin remote villages",       c: "E17055" },
  ];
  boxes.forEach((b, i) => {
    const x = 0.7 + i * 4.2;
    s.addShape(pres.ShapeType.roundRect, {
      x: x, y: 1.6, w: 3.9, h: 2.0,
      fill: { color: b.c }, line: { color: b.c, width: 0 },
      rectRadius: 0.1,
    });
    s.addText(b.val, {
      x: x, y: 1.7, w: 3.9, h: 0.9,
      fontFace: F.title, fontSize: 36, bold: true, color: "FFFFFF",
      align: "center", valign: "middle",
    });
    s.addText(b.lab, {
      x: x, y: 2.7, w: 3.9, h: 0.8,
      fontFace: F.body, fontSize: 13, color: "FFFFFF",
      align: "center",
    });
  });

  s.addText("Why combine vision and IoT?", {
    x: 0.6, y: 4.0, w: 12, h: 0.4,
    fontFace: F.body, fontSize: 16, bold: true, color: C.accent,
  });
  const reasons = [
    "Leaf images give visual cues — disease shape, color, lesion pattern.",
    "Sensors give environmental context — what conditions favor each disease.",
    "Each modality misses what the other catches → fusion adds real value.",
    "Cheap ESP32 + smartphone makes the whole stack farmer-affordable.",
  ];
  reasons.forEach((r, i) => {
    s.addText("•   " + r, {
      x: 1.0, y: 4.6 + i * 0.45, w: 11.5, h: 0.4,
      fontFace: F.body, fontSize: 14, color: C.text,
    });
  });

  addFooter(s, 5);
}

// =====================================================================
// Slide 6 — Objectives
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Objectives");

  const objs = [
    "Train an EfficientNetB0 image classifier on PlantVillage (38 classes).",
    "Train a Random Forest classifier on synthetic environmental sensor data.",
    "Design a learned MLP fusion head that combines both probability vectors.",
    "Quantify the accuracy lift of fusion over each single modality.",
    "Build an ESP32 IoT prototype with DHT22, soil sensor, and OLED display.",
    "Deploy the full pipeline behind a Flask backend and Streamlit interface.",
    "Add three novelty modules: Severity scoring, LLM advisory, Telegram alerts.",
  ];
  objs.forEach((o, i) => {
    // numbered chip
    s.addShape(pres.ShapeType.ellipse, {
      x: 0.7, y: 1.55 + i * 0.7, w: 0.45, h: 0.45,
      fill: { color: C.accent }, line: { color: C.accent, width: 0 },
    });
    s.addText(String(i + 1), {
      x: 0.7, y: 1.55 + i * 0.7, w: 0.45, h: 0.45,
      fontFace: F.title, fontSize: 14, bold: true, color: "FFFFFF",
      align: "center", valign: "middle",
    });
    s.addText(o, {
      x: 1.4, y: 1.55 + i * 0.7, w: 11.5, h: 0.5,
      fontFace: F.body, fontSize: 14, color: C.text, valign: "middle",
    });
  });

  addFooter(s, 6);
}

// =====================================================================
// Slide 7 — Literature Review
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Literature Review");

  const headers = ["Year", "Author", "Approach", "Acc."];
  const rows = [
    ["2016", "Mohanty et al.",     "GoogLeNet on PlantVillage",         "99.35%"],
    ["2020", "Saleem et al.",      "9-CNN ensemble",                    "99.0%"],
    ["2021", "Hassan et al.",      "InceptionV3 + Transfer Learning",   "98.42%"],
    ["2021", "Atila et al.",       "EfficientNetB7",                    "99.97%"],
    ["2023", "Sharma et al.",      "Vision Transformer (ViT)",          "99.83%"],
    ["2023", "Sundaram et al.",    "ResNet50 + Weather (9 classes)",    "96.4%"],
    ["2023", "Patel & Singh",      "MobileNetV2 + IoT (8 classes)",     "97.3%"],
    ["2024", "Ahmad et al.",       "Attention CNN, imbalanced",         "98.85%"],
  ];

  // Header row
  const colW = [1.3, 2.6, 6.6, 1.5];
  let xCursor = 0.6;
  headers.forEach((h, j) => {
    s.addShape(pres.ShapeType.rect, {
      x: xCursor, y: 1.5, w: colW[j], h: 0.5,
      fill: { color: C.accent }, line: { color: C.accent, width: 0 },
    });
    s.addText(h, {
      x: xCursor, y: 1.5, w: colW[j], h: 0.5,
      fontFace: F.body, fontSize: 13, bold: true, color: "FFFFFF",
      align: "center", valign: "middle",
    });
    xCursor += colW[j];
  });

  // Body rows
  rows.forEach((row, i) => {
    xCursor = 0.6;
    const yRow = 2.0 + i * 0.42;
    const bg = i % 2 === 0 ? "F5F5F0" : "FFFFFF";
    row.forEach((cell, j) => {
      s.addShape(pres.ShapeType.rect, {
        x: xCursor, y: yRow, w: colW[j], h: 0.42,
        fill: { color: bg }, line: { color: C.divider, width: 0.3 },
      });
      s.addText(cell, {
        x: xCursor + 0.05, y: yRow, w: colW[j] - 0.1, h: 0.42,
        fontFace: F.body, fontSize: 11.5,
        color: j === 3 ? C.accent : C.text,
        bold: j === 3,
        align: j === 3 ? "center" : "left",
        valign: "middle",
      });
      xCursor += colW[j];
    });
  });

  s.addText("Gap: 38-class image+IoT fusion not previously published.", {
    x: 0.6, y: 6.0, w: 12, h: 0.4,
    fontFace: F.body, fontSize: 13, italic: true, color: C.accent,
  });

  addFooter(s, 7);
}

// =====================================================================
// Slide 8 — System Architecture
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "System Architecture");

  const archPath = path.resolve(
    __dirname, "..", "reports", "figures", "..", "..", "paper", "figures", "architecture.png"
  );
  // Try multiple paths
  const candidates = [
    path.resolve(__dirname, "..", "reports", "figures", "circuit_diagram.png"),
    path.resolve(__dirname, "..", "..", "Project Research Paper", "figures", "architecture.png"),
    path.resolve(__dirname, "..", "..", "Research Paper (Final)", "figures", "architecture.png"),
  ];
  let archImg = null;
  for (const p of candidates) {
    if (fs.existsSync(p)) {
      archImg = p;
      break;
    }
  }
  if (archImg && archImg.endsWith("architecture.png")) {
    s.addImage({ path: archImg, x: 0.7, y: 1.4, w: 12, h: 5.4 });
  } else {
    // Fallback: simple text architecture
    const blocks = [
      { x: 0.7,  y: 2.0, w: 2.6, h: 1.0, label: "Leaf Image\n(224×224×3)", color: "E8F4F8" },
      { x: 0.7,  y: 4.2, w: 2.6, h: 1.0, label: "ESP32 IoT Unit\n(DHT22 + Soil)", color: "E2D9F3" },
      { x: 4.0,  y: 2.0, w: 2.4, h: 1.0, label: "EfficientNetB0", color: "FFE5B4" },
      { x: 4.0,  y: 4.2, w: 2.4, h: 1.0, label: "Random Forest", color: "FFE5B4" },
      { x: 7.1,  y: 3.1, w: 2.4, h: 1.0, label: "Fusion MLP\n[128→64→38]", color: "D4EDDA" },
      { x: 10.2, y: 3.1, w: 2.4, h: 1.0, label: "Disease + Confidence\nGrad-CAM, LLM, Alert", color: "F8D7DA" },
    ];
    blocks.forEach((b) => {
      s.addShape(pres.ShapeType.roundRect, {
        x: b.x, y: b.y, w: b.w, h: b.h,
        fill: { color: b.color }, line: { color: C.text, width: 1 },
        rectRadius: 0.05,
      });
      s.addText(b.label, {
        x: b.x, y: b.y, w: b.w, h: b.h,
        fontFace: F.body, fontSize: 12, bold: true, color: C.text,
        align: "center", valign: "middle",
      });
    });
  }

  addFooter(s, 8);
}

// =====================================================================
// Slide 9 — Dataset
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Dataset — PlantVillage");

  // Left half: stats
  const stats = [
    { k: "54,305",  v: "Total images" },
    { k: "38",       v: "Classes (disease + healthy)" },
    { k: "14",       v: "Crop species" },
    { k: "224×224",  v: "Resized image size" },
  ];
  stats.forEach((st, i) => {
    s.addText(st.k, {
      x: 0.6, y: 1.6 + i * 0.85, w: 2.8, h: 0.5,
      fontFace: F.title, fontSize: 26, bold: true, color: C.accent,
      align: "right", valign: "middle",
    });
    s.addText(st.v, {
      x: 3.5, y: 1.6 + i * 0.85, w: 3.5, h: 0.5,
      fontFace: F.body, fontSize: 13, color: C.body, valign: "middle",
    });
  });

  // Right half: split table
  s.addText("Train / Val / Test Splits", {
    x: 7.5, y: 1.5, w: 5.3, h: 0.4,
    fontFace: F.body, fontSize: 14, bold: true, color: C.accent,
  });
  const splits = [
    ["Training",   "70%",  "38,013"],
    ["Validation", "15%",  "8,113"],
    ["Test",       "15%",  "8,179"],
  ];
  splits.forEach((row, i) => {
    s.addShape(pres.ShapeType.rect, {
      x: 7.5, y: 2.0 + i * 0.6, w: 5.3, h: 0.55,
      fill: { color: i % 2 ? "FFFFFF" : "F5F5F0" },
      line: { color: C.divider, width: 0.4 },
    });
    s.addText(row[0], {
      x: 7.6, y: 2.0 + i * 0.6, w: 1.8, h: 0.55,
      fontFace: F.body, fontSize: 13, bold: true, color: C.text, valign: "middle",
    });
    s.addText(row[1], {
      x: 9.5, y: 2.0 + i * 0.6, w: 1.5, h: 0.55,
      fontFace: F.body, fontSize: 13, color: C.body, valign: "middle", align: "center",
    });
    s.addText(row[2], {
      x: 11.0, y: 2.0 + i * 0.6, w: 1.7, h: 0.55,
      fontFace: F.body, fontSize: 13, color: C.accent, bold: true, valign: "middle", align: "right",
    });
  });

  s.addText("Crops: Apple, Blueberry, Cherry, Corn, Grape, Orange, Peach, Pepper, Potato, Raspberry, Soybean, Squash, Strawberry, Tomato", {
    x: 0.6, y: 5.5, w: 12, h: 0.8,
    fontFace: F.body, fontSize: 12, italic: true, color: C.body,
  });

  s.addText("Sensor data — synthetic, class-conditional Gaussian over (T, H, M); 11,400 rows total (300/class).", {
    x: 0.6, y: 6.3, w: 12, h: 0.4,
    fontFace: F.body, fontSize: 12, italic: true, color: C.light,
  });

  addFooter(s, 9);
}

// =====================================================================
// Slide 10 — Image Model
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Image Model — EfficientNetB0");

  s.addText("Why EfficientNetB0?", {
    x: 0.6, y: 1.4, w: 6, h: 0.4,
    fontFace: F.body, fontSize: 16, bold: true, color: C.accent,
  });
  const reasons = [
    "Compound scaling for depth, width, resolution",
    "Same accuracy as ResNet-50 at ~1/5 the FLOPs",
    "Only 5.3M parameters — fits on edge devices",
    "Pretrained on ImageNet (transfer learning)",
  ];
  reasons.forEach((r, i) => {
    s.addText("•   " + r, {
      x: 0.9, y: 1.9 + i * 0.5, w: 6, h: 0.45,
      fontFace: F.body, fontSize: 14, color: C.text,
    });
  });

  s.addText("Architecture", {
    x: 7.0, y: 1.4, w: 6, h: 0.4,
    fontFace: F.body, fontSize: 16, bold: true, color: C.accent,
  });
  const arch = [
    "Frozen EfficientNetB0 backbone",
    "Global Average Pooling",
    "Dropout (p = 0.2)",
    "Dense (38, softmax)",
    "Two-stage fine-tuning",
  ];
  arch.forEach((a, i) => {
    s.addText("•   " + a, {
      x: 7.3, y: 1.9 + i * 0.5, w: 6, h: 0.45,
      fontFace: F.body, fontSize: 14, color: C.text,
    });
  });

  // Training settings box
  s.addShape(pres.ShapeType.roundRect, {
    x: 0.6, y: 4.7, w: 12, h: 1.8,
    fill: { color: "F5F5F0" }, line: { color: C.divider, width: 0.5 },
    rectRadius: 0.05,
  });
  s.addText("Training Configuration", {
    x: 0.9, y: 4.8, w: 12, h: 0.4,
    fontFace: F.body, fontSize: 14, bold: true, color: C.accent,
  });
  const train = [
    "Optimiser: Adam, learning rate 1e-3   |   Batch size: 32   |   Loss: categorical cross-entropy",
    "Augmentation: random horizontal flip, ±20° rotation, 10% zoom",
    "Schedule: ReduceLROnPlateau, early stopping on validation accuracy",
  ];
  train.forEach((t, i) => {
    s.addText(t, {
      x: 0.9, y: 5.25 + i * 0.4, w: 11.5, h: 0.4,
      fontFace: F.body, fontSize: 12, color: C.body,
    });
  });

  addFooter(s, 10);
}

// =====================================================================
// Slide 11 — Sensor Model
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Sensor Model — Random Forest");

  s.addText("Three input features:", {
    x: 0.6, y: 1.4, w: 12, h: 0.4,
    fontFace: F.body, fontSize: 16, bold: true, color: C.accent,
  });

  const inputs = [
    { i: "T",  l: "Temperature (°C)", c: "E17055" },
    { i: "H",  l: "Humidity (%)",     c: "0984E3" },
    { i: "M",  l: "Soil Moisture (%)", c: "2C5F2D" },
  ];
  inputs.forEach((f, i) => {
    const x = 0.7 + i * 4.2;
    s.addShape(pres.ShapeType.roundRect, {
      x: x, y: 1.9, w: 3.9, h: 1.4,
      fill: { color: f.c }, line: { color: f.c, width: 0 },
      rectRadius: 0.05,
    });
    s.addText(f.i, {
      x: x, y: 2.0, w: 3.9, h: 0.7,
      fontFace: F.title, fontSize: 38, bold: true, color: "FFFFFF",
      align: "center", valign: "middle",
    });
    s.addText(f.l, {
      x: x, y: 2.7, w: 3.9, h: 0.5,
      fontFace: F.body, fontSize: 14, color: "FFFFFF", align: "center",
    });
  });

  s.addText("Why Random Forest?", {
    x: 0.6, y: 3.7, w: 12, h: 0.4,
    fontFace: F.body, fontSize: 16, bold: true, color: C.accent,
  });
  const reasons = [
    "Excellent on small tabular datasets (only 3 features)",
    "Captures non-linear class boundaries without manual feature engineering",
    "Robust to noise in sensor readings",
    "Trains in seconds — easy to retrain when sensor data updates",
  ];
  reasons.forEach((r, i) => {
    s.addText("•   " + r, {
      x: 1.0, y: 4.2 + i * 0.45, w: 11.5, h: 0.45,
      fontFace: F.body, fontSize: 14, color: C.text,
    });
  });

  s.addText("Configuration: 300 trees, unbounded depth, scikit-learn", {
    x: 0.6, y: 6.4, w: 12, h: 0.4,
    fontFace: F.body, fontSize: 12, italic: true, color: C.light,
  });

  addFooter(s, 11);
}

// =====================================================================
// Slide 12 — Fusion Model
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Fusion Model — Late Fusion MLP");

  // Equation
  s.addShape(pres.ShapeType.roundRect, {
    x: 0.6, y: 1.4, w: 12, h: 1.0,
    fill: { color: "F5F5F0" }, line: { color: C.divider, width: 0.5 },
    rectRadius: 0.05,
  });
  s.addText("p_fus  =  f_θ ( [ p_image  ‖  p_sensor ] )", {
    x: 0.6, y: 1.4, w: 12, h: 1.0,
    fontFace: "Cambria", fontSize: 26, italic: true, color: C.text,
    align: "center", valign: "middle",
  });

  s.addText("Architecture", {
    x: 0.6, y: 2.7, w: 6, h: 0.4,
    fontFace: F.body, fontSize: 16, bold: true, color: C.accent,
  });
  const arch = [
    "Input: 76-D (image 38 + sensor 38)",
    "Dense (128, ReLU)",
    "Dropout (p = 0.3)",
    "Dense (64, ReLU)",
    "Dense (38, softmax) → final label",
  ];
  arch.forEach((a, i) => {
    s.addText("•   " + a, {
      x: 0.9, y: 3.2 + i * 0.4, w: 6, h: 0.4,
      fontFace: F.body, fontSize: 13, color: C.text,
    });
  });

  s.addText("Why late fusion?", {
    x: 7.0, y: 2.7, w: 6, h: 0.4,
    fontFace: F.body, fontSize: 16, bold: true, color: C.accent,
  });
  const why = [
    "Modalities are heterogeneous (image + tabular)",
    "Each model can be trained / debugged separately",
    "Small input dim (76) → small head, no overfit",
    "Per-class re-weighting beats naive averaging",
    "Minimal added latency (~0.3 ms)",
  ];
  why.forEach((w, i) => {
    s.addText("•   " + w, {
      x: 7.3, y: 3.2 + i * 0.4, w: 6, h: 0.4,
      fontFace: F.body, fontSize: 13, color: C.text,
    });
  });

  s.addText("Trained on class-paired (image, sensor) tuples; ~20 epochs to converge.", {
    x: 0.6, y: 6.3, w: 12, h: 0.4,
    fontFace: F.body, fontSize: 12, italic: true, color: C.light,
  });

  addFooter(s, 12);
}

// =====================================================================
// Slide 13 — IoT Hardware
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "IoT Sensor Unit — Hardware");

  // Components list
  const comps = [
    { n: "ESP32 DevKit V1",     d: "32-bit Wi-Fi MCU, runs the firmware" },
    { n: "DHT22 (AM2302)",      d: "Digital temperature + humidity sensor (GPIO 4)" },
    { n: "Capacitive Soil v1.2", d: "Analog soil moisture probe (GPIO 34, ADC)" },
    { n: "SSD1306 OLED 0.96\"",  d: "I²C display (GPIO 21/22), live data on-device" },
    { n: "5V Power Bank",        d: "USB micro-USB power supply" },
  ];
  comps.forEach((c, i) => {
    s.addText(c.n, {
      x: 0.6, y: 1.5 + i * 0.65, w: 4, h: 0.4,
      fontFace: F.body, fontSize: 14, bold: true, color: C.text,
    });
    s.addText(c.d, {
      x: 4.6, y: 1.5 + i * 0.65, w: 8.2, h: 0.4,
      fontFace: F.body, fontSize: 13, color: C.body,
    });
  });

  // Behavior
  s.addShape(pres.ShapeType.roundRect, {
    x: 0.6, y: 5.1, w: 12, h: 1.4,
    fill: { color: "F5F5F0" }, line: { color: C.divider, width: 0.5 },
    rectRadius: 0.05,
  });
  s.addText("Behaviour", {
    x: 0.9, y: 5.15, w: 12, h: 0.4,
    fontFace: F.body, fontSize: 14, bold: true, color: C.accent,
  });
  const behav = [
    "Reads sensors every 5 seconds → POSTs JSON to Flask /sensor",
    "OLED cycles 3 screens (sensor / network / branding) every 2.5 s",
    "Built-in LED: single blink = success, rapid blink = error",
  ];
  behav.forEach((b, i) => {
    s.addText("•   " + b, {
      x: 0.9, y: 5.55 + i * 0.32, w: 11.5, h: 0.32,
      fontFace: F.body, fontSize: 12, color: C.body,
    });
  });

  addFooter(s, 13);
}

// =====================================================================
// Slide 14 — Deployment Stack
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Deployment Stack");

  // Three-column layout
  const cols = [
    {
      h: "Backend (Flask)",
      c: C.accent,
      items: [
        "Loads all 3 models at start-up",
        "POST /predict — image upload",
        "POST /sensor — ESP32 push",
        "GET /latest_sensor — UI polling",
        "Serves Grad-CAM PNGs",
      ],
    },
    {
      h: "Frontend (Streamlit)",
      c: C.accent2,
      items: [
        "Single-page web app",
        "Live sensor card (auto-refresh)",
        "Image uploader",
        "Result panel with Grad-CAM",
        "Severity + LLM advice display",
      ],
    },
    {
      h: "IoT (ESP32 Firmware)",
      c: "E17055",
      items: [
        "Arduino C++ sketch",
        "DHT + Soil + OLED + LED",
        "JSON over Wi-Fi",
        "Auto-reconnect",
        "OLED status feedback",
      ],
    },
  ];

  cols.forEach((col, i) => {
    const x = 0.6 + i * 4.2;
    s.addShape(pres.ShapeType.roundRect, {
      x: x, y: 1.5, w: 4.0, h: 5.0,
      fill: { color: "FFFFFF" }, line: { color: col.c, width: 1.5 },
      rectRadius: 0.05,
    });
    s.addShape(pres.ShapeType.rect, {
      x: x, y: 1.5, w: 4.0, h: 0.6,
      fill: { color: col.c }, line: { color: col.c, width: 0 },
    });
    s.addText(col.h, {
      x: x, y: 1.5, w: 4.0, h: 0.6,
      fontFace: F.body, fontSize: 14, bold: true, color: "FFFFFF",
      align: "center", valign: "middle",
    });
    col.items.forEach((it, j) => {
      s.addText("•   " + it, {
        x: x + 0.2, y: 2.3 + j * 0.7, w: 3.7, h: 0.5,
        fontFace: F.body, fontSize: 12, color: C.text, valign: "middle",
      });
    });
  });

  addFooter(s, 14);
}

// =====================================================================
// Slide 15 — Novelty 1: Severity
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Novelty 1 — Disease Severity Scoring");

  s.addText(
    "We re-use the Grad-CAM heatmap as a severity proxy: the fraction of pixels above a threshold quantifies how much of the leaf is affected.",
    { x: 0.6, y: 1.4, w: 12, h: 0.8, fontFace: F.body, fontSize: 14, color: C.body }
  );

  // Three severity badges
  const sev = [
    { lab: "MILD",     pct: "< 10%",         color: "22C55E" },
    { lab: "MODERATE", pct: "10–40%",        color: "F59E0B" },
    { lab: "SEVERE",   pct: "> 40%",         color: "EF4444" },
  ];
  sev.forEach((b, i) => {
    const x = 0.7 + i * 4.2;
    s.addShape(pres.ShapeType.roundRect, {
      x: x, y: 2.7, w: 3.9, h: 1.7,
      fill: { color: b.color }, line: { color: b.color, width: 0 },
      rectRadius: 0.1,
    });
    s.addText(b.lab, {
      x: x, y: 2.8, w: 3.9, h: 0.7,
      fontFace: F.title, fontSize: 28, bold: true, color: "FFFFFF",
      align: "center", valign: "middle",
    });
    s.addText("Affected leaf area", {
      x: x, y: 3.5, w: 3.9, h: 0.4,
      fontFace: F.body, fontSize: 11, color: "FFFFFF", align: "center",
    });
    s.addText(b.pct, {
      x: x, y: 3.85, w: 3.9, h: 0.5,
      fontFace: F.title, fontSize: 22, bold: true, color: "FFFFFF",
      align: "center",
    });
  });

  s.addText("Formula", {
    x: 0.6, y: 4.7, w: 12, h: 0.4,
    fontFace: F.body, fontSize: 14, bold: true, color: C.accent,
  });
  s.addShape(pres.ShapeType.roundRect, {
    x: 0.6, y: 5.1, w: 12, h: 0.8,
    fill: { color: "F5F5F0" }, line: { color: C.divider, width: 0.5 },
    rectRadius: 0.05,
  });
  s.addText("ρ = (1/HW) Σ 𝟙[h(i,j) ≥ 0.35]", {
    x: 0.6, y: 5.1, w: 12, h: 0.8,
    fontFace: "Cambria", fontSize: 18, italic: true, color: C.text,
    align: "center", valign: "middle",
  });
  s.addText("Threshold τ = 0.35 chosen empirically on the validation set.", {
    x: 0.6, y: 6.0, w: 12, h: 0.4,
    fontFace: F.body, fontSize: 12, italic: true, color: C.light, align: "center",
  });

  addFooter(s, 15);
}

// =====================================================================
// Slide 16 — Novelty 2: LLM Advisory
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Novelty 2 — LLM Treatment Advisory");

  s.addText(
    "Once a disease is detected, we query the Anthropic Claude API to generate human-readable treatment advice tailored to the severity and live sensor context.",
    { x: 0.6, y: 1.4, w: 12, h: 0.8, fontFace: F.body, fontSize: 14, color: C.body }
  );

  // Pipeline
  const stages = [
    { l: "Disease",     d: "e.g. Apple Scab" },
    { l: "Severity",    d: "Moderate (24%)" },
    { l: "Sensor",      d: "T 28°C / H 78%" },
    { l: "Claude API",  d: "Haiku model" },
    { l: "Advice",      d: "Treatment plan" },
  ];
  stages.forEach((st, i) => {
    const x = 0.5 + i * 2.55;
    s.addShape(pres.ShapeType.roundRect, {
      x: x, y: 2.6, w: 2.2, h: 1.3,
      fill: { color: i === 3 ? C.accent : "F5F5F0" },
      line: { color: i === 3 ? C.accent : C.divider, width: 1 },
      rectRadius: 0.05,
    });
    s.addText(st.l, {
      x: x, y: 2.7, w: 2.2, h: 0.5,
      fontFace: F.body, fontSize: 13, bold: true,
      color: i === 3 ? "FFFFFF" : C.text, align: "center", valign: "middle",
    });
    s.addText(st.d, {
      x: x, y: 3.2, w: 2.2, h: 0.6,
      fontFace: F.body, fontSize: 11,
      color: i === 3 ? "FFFFFF" : C.body, align: "center", valign: "middle",
    });
    if (i < stages.length - 1) {
      s.addText("→", {
        x: x + 2.2, y: 2.6, w: 0.35, h: 1.3,
        fontFace: F.body, fontSize: 28, color: C.accent, align: "center", valign: "middle",
      });
    }
  });

  s.addText("Response format (under 250 words)", {
    x: 0.6, y: 4.4, w: 12, h: 0.4,
    fontFace: F.body, fontSize: 14, bold: true, color: C.accent,
  });
  const fmt = [
    "Immediate action — what to do right now",
    "Chemical / biological treatment — recommended fungicide / pesticide",
    "Prevention — practices to avoid recurrence",
  ];
  fmt.forEach((f, i) => {
    s.addText("•   " + f, {
      x: 0.9, y: 4.85 + i * 0.45, w: 11.5, h: 0.4,
      fontFace: F.body, fontSize: 13, color: C.text,
    });
  });

  s.addText("Average latency ~700 ms; gracefully skipped if API key is unset.", {
    x: 0.6, y: 6.4, w: 12, h: 0.4,
    fontFace: F.body, fontSize: 11, italic: true, color: C.light,
  });

  addFooter(s, 16);
}

// =====================================================================
// Slide 17 — Novelty 3: Telegram Alerts
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Novelty 3 — Automated Telegram Alerts");

  s.addText(
    "When severity is Moderate or Severe, the system sends a formatted Telegram alert with the Grad-CAM image to the farmer's phone.",
    { x: 0.6, y: 1.4, w: 12, h: 0.8, fontFace: F.body, fontSize: 14, color: C.body }
  );

  // Alert mock
  s.addShape(pres.ShapeType.roundRect, {
    x: 4.3, y: 2.5, w: 4.7, h: 4.0,
    fill: { color: "229ED9" }, line: { color: "229ED9", width: 0 },
    rectRadius: 0.15,
  });
  s.addText("🔴  CROP DISEASE ALERT", {
    x: 4.4, y: 2.65, w: 4.5, h: 0.5,
    fontFace: F.body, fontSize: 16, bold: true, color: "FFFFFF",
    align: "center",
  });
  s.addShape(pres.ShapeType.line, {
    x: 4.5, y: 3.15, w: 4.3, h: 0,
    line: { color: "FFFFFF", width: 1 },
  });
  const lines = [
    "Disease:    Apple Apple_scab",
    "Confidence: 96.4%",
    "Severity:   Severe (52%)",
    "",
    "📡 Sensor readings",
    "   Temperature: 28.1°C",
    "   Humidity:    81.7%",
    "   Soil:        47.0%",
    "",
    "💊 See attached treatment plan.",
  ];
  lines.forEach((ln, i) => {
    s.addText(ln, {
      x: 4.55, y: 3.3 + i * 0.3, w: 4.2, h: 0.32,
      fontFace: "Consolas", fontSize: 11, color: "FFFFFF",
    });
  });

  // Side info
  s.addText("Why Telegram?", {
    x: 0.6, y: 2.7, w: 3.5, h: 0.4,
    fontFace: F.body, fontSize: 14, bold: true, color: C.accent,
  });
  const why = [
    "Bot API is free",
    "No phone number needed",
    "Can attach images",
    "Push notifications",
    "Works on basic phones",
  ];
  why.forEach((w, i) => {
    s.addText("•   " + w, {
      x: 0.9, y: 3.15 + i * 0.45, w: 3.5, h: 0.4,
      fontFace: F.body, fontSize: 13, color: C.text,
    });
  });

  s.addText("Latency", {
    x: 9.4, y: 2.7, w: 3.5, h: 0.4,
    fontFace: F.body, fontSize: 14, bold: true, color: C.accent,
  });
  s.addText("1–2 seconds\nfrom prediction to phone delivery", {
    x: 9.4, y: 3.15, w: 3.5, h: 1.0,
    fontFace: F.body, fontSize: 13, color: C.text,
  });
  s.addText("Triggers only on Moderate / Severe — never on Healthy or Mild.", {
    x: 9.4, y: 4.5, w: 3.5, h: 1.0,
    fontFace: F.body, fontSize: 11, italic: true, color: C.body,
  });

  addFooter(s, 17);
}

// =====================================================================
// Slide 18 — Headline Results
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Results — Headline Accuracies");

  // Three big stat cards
  const stats = [
    { lab: "Image Only",   val: "95.57%", sub: "EfficientNetB0",  c: C.accent2 },
    { lab: "Sensor Only",  val: "45.32%", sub: "Random Forest",   c: "E17055" },
    { lab: "FUSION",       val: "98.21%", sub: "Image + Sensor",  c: C.accent },
  ];
  stats.forEach((st, i) => {
    const x = 0.7 + i * 4.2;
    s.addShape(pres.ShapeType.roundRect, {
      x: x, y: 1.6, w: 3.9, h: 3.0,
      fill: { color: st.c }, line: { color: st.c, width: 0 },
      rectRadius: 0.1,
    });
    s.addText(st.lab, {
      x: x, y: 1.8, w: 3.9, h: 0.5,
      fontFace: F.body, fontSize: 14, color: "FFFFFF", align: "center",
    });
    s.addText(st.val, {
      x: x, y: 2.4, w: 3.9, h: 1.4,
      fontFace: F.title, fontSize: 56, bold: true, color: "FFFFFF",
      align: "center", valign: "middle",
    });
    s.addText(st.sub, {
      x: x, y: 4.0, w: 3.9, h: 0.5,
      fontFace: F.body, fontSize: 13, color: "FFFFFF", italic: true, align: "center",
    });
  });

  // Lift
  s.addShape(pres.ShapeType.roundRect, {
    x: 3.5, y: 5.0, w: 6.4, h: 1.4,
    fill: { color: "F5F5F0" }, line: { color: C.accent, width: 1.5 },
    rectRadius: 0.1,
  });
  s.addText("Fusion lift over image-only:", {
    x: 3.5, y: 5.1, w: 6.4, h: 0.4,
    fontFace: F.body, fontSize: 13, color: C.body, align: "center",
  });
  s.addText("+2.64% absolute  ·  +216 correct images", {
    x: 3.5, y: 5.5, w: 6.4, h: 0.7,
    fontFace: F.title, fontSize: 22, bold: true, color: C.accent,
    align: "center", valign: "middle",
  });

  s.addText("Test set: 8,179 images held out from training (38 classes).", {
    x: 0.6, y: 6.6, w: 12, h: 0.3,
    fontFace: F.body, fontSize: 11, italic: true, color: C.light, align: "center",
  });

  addFooter(s, 18);
}

// =====================================================================
// Slide 19 — Comparison Chart
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Results — Side-by-Side Comparison");

  const figPath = path.resolve(__dirname, "..", "reports", "figures", "fusion_comparison.png");
  if (fs.existsSync(figPath)) {
    s.addImage({ path: figPath, x: 2.5, y: 1.4, w: 8.3, h: 5.0 });
  } else {
    s.addText("(fusion_comparison.png not found)", {
      x: 0.6, y: 3.5, w: 12, h: 0.5,
      fontFace: F.body, fontSize: 14, color: C.light, align: "center",
    });
  }

  s.addText(
    "The sensor model alone is weak (45%), but it carries non-redundant signal — the fusion model lifts accuracy beyond the image-only baseline.",
    { x: 0.6, y: 6.4, w: 12, h: 0.4, fontFace: F.body, fontSize: 12,
      italic: true, color: C.light, align: "center" }
  );

  addFooter(s, 19);
}

// =====================================================================
// Slide 20 — Confusion Matrix
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Results — Fusion Model Confusion Matrix");

  const figPath = path.resolve(__dirname, "..", "reports", "figures", "cm_fusion.png");
  if (fs.existsSync(figPath)) {
    s.addImage({ path: figPath, x: 2.5, y: 1.4, w: 8.3, h: 5.0 });
  } else {
    s.addText("(cm_fusion.png not found)", {
      x: 0.6, y: 3.5, w: 12, h: 0.5,
      fontFace: F.body, fontSize: 14, color: C.light, align: "center",
    });
  }

  s.addText(
    "Diagonal dominates → most predictions correct. Visually similar fungal-disease pairs are no longer confused.",
    { x: 0.6, y: 6.4, w: 12, h: 0.4, fontFace: F.body, fontSize: 12,
      italic: true, color: C.light, align: "center" }
  );

  addFooter(s, 20);
}

// =====================================================================
// Slide 21 — Benchmark Comparison
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Comparison with Published Benchmarks");

  const headers = ["Method (Year)", "Backbone", "Modality", "Acc."];
  const rows = [
    ["Mohanty et al. (2016)",      "GoogLeNet",          "Image",       "99.35%"],
    ["Saleem et al. (2020)",        "9-CNN ensemble",     "Image",       "99.0%"],
    ["Atila et al. (2021)",         "EfficientNetB7",     "Image",       "99.97%"],
    ["Sharma et al. (2023)",        "Vision Transformer", "Image",       "99.83%"],
    ["Sundaram et al. (2023)",      "ResNet50 + Weather", "Img + Met.",  "96.4%"],
    ["Patel & Singh (2023)",        "MobileNetV2 + IoT",  "Img + IoT",   "97.3%"],
    ["Ours — Image only",            "EfficientNetB0",    "Image",       "95.57%"],
    ["Ours — Fusion",                 "B0 + RF + MLP",    "Img + IoT",   "98.21%"],
  ];

  const colW = [3.3, 3.4, 2.7, 1.8];
  let xCursor = 0.8;
  headers.forEach((h, j) => {
    s.addShape(pres.ShapeType.rect, {
      x: xCursor, y: 1.5, w: colW[j], h: 0.5,
      fill: { color: C.accent }, line: { color: C.accent, width: 0 },
    });
    s.addText(h, {
      x: xCursor, y: 1.5, w: colW[j], h: 0.5,
      fontFace: F.body, fontSize: 13, bold: true, color: "FFFFFF",
      align: "center", valign: "middle",
    });
    xCursor += colW[j];
  });

  rows.forEach((row, i) => {
    xCursor = 0.8;
    const yRow = 2.0 + i * 0.5;
    const isOurs = row[0].startsWith("Ours");
    const bg = isOurs ? "FFF8E1" : (i % 2 === 0 ? "F5F5F0" : "FFFFFF");
    row.forEach((cell, j) => {
      s.addShape(pres.ShapeType.rect, {
        x: xCursor, y: yRow, w: colW[j], h: 0.5,
        fill: { color: bg },
        line: { color: isOurs ? C.accent : C.divider, width: isOurs ? 1 : 0.3 },
      });
      s.addText(cell, {
        x: xCursor + 0.05, y: yRow, w: colW[j] - 0.1, h: 0.5,
        fontFace: F.body, fontSize: 12,
        color: j === 3 ? C.accent : C.text,
        bold: isOurs || j === 3,
        align: j === 3 ? "center" : "left",
        valign: "middle",
      });
      xCursor += colW[j];
    });
  });

  s.addText(
    "Our 38-class image+IoT fusion result is, to our knowledge, the first published on the full PlantVillage benchmark.",
    { x: 0.6, y: 6.4, w: 12, h: 0.4,
      fontFace: F.body, fontSize: 11, italic: true, color: C.light, align: "center" }
  );

  addFooter(s, 21);
}

// =====================================================================
// Slide 22 — Grad-CAM Sample
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Explainability — Grad-CAM Visualisation");

  const figPath = path.resolve(__dirname, "..", "reports", "figures", "gradcam_sample.png");
  if (fs.existsSync(figPath)) {
    s.addImage({ path: figPath, x: 2.5, y: 1.4, w: 8.3, h: 4.6 });
  } else {
    s.addText("(gradcam_sample.png not found)", {
      x: 0.6, y: 3.5, w: 12, h: 0.5,
      fontFace: F.body, fontSize: 14, color: C.light, align: "center",
    });
  }

  s.addText(
    "Grad-CAM highlights the leaf regions that most influenced the prediction. The fraction of red pixels drives the severity score.",
    { x: 0.6, y: 6.2, w: 12, h: 0.6, fontFace: F.body, fontSize: 12,
      italic: true, color: C.body, align: "center" }
  );

  addFooter(s, 22);
}

// =====================================================================
// Slide 23 — Limitations & Future Work
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Limitations and Future Work");

  s.addText("Limitations", {
    x: 0.6, y: 1.4, w: 6, h: 0.4,
    fontFace: F.body, fontSize: 16, bold: true, color: "E17055",
  });
  const lim = [
    "Synthetic sensor dataset (not real field measurements)",
    "PlantVillage images are studio-style — domain shift in field photos",
    "Only 3 sensor channels — leaf wetness and UV not yet included",
    "LLM advisory needs internet connectivity",
  ];
  lim.forEach((l, i) => {
    s.addText("•   " + l, {
      x: 0.9, y: 1.9 + i * 0.55, w: 6, h: 0.5,
      fontFace: F.body, fontSize: 13, color: C.text,
    });
  });

  s.addText("Future Work", {
    x: 7.0, y: 1.4, w: 6, h: 0.4,
    fontFace: F.body, fontSize: 16, bold: true, color: C.accent,
  });
  const fut = [
    "Collect paired image+sensor data from real fields",
    "Add leaf-wetness and UV index sensors",
    "Quantize EfficientNet for on-device inference (TF-Lite)",
    "Try cross-modal attention as an alternative fusion head",
    "Longitudinal study on alert response → yield recovery",
  ];
  fut.forEach((f, i) => {
    s.addText("•   " + f, {
      x: 7.3, y: 1.9 + i * 0.55, w: 6, h: 0.5,
      fontFace: F.body, fontSize: 13, color: C.text,
    });
  });

  addFooter(s, 23);
}

// =====================================================================
// Slide 24 — Conclusion
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addTitle(s, "Conclusion");

  const points = [
    "Built a complete multimodal crop disease prediction system: image + sensor + fusion.",
    "Achieved 98.21% accuracy on PlantVillage 38-class benchmark — +2.64% over image-only.",
    "Implemented three actionable features: severity scoring, LLM advisory, Telegram alerts.",
    "Deployed end-to-end on commodity hardware: ESP32 + Flask + Streamlit.",
    "Ablation confirms learned MLP fusion outperforms naive averaging by a large margin.",
    "Open source — all code, models, firmware, and reports are reproducible.",
  ];
  points.forEach((p, i) => {
    s.addShape(pres.ShapeType.ellipse, {
      x: 0.7, y: 1.55 + i * 0.75, w: 0.35, h: 0.35,
      fill: { color: C.accent }, line: { color: C.accent, width: 0 },
    });
    s.addText("✓", {
      x: 0.7, y: 1.55 + i * 0.75, w: 0.35, h: 0.35,
      fontFace: F.body, fontSize: 14, bold: true, color: "FFFFFF",
      align: "center", valign: "middle",
    });
    s.addText(p, {
      x: 1.3, y: 1.55 + i * 0.75, w: 11.5, h: 0.5,
      fontFace: F.body, fontSize: 14, color: C.text, valign: "middle",
    });
  });

  addFooter(s, 24);
}

// =====================================================================
// Slide 25 — Thank You / Q&A
// =====================================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };

  s.addShape(pres.ShapeType.line, {
    x: 4, y: 1.8, w: 5.3, h: 0,
    line: { color: C.accent, width: 2 },
  });

  s.addText("Thank You", {
    x: 0.5, y: 2.3, w: 12.3, h: 1.3,
    fontFace: F.title, fontSize: 64, bold: true, color: C.accent,
    align: "center",
  });
  s.addText("Questions & Discussion", {
    x: 0.5, y: 3.7, w: 12.3, h: 0.6,
    fontFace: F.title, fontSize: 24, color: C.body, align: "center", italic: true,
  });

  s.addShape(pres.ShapeType.line, {
    x: 4, y: 4.5, w: 5.3, h: 0,
    line: { color: C.accent, width: 2 },
  });

  s.addText(
    "Multimodal Crop Disease Prediction Using Deep Learning and IoT Sensor Fusion",
    { x: 0.5, y: 5.0, w: 12.3, h: 0.5,
      fontFace: F.body, fontSize: 14, color: C.text, align: "center" }
  );
  s.addText("Major Project — MCA, Adamas University, 2026", {
    x: 0.5, y: 5.5, w: 12.3, h: 0.4,
    fontFace: F.body, fontSize: 12, color: C.light, align: "center",
  });

  s.addText("Team:  Ayan Maity  ·  Prithwish Parial  ·  Bittu Kumar  ·  Md Shaheumam Ansari", {
    x: 0.5, y: 6.2, w: 12.3, h: 0.4,
    fontFace: F.body, fontSize: 12, color: C.body, align: "center",
  });
  s.addText("Guides:  Dr. Vivek Priyadarshi Dash  &  Mr. Toufique Ahammad Gazi", {
    x: 0.5, y: 6.6, w: 12.3, h: 0.4,
    fontFace: F.body, fontSize: 12, color: C.body, italic: true, align: "center",
  });
}

// =====================================================================
// Save
// =====================================================================
const out = "Final_Presentation.pptx";
pres.writeFile({ fileName: out })
  .then(() => console.log(`[ok] Saved: ${out}`))
  .catch((e) => console.error("[error]", e));
