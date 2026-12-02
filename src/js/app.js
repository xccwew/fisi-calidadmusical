/* =============================================================
   Calidad Musical — src/js/app.js
   Script clásico (sin import/export) y tolerante a fallos:
   - Todo el estado se declara ANTES de usarse (evita errores TDZ).
   - Cada módulo corre aislado en try/catch: si uno falla,
     el resto de la página (tema, filtros, etc.) sigue funcionando.
   - Todas las búsquedas del DOM son null-safe.
   Requiere (opcional) src/data/audio-data.js → window.CM_DATA
   ============================================================= */
(function () {
  "use strict";

  /* ---------- 0. Utilidades ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var on = function (el, ev, fn, opts) { if (el) el.addEventListener(ev, fn, opts || false); };
  var setText = function (id, txt) { var el = $(id); if (el) el.textContent = txt; };

  function safe(name, fn) {
    try { fn(); } catch (err) {
      if (window.console) console.error("[Calidad Musical] Falló el módulo «" + name + "»:", err);
    }
  }

  var storage = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* modo privado / sandbox */ } }
  };

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  var reduceMotion = false;
  try { reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { /* noop */ }

  function scrollToEl(el, block) {
    if (!el) return;
    try { el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: block || "start" }); }
    catch (e) { el.scrollIntoView(); }
  }

  /* ---------- 1. Datos (con respaldo mínimo) ---------- */
  var DATA = window.CM_DATA || null;
  var FALLBACK_PRESETS = {
    mp3_128: { cutoffHz: 16000, audioLpHz: 3200, cutoffLabel: "16.0 kHz", bitrate: "128 kbps", loss: "~90% descartado", note: "MP3 128 kbps recorta agudos cerca de 16 kHz." },
    aac_256: { cutoffHz: 19500, audioLpHz: 9500, cutoffLabel: "19.5 kHz", bitrate: "256 kbps", loss: "~82% descartado", note: "AAC 256 kbps conserva casi todo el espectro audible." },
    flac_cd: { cutoffHz: 22050, audioLpHz: 20000, cutoffLabel: "22.05 kHz", bitrate: "~920 kbps", loss: "0% (Exacto)", note: "FLAC 16-bit / 44.1 kHz: espectro completo sin pérdida." },
    wav_hires: { cutoffHz: 48000, audioLpHz: 22000, cutoffLabel: "48.0 kHz", bitrate: "4,608 kbps", loss: "0% (PCM 24/96)", note: "WAV 24-bit / 96 kHz para producción en estudio." }
  };
  var AUDIO_FORMATS = (DATA && DATA.AUDIO_FORMATS) || [];
  var STUDIO_STAGES = (DATA && DATA.STUDIO_STAGES) || [];
  var AUDIO_REPOS = (DATA && DATA.AUDIO_REPOS) || [];
  var GLOSSARY_TERMS = (DATA && DATA.GLOSSARY_TERMS) || [];
  var ANALYZER_PRESETS = (DATA && DATA.ANALYZER_PRESETS) || FALLBACK_PRESETS;
  var PRESET_NAMES = { mp3_128: "MP3 128", aac_256: "AAC 256", flac_cd: "FLAC CD", wav_hires: "Hi-Res 96k" };

  /* ---------- 2. Estado global (declarado antes de cualquier uso) ---------- */
  var state = {
    theme: "dark",
    colors: { bg: "#101216", grid: "rgba(255,255,255,.06)", label: "#7b8290", accent: "#e0a13a", signal: "#34c38f", warn: "#e06c53", text: "#f2f3f5" },
    preset: "flac_cd",
    // canvas
    canvas: null, ctx: null, cw: 0, ch: 0, dpr: 1, phase: 0, hoverX: null, level: 0,
    // audio
    audioCtx: null, masterGain: null, lpFilter: null, analyser: null, freqData: null,
    isPlaying: false, noiseSrc: null, chordTimer: null, chordIdx: 0, oscs: [], volume: 0.5, abTimer: null,
    // otros
    stageIdx: 0, glossaryCat: "all", repoCat: "all", toastTimer: null
  };

  /* ---------- 3. Toast (mensajes breves) ---------- */
  function showToast(msg) {
    var t = $("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2400);
  }

  /* ---------- 4. Aviso si faltan datos ---------- */
  function initDataCheck() {
    if (DATA) return;
    var warn = document.createElement("p");
    warn.className = "data-warning";
    warn.textContent = "Aviso: no se pudo cargar «src/data/audio-data.js». Revisa que exista con ese nombre exacto. El tema, el analizador y el checklist siguen funcionando.";
    document.body.insertBefore(warn, document.body.firstChild);
  }

  /* ---------- 5. Tema claro / oscuro ---------- */
  function readThemeColors() {
    var cs = getComputedStyle(document.documentElement);
    var get = function (name, fb) { var v = cs.getPropertyValue(name).trim(); return v || fb; };
    state.colors = {
      bg: get("--canvas-bg", state.colors.bg),
      grid: get("--canvas-grid", state.colors.grid),
      label: get("--canvas-label", state.colors.label),
      accent: get("--accent", state.colors.accent),
      signal: get("--signal", state.colors.signal),
      warn: get("--warn", state.colors.warn),
      text: get("--text", state.colors.text)
    };
  }

  function applyTheme(theme, persist) {
    var t = theme === "light" ? "light" : "dark";
    var isDark = t === "dark";
    state.theme = t;
    document.documentElement.setAttribute("data-theme", t);
    if (document.body) document.body.setAttribute("data-theme", t);

    setText("themeIcon", isDark ? "☀️" : "🌙");
    setText("themeLabel", isDark ? "Modo claro" : "Modo oscuro");
    var btn = $("themeToggle");
    if (btn) {
      btn.setAttribute("aria-pressed", String(!isDark));
      btn.setAttribute("title", isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isDark ? "#0c0d0f" : "#f6f5f1");
    if (persist) storage.set("cm_theme", t);

    readThemeColors();
    drawSpectrum();
  }

  function initTheme() {
    var saved = storage.get("cm_theme");
    applyTheme(saved === "light" ? "light" : "dark", false);
    on($("themeToggle"), "click", function () {
      applyTheme(state.theme === "dark" ? "light" : "dark", true);
      showToast(state.theme === "dark" ? "🌙 Modo oscuro activado" : "☀️ Modo claro activado");
    });
  }

  /* ---------- 6. Analizador espectral ---------- */
  // Eje de frecuencias (posición 0–1 ↔ Hz) con interpolación logarítmica
  var FREQ_AXIS = [[0, 20], [0.04, 60], [0.28, 1000], [0.56, 10000], [0.69, 16000], [0.78, 20000], [0.96, 48000], [1, 55000]];
  var FREQ_MARKS = [["60 Hz", 0.04], ["1 kHz", 0.28], ["10 kHz", 0.56], ["16 kHz", 0.69], ["20 kHz", 0.78], ["48 kHz", 0.96]];

  function posToHz(p) {
    p = Math.max(0, Math.min(1, p));
    for (var i = 1; i < FREQ_AXIS.length; i++) {
      var a = FREQ_AXIS[i - 1], b = FREQ_AXIS[i];
      if (p <= b[0]) {
        var t = (p - a[0]) / (b[0] - a[0]);
        return Math.exp(Math.log(a[1]) + (Math.log(b[1]) - Math.log(a[1])) * t);
      }
    }
    return 55000;
  }
  function hzToPos(hz) {
    for (var i = 1; i < FREQ_AXIS.length; i++) {
      var a = FREQ_AXIS[i - 1], b = FREQ_AXIS[i];
      if (hz <= b[1]) {
        var t = (Math.log(hz) - Math.log(a[1])) / (Math.log(b[1]) - Math.log(a[1]));
        return a[0] + (b[0] - a[0]) * Math.max(0, Math.min(1, t));
      }
    }
    return 1;
  }
  function formatHz(hz) { return hz >= 1000 ? (hz / 1000).toFixed(hz >= 10000 ? 1 : 2) + " kHz" : Math.round(hz) + " Hz"; }

  function resizeCanvas() {
    var c = state.canvas;
    if (!c) return;
    var rect = c.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var dpr = window.devicePixelRatio || 1;
    var w = Math.round(rect.width * dpr), h = Math.round(rect.height * dpr);
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    state.cw = rect.width; state.ch = rect.height; state.dpr = dpr;
  }

  function drawSpectrum() {
    var ctx = state.ctx;
    if (!ctx) return;
    if (!state.cw) resizeCanvas();
    if (!state.cw) return;

    var w = state.cw, h = state.ch, col = state.colors;
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    ctx.fillStyle = col.bg;
    ctx.fillRect(0, 0, w, h);

    var padL = 16, padR = 16, padT = 18, padB = 26;
    var plotW = w - padL - padR, plotH = h - padT - padB;

    ctx.strokeStyle = col.grid;
    ctx.lineWidth = 1;
    for (var g = 0; g <= 4; g++) {
      var gy = padT + (plotH / 4) * g;
      ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(w - padR, gy); ctx.stroke();
    }
    ctx.fillStyle = col.label;
    ctx.font = '11px "Google Sans Code", ui-monospace, monospace';
    ctx.textAlign = "center";
    FREQ_MARKS.forEach(function (m) {
      var mx = padL + plotW * m[1];
      ctx.beginPath(); ctx.moveTo(mx, padT); ctx.lineTo(mx, padT + plotH); ctx.stroke();
      ctx.fillText(m[0], mx, h - 8);
    });

    var preset = ANALYZER_PRESETS[state.preset] || FALLBACK_PRESETS.flac_cd;
    var cutoffX = padL + plotW * hzToPos(preset.cutoffHz);
    var isLossy = state.preset === "mp3_128" || state.preset === "aac_256";

    // Nivel real de la señal (si suena) para que las barras reaccionen
    if (state.isPlaying && state.analyser && state.freqData) {
      state.analyser.getByteFrequencyData(state.freqData);
      var sum = 0, n = Math.min(200, state.freqData.length);
      for (var k = 0; k < n; k++) sum += state.freqData[k];
      var lvl = sum / (n * 255);
      state.level = state.level * 0.8 + lvl * 0.2;
    } else {
      state.level *= 0.92;
    }

    var bars = 56, gap = 2;
    var barW = Math.max(2, (plotW - gap * (bars - 1)) / bars);
    for (var i = 0; i < bars; i++) {
      var t = i / (bars - 1);
      var x = padL + i * (barW + gap);
      var base = Math.exp(-Math.pow((t - 0.22) * 2.1, 2)) * 0.78 + 0.16;
      var motion = Math.sin(state.phase * 2.2 + i * 0.42) * 0.07 + Math.cos(state.phase * 1.4 - i * 0.23) * 0.05;
      var amp = base + motion;
      if (state.isPlaying) amp = amp * (0.55 + Math.min(1.1, state.level * 3.2)) + Math.sin(state.phase * 6 + i) * 0.03;
      amp = Math.max(0.05, Math.min(0.97, amp));

      var center = x + barW / 2, isCut = center > cutoffX;
      if (isCut) amp *= Math.max(0.02, Math.exp(-((center - cutoffX) / (plotW * 0.06)) * 2.6));

      var bh = amp * plotH;
      ctx.fillStyle = isCut ? col.warn : (center > padL + plotW * 0.78 ? col.signal : col.accent);
      ctx.globalAlpha = isCut ? 0.35 : 0.88;
      ctx.fillRect(x, padT + plotH - bh, barW, bh);
    }
    ctx.globalAlpha = 1;

    // Línea de corte
    var cutColor = isLossy ? col.warn : col.signal;
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = cutColor; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(cutoffX, padT); ctx.lineTo(cutoffX, padT + plotH); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = cutColor;
    var nearRight = cutoffX > w - 90;
    ctx.textAlign = nearRight ? "right" : "left";
    ctx.fillText("Corte " + preset.cutoffLabel, nearRight ? cutoffX - 6 : cutoffX + 6, padT + 13);

    // Medidor al pasar el cursor
    if (state.hoverX !== null && state.hoverX >= padL && state.hoverX <= w - padR) {
      var hx = state.hoverX;
      var hz = posToHz((hx - padL) / plotW);
      var removed = hx > cutoffX;
      var audible = hz <= 20000;
      var label = formatHz(hz) + (removed ? " · eliminado por " + (PRESET_NAMES[state.preset] || "el códec") : audible ? " · se conserva" : " · ultrasónico (se conserva)");
      ctx.strokeStyle = col.text; ctx.globalAlpha = 0.55; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(hx, padT); ctx.lineTo(hx, padT + plotH); ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.font = '600 11px "Google Sans Code", ui-monospace, monospace';
      var tw = ctx.measureText(label).width + 12;
      var bx = Math.min(Math.max(hx - tw / 2, 4), w - tw - 4), by = padT + plotH - 26;
      ctx.fillStyle = col.bg; ctx.globalAlpha = 0.92; ctx.fillRect(bx, by, tw, 20); ctx.globalAlpha = 1;
      ctx.strokeStyle = removed ? col.warn : col.signal; ctx.strokeRect(bx + 0.5, by + 0.5, tw - 1, 19);
      ctx.fillStyle = removed ? col.warn : col.signal; ctx.textAlign = "left";
      ctx.fillText(label, bx + 6, by + 14);
    }
  }

  function animate() {
    state.phase += 0.03;
    drawSpectrum();
    window.requestAnimationFrame(animate);
  }

  function selectPreset(key, opts) {
    opts = opts || {};
    if (!ANALYZER_PRESETS[key]) return;
    state.preset = key;
    $$(".preset-btn").forEach(function (b) {
      var active = b.getAttribute("data-preset") === key;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
      b.setAttribute("tabindex", active ? "0" : "-1");
    });
    var p = ANALYZER_PRESETS[key];
    setText("roCutoff", p.cutoffLabel);
    setText("roBitrate", p.bitrate);
    setText("roLoss", p.loss);
    setText("roNote", p.note);
    if (state.isPlaying && state.lpFilter && state.audioCtx) {
      state.lpFilter.frequency.setTargetAtTime(p.audioLpHz, state.audioCtx.currentTime, 0.08);
    }
    if (opts.scroll) scrollToEl($("analyzerPanel"), "center");
    if (opts.toast) showToast("Analizador: " + (PRESET_NAMES[key] || key) + " · corte en " + p.cutoffLabel);
    drawSpectrum();
  }

  function initAnalyzer() {
    state.canvas = $("spectrumCanvas");
    state.ctx = state.canvas && state.canvas.getContext ? state.canvas.getContext("2d") : null;
    resizeCanvas();
    readThemeColors();

    var tabs = $$(".preset-btn");
    tabs.forEach(function (btn) {
      btn.setAttribute("role", "tab");
      on(btn, "click", function () { selectPreset(btn.getAttribute("data-preset")); });
      on(btn, "keydown", function (e) {
        var idx = tabs.indexOf(btn), next = null;
        if (e.key === "ArrowRight") next = tabs[(idx + 1) % tabs.length];
        if (e.key === "ArrowLeft") next = tabs[(idx - 1 + tabs.length) % tabs.length];
        if (next) { e.preventDefault(); next.focus(); selectPreset(next.getAttribute("data-preset")); }
      });
    });

    var c = state.canvas;
    on(c, "pointermove", function (e) {
      var r = c.getBoundingClientRect();
      state.hoverX = e.clientX - r.left;
      var hint = $("canvasHint"); if (hint) hint.style.opacity = "0";
    });
    on(c, "pointerleave", function () {
      state.hoverX = null;
      var hint = $("canvasHint"); if (hint) hint.style.opacity = "1";
    });

    on(window, "resize", function () { resizeCanvas(); drawSpectrum(); });
    selectPreset(state.preset);
    if (state.ctx) animate();
  }

  /* ---------- 7. Prueba auditiva A/B (Web Audio API) ---------- */
  function ensureAudioGraph() {
    if (state.audioCtx) return true;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    var ac = new AC();
    state.audioCtx = ac;
    state.masterGain = ac.createGain();
    state.masterGain.gain.value = 0.0001;
    state.lpFilter = ac.createBiquadFilter();
    state.lpFilter.type = "lowpass";
    state.lpFilter.Q.value = 0.7;
    state.analyser = ac.createAnalyser();
    state.analyser.fftSize = 1024;
    state.analyser.smoothingTimeConstant = 0.82;
    state.freqData = new Uint8Array(state.analyser.frequencyBinCount);
    state.lpFilter.connect(state.masterGain);
    state.masterGain.connect(state.analyser);
    state.analyser.connect(ac.destination);
    return true;
  }

  var CHORDS = [
    [220, 277.18, 329.63, 415.3, 659.25],
    [196, 246.94, 293.66, 369.99, 587.33],
    [174.61, 220, 261.63, 329.63, 523.25],
    [164.81, 207.65, 246.94, 329.63, 493.88]
  ];

  function triggerChord() {
    if (!state.isPlaying || !state.audioCtx) return;
    var ac = state.audioCtx, now = ac.currentTime;
    var notes = CHORDS[state.chordIdx++ % CHORDS.length];
    state.oscs = state.oscs.filter(function (o) { return o._end > now; });
    notes.forEach(function (freq, idx) {
      var osc = ac.createOscillator(), g = ac.createGain();
      osc.type = idx % 2 === 0 ? "sawtooth" : "triangle";
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.08 / notes.length, now + 0.18);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 2.3);
      osc.connect(g); g.connect(state.lpFilter);
      osc.start(now); osc.stop(now + 2.35);
      osc._end = now + 2.35;
      state.oscs.push(osc);
    });
  }

  function makeNoise(ac) {
    var size = ac.sampleRate * 2, buf = ac.createBuffer(1, size, ac.sampleRate), out = buf.getChannelData(0);
    var b0 = 0, b1 = 0, b2 = 0;
    for (var i = 0; i < size; i++) {
      var white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      out[i] = (b0 + b1 + b2 + white * 0.1848) * 0.035;
    }
    var src = ac.createBufferSource();
    src.buffer = buf; src.loop = true;
    return src;
  }

  function updateAudioButton() {
    var btn = $("audioToggleBtn");
    if (btn) { btn.classList.toggle("playing", state.isPlaying); btn.setAttribute("aria-pressed", String(state.isPlaying)); }
    setText("audioToggleIcon", state.isPlaying ? "■" : "▶");
    setText("audioToggleText", state.isPlaying ? "Detener prueba" : "Escuchar prueba A/B");
  }

  function startAudio() {
    if (state.isPlaying) return;
    if (!ensureAudioGraph()) { showToast("Tu navegador no soporta Web Audio API."); return; }
    var ac = state.audioCtx;
    if (ac.state === "suspended" && ac.resume) { ac.resume().catch(function () { /* noop */ }); }

    var p = ANALYZER_PRESETS[state.preset] || FALLBACK_PRESETS.flac_cd;
    state.lpFilter.frequency.setValueAtTime(p.audioLpHz, ac.currentTime);
    state.masterGain.gain.cancelScheduledValues(ac.currentTime);
    state.masterGain.gain.setValueAtTime(0.0001, ac.currentTime);
    state.masterGain.gain.exponentialRampToValueAtTime(Math.max(0.0001, 0.32 * state.volume), ac.currentTime + 0.35);

    state.noiseSrc = makeNoise(ac);
    state.noiseSrc.connect(state.lpFilter);
    state.noiseSrc.start();

    state.isPlaying = true;
    triggerChord();
    state.chordTimer = setInterval(triggerChord, 2400);
    updateAudioButton();
    showToast("▶ Sonando · cambia entre MP3 128 y FLAC CD (efecto exagerado a propósito)");
  }

  function stopAudio() {
    if (!state.isPlaying) return;
    state.isPlaying = false;
    clearInterval(state.chordTimer);
    var ac = state.audioCtx, noise = state.noiseSrc, oscs = state.oscs.slice();
    state.noiseSrc = null; state.oscs = [];
    if (ac && state.masterGain) {
      try { state.masterGain.gain.cancelScheduledValues(ac.currentTime); state.masterGain.gain.setTargetAtTime(0.0001, ac.currentTime, 0.06); } catch (e) { /* noop */ }
    }
    setTimeout(function () {
      try { if (noise) noise.stop(); } catch (e) { /* noop */ }
      oscs.forEach(function (o) { try { o.stop(); } catch (e) { /* noop */ } });
    }, 250);
    setAutoAB(false);
    updateAudioButton();
  }

  function setAutoAB(enabled) {
    var box = $("autoAB");
    if (box) box.checked = enabled;
    clearInterval(state.abTimer);
    state.abTimer = null;
    if (!enabled) return;
    if (!state.isPlaying) startAudio();
    var flip = function () {
      var next = state.preset === "mp3_128" ? "flac_cd" : "mp3_128";
      selectPreset(next);
      showToast(next === "mp3_128" ? "A · MP3 128 kbps (sin brillo)" : "B · FLAC CD (espectro completo)");
    };
    flip();
    state.abTimer = setInterval(flip, 3000);
  }

  function initAudio() {
    on($("audioToggleBtn"), "click", function () { if (state.isPlaying) stopAudio(); else startAudio(); });
    var vol = $("volumeSlider");
    if (vol) {
      state.volume = Number(vol.value) / 100;
      on(vol, "input", function () {
        state.volume = Number(vol.value) / 100;
        if (state.isPlaying && state.masterGain && state.audioCtx) {
          state.masterGain.gain.setTargetAtTime(Math.max(0.0001, 0.32 * state.volume), state.audioCtx.currentTime, 0.05);
        }
      });
    }
    on($("autoAB"), "change", function (e) { setAutoAB(e.target.checked); });
    on(document, "visibilitychange", function () { if (document.hidden) stopAudio(); });
  }

  /* ---------- 8. Formatos ---------- */
  function renderFormats(filter) {
    var grid = $("formatGrid");
    if (!grid) return;
    var list = filter === "all" ? AUDIO_FORMATS : AUDIO_FORMATS.filter(function (f) { return f.type === filter; });
    grid.innerHTML = list.map(function (f) {
      return '<article class="card">' +
        '<div class="card-top"><div><h3 class="card-title">' + f.name + '</h3><span class="card-sub mono">' + f.ext + '</span></div>' +
        '<span class="tag tag-' + f.type + '">' + f.typeLabel + '</span></div>' +
        '<p class="card-desc">' + f.desc + '</p>' +
        '<dl class="spec-list"><div><dt>Bitrate típico</dt><dd class="mono">' + f.bitrateLabel + '</dd></div>' +
        '<div><dt>Resolución</dt><dd class="mono">' + f.spec + '</dd></div>' +
        '<div style="grid-column: 1 / -1;"><dt>Uso recomendado</dt><dd>' + f.useCase + '</dd></div></dl>' +
        '<div><div class="meter-label"><span>Fidelidad / eficiencia técnica</span><span class="mono">' + f.fidelityScore + '%</span></div>' +
        '<div class="meter-track"><div class="meter-fill" style="width: ' + f.fidelityScore + '%;"></div></div></div>' +
        '<button class="card-action mono" data-test-preset="' + f.presetTarget + '" data-format-name="' + f.name + '" type="button">Simular espectro en analizador ↑</button>' +
        '</article>';
    }).join("");
  }

  function initFormats() {
    on($("formatGrid"), "click", function (e) {
      var btn = e.target.closest("[data-test-preset]");
      if (!btn) return;
      selectPreset(btn.getAttribute("data-test-preset"), { scroll: true });
      showToast(btn.getAttribute("data-format-name") + " → analizador listo. Pulsa ▶ para escucharlo.");
    });
    initChipGroup("formatFilters", "data-filter", renderFormats);
    renderFormats("all");
  }

  /* Grupo de chips reutilizable */
  function initChipGroup(groupId, attr, onSelect) {
    var group = $(groupId);
    if (!group) return;
    var chips = $$(".chip", group);
    chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.classList.contains("active"))); });
    on(group, "click", function (e) {
      var btn = e.target.closest(".chip");
      if (!btn || !group.contains(btn)) return;
      setActiveChip(groupId, attr, btn.getAttribute(attr));
      onSelect(btn.getAttribute(attr));
    });
  }
  function setActiveChip(groupId, attr, value) {
    $$("#" + groupId + " .chip").forEach(function (c) {
      var active = c.getAttribute(attr) === value;
      c.classList.toggle("active", active);
      c.setAttribute("aria-pressed", String(active));
    });
  }

  /* ---------- 9. Cadena del estudio (5 etapas) ---------- */
  function renderStage(idx, focusTab) {
    if (!STUDIO_STAGES.length) return;
    idx = Math.max(0, Math.min(STUDIO_STAGES.length - 1, idx));
    state.stageIdx = idx;
    var s = STUDIO_STAGES[idx];
    $$(".stage-tab").forEach(function (tab, i) {
      var active = i === idx;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.setAttribute("tabindex", active ? "0" : "-1");
      if (active && focusTab) tab.focus();
    });
    setText("stageTitle", s.title);
    setText("stageDesc", s.desc);
    setText("stagePro", s.pro);
    setText("stagePitfall", s.pitfall);
    setText("stageFormat", s.format);
    setText("stageImpact", s.impact);
    setText("stageMetric", s.metric);
    var prev = $("prevStage"), next = $("nextStage");
    if (prev) prev.disabled = idx === 0;
    if (next) next.disabled = idx === STUDIO_STAGES.length - 1;
  }

  function initStudio() {
    var tabs = $("studioTabs");
    if (!tabs || !STUDIO_STAGES.length) return;
    tabs.innerHTML = STUDIO_STAGES.map(function (s, i) {
      return '<button class="stage-tab" data-stage-idx="' + i + '" type="button" role="tab" aria-selected="false">' +
        '<span class="stage-tab-num mono">ETAPA ' + s.num + '</span><span class="stage-tab-name">' + s.shortName + '</span></button>';
    }).join("");
    on(tabs, "click", function (e) {
      var btn = e.target.closest(".stage-tab");
      if (btn) renderStage(Number(btn.getAttribute("data-stage-idx")));
    });
    on(tabs, "keydown", function (e) {
      var map = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      if (e.key === "Home") { e.preventDefault(); renderStage(0, true); }
      else if (e.key === "End") { e.preventDefault(); renderStage(STUDIO_STAGES.length - 1, true); }
      else if (map[e.key]) { e.preventDefault(); renderStage((state.stageIdx + map[e.key] + STUDIO_STAGES.length) % STUDIO_STAGES.length, true); }
    });
    on($("prevStage"), "click", function () { renderStage(state.stageIdx - 1); });
    on($("nextStage"), "click", function () { renderStage(state.stageIdx + 1); });
    renderStage(0);
  }

  /* ---------- 10. Diagnóstico de la cadena de escucha ---------- */
  function updateDiagnostic() {
    var srcEl = $("diagSource"), gearEl = $("diagGear"), goalEl = $("diagGoal");
    if (!srcEl || !gearEl || !goalEl) return;
    var src = srcEl.value, gear = gearEl.value, goal = goalEl.value;

    var isLosslessSrc = src === "lossless_stream" || src === "local_flac";
    var isWiredOrStudio = gear === "wired" || gear === "studio";
    var isBasicBt = gear === "bt_basic";

    var srcLabel = { lossy_stream: "Streaming Lossy", lossless_stream: "Streaming Lossless", local_flac: "FLAC / WAV Local", local_mp3: "MP3 Local" };
    var gearLabel = { bt_basic: "Bluetooth SBC/AAC", bt_hires: "LDAC / aptX", wired: "Cable / DAC USB-C", studio: "Monitores / Interfaz" };

    setText("nodeSourceVal", srcLabel[src] || src);
    setText("nodeGearVal", gearLabel[gear] || gear);
    var nS = $("nodeSource"), nG = $("nodeGear");
    if (nS) nS.className = "chain-node " + (isLosslessSrc ? "ok" : "warn");
    if (nG) nG.className = "chain-node " + (isBasicBt ? "warn" : "ok");

    var r;
    if (goal === "spatial") {
      r = { val: isWiredOrStudio ? "Atmos / Binaural listo" : "Limitado por códec", cls: isWiredOrStudio ? "ok" : "warn",
        title: "Enfoque espacial: Dolby AC-4 / Atmos",
        text: "Para música y cine en 3D prioriza plataformas con mezclas nativas en Dolby Atmos (E-AC-3 / AC-4) y evita activar doble virtualización.",
        fmt: "Dolby AC-4 / E-AC-3 Atmos", tweak: "Evitar doble EQ / virtualización", repo: "Ver DSPs (EasyEffects / FxSound)", cat: "Ecualización", preset: "aac_256" };
    } else if (goal === "free") {
      r = { val: "Mejora inmediata gratis", cls: "ok", title: "Plan de mejora real a costo $0",
        text: "Antes de gastar en hardware, el salto más grande que notarás hoy es calibrar la respuesta de tus audífonos con perfiles medidos de AutoEq.",
        fmt: isLosslessSrc ? "Mantén FLAC / ALAC" : "AAC / Opus 256–320 kbps", tweak: "Aplicar perfil paramétrico AutoEq", repo: "Filtrar Ecualización (AutoEq)", cat: "Ecualización", preset: isLosslessSrc ? "flac_cd" : "aac_256" };
    } else if (goal === "mobile") {
      r = { val: "Eficiencia óptima", cls: "ok", title: "Equilibrio ideal para datos y batería",
        text: "En movilidad con ruido exterior, AAC 256 kbps u Opus 192 kbps son prácticamente indistinguibles del CD y consumen ~75% menos datos que FLAC.",
        fmt: "Opus 192 / AAC 256 kbps", tweak: "Sincronizar playlists por Wi-Fi", repo: "Ver Servidor Personal (Navidrome)", cat: "Servidor personal", preset: "aac_256" };
    } else if (isLosslessSrc && isBasicBt) {
      r = { val: "Recomprimido a Lossy", cls: "warn", title: "Cuello de botella detectado: tu Bluetooth estándar",
        text: "Tu fuente entrega audio sin pérdida, pero Bluetooth SBC/AAC lo vuelve a comprimir antes de llegar a tus audífonos. Usa cable/DAC USB-C para escuchar el FLAC real.",
        fmt: "AAC 256 kbps (o FLAC + cable)", tweak: "Usar cable o dongle DAC USB-C", repo: "Calibrar con AutoEq", cat: "Ecualización", preset: "aac_256" };
    } else if (!isLosslessSrc && isWiredOrStudio) {
      r = { val: "Limitado por la fuente", cls: "warn", title: "Cuello de botella detectado: tu fuente comprimida",
        text: "Tu equipo tiene resolución de sobra, pero la fuente está comprimida con pérdida. Probar FLAC 16-bit/44.1 kHz aprovechará tu hardware.",
        fmt: "FLAC 16-bit / 44.1 kHz", tweak: "Auditar archivos locales con Spek", repo: "Ver Estudio y Análisis (Spek)", cat: "Estudio y Análisis", preset: "mp3_128" };
    } else if (isLosslessSrc && isWiredOrStudio) {
      r = { val: "Bit-Exacto (Óptimo)", cls: "ok", title: "Cadena limpia y sin cuellos de botella",
        text: "Tu cadena ya aprovecha el 100% del audio sin pérdida. Activa salida exclusiva (WASAPI/ASIO/CoreAudio) para evitar remuestreos del sistema.",
        fmt: "FLAC 16/44.1 o 24/96", tweak: "Activar salida exclusiva WASAPI/ASIO", repo: "Ver Reproductores Hi-Res", cat: "Reproductores", preset: "flac_cd" };
    } else {
      r = { val: isLosslessSrc ? "Casi Lossless (LDAC)" : "Lossy equilibrado", cls: isLosslessSrc ? "ok" : "warn",
        title: isLosslessSrc ? "Buen equilibrio inalámbrico de alta tasa" : "Margen de mejora en fuente y calibración",
        text: isLosslessSrc
          ? "LDAC/aptX aprovecha mucho mejor tus fuentes lossless que el Bluetooth básico. Prioriza modo calidad (990 kbps) cuando haya buena señal."
          : "Tu equipo admite códecs inalámbricos avanzados; subir la fuente a FLAC junto a un perfil AutoEq te dará una escena más limpia.",
        fmt: isLosslessSrc ? "FLAC 16-bit / 44.1 kHz" : "FLAC / AAC 256+ kbps", tweak: "Forzar LDAC alta calidad + AutoEq", repo: "Filtrar Ecualización (AutoEq)", cat: "Ecualización", preset: isLosslessSrc ? "flac_cd" : "aac_256" };
    }

    var nR = $("nodeResult");
    if (nR) nR.className = "chain-node " + r.cls;
    setText("nodeResultVal", r.val);
    setText("diagTitle", r.title);
    setText("diagText", r.text);
    setText("recFormat", r.fmt);
    setText("recTweak", r.tweak);
    var rec = $("recRepo");
    if (rec) rec.innerHTML = '<a href="#repositorios" data-jump-repo="' + escapeHtml(r.cat) + '">' + escapeHtml(r.repo) + ' ↓</a>';
  }

  function initDiagnostic() {
    ["diagSource", "diagGear", "diagGoal"].forEach(function (id) {
      on($(id), "change", function () {
        updateDiagnostic();
        var nR = $("nodeResult");
        if (nR && nR.animate && !reduceMotion) nR.animate([{ transform: "scale(0.97)" }, { transform: "scale(1)" }], { duration: 220 });
      });
    });
    on($("recRepo"), "click", function (e) {
      var link = e.target.closest("[data-jump-repo]");
      if (!link) return;
      e.preventDefault();
      var cat = link.getAttribute("data-jump-repo");
      setActiveChip("repoFilters", "data-repo-cat", cat);
      renderRepos(cat);
      scrollToEl($("repositorios"));
      showToast("Repositorios filtrados: " + cat);
    });
    updateDiagnostic();
  }

  /* ---------- 11. Checklist Hi-Fi (guardado en localStorage) ---------- */
  function updateChecklist(save) {
    var list = $("interactiveChecklist");
    if (!list) return;
    var boxes = $$('input[type="checkbox"]', list), done = 0, saved = {};
    boxes.forEach(function (b) {
      if (b.checked) done++;
      var item = b.closest(".check-item");
      if (item) item.classList.toggle("checked", b.checked);
      saved[b.id] = b.checked;
    });
    var total = boxes.length || 1;
    setText("checkScore", done + " / " + boxes.length + " verificados");
    var bar = $("checkBar");
    if (bar) bar.style.width = Math.round((done / total) * 100) + "%";
    setText("checkMsg", done === 0 ? "Marca lo que ya aplicas en tu equipo."
      : done === boxes.length ? "¡Cadena Hi-Fi completa! 🎧"
      : "Vas bien: te falta" + (boxes.length - done === 1 ? " 1 punto." : "n " + (boxes.length - done) + " puntos."));
    if (save) storage.set("cm_checklist", JSON.stringify(saved));
  }

  function initChecklist() {
    var list = $("interactiveChecklist");
    if (!list) return;
    try {
      var saved = JSON.parse(storage.get("cm_checklist") || "{}");
      Object.keys(saved).forEach(function (id) { var el = $(id); if (el) el.checked = Boolean(saved[id]); });
    } catch (e) { /* noop */ }
    on(list, "change", function () { updateChecklist(true); });
    // Clic en cualquier parte de la fila (no solo en el texto)
    on(list, "click", function (e) {
      if (e.target.closest("input, label, a")) return;
      var item = e.target.closest(".check-item");
      var box = item && item.querySelector('input[type="checkbox"]');
      if (box) { box.checked = !box.checked; updateChecklist(true); }
    });
    on($("checkReset"), "click", function () {
      $$('input[type="checkbox"]', list).forEach(function (b) { b.checked = false; });
      updateChecklist(true);
      showToast("Checklist reiniciado");
    });
    updateChecklist(false);
  }

  /* ---------- 12. Repositorios de GitHub ---------- */
  function renderRepos(cat) {
    state.repoCat = cat || "all";
    var grid = $("repoGrid");
    if (!grid) return;
    var list = state.repoCat === "all" ? AUDIO_REPOS : AUDIO_REPOS.filter(function (r) { return r.cat === state.repoCat; });
    grid.innerHTML = list.map(function (r) {
      return '<article class="card"><div class="card-top"><div><h3 class="card-title">' + r.name + '</h3>' +
        '<span class="card-sub mono">' + r.repo + '</span></div><span class="tag tag-neutral">' + r.cat + '</span></div>' +
        '<p class="card-desc">' + r.desc + '</p><div class="repo-meta"><span class="card-sub">' + r.platform + '</span>' +
        '<a class="repo-link mono" href="' + r.url + '" target="_blank" rel="noopener noreferrer">Ver en GitHub ↗</a></div></article>';
    }).join("");
    setText("repoCount", "Mostrando " + list.length + " de " + AUDIO_REPOS.length + " repositorios");
  }

  function initRepos() {
    initChipGroup("repoFilters", "data-repo-cat", renderRepos);
    renderRepos("all");
  }

  /* ---------- 13. Glosario con búsqueda ---------- */
  function highlight(text, q) {
    var safeText = escapeHtml(text);
    if (!q) return safeText;
    var re = new RegExp("(" + escapeHtml(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
    return safeText.replace(re, "<mark>$1</mark>");
  }

  function renderGlossary() {
    var grid = $("glossaryGrid"), input = $("glossarySearch");
    if (!grid) return;
    var raw = input ? input.value : "";
    var q = raw.trim().toLowerCase();
    var clear = $("glossaryClear");
    if (clear) clear.classList.toggle("visible", raw.length > 0);

    var list = GLOSSARY_TERMS.filter(function (it) {
      var okCat = state.glossaryCat === "all" || it.cat === state.glossaryCat;
      var okQ = !q || it.term.toLowerCase().indexOf(q) > -1 || it.def.toLowerCase().indexOf(q) > -1;
      return okCat && okQ;
    });
    setText("glossaryCount", list.length + " de " + GLOSSARY_TERMS.length + " términos");

    if (!list.length) {
      grid.innerHTML = '<div class="empty-state">No encontramos términos que coincidan con "' + escapeHtml(raw) + '".</div>';
      return;
    }
    var hq = raw.trim();
    grid.innerHTML = list.map(function (it) {
      return '<article class="glossary-item"><div class="glossary-head"><h3>' + highlight(it.term, hq) + '</h3>' +
        '<span class="glossary-cat">' + escapeHtml(it.cat) + '</span></div><p>' + highlight(it.def, hq) + '</p></article>';
    }).join("");
  }

  function initGlossary() {
    var input = $("glossarySearch");
    on(input, "input", renderGlossary);
    on(input, "keydown", function (e) { if (e.key === "Escape") { input.value = ""; renderGlossary(); } });
    on($("glossaryClear"), "click", function () { if (input) { input.value = ""; input.focus(); } renderGlossary(); });
    initChipGroup("glossaryFilters", "data-cat", function (cat) { state.glossaryCat = cat; renderGlossary(); });
    // Atajo: tecla "/" enfoca la búsqueda
    on(document, "keydown", function (e) {
      if (e.key !== "/" || !input) return;
      var tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      e.preventDefault();
      scrollToEl($("glosario"));
      input.focus({ preventScroll: true });
    });
    renderGlossary();
  }

  /* ---------- 14. Navegación activa + volver arriba ---------- */
  function initNav() {
    var anchors = $$("#desktopNav a, #mobileNav a");
    var ids = [];
    anchors.forEach(function (a) { var h = a.getAttribute("href"); if (h && h.charAt(0) === "#" && ids.indexOf(h) < 0) ids.push(h); });
    var sections = ids.map(function (h) { return document.querySelector(h); }).filter(Boolean);
    var toTop = $("toTop"), ticking = false;

    function update() {
      ticking = false;
      var y = window.scrollY + 140, current = "";
      sections.forEach(function (sec) { if (sec.offsetTop <= y) current = "#" + sec.id; });
      anchors.forEach(function (a) {
        var active = a.getAttribute("href") === current;
        a.classList.toggle("active", active);
        if (active) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
      if (toTop) toTop.classList.toggle("show", window.scrollY > 700);
    }
    on(window, "scroll", function () { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } }, { passive: true });
    on(toTop, "click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });
    update();
  }

  /* ---------- 15. Arranque ---------- */
  function init() {
    safe("aviso de datos", initDataCheck);
    safe("analizador", initAnalyzer);   // prepara el canvas antes de aplicar el tema
    safe("tema", initTheme);
    safe("audio", initAudio);
    safe("formatos", initFormats);
    safe("cadena de estudio", initStudio);
    safe("repositorios", initRepos);
    safe("diagnóstico", initDiagnostic);
    safe("checklist", initChecklist);
    safe("glosario", initGlossary);
    safe("navegación", initNav);
    document.documentElement.setAttribute("data-app", "ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();