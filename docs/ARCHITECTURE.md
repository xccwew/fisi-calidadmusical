# Arquitectura Técnica — Calidad Musical (`v2.0`)

Este documento detalla las decisiones de ingeniería, el grafo de procesamiento de audio en tiempo real y la guía para extender los datos del proyecto sin romper ningún módulo interactivo.

---

## 1. Principios de diseño

1. **Zero-Build y longevidad:** HTML5, CSS3 con Custom Properties y JavaScript clásico (`ES5/ES6` compatible sin empaquetadores). Funciona directamente en GitHub Pages, en un servidor estático local o abriendo `index.html` desde el sistema de archivos (`file://`).
2. **Aislamiento de fallos (`Fault Isolation`):** cada subsistema interactivo en `src/js/app.js` se inicializa dentro de un envoltorio `safe(nombre, fn)` con `try/catch` independiente y selectores DOM protegidos contra `null`. Si el navegador bloquea `localStorage` o `Web Audio API`, el cambio de tema, los filtros y la navegación siguen operando al 100%.
3. **Separación estricta entre datos y vista:** todo el contenido técnico vive en `src/data/audio-data.js` (`window.CM_DATA`), permitiendo agregar nuevos formatos, repositorios o términos del glosario sin tocar la lógica de interfaz.

---

## 2. Grafo de procesamiento de audio (`Web Audio API`)

Cuando el usuario activa **«Escuchar prueba A/B»**, `src/js/app.js` construye dinámicamente el siguiente grafo de señal dentro de `AudioContext`:

```mermaid
flowchart LR
    OSC["Osciladores Polifónicos (Acordes Maj7 / m7)"] --> NGAIN["Gain por nota (Envolvente suave)"]
    NOISE["Buffer de Ruido Rosa (Aire espectral y brillo)"] --> LPF
    NGAIN --> LPF["BiquadFilterNode (Lowpass dinámico según formato)"]
    LPF --> MGAIN["Master Gain (Control de volumen + anti-click ramp)"]
    MGAIN --> ANA["AnalyserNode (FFT 1024 bins)"]
    ANA --> OUT["AudioContext.destination (Audífonos / Monitores)"]
    ANA -. "getByteFrequencyData()" .-> CANV["Canvas 2D (60 FPS)"]
```

- **Por qué se combina síntesis armónica + textura de aire:** los códecs con pérdida de bajo bitrate (`MP3 128 kbps`) delatan su recorte principalmente en los armónicos agudos, platillos y reverberaciones. El filtro paso-bajo (`BiquadFilterNode`) ajusta su frecuencia de corte en tiempo real con transiciones exponenciales libres de chasquidos (`setTargetAtTime`).
- **Ahorro de recursos:** al cambiar de pestaña (`visibilitychange`), el motor detiene automáticamente los osciladores y limpia temporizadores.

---

## 3. Analizador espectral (`Canvas 2D`)

- **Escalado de alta densidad (`HiDPI`):** `resizeCanvas()` multiplica las dimensiones lógicas por `window.devicePixelRatio` para mantener trazos y tipografía nítidos en pantallas Retina / 4K.
- **Interpolación logarítmica de frecuencias:** `posToHz()` y `hzToPos()` mapean posiciones normalizadas (`0.0 – 1.0`) sobre tramos logarítmicos (`20 Hz` a `55 kHz`), permitiendo mostrar simultáneamente el corte de `MP3 128` (`16 kHz`), el techo de CD (`22.05 kHz`) y el margen ultrasónico de `WAV Hi-Res 96 kHz` (`48 kHz`).
- **Sincronización con el tema visual:** `readThemeColors()` extrae los tokens CSS calculados (`--canvas-bg`, `--accent`, `--signal`, `--warn`) cada vez que cambia `data-theme`, redibujando el lienzo al instante.

---

## 4. Sistema de temas (`Dark` / `Light`)

- Un micro-script en `<head>` lee `localStorage.getItem("cm_theme")` **antes del primer pintado** para evitar parpadeos (`FOUC`).
- Los tokens oscuros de estudio se definen en `:root, html[data-theme="dark"]`, mientras que el modo claro usa `html[data-theme="light"]` para garantizar especificidad superior y contraste legible en tarjetas, controles y lienzo.

---

## 5. Cómo ampliar el contenido (`src/data/audio-data.js`)

| Colección en `window.CM_DATA` | Qué controla | Campos requeridos |
| :--- | :--- | :--- |
| `AUDIO_FORMATS` | Tarjetas de la sección `01 · Formatos` | `id`, `presetTarget` (debe existir en `ANALYZER_PRESETS`), `name`, `ext`, `type` (`lossy` \| `lossless` \| `pcm` \| `spatial`), `typeLabel`, `bitrateLabel`, `spec`, `fidelityScore`, `useCase`, `desc` |
| `STUDIO_STAGES` | Las 5 etapas de `02 · Cadena del estudio` | `num`, `shortName`, `title`, `desc`, `pro`, `pitfall`, `format`, `impact`, `metric` |
| `AUDIO_REPOS` | Tarjetas de `05 · Repositorios en GitHub` | `name`, `repo`, `url`, `cat`, `platform`, `desc` |
| `ANALYZER_PRESETS` | Botones y lecturas del analizador espectral | `cutoffHz`, `audioLpHz`, `cutoffLabel`, `bitrate`, `loss`, `note` |
| `GLOSSARY_TERMS` | Buscador de `06 · Glosario de audio` | `term`, `cat` (`Compresión` \| `Estudio` \| `Hardware`), `def` |