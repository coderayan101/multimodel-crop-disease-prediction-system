const pptxgen = require("pptxgenjs");
const pres = new pptxgen();

pres.layout = "LAYOUT_16x9";
pres.author = "MCA Final Year Student";
pres.title = "Multimodal Crop Disease Prediction";

// --- COLOR PALETTE (Forest & Moss - Agriculture theme) ---
const C = {
  forest: "2C5F2D",
  darkForest: "1A3A1C",
  moss: "97BC62",
  cream: "F5F5F5",
  white: "FFFFFF",
  darkText: "2D3436",
  lightText: "B2BEC3",
  accent: "E17055",
  gold: "FDCB6E",
  teal: "00B894",
  blue: "0984E3",
  red: "D63031",
  lightGreen: "DFE6DA",
  midGreen: "55A630",
};

// --- HELPER FUNCTIONS ---
const makeShadow = () => ({
  type: "outer", color: "000000", blur: 8, offset: 3, angle: 135, opacity: 0.12,
});

function addSlideNumber(slide, num, total) {
  slide.addText(`${num} / ${total}`, {
    x: 8.8, y: 5.2, w: 1, h: 0.3, fontSize: 9,
    color: "999999", align: "right",
  });
}

function addFooterBar(slide) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 5.35, w: 10, h: 0.275, fill: { color: C.forest },
  });
}

const TOTAL = 17;

// =====================================================================
// SLIDE 1 - TITLE
// =====================================================================
let s1 = pres.addSlide();
s1.background = { color: C.darkForest };

// Decorative shape
s1.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 0.08, fill: { color: C.moss },
});
s1.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 5.545, w: 10, h: 0.08, fill: { color: C.moss },
});

s1.addText("MULTIMODAL CROP DISEASE\nPREDICTION SYSTEM", {
  x: 0.8, y: 1.0, w: 8.4, h: 1.8, fontSize: 38, fontFace: "Georgia",
  color: C.white, bold: true, align: "center", lineSpacingMultiple: 1.2,
});

s1.addText("Using Deep Learning, IoT Sensors & Late Fusion Architecture", {
  x: 1.5, y: 2.9, w: 7, h: 0.5, fontSize: 16, fontFace: "Calibri",
  color: C.moss, align: "center", italic: true,
});

// Separator line
s1.addShape(pres.shapes.RECTANGLE, {
  x: 3.5, y: 3.6, w: 3, h: 0.03, fill: { color: C.moss },
});

s1.addText("MCA Final Year Major Project", {
  x: 1.5, y: 3.9, w: 7, h: 0.4, fontSize: 14, fontFace: "Calibri",
  color: C.lightText, align: "center",
});

s1.addText("Phase 1 & 2 Combined Presentation", {
  x: 1.5, y: 4.3, w: 7, h: 0.4, fontSize: 13, fontFace: "Calibri",
  color: C.gold, align: "center", bold: true,
});

s1.addText("April 2026", {
  x: 1.5, y: 4.8, w: 7, h: 0.3, fontSize: 11, fontFace: "Calibri",
  color: C.lightText, align: "center",
});

// =====================================================================
// SLIDE 2 - AGENDA
// =====================================================================
let s2 = pres.addSlide();
s2.background = { color: C.cream };
addFooterBar(s2);
addSlideNumber(s2, 2, TOTAL);

s2.addText("AGENDA", {
  x: 0.8, y: 0.3, w: 8.4, h: 0.7, fontSize: 32, fontFace: "Georgia",
  color: C.darkForest, bold: true, margin: 0,
});

const agendaItems = [
  ["01", "Problem Statement & Motivation"],
  ["02", "Objectives"],
  ["03", "Literature Review"],
  ["04", "Proposed System Architecture"],
  ["05", "Dataset & Data Preparation"],
  ["06", "Image Model (EfficientNetB0)"],
  ["07", "Sensor Model (Dense Network)"],
  ["08", "Fusion Model (Late Fusion)"],
  ["09", "Grad-CAM Explainability"],
  ["10", "Results & Accuracy Comparison"],
  ["11", "Web Application & IoT Unit"],
  ["12", "Novelty Features"],
  ["13", "Conclusion & Future Work"],
];

agendaItems.forEach((item, i) => {
  const yBase = 1.2 + i * 0.31;
  // Number circle
  s2.addShape(pres.shapes.OVAL, {
    x: 1.2, y: yBase, w: 0.26, h: 0.26, fill: { color: C.forest },
  });
  s2.addText(item[0], {
    x: 1.2, y: yBase, w: 0.26, h: 0.26, fontSize: 9, fontFace: "Calibri",
    color: C.white, bold: true, align: "center", valign: "middle",
  });
  s2.addText(item[1], {
    x: 1.65, y: yBase, w: 7, h: 0.26, fontSize: 13, fontFace: "Calibri",
    color: C.darkText, valign: "middle", margin: 0,
  });
});

// =====================================================================
// SLIDE 3 - PROBLEM STATEMENT
// =====================================================================
let s3 = pres.addSlide();
s3.background = { color: C.cream };
addFooterBar(s3);
addSlideNumber(s3, 3, TOTAL);

s3.addText("PROBLEM STATEMENT", {
  x: 0.8, y: 0.3, w: 8.4, h: 0.7, fontSize: 32, fontFace: "Georgia",
  color: C.darkForest, bold: true, margin: 0,
});

// Problem cards - left column
const problems = [
  ["Crop Loss", "Plant diseases cause 20-40% annual crop yield losses globally, threatening food security"],
  ["Late Detection", "Farmers often identify diseases after significant damage, when treatment is less effective"],
  ["Expert Dependency", "Accurate diagnosis requires plant pathologists who are scarce in rural areas"],
  ["Single Modality", "Existing systems use ONLY image-based detection, ignoring environmental factors that influence disease"],
];

problems.forEach((p, i) => {
  const yPos = 1.3 + i * 1.0;
  // Card background
  s3.addShape(pres.shapes.RECTANGLE, {
    x: 0.8, y: yPos, w: 8.4, h: 0.85,
    fill: { color: C.white }, shadow: makeShadow(),
  });
  // Left accent bar
  s3.addShape(pres.shapes.RECTANGLE, {
    x: 0.8, y: yPos, w: 0.07, h: 0.85,
    fill: { color: i === 3 ? C.accent : C.forest },
  });
  // Title
  s3.addText(p[0], {
    x: 1.1, y: yPos + 0.08, w: 7.8, h: 0.3, fontSize: 14, fontFace: "Calibri",
    color: C.darkForest, bold: true, margin: 0,
  });
  // Description
  s3.addText(p[1], {
    x: 1.1, y: yPos + 0.4, w: 7.8, h: 0.35, fontSize: 12, fontFace: "Calibri",
    color: "636E72", margin: 0,
  });
});

// =====================================================================
// SLIDE 4 - OBJECTIVES
// =====================================================================
let s4 = pres.addSlide();
s4.background = { color: C.cream };
addFooterBar(s4);
addSlideNumber(s4, 4, TOTAL);

s4.addText("OBJECTIVES", {
  x: 0.8, y: 0.3, w: 8.4, h: 0.7, fontSize: 32, fontFace: "Georgia",
  color: C.darkForest, bold: true, margin: 0,
});

const objectives = [
  ["Build a multimodal prediction system", "Combine leaf images and IoT sensor data (temperature, humidity, soil moisture) for accurate crop disease diagnosis across 38 disease classes"],
  ["Implement late fusion architecture", "Train separate image (CNN) and sensor (Dense) models, then fuse their probability outputs to achieve higher accuracy than either model alone"],
  ["Provide explainable predictions", "Use Grad-CAM heatmaps to highlight diseased leaf regions, building farmer trust in AI predictions"],
  ["Develop end-to-end web platform", "Create a Streamlit UI with live sensor dashboard, image upload, real-time prediction, and treatment advisory"],
  ["Integrate IoT hardware", "Use ESP32 + DHT22 + soil moisture sensor to post live environmental readings via Wi-Fi to the prediction server"],
];

objectives.forEach((obj, i) => {
  const yPos = 1.2 + i * 0.85;
  // Number
  s4.addShape(pres.shapes.OVAL, {
    x: 0.8, y: yPos + 0.05, w: 0.35, h: 0.35, fill: { color: C.forest },
  });
  s4.addText(`${i + 1}`, {
    x: 0.8, y: yPos + 0.05, w: 0.35, h: 0.35, fontSize: 14, fontFace: "Calibri",
    color: C.white, bold: true, align: "center", valign: "middle",
  });
  // Title
  s4.addText(obj[0], {
    x: 1.35, y: yPos, w: 8, h: 0.3, fontSize: 13, fontFace: "Calibri",
    color: C.darkForest, bold: true, margin: 0,
  });
  // Description
  s4.addText(obj[1], {
    x: 1.35, y: yPos + 0.33, w: 8, h: 0.4, fontSize: 11, fontFace: "Calibri",
    color: "636E72", margin: 0,
  });
});

// =====================================================================
// SLIDE 5 - LITERATURE REVIEW
// =====================================================================
let s5 = pres.addSlide();
s5.background = { color: C.cream };
addFooterBar(s5);
addSlideNumber(s5, 5, TOTAL);

s5.addText("LITERATURE REVIEW", {
  x: 0.8, y: 0.3, w: 8.4, h: 0.7, fontSize: 32, fontFace: "Georgia",
  color: C.darkForest, bold: true, margin: 0,
});

// Table of related work
const litHeaders = [
  [
    { text: "Study", options: { fill: { color: C.forest }, color: C.white, bold: true, fontSize: 11, fontFace: "Calibri" } },
    { text: "Method", options: { fill: { color: C.forest }, color: C.white, bold: true, fontSize: 11, fontFace: "Calibri" } },
    { text: "Dataset", options: { fill: { color: C.forest }, color: C.white, bold: true, fontSize: 11, fontFace: "Calibri" } },
    { text: "Accuracy", options: { fill: { color: C.forest }, color: C.white, bold: true, fontSize: 11, fontFace: "Calibri" } },
    { text: "Limitation", options: { fill: { color: C.forest }, color: C.white, bold: true, fontSize: 11, fontFace: "Calibri" } },
  ],
];

const litRows = [
  ["Mohanty et al. (2016)", "AlexNet, GoogleNet", "PlantVillage", "99.35%", "Image only, lab conditions"],
  ["Ferentinos (2018)", "VGGNet, CNN", "PlantVillage", "99.53%", "No real-world validation"],
  ["Ramcharan et al. (2017)", "InceptionV3 + TL", "Cassava images", "93%", "Single crop, no sensors"],
  ["Brahimi et al. (2017)", "GoogleNet + AlexNet", "Tomato leaves", "99.18%", "Single crop type only"],
  ["Rangarajan et al. (2018)", "AlexNet, VGG16", "Tomato diseases", "97.49%", "No environment data"],
];

const litData = litHeaders.concat(
  litRows.map((row, i) =>
    row.map(cell => ({
      text: cell,
      options: {
        fill: { color: i % 2 === 0 ? C.white : C.lightGreen },
        fontSize: 10, fontFace: "Calibri", color: C.darkText,
      },
    }))
  )
);

s5.addTable(litData, {
  x: 0.5, y: 1.2, w: 9, colW: [1.6, 1.6, 1.4, 1.0, 3.4],
  border: { pt: 0.5, color: "DDD" },
  rowH: [0.35, 0.35, 0.35, 0.35, 0.35, 0.35],
});

// Gap statement
s5.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 3.7, w: 9, h: 1.0,
  fill: { color: C.white }, shadow: makeShadow(),
});
s5.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 3.7, w: 0.07, h: 1.0, fill: { color: C.accent },
});
s5.addText("Research Gap", {
  x: 0.8, y: 3.78, w: 8.5, h: 0.3, fontSize: 14, fontFace: "Calibri",
  color: C.accent, bold: true, margin: 0,
});
s5.addText(
  "All existing approaches rely solely on image-based classification under controlled conditions. None combine visual features with real-time environmental sensor data for multimodal prediction. Our system addresses this gap by fusing CNN image predictions with IoT sensor readings through a late fusion architecture.",
  {
    x: 0.8, y: 4.1, w: 8.5, h: 0.55, fontSize: 11, fontFace: "Calibri",
    color: "636E72", margin: 0,
  }
);

// =====================================================================
// SLIDE 6 - SYSTEM ARCHITECTURE (OVERVIEW)
// =====================================================================
let s6 = pres.addSlide();
s6.background = { color: C.cream };
addFooterBar(s6);
addSlideNumber(s6, 6, TOTAL);

s6.addText("PROPOSED SYSTEM ARCHITECTURE", {
  x: 0.8, y: 0.3, w: 8.4, h: 0.7, fontSize: 30, fontFace: "Georgia",
  color: C.darkForest, bold: true, margin: 0,
});

// Unit 1 - IoT box
s6.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 1.3, w: 4.2, h: 3.8,
  fill: { color: C.white }, shadow: makeShadow(),
});
s6.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 1.3, w: 4.2, h: 0.4, fill: { color: C.forest },
});
s6.addText("UNIT 1 : IoT Sensing Unit", {
  x: 0.5, y: 1.3, w: 4.2, h: 0.4, fontSize: 12, fontFace: "Calibri",
  color: C.white, bold: true, align: "center", valign: "middle",
});

// IoT components
const iotItems = [
  ["ESP32 Microcontroller", "Wi-Fi enabled, HTTP POST to Flask"],
  ["DHT22 Sensor", "Temperature & Humidity readings"],
  ["Soil Moisture Sensor", "Capacitive soil moisture %"],
  ["Wi-Fi Module", "Sends data every 5s to /sensor endpoint"],
];
iotItems.forEach((item, i) => {
  const y = 1.95 + i * 0.72;
  s6.addShape(pres.shapes.RECTANGLE, {
    x: 0.8, y: y, w: 3.6, h: 0.55, fill: { color: C.lightGreen },
  });
  s6.addText(item[0], {
    x: 0.95, y: y + 0.03, w: 3.3, h: 0.22, fontSize: 11, fontFace: "Calibri",
    color: C.darkForest, bold: true, margin: 0,
  });
  s6.addText(item[1], {
    x: 0.95, y: y + 0.27, w: 3.3, h: 0.22, fontSize: 9, fontFace: "Calibri",
    color: "636E72", margin: 0,
  });
});

// Arrow from Unit 1 to Unit 2
s6.addText("HTTP / Wi-Fi", {
  x: 4.2, y: 2.8, w: 1.5, h: 0.3, fontSize: 9, fontFace: "Calibri",
  color: C.forest, align: "center", bold: true,
});
s6.addShape(pres.shapes.LINE, {
  x: 4.7, y: 3.1, w: 0.5, h: 0, line: { color: C.forest, width: 2 },
});

// Unit 2 - Web App box
s6.addShape(pres.shapes.RECTANGLE, {
  x: 5.3, y: 1.3, w: 4.2, h: 3.8,
  fill: { color: C.white }, shadow: makeShadow(),
});
s6.addShape(pres.shapes.RECTANGLE, {
  x: 5.3, y: 1.3, w: 4.2, h: 0.4, fill: { color: C.blue },
});
s6.addText("UNIT 2 : Web Application Unit", {
  x: 5.3, y: 1.3, w: 4.2, h: 0.4, fontSize: 12, fontFace: "Calibri",
  color: C.white, bold: true, align: "center", valign: "middle",
});

const webItems = [
  ["Flask Server (Backend)", "REST API, model inference, Grad-CAM"],
  ["Streamlit UI (Frontend)", "Live dashboard, image upload, results"],
  ["Multimodal Pipeline", "Image CNN + Sensor Net + Fusion"],
  ["Grad-CAM + Treatment", "Visual explanation + advisory"],
];
webItems.forEach((item, i) => {
  const y = 1.95 + i * 0.72;
  s6.addShape(pres.shapes.RECTANGLE, {
    x: 5.6, y: y, w: 3.6, h: 0.55, fill: { color: "E3F2FD" },
  });
  s6.addText(item[0], {
    x: 5.75, y: y + 0.03, w: 3.3, h: 0.22, fontSize: 11, fontFace: "Calibri",
    color: C.darkForest, bold: true, margin: 0,
  });
  s6.addText(item[1], {
    x: 5.75, y: y + 0.27, w: 3.3, h: 0.22, fontSize: 9, fontFace: "Calibri",
    color: "636E72", margin: 0,
  });
});

// =====================================================================
// SLIDE 7 - MODEL ARCHITECTURE (3 Models)
// =====================================================================
let s7 = pres.addSlide();
s7.background = { color: C.cream };
addFooterBar(s7);
addSlideNumber(s7, 7, TOTAL);

s7.addText("MODEL ARCHITECTURE", {
  x: 0.8, y: 0.3, w: 8.4, h: 0.7, fontSize: 32, fontFace: "Georgia",
  color: C.darkForest, bold: true, margin: 0,
});

s7.addText("Late Fusion: Three independent models combined for final prediction", {
  x: 0.8, y: 0.85, w: 8.4, h: 0.3, fontSize: 12, fontFace: "Calibri",
  color: "636E72", italic: true, margin: 0,
});

// Model 1 card
s7.addShape(pres.shapes.RECTANGLE, {
  x: 0.3, y: 1.4, w: 3.0, h: 3.6, fill: { color: C.white }, shadow: makeShadow(),
});
s7.addShape(pres.shapes.RECTANGLE, {
  x: 0.3, y: 1.4, w: 3.0, h: 0.45, fill: { color: C.forest },
});
s7.addText("MODEL 1 : Image CNN", {
  x: 0.3, y: 1.4, w: 3.0, h: 0.45, fontSize: 12, fontFace: "Calibri",
  color: C.white, bold: true, align: "center", valign: "middle",
});
s7.addText([
  { text: "EfficientNetB0", options: { bold: true, fontSize: 13, breakLine: true } },
  { text: "(Transfer Learning)", options: { fontSize: 10, color: "636E72", breakLine: true } },
  { text: "", options: { fontSize: 6, breakLine: true } },
  { text: "Input: 224 x 224 x 3 (RGB leaf)", options: { fontSize: 10, breakLine: true } },
  { text: "", options: { fontSize: 6, breakLine: true } },
  { text: "Architecture:", options: { bold: true, fontSize: 10, breakLine: true } },
  { text: "EfficientNetB0 (pretrained)", options: { bullet: true, fontSize: 10, breakLine: true } },
  { text: "GlobalAveragePooling2D", options: { bullet: true, fontSize: 10, breakLine: true } },
  { text: "Dropout(0.3)", options: { bullet: true, fontSize: 10, breakLine: true } },
  { text: "Dense(38, softmax)", options: { bullet: true, fontSize: 10, breakLine: true } },
  { text: "", options: { fontSize: 6, breakLine: true } },
  { text: "Training:", options: { bold: true, fontSize: 10, breakLine: true } },
  { text: "Stage 1: Head only (10 epochs)", options: { bullet: true, fontSize: 10, breakLine: true } },
  { text: "Stage 2: Fine-tune top 30 (10 ep)", options: { bullet: true, fontSize: 10, breakLine: true } },
  { text: "", options: { fontSize: 6, breakLine: true } },
  { text: "Output: 38 class probabilities", options: { fontSize: 10, bold: true } },
], {
  x: 0.5, y: 1.95, w: 2.6, h: 2.9, fontFace: "Calibri", color: C.darkText, margin: 0,
});

// Model 2 card
s7.addShape(pres.shapes.RECTANGLE, {
  x: 3.5, y: 1.4, w: 3.0, h: 3.6, fill: { color: C.white }, shadow: makeShadow(),
});
s7.addShape(pres.shapes.RECTANGLE, {
  x: 3.5, y: 1.4, w: 3.0, h: 0.45, fill: { color: C.blue },
});
s7.addText("MODEL 2 : Sensor Net", {
  x: 3.5, y: 1.4, w: 3.0, h: 0.45, fontSize: 12, fontFace: "Calibri",
  color: C.white, bold: true, align: "center", valign: "middle",
});
s7.addText([
  { text: "Dense Neural Network", options: { bold: true, fontSize: 13, breakLine: true } },
  { text: "(Climate-based prediction)", options: { fontSize: 10, color: "636E72", breakLine: true } },
  { text: "", options: { fontSize: 6, breakLine: true } },
  { text: "Input: 3 features", options: { fontSize: 10, breakLine: true } },
  { text: "(Temp, Humidity, Soil Moisture)", options: { fontSize: 9, color: "636E72", breakLine: true } },
  { text: "", options: { fontSize: 6, breakLine: true } },
  { text: "Architecture:", options: { bold: true, fontSize: 10, breakLine: true } },
  { text: "Dense(32, ReLU)", options: { bullet: true, fontSize: 10, breakLine: true } },
  { text: "Dense(16, ReLU)", options: { bullet: true, fontSize: 10, breakLine: true } },
  { text: "Dense(38, softmax)", options: { bullet: true, fontSize: 10, breakLine: true } },
  { text: "", options: { fontSize: 6, breakLine: true } },
  { text: "Data: 11,400 synthetic rows", options: { fontSize: 10, breakLine: true } },
  { text: "14 crops x per-disease climate", options: { fontSize: 9, color: "636E72", breakLine: true } },
  { text: "", options: { fontSize: 6, breakLine: true } },
  { text: "Output: 38 class probabilities", options: { fontSize: 10, bold: true } },
], {
  x: 3.7, y: 1.95, w: 2.6, h: 2.9, fontFace: "Calibri", color: C.darkText, margin: 0,
});

// Model 3 card
s7.addShape(pres.shapes.RECTANGLE, {
  x: 6.7, y: 1.4, w: 3.0, h: 3.6, fill: { color: C.white }, shadow: makeShadow(),
});
s7.addShape(pres.shapes.RECTANGLE, {
  x: 6.7, y: 1.4, w: 3.0, h: 0.45, fill: { color: C.accent },
});
s7.addText("MODEL 3 : Fusion", {
  x: 6.7, y: 1.4, w: 3.0, h: 0.45, fontSize: 12, fontFace: "Calibri",
  color: C.white, bold: true, align: "center", valign: "middle",
});
s7.addText([
  { text: "Late Fusion Network", options: { bold: true, fontSize: 13, breakLine: true } },
  { text: "(Combining both modalities)", options: { fontSize: 10, color: "636E72", breakLine: true } },
  { text: "", options: { fontSize: 6, breakLine: true } },
  { text: "Input: 76 features", options: { fontSize: 10, breakLine: true } },
  { text: "(38 image + 38 sensor probs)", options: { fontSize: 9, color: "636E72", breakLine: true } },
  { text: "", options: { fontSize: 6, breakLine: true } },
  { text: "Architecture:", options: { bold: true, fontSize: 10, breakLine: true } },
  { text: "Concatenate([img_38, sen_38])", options: { bullet: true, fontSize: 10, breakLine: true } },
  { text: "Dense(128, ReLU)", options: { bullet: true, fontSize: 10, breakLine: true } },
  { text: "Dropout(0.3)", options: { bullet: true, fontSize: 10, breakLine: true } },
  { text: "Dense(38, softmax)", options: { bullet: true, fontSize: 10, breakLine: true } },
  { text: "", options: { fontSize: 6, breakLine: true } },
  { text: "Learns optimal weighting of", options: { fontSize: 10, breakLine: true } },
  { text: "image vs sensor evidence", options: { fontSize: 10, breakLine: true } },
  { text: "", options: { fontSize: 6, breakLine: true } },
  { text: "Output: Final 38 class prediction", options: { fontSize: 10, bold: true } },
], {
  x: 6.9, y: 1.95, w: 2.6, h: 2.9, fontFace: "Calibri", color: C.darkText, margin: 0,
});

// Arrows between models
s7.addShape(pres.shapes.LINE, {
  x: 3.3, y: 3.2, w: 0.2, h: 0, line: { color: C.forest, width: 2 },
});
s7.addShape(pres.shapes.LINE, {
  x: 6.5, y: 3.2, w: 0.2, h: 0, line: { color: C.blue, width: 2 },
});

// =====================================================================
// SLIDE 8 - DATASET
// =====================================================================
let s8 = pres.addSlide();
s8.background = { color: C.cream };
addFooterBar(s8);
addSlideNumber(s8, 8, TOTAL);

s8.addText("DATASET & DATA PREPARATION", {
  x: 0.8, y: 0.3, w: 8.4, h: 0.7, fontSize: 30, fontFace: "Georgia",
  color: C.darkForest, bold: true, margin: 0,
});

// PlantVillage card
s8.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 1.2, w: 4.3, h: 4.0, fill: { color: C.white }, shadow: makeShadow(),
});
s8.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 1.2, w: 4.3, h: 0.4, fill: { color: C.forest },
});
s8.addText("PlantVillage Dataset (Image)", {
  x: 0.5, y: 1.2, w: 4.3, h: 0.4, fontSize: 12, fontFace: "Calibri",
  color: C.white, bold: true, align: "center", valign: "middle",
});
s8.addText([
  { text: "54,305 total leaf images", options: { bold: true, fontSize: 13, breakLine: true } },
  { text: "14 crop species, 38 disease classes", options: { fontSize: 11, breakLine: true } },
  { text: "", options: { fontSize: 8, breakLine: true } },
  { text: "Data Split (70 / 15 / 15):", options: { bold: true, fontSize: 12, breakLine: true } },
  { text: "", options: { fontSize: 4, breakLine: true } },
  { text: "Training:    37,997 images", options: { bullet: true, fontSize: 11, breakLine: true } },
  { text: "Validation:   8,129 images", options: { bullet: true, fontSize: 11, breakLine: true } },
  { text: "Testing:      8,179 images", options: { bullet: true, fontSize: 11, breakLine: true } },
  { text: "", options: { fontSize: 8, breakLine: true } },
  { text: "Preprocessing:", options: { bold: true, fontSize: 12, breakLine: true } },
  { text: "Resize to 224 x 224", options: { bullet: true, fontSize: 11, breakLine: true } },
  { text: "Normalize [0, 1]", options: { bullet: true, fontSize: 11, breakLine: true } },
  { text: "Random augmentation (flip, rot)", options: { bullet: true, fontSize: 11 } },
], {
  x: 0.8, y: 1.75, w: 3.8, h: 3.2, fontFace: "Calibri", color: C.darkText, margin: 0,
});

// Sensor card
s8.addShape(pres.shapes.RECTANGLE, {
  x: 5.2, y: 1.2, w: 4.3, h: 4.0, fill: { color: C.white }, shadow: makeShadow(),
});
s8.addShape(pres.shapes.RECTANGLE, {
  x: 5.2, y: 1.2, w: 4.3, h: 0.4, fill: { color: C.blue },
});
s8.addText("Synthetic Sensor Data", {
  x: 5.2, y: 1.2, w: 4.3, h: 0.4, fontSize: 12, fontFace: "Calibri",
  color: C.white, bold: true, align: "center", valign: "middle",
});
s8.addText([
  { text: "11,400 synthetic sensor rows", options: { bold: true, fontSize: 13, breakLine: true } },
  { text: "300 samples per disease class", options: { fontSize: 11, breakLine: true } },
  { text: "", options: { fontSize: 8, breakLine: true } },
  { text: "Features (3 inputs):", options: { bold: true, fontSize: 12, breakLine: true } },
  { text: "", options: { fontSize: 4, breakLine: true } },
  { text: "Temperature (C)", options: { bullet: true, fontSize: 11, breakLine: true } },
  { text: "Humidity (%)", options: { bullet: true, fontSize: 11, breakLine: true } },
  { text: "Soil Moisture (%)", options: { bullet: true, fontSize: 11, breakLine: true } },
  { text: "", options: { fontSize: 8, breakLine: true } },
  { text: "Generation Strategy:", options: { bold: true, fontSize: 12, breakLine: true } },
  { text: "14 crop-specific climate bases", options: { bullet: true, fontSize: 11, breakLine: true } },
  { text: "Per-disease temp/humid shifts", options: { bullet: true, fontSize: 11, breakLine: true } },
  { text: "StandardScaler normalization", options: { bullet: true, fontSize: 11 } },
], {
  x: 5.5, y: 1.75, w: 3.8, h: 3.2, fontFace: "Calibri", color: C.darkText, margin: 0,
});

// =====================================================================
// SLIDE 9 - IMAGE MODEL DETAILS
// =====================================================================
let s9 = pres.addSlide();
s9.background = { color: C.cream };
addFooterBar(s9);
addSlideNumber(s9, 9, TOTAL);

s9.addText("IMAGE MODEL : EfficientNetB0", {
  x: 0.8, y: 0.3, w: 8.4, h: 0.7, fontSize: 30, fontFace: "Georgia",
  color: C.darkForest, bold: true, margin: 0,
});

// Why EfficientNet card
s9.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 1.2, w: 4.3, h: 2.0, fill: { color: C.white }, shadow: makeShadow(),
});
s9.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 1.2, w: 0.07, h: 2.0, fill: { color: C.forest },
});
s9.addText("Why EfficientNetB0?", {
  x: 0.8, y: 1.3, w: 3.8, h: 0.3, fontSize: 14, fontFace: "Calibri",
  color: C.darkForest, bold: true, margin: 0,
});
s9.addText([
  { text: "Compound scaling (depth + width + resolution)", options: { bullet: true, fontSize: 11, breakLine: true } },
  { text: "Only 5.3M parameters (lightweight)", options: { bullet: true, fontSize: 11, breakLine: true } },
  { text: "Better accuracy/efficiency than VGG, ResNet", options: { bullet: true, fontSize: 11, breakLine: true } },
  { text: "Ideal for transfer learning on small datasets", options: { bullet: true, fontSize: 11, breakLine: true } },
  { text: "Can run inference on CPU for deployment", options: { bullet: true, fontSize: 11 } },
], {
  x: 0.8, y: 1.65, w: 3.8, h: 1.4, fontFace: "Calibri", color: C.darkText, margin: 0,
});

// Training strategy card
s9.addShape(pres.shapes.RECTANGLE, {
  x: 5.2, y: 1.2, w: 4.3, h: 2.0, fill: { color: C.white }, shadow: makeShadow(),
});
s9.addShape(pres.shapes.RECTANGLE, {
  x: 5.2, y: 1.2, w: 0.07, h: 2.0, fill: { color: C.blue },
});
s9.addText("Two-Stage Training (Google Colab T4)", {
  x: 5.5, y: 1.3, w: 3.8, h: 0.3, fontSize: 13, fontFace: "Calibri",
  color: C.darkForest, bold: true, margin: 0,
});
s9.addText([
  { text: "Stage 1: Head Only", options: { bold: true, fontSize: 11, breakLine: true } },
  { text: "Freeze base, train new head (10 epochs, lr=1e-3)", options: { bullet: true, fontSize: 10, breakLine: true } },
  { text: "", options: { fontSize: 6, breakLine: true } },
  { text: "Stage 2: Fine-Tune", options: { bold: true, fontSize: 11, breakLine: true } },
  { text: "Unfreeze top 30 layers (10 epochs, lr=1e-5)", options: { bullet: true, fontSize: 10, breakLine: true } },
  { text: "EarlyStopping + ReduceLROnPlateau", options: { bullet: true, fontSize: 10 } },
], {
  x: 5.5, y: 1.65, w: 3.8, h: 1.4, fontFace: "Calibri", color: C.darkText, margin: 0,
});

// Big accuracy number
s9.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 3.5, w: 9, h: 1.6, fill: { color: C.darkForest },
});
s9.addText("97.75%", {
  x: 0.5, y: 3.55, w: 9, h: 0.9, fontSize: 52, fontFace: "Georgia",
  color: C.moss, bold: true, align: "center", valign: "middle",
});
s9.addText("Validation Accuracy on PlantVillage (38 classes)", {
  x: 0.5, y: 4.4, w: 9, h: 0.4, fontSize: 14, fontFace: "Calibri",
  color: C.lightText, align: "center",
});

// =====================================================================
// SLIDE 10 - SENSOR MODEL
// =====================================================================
let s10 = pres.addSlide();
s10.background = { color: C.cream };
addFooterBar(s10);
addSlideNumber(s10, 10, TOTAL);

s10.addText("SENSOR MODEL : Dense Network", {
  x: 0.8, y: 0.3, w: 8.4, h: 0.7, fontSize: 30, fontFace: "Georgia",
  color: C.darkForest, bold: true, margin: 0,
});

// Architecture flow
const sensorLayers = [
  ["Input (3)", "Temp, Humidity, Soil", C.lightGreen],
  ["Dense(32)", "ReLU activation", C.moss],
  ["Dense(16)", "ReLU activation", C.forest],
  ["Dense(38)", "Softmax output", C.darkForest],
];

sensorLayers.forEach((layer, i) => {
  const x = 0.8 + i * 2.2;
  s10.addShape(pres.shapes.RECTANGLE, {
    x: x, y: 1.4, w: 1.8, h: 0.9,
    fill: { color: layer[2] }, shadow: makeShadow(),
  });
  s10.addText(layer[0], {
    x: x, y: 1.45, w: 1.8, h: 0.45, fontSize: 13, fontFace: "Calibri",
    color: layer[2] === C.lightGreen || layer[2] === C.moss ? C.darkText : C.white,
    bold: true, align: "center", valign: "middle",
  });
  s10.addText(layer[1], {
    x: x, y: 1.9, w: 1.8, h: 0.35, fontSize: 10, fontFace: "Calibri",
    color: layer[2] === C.lightGreen || layer[2] === C.moss ? "636E72" : C.lightGreen,
    align: "center", valign: "middle",
  });
  // Arrow
  if (i < 3) {
    s10.addShape(pres.shapes.LINE, {
      x: x + 1.8, y: 1.85, w: 0.4, h: 0, line: { color: C.forest, width: 2 },
    });
  }
});

// Why 44% section
s10.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 2.7, w: 9, h: 2.5, fill: { color: C.white }, shadow: makeShadow(),
});

s10.addText("Why 44.56% accuracy is meaningful:", {
  x: 0.8, y: 2.8, w: 8.4, h: 0.35, fontSize: 15, fontFace: "Calibri",
  color: C.darkForest, bold: true, margin: 0,
});

s10.addText([
  { text: "Random guessing = 2.6% (1/38)", options: { bullet: true, fontSize: 12, breakLine: true } },
  { text: "Sensor is 17x better than random with only 3 input features", options: { bullet: true, fontSize: 12, breakLine: true } },
  { text: "Purpose is NOT to diagnose alone, but to provide complementary climate context", options: { bullet: true, fontSize: 12, breakLine: true } },
  { text: "Even when top-1 is wrong, the probability distribution narrows down plausible diseases", options: { bullet: true, fontSize: 12, breakLine: true } },
  { text: "The fusion model learns to use this probabilistic signal to boost image-model accuracy", options: { bullet: true, fontSize: 12, breakLine: true } },
  { text: "Analogy: A weather report can't diagnose disease, but it tells you which diseases are likely given current conditions", options: { bullet: true, fontSize: 12, italic: true } },
], {
  x: 0.8, y: 3.2, w: 8.4, h: 2.0, fontFace: "Calibri", color: C.darkText, margin: 0,
});

// =====================================================================
// SLIDE 11 - FUSION MODEL & RESULTS
// =====================================================================
let s11 = pres.addSlide();
s11.background = { color: C.cream };
addFooterBar(s11);
addSlideNumber(s11, 11, TOTAL);

s11.addText("FUSION MODEL & RESULTS", {
  x: 0.8, y: 0.3, w: 8.4, h: 0.7, fontSize: 32, fontFace: "Georgia",
  color: C.darkForest, bold: true, margin: 0,
});

// Fusion flow diagram
s11.addShape(pres.shapes.RECTANGLE, {
  x: 0.3, y: 1.2, w: 2.3, h: 0.6, fill: { color: C.forest },
});
s11.addText("Image Probs (38)", {
  x: 0.3, y: 1.2, w: 2.3, h: 0.6, fontSize: 11, fontFace: "Calibri",
  color: C.white, bold: true, align: "center", valign: "middle",
});

s11.addShape(pres.shapes.RECTANGLE, {
  x: 0.3, y: 2.0, w: 2.3, h: 0.6, fill: { color: C.blue },
});
s11.addText("Sensor Probs (38)", {
  x: 0.3, y: 2.0, w: 2.3, h: 0.6, fontSize: 11, fontFace: "Calibri",
  color: C.white, bold: true, align: "center", valign: "middle",
});

// Concat arrow
s11.addShape(pres.shapes.LINE, {
  x: 2.6, y: 1.7, w: 0.6, h: 0, line: { color: C.darkText, width: 2 },
});

s11.addShape(pres.shapes.RECTANGLE, {
  x: 3.2, y: 1.35, w: 1.5, h: 1.1, fill: { color: C.gold },
});
s11.addText("Concat\n(76)", {
  x: 3.2, y: 1.35, w: 1.5, h: 1.1, fontSize: 11, fontFace: "Calibri",
  color: C.darkText, bold: true, align: "center", valign: "middle",
});

s11.addShape(pres.shapes.LINE, {
  x: 4.7, y: 1.85, w: 0.4, h: 0, line: { color: C.darkText, width: 2 },
});

s11.addShape(pres.shapes.RECTANGLE, {
  x: 5.1, y: 1.35, w: 1.5, h: 1.1, fill: { color: C.moss },
});
s11.addText("Dense\n(128, ReLU)", {
  x: 5.1, y: 1.35, w: 1.5, h: 1.1, fontSize: 11, fontFace: "Calibri",
  color: C.darkText, bold: true, align: "center", valign: "middle",
});

s11.addShape(pres.shapes.LINE, {
  x: 6.6, y: 1.85, w: 0.4, h: 0, line: { color: C.darkText, width: 2 },
});

s11.addShape(pres.shapes.RECTANGLE, {
  x: 7.0, y: 1.35, w: 2.3, h: 1.1, fill: { color: C.accent },
});
s11.addText("Dense(38)\nSoftmax", {
  x: 7.0, y: 1.35, w: 2.3, h: 1.1, fontSize: 12, fontFace: "Calibri",
  color: C.white, bold: true, align: "center", valign: "middle",
});

// Results comparison chart
s11.addChart(pres.charts.BAR, [{
  name: "Accuracy",
  labels: ["Image Only", "Sensor Only", "Fusion"],
  values: [93.16, 44.56, 98.55],
}], {
  x: 0.5, y: 2.7, w: 5.5, h: 2.5, barDir: "col",
  showTitle: false,
  chartColors: [C.forest],
  showValue: true,
  dataLabelPosition: "outEnd",
  dataLabelColor: C.darkText,
  catAxisLabelColor: C.darkText,
  valAxisLabelColor: "999999",
  valGridLine: { color: "E2E8F0", size: 0.5 },
  catGridLine: { style: "none" },
  valAxisMinVal: 0,
  valAxisMaxVal: 100,
  showLegend: false,
});

// Key insight box
s11.addShape(pres.shapes.RECTANGLE, {
  x: 6.3, y: 2.8, w: 3.3, h: 2.3, fill: { color: C.darkForest },
});
s11.addText("KEY RESULT", {
  x: 6.5, y: 2.9, w: 2.9, h: 0.35, fontSize: 14, fontFace: "Calibri",
  color: C.gold, bold: true, margin: 0,
});
s11.addText("+5.39%", {
  x: 6.5, y: 3.25, w: 2.9, h: 0.6, fontSize: 36, fontFace: "Georgia",
  color: C.moss, bold: true, margin: 0,
});
s11.addText("Accuracy lift over image-only model through multimodal fusion", {
  x: 6.5, y: 3.85, w: 2.9, h: 0.5, fontSize: 11, fontFace: "Calibri",
  color: C.lightText, margin: 0,
});
s11.addText("Proves sensor data adds complementary value even at 44% individual accuracy", {
  x: 6.5, y: 4.35, w: 2.9, h: 0.5, fontSize: 10, fontFace: "Calibri",
  color: C.lightGreen, italic: true, margin: 0,
});

// =====================================================================
// SLIDE 12 - GRAD-CAM
// =====================================================================
let s12 = pres.addSlide();
s12.background = { color: C.cream };
addFooterBar(s12);
addSlideNumber(s12, 12, TOTAL);

s12.addText("GRAD-CAM EXPLAINABILITY", {
  x: 0.8, y: 0.3, w: 8.4, h: 0.7, fontSize: 32, fontFace: "Georgia",
  color: C.darkForest, bold: true, margin: 0,
});

// What is Grad-CAM
s12.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 1.2, w: 4.3, h: 2.5, fill: { color: C.white }, shadow: makeShadow(),
});
s12.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 1.2, w: 0.07, h: 2.5, fill: { color: C.forest },
});
s12.addText("What is Grad-CAM?", {
  x: 0.8, y: 1.3, w: 3.8, h: 0.35, fontSize: 15, fontFace: "Calibri",
  color: C.darkForest, bold: true, margin: 0,
});
s12.addText([
  { text: "Gradient-weighted Class Activation Mapping", options: { italic: true, fontSize: 11, breakLine: true } },
  { text: "", options: { fontSize: 6, breakLine: true } },
  { text: "Highlights regions the CNN focuses on", options: { bullet: true, fontSize: 11, breakLine: true } },
  { text: "Uses gradients from last conv layer", options: { bullet: true, fontSize: 11, breakLine: true } },
  { text: "Produces heatmap overlay on leaf image", options: { bullet: true, fontSize: 11, breakLine: true } },
  { text: "Red = high importance for prediction", options: { bullet: true, fontSize: 11, breakLine: true } },
  { text: "Blue = low importance", options: { bullet: true, fontSize: 11, breakLine: true } },
  { text: "", options: { fontSize: 6, breakLine: true } },
  { text: "Built from scratch (no tf-keras-vis)", options: { bold: true, fontSize: 11, breakLine: true } },
  { text: "Compatible with Keras 3 / TF 2.18", options: { fontSize: 10, color: "636E72" } },
], {
  x: 0.8, y: 1.7, w: 3.8, h: 1.9, fontFace: "Calibri", color: C.darkText, margin: 0,
});

// Why it matters
s12.addShape(pres.shapes.RECTANGLE, {
  x: 5.2, y: 1.2, w: 4.3, h: 2.5, fill: { color: C.white }, shadow: makeShadow(),
});
s12.addShape(pres.shapes.RECTANGLE, {
  x: 5.2, y: 1.2, w: 0.07, h: 2.5, fill: { color: C.accent },
});
s12.addText("Why It Matters", {
  x: 5.5, y: 1.3, w: 3.8, h: 0.35, fontSize: 15, fontFace: "Calibri",
  color: C.accent, bold: true, margin: 0,
});
s12.addText([
  { text: "Farmer Trust", options: { bold: true, fontSize: 12, breakLine: true } },
  { text: "Shows WHY the model made its prediction, not just the label", options: { fontSize: 11, breakLine: true } },
  { text: "", options: { fontSize: 8, breakLine: true } },
  { text: "Validation", options: { bold: true, fontSize: 12, breakLine: true } },
  { text: "Confirms model looks at diseased regions (spots, lesions) and not background noise", options: { fontSize: 11, breakLine: true } },
  { text: "", options: { fontSize: 8, breakLine: true } },
  { text: "Debugging", options: { bold: true, fontSize: 12, breakLine: true } },
  { text: "If the model focuses on wrong areas, it signals potential dataset bias or overfitting", options: { fontSize: 11 } },
], {
  x: 5.5, y: 1.7, w: 3.8, h: 1.9, fontFace: "Calibri", color: C.darkText, margin: 0,
});

// Process flow
s12.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 4.0, w: 9, h: 1.1, fill: { color: C.darkForest },
});
const gcSteps = [
  ["Leaf Image", "224x224 input"],
  ["Conv Layers", "Extract features"],
  ["Gradients", "Backprop to last conv"],
  ["Heatmap", "Weight & average"],
  ["Overlay", "Superimpose on leaf"],
];
gcSteps.forEach((step, i) => {
  const x = 0.7 + i * 1.8;
  s12.addText(step[0], {
    x: x, y: 4.1, w: 1.5, h: 0.35, fontSize: 12, fontFace: "Calibri",
    color: C.moss, bold: true, align: "center", margin: 0,
  });
  s12.addText(step[1], {
    x: x, y: 4.5, w: 1.5, h: 0.3, fontSize: 9, fontFace: "Calibri",
    color: C.lightText, align: "center", margin: 0,
  });
  if (i < 4) {
    s12.addText(">", {
      x: x + 1.45, y: 4.15, w: 0.3, h: 0.3, fontSize: 14,
      color: C.moss, bold: true, align: "center",
    });
  }
});

// =====================================================================
// SLIDE 13 - TECH STACK
// =====================================================================
let s13 = pres.addSlide();
s13.background = { color: C.cream };
addFooterBar(s13);
addSlideNumber(s13, 13, TOTAL);

s13.addText("TECHNOLOGY STACK", {
  x: 0.8, y: 0.3, w: 8.4, h: 0.7, fontSize: 32, fontFace: "Georgia",
  color: C.darkForest, bold: true, margin: 0,
});

const techCategories = [
  {
    title: "Deep Learning", color: C.forest,
    items: ["TensorFlow 2.18", "Keras 3.12", "EfficientNetB0", "Grad-CAM"],
  },
  {
    title: "Data & ML", color: C.blue,
    items: ["NumPy 2.0", "Pandas", "Scikit-learn", "OpenCV 4.10"],
  },
  {
    title: "Web & Backend", color: C.accent,
    items: ["Flask (REST API)", "Streamlit (UI)", "Requests", "Pillow"],
  },
  {
    title: "IoT & Hardware", color: C.gold,
    items: ["ESP32", "DHT22 Sensor", "Soil Moisture", "Arduino IDE"],
  },
  {
    title: "Tools & Infra", color: "8E44AD",
    items: ["Google Colab (T4)", "Python 3.10", "Git / GitHub", "joblib"],
  },
];

techCategories.forEach((cat, i) => {
  const x = 0.3 + i * 1.9;
  // Card
  s13.addShape(pres.shapes.RECTANGLE, {
    x: x, y: 1.2, w: 1.75, h: 3.8, fill: { color: C.white }, shadow: makeShadow(),
  });
  // Header
  s13.addShape(pres.shapes.RECTANGLE, {
    x: x, y: 1.2, w: 1.75, h: 0.45, fill: { color: cat.color },
  });
  s13.addText(cat.title, {
    x: x, y: 1.2, w: 1.75, h: 0.45, fontSize: 11, fontFace: "Calibri",
    color: C.white, bold: true, align: "center", valign: "middle",
  });
  // Items
  cat.items.forEach((item, j) => {
    const yItem = 1.85 + j * 0.7;
    s13.addShape(pres.shapes.RECTANGLE, {
      x: x + 0.1, y: yItem, w: 1.55, h: 0.5, fill: { color: C.lightGreen },
    });
    s13.addText(item, {
      x: x + 0.1, y: yItem, w: 1.55, h: 0.5, fontSize: 10, fontFace: "Calibri",
      color: C.darkText, align: "center", valign: "middle",
    });
  });
});

// =====================================================================
// SLIDE 14 - WEB APPLICATION
// =====================================================================
let s14 = pres.addSlide();
s14.background = { color: C.cream };
addFooterBar(s14);
addSlideNumber(s14, 14, TOTAL);

s14.addText("WEB APPLICATION", {
  x: 0.8, y: 0.3, w: 8.4, h: 0.7, fontSize: 32, fontFace: "Georgia",
  color: C.darkForest, bold: true, margin: 0,
});

s14.addText("Flask Backend + Streamlit Frontend (HTTP Separation)", {
  x: 0.8, y: 0.85, w: 8.4, h: 0.3, fontSize: 12, fontFace: "Calibri",
  color: "636E72", italic: true, margin: 0,
});

// Flask card
s14.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 1.3, w: 4.3, h: 3.7, fill: { color: C.white }, shadow: makeShadow(),
});
s14.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 1.3, w: 4.3, h: 0.4, fill: { color: C.forest },
});
s14.addText("Flask Server (Backend)", {
  x: 0.5, y: 1.3, w: 4.3, h: 0.4, fontSize: 12, fontFace: "Calibri",
  color: C.white, bold: true, align: "center", valign: "middle",
});
s14.addText([
  { text: "REST API Endpoints:", options: { bold: true, fontSize: 12, breakLine: true } },
  { text: "", options: { fontSize: 4, breakLine: true } },
  { text: "GET /", options: { bold: true, fontSize: 11, breakLine: true } },
  { text: "  Health check & model status", options: { fontSize: 10, color: "636E72", breakLine: true } },
  { text: "", options: { fontSize: 4, breakLine: true } },
  { text: "POST /sensor", options: { bold: true, fontSize: 11, breakLine: true } },
  { text: "  Receive ESP32 sensor readings", options: { fontSize: 10, color: "636E72", breakLine: true } },
  { text: "", options: { fontSize: 4, breakLine: true } },
  { text: "GET /latest_sensor", options: { bold: true, fontSize: 11, breakLine: true } },
  { text: "  Return latest sensor values", options: { fontSize: 10, color: "636E72", breakLine: true } },
  { text: "", options: { fontSize: 4, breakLine: true } },
  { text: "POST /predict", options: { bold: true, fontSize: 11, breakLine: true } },
  { text: "  Image + sensor -> full pipeline", options: { fontSize: 10, color: "636E72", breakLine: true } },
  { text: "  Returns: disease, confidence, top-k,", options: { fontSize: 10, color: "636E72", breakLine: true } },
  { text: "  Grad-CAM URL, treatment advice", options: { fontSize: 10, color: "636E72" } },
], {
  x: 0.8, y: 1.8, w: 3.8, h: 3.0, fontFace: "Calibri", color: C.darkText, margin: 0,
});

// Streamlit card
s14.addShape(pres.shapes.RECTANGLE, {
  x: 5.2, y: 1.3, w: 4.3, h: 3.7, fill: { color: C.white }, shadow: makeShadow(),
});
s14.addShape(pres.shapes.RECTANGLE, {
  x: 5.2, y: 1.3, w: 4.3, h: 0.4, fill: { color: C.blue },
});
s14.addText("Streamlit UI (Frontend)", {
  x: 5.2, y: 1.3, w: 4.3, h: 0.4, fontSize: 12, fontFace: "Calibri",
  color: C.white, bold: true, align: "center", valign: "middle",
});
s14.addText([
  { text: "User-Facing Features:", options: { bold: true, fontSize: 12, breakLine: true } },
  { text: "", options: { fontSize: 4, breakLine: true } },
  { text: "Live Sensor Dashboard", options: { bold: true, fontSize: 11, breakLine: true } },
  { text: "  Auto-refreshing temp/humidity/soil card", options: { fontSize: 10, color: "636E72", breakLine: true } },
  { text: "  Color-coded status (Optimal/Caution/Alert)", options: { fontSize: 10, color: "636E72", breakLine: true } },
  { text: "", options: { fontSize: 4, breakLine: true } },
  { text: "Leaf Image Upload", options: { bold: true, fontSize: 11, breakLine: true } },
  { text: "  JPG/PNG upload with preview", options: { fontSize: 10, color: "636E72", breakLine: true } },
  { text: "", options: { fontSize: 4, breakLine: true } },
  { text: "Result Panel", options: { bold: true, fontSize: 11, breakLine: true } },
  { text: "  Disease name + confidence bar", options: { fontSize: 10, color: "636E72", breakLine: true } },
  { text: "  Grad-CAM heatmap visualization", options: { fontSize: 10, color: "636E72", breakLine: true } },
  { text: "  Top-3 bar chart + modality breakdown", options: { fontSize: 10, color: "636E72", breakLine: true } },
  { text: "  Treatment guidance (expand/collapse)", options: { fontSize: 10, color: "636E72" } },
], {
  x: 5.5, y: 1.8, w: 3.8, h: 3.0, fontFace: "Calibri", color: C.darkText, margin: 0,
});

// =====================================================================
// SLIDE 15 - IoT UNIT
// =====================================================================
let s15 = pres.addSlide();
s15.background = { color: C.cream };
addFooterBar(s15);
addSlideNumber(s15, 15, TOTAL);

s15.addText("IoT SENSING UNIT", {
  x: 0.8, y: 0.3, w: 8.4, h: 0.7, fontSize: 32, fontFace: "Georgia",
  color: C.darkForest, bold: true, margin: 0,
});

// Hardware components
const hwItems = [
  { name: "ESP32", desc: "Dual-core MCU with built-in Wi-Fi & Bluetooth. Posts sensor readings to Flask server via HTTP POST every 5 seconds.", color: C.forest },
  { name: "DHT22", desc: "Digital temperature & humidity sensor. Range: -40 to 80C, 0-100% RH. Accuracy: +/-0.5C, +/-2% RH.", color: C.blue },
  { name: "Soil Moisture", desc: "Capacitive soil moisture sensor. Analog output mapped to 0-100%. No corrosion (unlike resistive type).", color: C.accent },
];

hwItems.forEach((hw, i) => {
  const y = 1.2 + i * 1.3;
  s15.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: y, w: 9, h: 1.1, fill: { color: C.white }, shadow: makeShadow(),
  });
  s15.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: y, w: 0.07, h: 1.1, fill: { color: hw.color },
  });
  s15.addText(hw.name, {
    x: 0.8, y: y + 0.1, w: 8.5, h: 0.35, fontSize: 16, fontFace: "Calibri",
    color: C.darkForest, bold: true, margin: 0,
  });
  s15.addText(hw.desc, {
    x: 0.8, y: y + 0.5, w: 8.5, h: 0.45, fontSize: 11, fontFace: "Calibri",
    color: "636E72", margin: 0,
  });
});

// Data flow
s15.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 4.2, w: 9, h: 0.9, fill: { color: C.darkForest },
});
s15.addText("Data Flow:   ESP32  -->  DHT22 + Soil Sensor  -->  Wi-Fi HTTP POST  -->  Flask /sensor  -->  Streamlit Dashboard", {
  x: 0.7, y: 4.2, w: 8.6, h: 0.9, fontSize: 12, fontFace: "Calibri",
  color: C.moss, align: "center", valign: "middle",
});

// =====================================================================
// SLIDE 16 - NOVELTY FEATURES
// =====================================================================
let s16 = pres.addSlide();
s16.background = { color: C.cream };
addFooterBar(s16);
addSlideNumber(s16, 16, TOTAL);

s16.addText("NOVELTY FEATURES", {
  x: 0.8, y: 0.3, w: 8.4, h: 0.7, fontSize: 32, fontFace: "Georgia",
  color: C.darkForest, bold: true, margin: 0,
});

s16.addText("Beyond classification: actionable intelligence for farmers", {
  x: 0.8, y: 0.85, w: 8.4, h: 0.3, fontSize: 12, fontFace: "Calibri",
  color: "636E72", italic: true, margin: 0,
});

// Three novelty cards
const novelties = [
  {
    num: "1", title: "Disease Severity Scoring", color: C.forest,
    points: [
      "Analyze Grad-CAM heatmap coverage",
      "Calculate % of leaf area affected",
      "<10% Mild | 10-40% Moderate | >40% Severe",
      "Tells farmer HOW URGENTLY to act",
    ],
  },
  {
    num: "2", title: "LLM Treatment Advisory", color: C.blue,
    points: [
      "Send prediction + severity + sensor data to Claude API",
      "Get personalized, context-aware treatment",
      "Adapts to current weather conditions",
      "Dynamic advice vs static lookup table",
    ],
  },
  {
    num: "3", title: "Automated Telegram Alerts", color: C.accent,
    points: [
      "Proactive notification via Telegram Bot",
      "Triggered when severity >= Moderate",
      "Sends: disease, Grad-CAM image, treatment",
      "Farmer doesn't need to check the app",
    ],
  },
];

novelties.forEach((n, i) => {
  const x = 0.3 + i * 3.2;
  s16.addShape(pres.shapes.RECTANGLE, {
    x: x, y: 1.3, w: 3.0, h: 3.7, fill: { color: C.white }, shadow: makeShadow(),
  });
  // Header
  s16.addShape(pres.shapes.RECTANGLE, {
    x: x, y: 1.3, w: 3.0, h: 0.5, fill: { color: n.color },
  });
  s16.addText(n.title, {
    x: x, y: 1.3, w: 3.0, h: 0.5, fontSize: 13, fontFace: "Calibri",
    color: C.white, bold: true, align: "center", valign: "middle",
  });
  // Number
  s16.addShape(pres.shapes.OVAL, {
    x: x + 1.15, y: 2.0, w: 0.7, h: 0.7, fill: { color: n.color },
  });
  s16.addText(n.num, {
    x: x + 1.15, y: 2.0, w: 0.7, h: 0.7, fontSize: 24, fontFace: "Georgia",
    color: C.white, bold: true, align: "center", valign: "middle",
  });
  // Points
  const bulletText = n.points.map((p, j) => ({
    text: p,
    options: { bullet: true, fontSize: 10, breakLine: j < n.points.length - 1 },
  }));
  s16.addText(bulletText, {
    x: x + 0.15, y: 2.9, w: 2.7, h: 1.9, fontFace: "Calibri", color: C.darkText, margin: 0,
  });
});

// Pipeline flow at bottom
s16.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 5.05, w: 9, h: 0.25, fill: { color: C.darkForest },
});

// =====================================================================
// SLIDE 17 - CONCLUSION & FUTURE WORK
// =====================================================================
let s17 = pres.addSlide();
s17.background = { color: C.darkForest };

s17.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 0.08, fill: { color: C.moss },
});
s17.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 5.545, w: 10, h: 0.08, fill: { color: C.moss },
});

s17.addText("CONCLUSION & FUTURE WORK", {
  x: 0.8, y: 0.3, w: 8.4, h: 0.7, fontSize: 30, fontFace: "Georgia",
  color: C.white, bold: true, margin: 0,
});

// Key achievements
s17.addText("Key Achievements", {
  x: 0.8, y: 1.1, w: 8.4, h: 0.35, fontSize: 16, fontFace: "Calibri",
  color: C.moss, bold: true, margin: 0,
});
s17.addText([
  { text: "Built end-to-end multimodal crop disease prediction system (Image + IoT + Fusion)", options: { bullet: true, fontSize: 12, breakLine: true } },
  { text: "Image model: 97.75% accuracy using EfficientNetB0 transfer learning", options: { bullet: true, fontSize: 12, breakLine: true } },
  { text: "Fusion model: 98.55% accuracy (+5.39% lift over image-only)", options: { bullet: true, fontSize: 12, breakLine: true } },
  { text: "Explainable AI via custom Grad-CAM implementation", options: { bullet: true, fontSize: 12, breakLine: true } },
  { text: "Complete web platform with live sensor dashboard and real-time prediction", options: { bullet: true, fontSize: 12 } },
], {
  x: 0.8, y: 1.5, w: 8.4, h: 1.6, fontFace: "Calibri", color: C.lightGreen, margin: 0,
});

// Future work
s17.addText("Future Work", {
  x: 0.8, y: 3.2, w: 8.4, h: 0.35, fontSize: 16, fontFace: "Calibri",
  color: C.gold, bold: true, margin: 0,
});
s17.addText([
  { text: "Disease severity scoring from Grad-CAM heatmap analysis", options: { bullet: true, fontSize: 12, breakLine: true } },
  { text: "LLM-powered dynamic treatment advisory (context-aware recommendations)", options: { bullet: true, fontSize: 12, breakLine: true } },
  { text: "Automated Telegram alerts for critical disease detection", options: { bullet: true, fontSize: 12, breakLine: true } },
  { text: "Field deployment with real ESP32 + DHT22 hardware (in progress)", options: { bullet: true, fontSize: 12, breakLine: true } },
  { text: "Expand to more crop species and real-world field images", options: { bullet: true, fontSize: 12 } },
], {
  x: 0.8, y: 3.6, w: 8.4, h: 1.4, fontFace: "Calibri", color: C.lightText, margin: 0,
});

addSlideNumber(s17, 17, TOTAL);

s17.addText("Thank You", {
  x: 3, y: 5.0, w: 4, h: 0.4, fontSize: 18, fontFace: "Georgia",
  color: C.moss, align: "center", italic: true,
});

// =====================================================================
// SAVE
// =====================================================================
const outputPath = process.argv[2] || "E:/Major Project/Final Project/crop-disease-multimodal/presentation/Multimodal_Crop_Disease_Prediction.pptx";
pres.writeFile({ fileName: outputPath }).then(() => {
  console.log("Presentation saved to: " + outputPath);
}).catch(err => {
  console.error("Error:", err);
});
