/* Calidad Musical — Datos del sitio (script clásico, sin import/export). */
/* Expone window.CM_DATA para que src/js/app.js lo lea. */
(function () {
  "use strict";
  const AUDIO_FORMATS = [
    {
      id: "mp3",
      presetTarget: "mp3_128",
      name: "MP3",
      ext: ".mp3 · 1993",
      type: "lossy",
      typeLabel: "Con pérdida",
      bitrateLabel: "128 – 320 kbps",
      spec: "16-bit / 44.1 kHz",
      fidelityScore: 68,
      useCase: "Compatibilidad universal y bibliotecas ligeras",
      desc: "MPEG-1 Audio Layer III. Usa modelos psicoacústicos para descartar frecuencias enmascaradas; admite CBR/VBR y etiquetas ID3."
    },
    {
      id: "aac",
      presetTarget: "aac_256",
      name: "AAC",
      ext: ".m4a / .aac",
      type: "lossy",
      typeLabel: "Con pérdida",
      bitrateLabel: "128 – 320 kbps",
      spec: "16-bit / 44.1 – 48 kHz",
      fidelityScore: 76,
      useCase: "Streaming móvil eficiente (Apple Music, YouTube)",
      desc: "Sucesor directo de MP3. A 256 kbps suele lograr mejor transparencia que MP3 a 320 kbps, especialmente en transitorios y agudos."
    },
    {
      id: "opus",
      presetTarget: "aac_256",
      name: "Opus / Ogg",
      ext: ".opus / .ogg · 2012",
      type: "lossy",
      typeLabel: "Con pérdida",
      bitrateLabel: "96 – 320 kbps",
      spec: "48 kHz nativo",
      fidelityScore: 82,
      useCase: "Web moderna, baja latencia y streaming abierto",
      desc: "Códec libre desarrollado por Xiph.Org/IETF. Líder absoluto en eficiencia a bitrates bajos y medios con excelente imagen estéreo."
    },
    {
      id: "flac",
      presetTarget: "flac_cd",
      name: "FLAC",
      ext: ".flac · 2001",
      type: "lossless",
      typeLabel: "Sin pérdida",
      bitrateLabel: "700 – 1,100 kbps (CD)",
      spec: "16–24 bit / hasta 192 kHz",
      fidelityScore: 100,
      useCase: "Archivo personal, audiófilos y streaming Hi-Res",
      desc: "Free Lossless Audio Codec. Reconstruye bit a bit la onda original de estudio ocupando ~40% menos que WAV y con metadatos completos."
    },
    {
      id: "alac",
      presetTarget: "flac_cd",
      name: "ALAC",
      ext: ".m4a (ALAC)",
      type: "lossless",
      typeLabel: "Sin pérdida",
      bitrateLabel: "750 – 1,150 kbps (CD)",
      spec: "16–24 bit / hasta 192 kHz",
      fidelityScore: 100,
      useCase: "Ecosistema Apple Lossless (macOS, iOS)",
      desc: "Apple Lossless Audio Codec. Equivalente técnico en fidelidad a FLAC (100% bit-exacto), código abierto desde 2011 y nativo en Apple."
    },
    {
      id: "wav",
      presetTarget: "wav_hires",
      name: "WAV (PCM)",
      ext: ".wav · 1991",
      type: "pcm",
      typeLabel: "Sin comprimir",
      bitrateLabel: "1,411 – 9,216 kbps",
      spec: "16–32 bit / 44.1 – 192 kHz",
      fidelityScore: 100,
      useCase: "Grabación, mezcla y masterización en DAWs",
      desc: "Contenedor RIFF con audio PCM lineal sin compresión. Estándar universal en estudios profesionales por su edición inmediata y cero pérdidas."
    },
    {
      id: "ac3",
      presetTarget: "aac_256",
      name: "Dolby AC-3 / E-AC-3",
      ext: ".ac3 / .eac3 · 1992",
      type: "spatial",
      typeLabel: "Espacial / Cine",
      bitrateLabel: "384 – 768 kbps (5.1 / Atmos)",
      spec: "Hasta 5.1 / 7.1 + Atmos",
      fidelityScore: 84,
      useCase: "Cine en casa, streaming de video y TV digital",
      desc: "Dolby Digital y Dolby Digital Plus. Definieron el sonido envolvente multicanal 5.1 y hoy transportan Dolby Atmos en plataformas de streaming."
    },
    {
      id: "ac4",
      presetTarget: "flac_cd",
      name: "Dolby AC-4",
      ext: ".ac4 · Next-Gen",
      type: "spatial",
      typeLabel: "Espacial / Cine",
      bitrateLabel: "128 – 512 kbps (Atmos)",
      spec: "Audio por objetos 3D",
      fidelityScore: 88,
      useCase: "Streaming espacial moderno, móvil y broadcast UHD",
      desc: "Códec de nueva generación con integración nativa para Dolby Atmos, mayor eficiencia a bajo bitrate, baja latencia y mejora personalizada de diálogos."
    }
  ];

  const STUDIO_STAGES = [
    {
      num: "01",
      shortName: "Grabación",
      title: "01 · Grabación y captura acústica (ADC)",
      desc: "Todo empieza en el mundo físico: el micrófono transforma presión sonora en señal eléctrica y el conversor Analógico-Digital (ADC) la muestrea. La acústica de la sala, la posición del micrófono y la ejecución definen la base irremplazable de la canción.",
      pro: "Grabar en 24-bit con picos saludables entre -18 y -12 dBFS ofrece un piso de ruido mínimo y margen sobrado (headroom) sin riesgo de clipping.",
      pitfall: "Creer que un plugin o exportar a FLAC puede corregir una sala con eco molesto o una toma saturada.",
      format: "WAV / AIFF · 24-bit / 48–96 kHz",
      impact: "Muy alto — Base irremplazable",
      metric: "Headroom · Piso de ruido (SNR)"
    },
    {
      num: "02",
      shortName: "Mezcla",
      title: "02 · Mezcla multicanal y balance espectral",
      desc: "Aquí decenas de pistas independientes (voz, batería, bajo, sintetizadores) se esculpen con ecualización, compresión, panorámica estéreo o posicionamiento 3D (Dolby Atmos) para lograr claridad, separación instrumental y profundidad.",
      pro: "Los DAWs modernos trabajan internamente en 32-bit flotante, permitiendo encadenar procesos complejos sin degradación digital.",
      pitfall: "Acumular frecuencias graves y medias-graves entre instrumentos crea una mezcla turbia que suena mal incluso en equipos caros.",
      format: "Sesión DAW · 32-bit float interno",
      impact: "Muy alto — Claridad y escena",
      metric: "Separación · Fase · Balance tonal"
    },
    {
      num: "03",
      shortName: "Masterización",
      title: "03 · Masterización, dinámica y estándar LUFS",
      desc: "Es el control de calidad final: ajustes tonales sutiles, coherencia entre pistas del álbum y control preciso de sonoridad (LUFS) y picos reales (True Peak) para que el tema traduzca bien en audífonos, autos y monitores.",
      pro: "Dejar al menos -1 dBTP de techo evita que los códecs lossy (MP3/AAC) generen distorsión inter-muestra al comprimir el máster.",
      pitfall: "La Loudness War: aplastar la mezcla a -6 LUFS destruye la dinámica y fatiga el oído; las plataformas igual reducirán el volumen a -14 LUFS.",
      format: "Máster WAV · 24-bit / 48–96 kHz",
      impact: "Alto — Pegada y cohesión",
      metric: "-14 a -11 LUFS · ≤ -1.0 dBTP"
    },
    {
      num: "04",
      shortName: "Distribución",
      title: "04 · Codificación y entrega (Lossless, Lossy y Atmos)",
      desc: "El máster se entrega a tiendas y servicios de streaming. Según la plataforma, se empaqueta en FLAC/ALAC sin pérdida, en AAC/Opus de alta eficiencia o en contenedores espaciales como Dolby AC-4 y E-AC-3 Atmos.",
      pro: "Archiva siempre desde el máster en FLAC; si necesitas versiones ligeras para móvil, codifícalas una sola vez desde ese FLAC original.",
      pitfall: "Transcodificar de un lossy a otro (ej. MP3 → AAC o MP3 → FLAC) jamás recupera calidad y solo suma artefactos o peso inútil.",
      format: "FLAC · ALAC · Opus · AAC · AC-4",
      impact: "Medio — Integridad de entrega",
      metric: "Transparencia · Corte espectral"
    },
    {
      num: "05",
      shortName: "Tu Escucha",
      title: "05 · DAC, amplificación y transductores",
      desc: "El viaje termina en tu equipo: un conversor Digital-Analógico (DAC) reconstruye la señal eléctrica, el amplificador controla la potencia y tus audífonos o monitores mueven el aire hasta tus oídos.",
      pro: "Usar salida exclusiva (WASAPI/CoreAudio) y calibrar tus audífonos con curvas medidas de AutoEq aporta una mejora mucho mayor que cualquier cable exótico.",
      pitfall: "Pagar streaming Hi-Res mientras escuchas por Bluetooth SBC/AAC básico, que vuelve a comprimir el audio antes de llegar al audífono.",
      format: "Señal analógica · Cable / LDAC / DAC",
      impact: "Decisivo — Lo que realmente oyes",
      metric: "Respuesta en frecuencia · Aislamiento"
    }
  ];

  const AUDIO_REPOS = [
    {
      name: "Music-Megathread",
      repo: "MoonWalker440/Music-Megathread",
      url: "https://github.com/MoonWalker440/Music-Megathread",
      cat: "Directorio",
      platform: "Colección curada · 3.1k+ ★",
      desc: "Gran índice comunitario de recursos para amantes de la música: reproductores offline, clientes de escritorio y móvil, herramientas y descubrimiento."
    },
    {
      name: "AutoEq",
      repo: "jaakkopasanen/AutoEq",
      url: "https://github.com/jaakkopasanen/AutoEq",
      cat: "Ecualización",
      platform: "Multiplataforma / Web",
      desc: "Miles de perfiles de ecualización paramétrica medidos en laboratorio para calibrar tus audífonos hacia curvas neutras o tu preferencia personal."
    },
    {
      name: "FxSound",
      repo: "fxsound2/fxsound-app",
      url: "https://github.com/fxsound2/fxsound-app",
      cat: "Ecualización",
      platform: "Windows",
      desc: "Motor DSP open-source para Windows con ecualizador, control de claridad, dinámica y perfiles rápidos para música, películas o gaming."
    },
    {
      name: "EasyEffects",
      repo: "wwmm/easyeffects",
      url: "https://github.com/wwmm/easyeffects",
      cat: "Ecualización",
      platform: "Linux (PipeWire)",
      desc: "Suite profesional de DSP en tiempo real: ecualizador paramétrico, convolución (IRS), limitador, compresor y crossfeed."
    },
    {
      name: "Audacity",
      repo: "audacity/audacity",
      url: "https://github.com/audacity/audacity",
      cat: "Estudio y Análisis",
      platform: "Windows · macOS · Linux",
      desc: "El editor y grabador multipista open-source más conocido del mundo. Permite grabar, inspeccionar formas de onda y exportar a WAV, FLAC u Opus."
    },
    {
      name: "Spek",
      repo: "alexkay/spek",
      url: "https://github.com/alexkay/spek",
      cat: "Estudio y Análisis",
      platform: "Windows · macOS · Linux",
      desc: "Analizador acústico de espectrogramas ligero basado en FFmpeg; imprescindible para comprobar si un FLAC es auténtico o un MP3 re-codificado."
    },
    {
      name: "fre:ac",
      repo: "enzo1982/freac",
      url: "https://github.com/enzo1982/freac",
      cat: "Estudio y Análisis",
      platform: "Windows · macOS · Linux",
      desc: "Conversor de formatos y extractor de CDs de código abierto con soporte para FLAC, Opus, MP3, AAC, WAV y verificación de lectura."
    },
    {
      name: "Strawberry Music Player",
      repo: "strawberrymusicplayer/strawberry",
      url: "https://github.com/strawberrymusicplayer/strawberry",
      cat: "Reproductores",
      platform: "Windows · macOS · Linux",
      desc: "Reproductor y gestor local diseñado para coleccionistas y audiófilos: salida directa sin remuestreo, soporte Hi-Res y gestión de metadatos."
    },
    {
      name: "Navidrome",
      repo: "navidrome/navidrome",
      url: "https://github.com/navidrome/navidrome",
      cat: "Servidor personal",
      platform: "Self-Hosted · Docker",
      desc: "Monta tu propio servicio de streaming privado para escuchar tu biblioteca personal en FLAC o MP3 desde cualquier navegador o móvil."
    }
  ];

  const ANALYZER_PRESETS = {
    mp3_128: {
      cutoffHz: 16000,
      audioLpHz: 3200, // Exaggerated perceptual demo + high cut so any ear/speaker notices immediately, plus real harmonics roll-off
      cutoffLabel: "16.0 kHz",
      bitrate: "128 kbps",
      loss: "~90% descartado",
      note: "MP3 128 kbps recorta agudos cerca de 16 kHz y reduce micro-detalle; en la prueba A/B notarás menos aire y brillo."
    },
    aac_256: {
      cutoffHz: 19500,
      audioLpHz: 9500,
      cutoffLabel: "19.5 kHz",
      bitrate: "256 kbps",
      loss: "~82% descartado",
      note: "AAC 256 kbps conserva casi todo el espectro audible con gran limpieza; muy cercano al original."
    },
    flac_cd: {
      cutoffHz: 22050,
      audioLpHz: 20000,
      cutoffLabel: "22.05 kHz",
      bitrate: "~920 kbps",
      loss: "0% (Exacto)",
      note: "FLAC 16-bit / 44.1 kHz entrega el espectro audible completo sin pérdida alguna respecto al CD."
    },
    wav_hires: {
      cutoffHz: 48000,
      audioLpHz: 22000,
      cutoffLabel: "48.0 kHz",
      bitrate: "4,608 kbps",
      loss: "0% (PCM 24/96)",
      note: "WAV 24-bit / 96 kHz mantiene todo el espectro abierto y 144 dB de rango dinámico para producción en estudio."
    }
  };

  const GLOSSARY_TERMS = [
    { term: "Bitrate (kbps)", cat: "Compresión", def: "Kilobits de información por segundo. En archivos lossy determina cuánta fidelidad se conserva; en lossless depende de la complejidad musical." },
    { term: "Sample Rate (Hz / kHz)", cat: "Estudio", def: "Número de muestras de amplitud tomadas por segundo. 44.1 kHz es el estándar de CD; 48 kHz el de cine/video; 96–192 kHz se usan en estudio." },
    { term: "Bit Depth (Profundidad de bits)", cat: "Estudio", def: "Precisión de cada muestra. 16-bit da ~96 dB de rango dinámico; 24-bit amplía a ~144 dB, evitando ruido al procesar pistas en mezcla." },
    { term: "Teorema de Nyquist-Shannon", cat: "Estudio", def: "Establece que para capturar una frecuencia sin distorsión (aliasing), la frecuencia de muestreo debe ser al menos el doble (fs ≥ 2·fmax)." },
    { term: "Lossless (Sin pérdida)", cat: "Compresión", def: "Compresión matemática reversible (FLAC, ALAC). Reduce el peso del archivo sin eliminar ni un solo bit de la onda original." },
    { term: "Lossy (Con pérdida)", cat: "Compresión", def: "Compresión perceptual (MP3, AAC, Opus) que elimina sonidos enmascarados por el oído humano para lograr archivos mucho más ligeros." },
    { term: "Audio basado en objetos (Dolby Atmos)", cat: "Estudio", def: "En lugar de fijar sonidos a canales (izquierdo/derecho), cada instrumento es un objeto con coordenadas 3D que el reproductor adapta a tu equipo." },
    { term: "Rango Dinámico", cat: "Estudio", def: "Diferencia en decibelios (dB) entre el sonido más suave y el pico más fuerte de una grabación. Un buen máster conserva respiración y contraste." },
    { term: "LUFS", cat: "Estudio", def: "Loudness Units Full Scale: medida moderna de sonoridad percibida. Plataformas como Spotify o Apple Music normalizan cerca de -14 a -16 LUFS." },
    { term: "DAC (Conversor Digital-Analógico)", cat: "Hardware", def: "Circuito encargado de convertir los ceros y unos del archivo digital en la señal eléctrica analógica que mueve tus audífonos o monitores." },
    { term: "Clipping (Recorte)", cat: "Estudio", def: "Distorsión que ocurre cuando la señal supera el límite de 0 dBFS y las crestas de la onda se aplastan de forma audible." },
    { term: "Hi-Res Audio", cat: "Compresión", def: "Audio digital con resolución superior al estándar CD (16-bit / 44.1 kHz), habitualmente 24-bit / 96 kHz o 192 kHz en FLAC o WAV." }
  ];

  window.CM_DATA = {
    AUDIO_FORMATS: AUDIO_FORMATS,
    STUDIO_STAGES: STUDIO_STAGES,
    AUDIO_REPOS: AUDIO_REPOS,
    ANALYZER_PRESETS: ANALYZER_PRESETS,
    GLOSSARY_TERMS: GLOSSARY_TERMS
  };
})();