<div align="center">

<img src="./assets/img/banner.svg" alt="Calidad Musical — Guía Técnica e Interactiva de Audio Hi-Fi" width="100%" />

<br />

**Un solo lugar. Cualquier formato. Escucha y entiende la calidad real de tu música.**

[![Sitio en Vivo](https://img.shields.io/badge/Demo_en_Vivo-GitHub_Pages-e0a13a?style=flat-square&logo=github)](https://xccwew.github.io/fisi-calidadmusical/)
[![Versión](https://img.shields.io/badge/Versión-v2.0.0-34c38f?style=flat-square)](https://github.com/xccwew/fisi-calidadmusical/releases)
[![Tecnología](https://img.shields.io/badge/Stack-HTML5_·_CSS3_·_Vanilla_JS-38bdf8?style=flat-square)](#arquitectura-y-flujo-técnico)
[![Audio Engine](https://img.shields.io/badge/Motor-Web_Audio_API_·_Canvas_2D-1a1d23?style=flat-square)](https://xccwew.github.io/fisi-calidadmusical/#inicio)
[![Licencia MIT](https://img.shields.io/badge/Licencia-MIT-a7adb8?style=flat-square)](./LICENSE)

[**Abrir Sitio Interactivo ↗**](https://xccwew.github.io/fisi-calidadmusical/) · [Módulos en Vivo](#módulos-interactivos-en-tiempo-real) · [Formatos Analizados](#formatos-de-audio-analizados) · [Arquitectura](#arquitectura-y-flujo-técnico) · [Repositorios Open-Source](#ecosistema-open-source-curado) · [Uso Local](#ejecución-local-y-edición-rápida)

</div>

---

## Vista general

**Calidad Musical** es una aplicación web técnica e interactiva de código abierto diseñada para explicar con rigor —y sin mitos audiófilos— cómo funciona la fidelidad del sonido desde el estudio de grabación hasta tus audífonos.

En lugar de limitarse a teoría estática, integra un **sintetizador polifónico en tiempo real sobre Web Audio API** y un **analizador espectral en Canvas 2D** para demostrar de forma audible y visual cómo afectan el recorte de frecuencias, la compresión psicoacústica, la cadena de producción y el hardware de salida.

---

## Módulos interactivos en tiempo real

| Módulo | Qué permite hacer | Tecnología clave |
| :--- | :--- | :--- |
| **Analizador Espectral + Prueba A/B** | Escuchar acordes sintetizados + aire espectral en vivo, alternar automáticamente cada 3 s entre `MP3 128` y `FLAC CD`, ajustar volumen y medir frecuencias al pasar el cursor. | `Web Audio API` (`BiquadFilterNode`, `AnalyserNode`) + `Canvas 2D` |
| **Explorador de 8 Formatos** | Filtrar por tipo (`Lossy`, `Lossless`, `PCM`, `Espacial`) y enviar cualquier formato directo al analizador superior con un clic. | Renderizado dinámico + telemetría de corte |
| **Cadena de Estudio (5 Etapas)** | Recorrer paso a paso Grabación (`ADC`), Mezcla (`32-bit float`), Masterización (`LUFS` / `dBTP`), Distribución y Escucha final (`DAC`), con soporte de teclado (`←` / `→`). | Pestañas accesibles `ARIA` (`role="tablist"`) |
| **Diagnóstico de Cadena de Escucha** | Seleccionar fuente, conexión/equipo y objetivo para detectar cuellos de botella reales (ej. `FLAC` recomprimido por Bluetooth `SBC/AAC`). | Motor de reglas + salto filtrado a herramientas |
| **Checklist Hi-Fi Persistente** | Verificar los 4 pilares prácticos de configuración (`WASAPI/CoreAudio`, `Spek`, `AutoEq`, conexión) con barra de progreso guardada en el navegador. | `localStorage` resiliente |
| **Directorio Open-Source** | Explorar 9 proyectos verificados de GitHub filtrables por categoría (`Ecualización`, `Estudio y Análisis`, `Reproductores`, `Servidor personal`). | Filtros instantáneos con contador en vivo |
| **Glosario Técnico + Tema Estudio** | Buscar conceptos (`Nyquist`, `LUFS`, `Atmos`, `DAC`, `Clipping`) con resaltado instantáneo y alternar entre **Modo Oscuro de Estudio** y **Modo Claro**. | CSS Custom Properties + atajo `/` |

---

## Formatos de audio analizados

| Formato | Categoría | Bitrate típico | Resolución soportada | Escenario ideal |
| :--- | :--- | :--- | :--- | :--- |
| **WAV (PCM)** | Sin comprimir | `1,411 – 9,216 kbps` | `16–32 bit / 44.1–192 kHz` | Grabación, mezcla y masterización en DAWs |
| **FLAC** | Sin pérdida (Lossless) | `700 – 1,100 kbps` (CD) | `16–24 bit / hasta 192 kHz` | Archivo maestro personal y streaming Hi-Res |
| **ALAC** | Sin pérdida (Lossless) | `750 – 1,150 kbps` (CD) | `16–24 bit / hasta 192 kHz` | Ecosistema Apple (`macOS`, `iOS`, Apple Music) |
| **Dolby AC-4** | Espacial / Objetos 3D | `128 – 512 kbps` | Objetos 3D + mejora de diálogo | Streaming espacial de nueva generación y UHD |
| **Dolby AC-3 / E-AC-3** | Multicanal / Cine | `384 – 768 kbps` | `5.1 / 7.1` + transporte Atmos | Cine en casa, TV digital y plataformas de video |
| **Opus** | Con pérdida (Lossy) | `96 – 320 kbps` | `48 kHz` nativo | Web moderna, baja latencia y máxima eficiencia |
| **AAC** | Con pérdida (Lossy) | `128 – 320 kbps` | `16-bit / 44.1–48 kHz` | Streaming móvil transparente (Apple Music, YouTube) |
| **MP3** | Con pérdida (Lossy) | `128 – 320 kbps` | `16-bit / 44.1 kHz` | Compatibilidad universal en cualquier reproductor |

> [!NOTE]
> **¿Por qué FLAC Hi-Res desplazó a MQA?** MQA aplicaba compresión con pérdida propietaria ("plegado") y exigía licencias de hardware. Actualmente la industria adoptó **FLAC abierto hasta 24-bit / 192 kHz**, garantizando integridad matemática 100% bit-exacta sin DRM.

---

## Arquitectura y flujo técnico

El proyecto está construido bajo una filosofía **Zero-Build** (sin bundlers, sin frameworks pesados y sin dependencias de `npm` en producción) para garantizar carga instantánea, mantenimiento perpetuo en GitHub Pages y funcionamiento incluso abriendo `index.html` directamente desde el disco.

```mermaid
flowchart LR
    HTML["index.html (Estructura + Accesibilidad ARIA)"] --> CSS["src/css/styles.css (Tokens Dark / Light)"]
    HTML --> DATA["src/data/audio-data.js (window.CM_DATA)"]
    DATA --> APP["src/js/app.js (Módulos aislados con try/catch)"]
    APP --> AUDIO["Web Audio API (Síntesis + Filtro Lowpass A/B)"]
    APP --> CANVAS["Canvas 2D (Espectro 60 FPS + Cursor Hz)"]
    APP --> STORE["localStorage (Tema + Checklist Hi-Fi)"]
```

### Estructura del repositorio

```text
fisi-calidadmusical/
├── assets/
│   ├── img/
│   │   └── banner.svg          # Banner vectorial Studio Hi-Fi del repositorio
│   └── origin/
│       ├── logo-unap.png       # Insignia institucional UNAP
│       └── logo-facultad.png   # Insignia institucional FISI
├── docs/                       # Documentación técnica complementaria
├── src/
│   ├── css/
│   │   └── styles.css          # Sistema de diseño Vanilla CSS (Modo Oscuro / Claro)
│   ├── data/
│   │   └── audio-data.js       # Catálogo estructurado de formatos, estudio, repos y glosario
│   └── js/
│       └── app.js              # Motor Web Audio API, analizador Canvas y lógica interactiva
├── .gitignore
├── index.html                  # Punto de entrada principal
├── LICENSE                     # Licencia abierta MIT
└── README.md                   # Documentación general del proyecto
```

---

## Ecosistema Open-Source curado

Selección verificada de herramientas gratuitas y de código abierto integradas en la guía para experimentar una mejora real de sonido:

| Proyecto | Categoría | Plataforma | Propósito principal |
| :--- | :--- | :--- | :--- |
| [**Music-Megathread**](https://github.com/MoonWalker440/Music-Megathread) | Directorio | Multiplataforma | Índice comunitario de reproductores, herramientas y recursos musicales |
| [**AutoEq**](https://github.com/jaakkopasanen/AutoEq) | Ecualización | Web / Multiplataforma | Perfiles paramétricos medidos en laboratorio para miles de audífonos |
| [**FxSound**](https://github.com/fxsound2/fxsound-app) | Ecualización | Windows | Ecualizador y procesador DSP en tiempo real para escritorio |
| [**EasyEffects**](https://github.com/wwmm/easyeffects) | Ecualización | Linux (`PipeWire`) | Suite DSP avanzada: EQ paramétrico, convolución, limitador y crossfeed |
| [**Audacity**](https://github.com/audacity/audacity) | Estudio y Análisis | Win · macOS · Linux | Grabación, edición multipista e inspección de ondas (`WAV`, `FLAC`, `Opus`) |
| [**Spek**](https://github.com/alexkay/spek) | Estudio y Análisis | Win · macOS · Linux | Analizador de espectrogramas para detectar falsos `FLAC` re-codificados |
| [**fre:ac**](https://github.com/enzo1982/freac) | Estudio y Análisis | Win · macOS · Linux | Conversor de formatos y extractor bit-exacto de CDs físicos |
| [**Strawberry**](https://github.com/strawberrymusicplayer/strawberry) | Reproductores | Win · macOS · Linux | Reproductor audiófilo local con salida directa sin remuestreo |
| [**Navidrome**](https://github.com/navidrome/navidrome) | Servidor personal | Docker / Self-Hosted | Servidor privado de streaming para tu colección `FLAC` en cualquier dispositivo |

---

## Ejecución local y edición rápida

### Opción 1 — Directo desde el navegador (sin instalar nada)
Pulsa la tecla `.` dentro de este repositorio o abre directamente:
`https://github.dev/xccwew/fisi-calidadmusical`

### Opción 2 — Clonar y abrir en local
```bash
git clone https://github.com/xccwew/fisi-calidadmusical.git
cd fisi-calidadmusical
# Puedes abrir index.html directamente en tu navegador o levantar un servidor ligero:
python3 -m http.server 8000
```

---

## Créditos y licencia

- **Origen del proyecto:** iniciado por **Stif Anderson Arévalo Quintana** en el curso *Informática II (2024-II)* — Facultad de Ingeniería de Sistemas e Informática (**FISI**), Universidad Nacional de la Amazonía Peruana (**UNAP**), y remodelado integralmente en `v2.0` como guía abierta e interactiva sobre calidad musical.
- **Licencia:** distribuido bajo la [Licencia MIT](./LICENSE). Eres libre de usar, estudiar, compartir y mejorar este proyecto citando la autoría original.