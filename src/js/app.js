import {
  AUDIO_FORMATS,
  STUDIO_STAGES,
  AUDIO_REPOS,
  ANALYZER_PRESETS,
  GLOSSARY_TERMS
} from "../data/audio-data.js";

/* =========================================================
   1. Theme Management (Dark default + Light toggle)
   ========================================================= */
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  const isDark = theme === "dark";
  themeIcon.textContent = isDark ? "☀️" : "🌙";
  themeLabel.textContent = isDark ? "Modo claro" : "Modo oscuro";
  try {
    localStorage.setItem("cm_theme", theme);
  } catch (_) {
    // Ignore storage restriction in private mode
  }
  drawSpectrum();
}

const savedTheme = (() => {
  try {
    return localStorage.getItem("cm_theme");
  } catch (_) {
    return null;
  }
})();

/* =========================================================
   2. Live Spectrum Cutoff Canvas Visualizer
   ========================================================= */
const canvas = document.getElementById("spectrumCanvas");
const ctx = canvas.getContext("2d");
let currentPresetKey = "flac_cd";
let animPhase = 0;

function updateAnalyzerReadout(key) {
  const p = ANALYZER_PRESETS[key];
  document.getElementById("roCutoff").textContent = p.cutoffLabel;
  document.getElementById("roBitrate").textContent = p.bitrate;
  document.getElementById("roLoss").textContent = p.loss;
  document.getElementById("roNote").textContent = p.note;
}

document.querySelectorAll(".preset-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentPresetKey = btn.dataset.preset;
    updateAnalyzerReadout(currentPresetKey);
  });
});

function drawSpectrum() {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width) return;

  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const w = rect.width;
  const h = rect.height;
  const styles = getComputedStyle(root);
  const bg = styles.getPropertyValue("--canvas-bg").trim();
  const grid = styles.getPropertyValue("--canvas-grid").trim();
  const labelColor = styles.getPropertyValue("--canvas-label").trim();
  const accent = styles.getPropertyValue("--accent").trim();
  const signal = styles.getPropertyValue("--signal").trim();
  const warn = styles.getPropertyValue("--warn").trim();

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const padL = 16;
  const padR = 16;
  const padT = 18;
  const padB = 26;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  ctx.strokeStyle = grid;
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = padT + (plotH / 4) * i;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(w - padR, y);
    ctx.stroke();
  }

  const freqMarks = [
    { label: "60 Hz", pos: 0.04 },
    { label: "1 kHz", pos: 0.28 },
    { label: "10 kHz", pos: 0.56 },
    { label: "16 kHz", pos: 0.69 },
    { label: "20 kHz", pos: 0.78 },
    { label: "48 kHz", pos: 0.96 }
  ];

  ctx.fillStyle = labelColor;
  ctx.font = '11px "Google Sans Code", ui-monospace, monospace';
  ctx.textAlign = "center";
  freqMarks.forEach((m) => {
    const x = padL + plotW * m.pos;
    ctx.beginPath();
    ctx.moveTo(x, padT);
    ctx.lineTo(x, padT + plotH);
    ctx.stroke();
    ctx.fillText(m.label, x, h - 8);
  });

  const preset = ANALYZER_PRESETS[currentPresetKey];
  const cutoffRatioMap = { 16000: 0.69, 19500: 0.765, 22050: 0.815, 48000: 0.965 };
  const cutoffX = padL + plotW * (cutoffRatioMap[preset.cutoffHz] || 0.8);

  const bars = 56;
  const barGap = 2;
  const barW = Math.max(2, (plotW - barGap * (bars - 1)) / bars);

  for (let i = 0; i < bars; i++) {
    const t = i / (bars - 1);
    const x = padL + i * (barW + barGap);
    const baseEnergy = Math.exp(-Math.pow((t - 0.22) * 2.1, 2)) * 0.78 + 0.16;
    const motion = Math.sin(animPhase * 2.2 + i * 0.42) * 0.07 + Math.cos(animPhase * 1.4 - i * 0.23) * 0.05;
    let amp = Math.max(0.05, Math.min(0.95, baseEnergy + motion));

    const barCenter = x + barW / 2;
    let isCut = false;
    if (barCenter > cutoffX) {
      const dist = (barCenter - cutoffX) / (plotW * 0.06);
      amp *= Math.max(0.02, Math.exp(-dist * 2.6));
      isCut = true;
    }

    const bh = amp * plotH;
    const y = padT + plotH - bh;
    ctx.fillStyle = isCut ? warn : barCenter > padL + plotW * 0.78 ? signal : accent;
    ctx.globalAlpha = isCut ? 0.35 : 0.85;
    ctx.fillRect(x, y, barW, bh);
  }
  ctx.globalAlpha = 1;

  ctx.save();
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = currentPresetKey === "mp3_128" ? warn : signal;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cutoffX, padT);
  ctx.lineTo(cutoffX, padT + plotH);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = currentPresetKey === "mp3_128" ? warn : signal;
  ctx.textAlign = cutoffX > w - 85 ? "right" : "left";
  ctx.fillText("Corte " + preset.cutoffLabel, cutoffX > w - 85 ? cutoffX - 6 : cutoffX + 6, padT + 13);
}

function animateSpectrum() {
  animPhase += 0.03;
  drawSpectrum();
  requestAnimationFrame(animateSpectrum);
}

applyTheme(savedTheme === "light" ? "light" : "dark");
themeToggle.addEventListener("click", () => {
  applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
});
updateAnalyzerReadout(currentPresetKey);
animateSpectrum();

/* =========================================================
   3. Formats Grid
   ========================================================= */
const formatGrid = document.getElementById("formatGrid");

function renderFormats(filter = "all") {
  const list = filter === "all" ? AUDIO_FORMATS : AUDIO_FORMATS.filter((f) => f.type === filter);
  formatGrid.innerHTML = list.map((f) => `
    <article class="card">
      <div class="card-top">
        <div>
          <h3 class="card-title">${f.name}</h3>
          <span class="card-sub mono">${f.ext}</span>
        </div>
        <span class="tag tag-${f.type}">${f.typeLabel}</span>
      </div>
      <p class="card-desc">${f.desc}</p>
      <dl class="spec-list">
        <div>
          <dt>Bitrate típico</dt>
          <dd class="mono">${f.bitrateLabel}</dd>
        </div>
        <div>
          <dt>Resolución</dt>
          <dd class="mono">${f.spec}</dd>
        </div>
        <div style="grid-column: 1 / -1;">
          <dt>Uso recomendado</dt>
          <dd>${f.useCase}</dd>
        </div>
      </dl>
      <div>
        <div class="meter-label">
          <span>Fidelidad / eficiencia técnica</span>
          <span class="mono">${f.fidelityScore}%</span>
        </div>
        <div class="meter-track">
          <div class="meter-fill" style="width: ${f.fidelityScore}%;"></div>
        </div>
      </div>
    </article>
  `).join("");
}

document.getElementById("formatFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll("#formatFilters .chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  renderFormats(btn.dataset.filter);
});
renderFormats("all");

/* =========================================================
   4. Studio Pipeline Interactive Stepper
   ========================================================= */
const studioTabs = document.getElementById("studioTabs");
const prevStageBtn = document.getElementById("prevStage");
const nextStageBtn = document.getElementById("nextStage");
let activeStageIdx = 0;

function renderStudioStage(idx) {
  activeStageIdx = idx;
  studioTabs.innerHTML = STUDIO_STAGES.map((s, i) => `
    <button class="stage-tab ${i === idx ? "active" : ""}" data-stage-idx="${i}" type="button" role="tab" aria-selected="${i === idx}">
      <span class="stage-tab-num mono">ETAPA ${s.num}</span>
      <span class="stage-tab-name">${s.shortName}</span>
    </button>
  `).join("");

  const stage = STUDIO_STAGES[idx];
  document.getElementById("stageTitle").textContent = stage.title;
  document.getElementById("stageDesc").textContent = stage.desc;
  document.getElementById("stagePro").textContent = stage.pro;
  document.getElementById("stagePitfall").textContent = stage.pitfall;
  document.getElementById("stageFormat").textContent = stage.format;
  document.getElementById("stageImpact").textContent = stage.impact;
  document.getElementById("stageMetric").textContent = stage.metric;

  prevStageBtn.disabled = idx === 0;
  nextStageBtn.disabled = idx === STUDIO_STAGES.length - 1;
}

studioTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".stage-tab");
  if (!btn) return;
  renderStudioStage(Number(btn.dataset.stageIdx));
});

prevStageBtn.addEventListener("click", () => {
  if (activeStageIdx > 0) renderStudioStage(activeStageIdx - 1);
});

nextStageBtn.addEventListener("click", () => {
  if (activeStageIdx < STUDIO_STAGES.length - 1) renderStudioStage(activeStageIdx + 1);
});

renderStudioStage(0);

/* =========================================================
   5. Signal Chain Diagnostic
   ========================================================= */
const diagSource = document.getElementById("diagSource");
const diagGear = document.getElementById("diagGear");
const diagGoal = document.getElementById("diagGoal");

function updateDiagnostic() {
  const src = diagSource.value;
  const gear = diagGear.value;
  const goal = diagGoal.value;

  const isLosslessSrc = src === "lossless_stream" || src === "local_flac";
  const isWiredOrStudio = gear === "wired" || gear === "studio";
  const isBasicBt = gear === "bt_basic";

  const srcLabelMap = {
    lossy_stream: "Streaming Lossy",
    lossless_stream: "Streaming Lossless",
    local_flac: "FLAC / WAV Local",
    local_mp3: "MP3 Local"
  };
  const gearLabelMap = {
    bt_basic: "Bluetooth SBC/AAC",
    bt_hires: "LDAC / aptX",
    wired: "Cable / DAC USB-C",
    studio: "Monitores / Interfaz"
  };

  const nodeSource = document.getElementById("nodeSource");
  const nodeGear