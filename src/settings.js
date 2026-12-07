// MirrorCat — Ventana de personalización (v1.1.0, Español / English)
'use strict';

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

// Proporciones predeterminadas del Gato 2D (estilo chibi)
const DEFAULT_CAT_SHAPE = {
  headSize: 1.06,
  earSize: 1.12,
  eyeSize: 1.24,
  eyeTilt: -0.05,
  bodyW: 0.90,
  footSize: 0.98,
  tailThick: 0.94,
};

// Proporciones predeterminadas de la Ganutria 2D (estilo chibi)
const DEFAULT_GANUTRIA_SHAPE = {
  headSize: 1.00,
  earSize: 0.84,
  eyeSize: 1.18,
  eyeTilt: -0.02,
  bodyW: 0.82,
  footSize: 0.82,
  tailThick: 0.86,
};

// Proporciones predeterminadas del Gato Low-Poly (chibi)
const DEFAULT_LOWPOLY_SHAPE = {
  headSize: 1.04,
  earSize: 1.08,
  eyeSize: 1.08,
  eyeTilt: -0.04,
  bodyW: 0.90,
  footSize: 0.96,
  tailThick: 0.96,
};

// Proporciones predeterminadas de Ganutria Low-Poly (nutria chibi facetada)
const DEFAULT_GANUTRIA_LOWPOLY_SHAPE = {
  headSize: 0.94,
  earSize: 0.96,
  eyeSize: 1.06,
  eyeTilt: -0.02,
  bodyW: 0.80,
  footSize: 0.82,
  tailThick: 0.84,
};

const getActiveChar = (s) => (
  s?.character === 'ganutria' || s?.character === 'lowpoly' || s?.character === 'ganutria-lowpoly'
    ? s.character
    : 'cat'
);
const getDefaultShapeFor = (char) => (
  char === 'ganutria'
    ? DEFAULT_GANUTRIA_SHAPE
    : (char === 'lowpoly'
      ? DEFAULT_LOWPOLY_SHAPE
      : (char === 'ganutria-lowpoly' ? DEFAULT_GANUTRIA_LOWPOLY_SHAPE : DEFAULT_CAT_SHAPE))
);
const getShapeKeyFor = (char) => (
  char === 'ganutria'
    ? 'ganutriaShape'
    : (char === 'lowpoly'
      ? 'lowpolyShape'
      : (char === 'ganutria-lowpoly' ? 'ganutriaLowpolyShape' : 'shape'))
);

const I18N = {
  es: {
    toggleAllTitle: 'Expandir / Contraer secciones',
    minTitle: 'Minimizar',
    closeTitle: 'Cerrar',
    hookWarning: 'No se pudo activar la detección global del teclado. El gato seguirá tu mouse, pero no reaccionará a las teclas fuera de su ventana.',
    navChar: 'Elegir Personaje',
    charCat: 'Gato',
    charGanutria: 'Ganutria',
    charLowpoly: 'Gato Low-Poly',
    charGanutriaLowpoly: 'Ganutria Low-Poly',
    navTricks: 'Probar trucos y reacciones en vivo ✦',
    actHappy: '♥ Acariciar',
    actLick: '🐾 Lamerse patita',
    actStretch: '🙆 Estirarse',
    actYawn: '🥱 Bostezar',
    actPounce: '⚡ Saltar',
    actEar: '👂 Sacudir orejas',
    actTilt: '🤔 Ladear cabeza',
    actSleep: '💤 Dormir (zZz)',
    navFur: 'Estilos de Pelaje',
    catFurTitle: 'Pelaje del Gato',
    catFurDesc: 'Colección de pelajes para el Gato y el Gato Low-Poly.',
    catFurLabel: 'Pelaje del Gato',
    catCustomCoatSummary: '🎨 Configurar pelaje personalizado del Gato y heterocromía',
    ccPatternLabel: 'Patrón de pelaje',
    patSolid: 'Liso minimalista',
    patTuxedo: 'Esmoquin (pechera y guantes)',
    patBicolor: 'Bicolor (pecho y máscara en V)',
    patTabby: 'Atigrado minimalista',
    patTabbyWhite: 'Maine Coon (atigrado con pecho crema)',
    patBengal: 'Bengalí (rosetas minimalistas)',
    patCalico: 'Calicó (parches suaves)',
    patTortie: 'Carey (manchas ámbar suaves)',
    patPoints: 'Siamés (máscara y puntas oscuras)',
    patRagdoll: 'Ragdoll (máscara con llama blanca)',
    ccFur: 'Pelaje base',
    ccWhite: 'Pecho / Blanco',
    ccStripe: 'Rayas',
    ccSpotA: 'Manchas A',
    ccSpotB: 'Manchas B',
    ccEar: 'Orejas / Máscara',
    ccInner: 'Interior orejas',
    ccTail: 'Cola',
    ccEyeLeft: 'Ojo izquierdo',
    ccEyeRight: 'Ojo derecho',
    ccPupilLeft: 'Pupila izq.',
    ccPupilRight: 'Pupila der.',
    otterFurTitle: 'Pelaje de la Ganutria',
    otterFurDesc: 'Colección de pelajes para la Ganutria y la Ganutria Low-Poly.',
    otterFurLabel: 'Pelaje de la Ganutria',
    otterCustomCoatSummary: '🎨 Configurar pelaje personalizado de la Ganutria',
    gccFur: 'Pelaje base',
    gccPatch: 'Pecho y hocico',
    gccBean: 'Almohadillas (huellitas)',
    gccStripe: 'Manos, patas y cola',
    gccInner: 'Interior orejas',
    gccEye: 'Color de ojos',
    lpFurTitle: 'Pelaje Low-Poly',
    lpFurDesc: 'Colección de pelajes facetados exclusivos para el Gato Low-Poly.',
    lpFurLabel: 'Pelaje Low-Poly',
    lpCustomCoatSummary: '🎨 Configurar pelaje personalizado Low-Poly',
    lccFur: 'Pelaje base',
    lccPatch: 'Pecho y guantes',
    lccSole: 'Suela de patitas',
    lccEar: 'Orejas y cola',
    lccInner: 'Interior orejas / nariz',
    lccEye: 'Color de ojos',
    navAppearance: 'Apariencia General',
    outlineLabel: 'Borde claro alrededor del personaje (Outline)',
    scaleLabel: 'Tamaño',
    opacityLabel: 'Opacidad',
    advModelSummary: '⚙️ Configuración avanzada del modelo',
    sculptTitle: 'Esculpir Anatomía del Gato',
    sculptDesc: 'Moldea las proporciones de MirrorCat en tiempo real.',
    shHead: 'Tamaño de cabeza',
    shEar: 'Tamaño de orejas',
    shEye: 'Tamaño de ojos',
    shTilt: 'Inclinación de ojos',
    shBody: 'Ancho del cuerpo',
    shFoot: 'Tamaño de patitas',
    shTail: 'Grosor de la cola',
    resetShapeBtn: 'Restaurar proporciones originales',
    navInput: 'Teclado, Ratón y Mando',
    showKeyboard: 'Mostrar teclado',
    showMouse: 'Mostrar ratón (con rueda animada)',
    leftHandedMouse: 'Modo zurdo (ratón a la izquierda, teclado a la derecha)',
    capLetters: 'Imprimir letras sobre las teclas del teclado',
    keyLabels: 'Mostrar etiqueta flotante con la tecla pulsada',
    chipColorsSummary: '🏷️ Colores de la etiqueta flotante con la tecla pulsada',
    chipBg: 'Fondo de la etiqueta',
    chipText: 'Texto de la etiqueta',
    chipBorder: 'Borde de la etiqueta',
    holdKeys: 'Mantener patita abajo mientras mantienes la tecla',
    kbMouseColorsSummary: '🎨 Colores del teclado y ratón',
    boardColor: 'Base del teclado',
    keyColor: 'Brillo de teclas',
    mouseBodyColor: 'Cuerpo del ratón',
    mouseColor: 'Clics y rueda',
    gpSectionTitle: 'Configuración del mando',
    gpConnected: '🎮 Mando conectado',
    gpDisconnected: 'Sin mando',
    showGamepad: 'Cambiar automáticamente al mando al conectar o mover las palancas',
    gamepadTimeoutLabel: 'Volver al teclado tras',
    gpColorsSummary: '🎮 Personalizar mando',
    gpPresetDark: 'Negro Clásico',
    gpPresetWhite: 'Blanco Clásico',
    gpPresetCosmic: 'Cósmico',
    gpPresetSakura: 'Sakura',
    gpBodyColor: 'Carcasa del mando',
    gpGripColor: 'Agarres y gatillos',
    gpStickColor: 'Palancas y cruceta',
    gpAccentColor: 'Luz central y brillo',
    gpBtnAColor: 'Botón A',
    gpBtnBColor: 'Botón B',
    gpBtnXColor: 'Botón X',
    gpBtnYColor: 'Botón Y',
    navVoice: 'Voz y Micrófono',
    voiceDesc: 'Mueve la boca del personaje en vivo al detectar tu voz por micrófono. 100 % local, nunca graba ni envía audio.',
    voiceEnabledHtml: '<b>Activar detección de voz</b> (animación de boca al hablar)',
    voiceDeviceLabel: 'Micrófono',
    voiceDefaultMic: 'Predeterminado del sistema',
    voiceMeterLabel: 'Nivel de micrófono en vivo',
    voiceThresholdLabel: 'Umbral de voz (filtro de ruido)',
    voiceMouthScaleLabel: 'Apertura de boca',
    voiceHeadBob: 'Mover suavemente la cabecita al ritmo de la voz',
    voiceWakeOnTalk: 'Despertar al personaje cuando detecte tu voz',
    scVoiceHtml: 'Atajo para <b>Activar / Desactivar Voz</b>',
    cosmicSummary: 'Frenesí Cósmico ✦',
    cosmicDesc: 'Configura la activación del modo Frenesí Cósmico y sus colores de ojos, aura y partículas.',
    voidEnabledHtml: '<b>Habilitar modo Frenesí Cósmico</b> (aura y chispas al escribir rápido)',
    voidThresholdLabel: 'Activar Frenesí Cósmico a partir de',
    eyeColorLabel: 'Color de ojos (MirrorCat Cósmico)',
    accentColorLabel: 'Color de acento (aura y partículas)',
    navBehavior: 'Posición, Pantalla Completa y Comportamiento',
    freeMoveHtml: '<b>Permitir mover al gato en cualquier lado de la pantalla</b> (arrastrar libremente sin limitarse a una esquina)',
    dragModeRow: 'Modo arrastrar al gato (o usa tu tecla de atajo)',
    btnMoveCat: '✥ Habilitar arrastre ahora',
    btnMoveCatActive: '✓ Arrastra al gato al lugar donde gustes',
    btnResetPos: '⤾ Volver a la esquina',
    overFullscreenHtml: '<b>Modo pantalla completa</b> (visible encima de juegos y apps fullscreen)',
    overFullscreenNote: 'En juegos con DirectX 11 / 12 o Vulkan, asegúrate de que el juego esté en Pantalla completa sin bordes (Borderless Fullscreen / Ventana sin bordes) o con las Optimizaciones de pantalla completa de Windows activas',
    alwaysOnTop: 'Siempre encima de las ventanas normales',
    clickThrough: 'Atravesar clics (modo fantasma)',
    privacyMode: 'Modo privado (lentes de sol oscuros y oculta qué tecla pulsas)',
    followEverywhere: 'Seguir el cursor con la mirada por toda la pantalla',
    sleepAfterLabel: 'Se duerme tras',
    particles: 'Partículas (corazones ♥, ronroneos y chispas ✦)',
    greenScreenHtml: 'Pantalla verde (Mini ventana para <b>OBS / Streaming</b>)',
    greenScreenNote: 'Convierte al personaje en una mini ventana independiente ("MirrorCat - OBS Green Screen") con fondo verde detectable directamente en Captura de ventana de OBS Studio.',
    launchAtLogin: 'Iniciar con Windows',
    navShortcuts: 'Accesos Rápidos (Teclas de Atajo)',
    shortcutsDescHtml: 'Haz clic en un campo y presiona la tecla o combinación que quieras usar (por ejemplo: <kbd>F8</kbd>, <kbd>Alt+M</kbd>, <kbd>Ctrl+Alt+T</kbd>).',
    scMoveHtml: 'Atajo para <b>Mover al gato</b> por cualquier lado de la pantalla',
    scGhostHtml: 'Atajo para <b>Modo Fantasma</b> (atravesar clics)',
    scPrivacyHtml: 'Atajo para <b>Modo Privado</b>',
    scVisibleHtml: 'Atajo para <b>Mostrar / Esconder</b> al gato',
    pressKeyPlaceholder: 'Presiona una tecla…',
    navStats: 'Estadísticas',
    statTodayLabel: 'teclas hoy',
    statTotalLabel: 'teclas en total',
    statClicksLabel: 'clics',
    statsNote: '100 % local y privado: solo cuenta pulsaciones, jamás registra texto ni se conecta a servidores.',
    navLanguage: 'Idioma',
    resetStatsBtn: 'Reiniciar estadísticas',
    resetSettingsBtn: 'Restaurar todo por defecto',
    confirmResetStats: '¿Reiniciar todas las estadísticas?',
    keysPerSec: 'teclas/s',
  },
  en: {
    toggleAllTitle: 'Expand / Collapse sections',
    minTitle: 'Minimize',
    closeTitle: 'Close',
    hookWarning: 'Global keyboard detection could not be enabled. The cat will follow your mouse, but will not react to keys outside its window.',
    navChar: 'Choose Character',
    charCat: 'Cat',
    charGanutria: 'Ganutria',
    charLowpoly: 'Low-Poly Cat',
    charGanutriaLowpoly: 'Low-Poly Ganutria',
    navTricks: 'Try Live Tricks & Reactions ✦',
    actHappy: '♥ Pet',
    actLick: '🐾 Lick paw',
    actStretch: '🙆 Stretch',
    actYawn: '🥱 Yawn',
    actPounce: '⚡ Pounce',
    actEar: '👂 Twitch ears',
    actTilt: '🤔 Tilt head',
    actSleep: '💤 Sleep (zZz)',
    navFur: 'Fur Styles',
    catFurTitle: 'Cat Fur',
    catFurDesc: 'Fur collection for both Cat and Low-Poly Cat.',
    catFurLabel: 'Cat Fur',
    catCustomCoatSummary: '🎨 Configure custom Cat fur & heterochromia',
    ccPatternLabel: 'Fur pattern',
    patSolid: 'Minimalist solid',
    patTuxedo: 'Tuxedo (chest & gloves)',
    patBicolor: 'Bicolor (chest & V-mask)',
    patTabby: 'Minimalist tabby',
    patTabbyWhite: 'Maine Coon (tabby with cream chest)',
    patBengal: 'Bengal (minimalist rosettes)',
    patCalico: 'Calico (soft patches)',
    patTortie: 'Tortoiseshell (soft amber spots)',
    patPoints: 'Siamese (dark mask & points)',
    patRagdoll: 'Ragdoll (mask with white blaze)',
    ccFur: 'Base fur',
    ccWhite: 'Chest / White',
    ccStripe: 'Stripes',
    ccSpotA: 'Spots A',
    ccSpotB: 'Spots B',
    ccEar: 'Ears / Mask',
    ccInner: 'Inner ears',
    ccTail: 'Tail',
    ccEyeLeft: 'Left eye',
    ccEyeRight: 'Right eye',
    ccPupilLeft: 'Left pupil',
    ccPupilRight: 'Right pupil',
    otterFurTitle: 'Ganutria Fur',
    otterFurDesc: 'Fur collection for both Ganutria and Low-Poly Ganutria.',
    otterFurLabel: 'Ganutria Fur',
    otterCustomCoatSummary: '🎨 Configure custom Ganutria fur',
    gccFur: 'Base coat',
    gccPatch: 'Chest & muzzle',
    gccBean: 'Paw pads (beans)',
    gccStripe: 'Hands, paws & tail',
    gccInner: 'Inner ears',
    gccEye: 'Eye color',
    lpFurTitle: 'Low-Poly Fur',
    lpFurDesc: 'Exclusive faceted low-poly coats for the Low-Poly Cat.',
    lpFurLabel: 'Low-Poly Fur',
    lpCustomCoatSummary: '🎨 Configure custom Low-Poly fur',
    lccFur: 'Base fur',
    lccPatch: 'Chest & mittens',
    lccSole: 'Paw soles',
    lccEar: 'Ears & tail',
    lccInner: 'Inner ears / nose',
    lccEye: 'Eye color',
    navAppearance: 'General Appearance',
    outlineLabel: 'Light outline around the character (Outline)',
    scaleLabel: 'Size',
    opacityLabel: 'Opacity',
    advModelSummary: '⚙️ Advanced Model Settings',
    sculptTitle: 'Sculpt Cat Anatomy',
    sculptDesc: 'Shape MirrorCat proportions in real time.',
    shHead: 'Head size',
    shEar: 'Ear size',
    shEye: 'Eye size',
    shTilt: 'Eye tilt',
    shBody: 'Body width',
    shFoot: 'Paw size',
    shTail: 'Tail thickness',
    resetShapeBtn: 'Restore original proportions',
    navInput: 'Keyboard, Mouse & Controller',
    showKeyboard: 'Show keyboard',
    showMouse: 'Show mouse (with animated scroll wheel)',
    leftHandedMouse: 'Left-handed mode (mouse on left, keyboard on right)',
    capLetters: 'Print letters on keyboard keys',
    keyLabels: 'Show floating label with pressed key',
    chipColorsSummary: '🏷️ Floating key label colors',
    chipBg: 'Label background',
    chipText: 'Label text',
    chipBorder: 'Label border',
    holdKeys: 'Keep paw down while holding a key',
    kbMouseColorsSummary: '🎨 Keyboard & mouse colors',
    boardColor: 'Keyboard base',
    keyColor: 'Key glow',
    mouseBodyColor: 'Mouse body',
    mouseColor: 'Clicks & wheel',
    gpSectionTitle: 'Controller Settings',
    gpConnected: '🎮 Controller connected',
    gpDisconnected: 'No controller',
    showGamepad: 'Auto-switch to controller when connected or moved',
    gamepadTimeoutLabel: 'Return to keyboard after',
    gpColorsSummary: '🎮 Customize Controller',
    gpPresetDark: 'Classic Black',
    gpPresetWhite: 'Classic White',
    gpPresetCosmic: 'Cosmic',
    gpPresetSakura: 'Sakura',
    gpBodyColor: 'Controller shell',
    gpGripColor: 'Grips & triggers',
    gpStickColor: 'Sticks & D-Pad',
    gpAccentColor: 'Center glow & accent',
    gpBtnAColor: 'Button A',
    gpBtnBColor: 'Button B',
    gpBtnXColor: 'Button X',
    gpBtnYColor: 'Button Y',
    navVoice: 'Voice & Microphone',
    voiceDesc: 'Animates your companion’s mouth live when you speak into your mic. 100% local — never records or sends audio.',
    voiceEnabledHtml: '<b>Enable voice detection</b> (mouth animation when talking)',
    voiceDeviceLabel: 'Microphone',
    voiceDefaultMic: 'System default',
    voiceMeterLabel: 'Live microphone level',
    voiceThresholdLabel: 'Voice threshold (noise gate)',
    voiceMouthScaleLabel: 'Mouth opening',
    voiceHeadBob: 'Gently bob head while talking',
    voiceWakeOnTalk: 'Wake character when voice is detected',
    scVoiceHtml: 'Shortcut to <b>Toggle Voice Mode</b>',
    cosmicSummary: 'Cosmic Frenzy ✦',
    cosmicDesc: 'Configure Cosmic Frenzy activation and its eye, aura & particle colors.',
    voidEnabledHtml: '<b>Enable Cosmic Frenzy mode</b> (aura and sparks when typing fast)',
    voidThresholdLabel: 'Activate Cosmic Frenzy starting at',
    eyeColorLabel: 'Eye color (MirrorCat Cosmic)',
    accentColorLabel: 'Accent color (aura & particles)',
    navBehavior: 'Position, Fullscreen & Behavior',
    freeMoveHtml: '<b>Allow moving the cat anywhere on the screen</b> (drag freely without being limited to a corner)',
    dragModeRow: 'Drag cat mode (or use your shortcut key)',
    btnMoveCat: '✥ Enable drag now',
    btnMoveCatActive: '✓ Drag the cat anywhere you like',
    btnResetPos: '⤾ Return to corner',
    overFullscreenHtml: '<b>Fullscreen mode</b> (visible above fullscreen games & apps)',
    overFullscreenNote: 'In DirectX 11 / 12 or Vulkan games, make sure the game is set to Borderless Fullscreen (Borderless Window) or has Windows Fullscreen Optimizations enabled',
    alwaysOnTop: 'Always on top of normal windows',
    clickThrough: 'Click-through (ghost mode)',
    privacyMode: 'Private mode (dark aviator sunglasses & hides pressed keys)',
    followEverywhere: 'Follow cursor with gaze across the entire screen',
    sleepAfterLabel: 'Falls asleep after',
    particles: 'Particles (hearts ♥, purrs & sparks ✦)',
    greenScreenHtml: 'Green screen (Mini window for <b>OBS / Streaming</b>)',
    greenScreenNote: 'Turns the character into a standalone green-screen mini window ("MirrorCat - OBS Green Screen") directly detectable in OBS Studio Window Capture.',
    launchAtLogin: 'Launch with Windows',
    navShortcuts: 'Quick Access (Keyboard Shortcuts)',
    shortcutsDescHtml: 'Click a field and press the key or combination you want to use (for example: <kbd>F8</kbd>, <kbd>Alt+M</kbd>, <kbd>Ctrl+Alt+T</kbd>).',
    scMoveHtml: 'Shortcut to <b>Move the cat</b> anywhere on the screen',
    scGhostHtml: 'Shortcut for <b>Ghost Mode</b> (click-through)',
    scPrivacyHtml: 'Shortcut for <b>Private Mode</b>',
    scVisibleHtml: 'Shortcut to <b>Show / Hide</b> the cat',
    pressKeyPlaceholder: 'Press a key…',
    navStats: 'Statistics',
    statTodayLabel: 'keys today',
    statTotalLabel: 'total keys',
    statClicksLabel: 'clicks',
    statsNote: '100% local and private: only counts keystrokes, never logs text or connects to servers.',
    navLanguage: 'Language',
    resetStatsBtn: 'Reset statistics',
    resetSettingsBtn: 'Restore all defaults',
    confirmResetStats: 'Reset all statistics?',
    keysPerSec: 'keys/s',
  },
};

let current = {};
let lastStats = { today: 0, total: 0, clicks: 0 };
let catCoatsCache = [];
let ganutriaCoatsCache = [];
let lowpolyCoatsCache = [];
let moveModeActive = false;
let gamepadConnected = false;
let textTimer = null;

const GP_PRESETS = {
  'xbox-dark': {
    gpBodyColor: '#23262f', gpGripColor: '#16181f', gpStickColor: '#111319',
    gpBtnAColor: '#2ecc71', gpBtnBColor: '#e74c3c', gpBtnXColor: '#3498db', gpBtnYColor: '#f1c40f',
    gpAccentColor: '#c6ff4d',
  },
  'xbox-white': {
    gpBodyColor: '#f3f4f8', gpGripColor: '#d5dae3', gpStickColor: '#262a34',
    gpBtnAColor: '#2ecc71', gpBtnBColor: '#e74c3c', gpBtnXColor: '#3498db', gpBtnYColor: '#f1c40f',
    gpAccentColor: '#2ecc71',
  },
  cosmic: {
    gpBodyColor: '#151224', gpGripColor: '#251d47', gpStickColor: '#0c0916',
    gpBtnAColor: '#c6ff4d', gpBtnBColor: '#ff5fa2', gpBtnXColor: '#6fe7ff', gpBtnYColor: '#f4d35e',
    gpAccentColor: '#9b6bff',
  },
  sakura: {
    gpBodyColor: '#f7dce3', gpGripColor: '#e2acb6', gpStickColor: '#5e3840',
    gpBtnAColor: '#7be0b0', gpBtnBColor: '#f27e96', gpBtnXColor: '#86c5f4', gpBtnYColor: '#fbd37a',
    gpAccentColor: '#ff7fa3',
  },
};

const getLang = () => (current.language === 'en' ? 'en' : 'es');
const t = (key) => (I18N[getLang()] && I18N[getLang()][key]) || I18N.es[key] || key;

const formatters = {
  scale: (v) => `${Math.round(v * 100)} %`,
  opacity: (v) => `${Math.round((v ?? 1) * 100)} %`,
  sleepAfter: (v) => (v >= 60 ? `${Math.floor(v / 60)} min${v % 60 ? ` ${v % 60} s` : ''}` : `${v} s`),
  voidThreshold: (v) => `${v} ${t('keysPerSec')}`,
  voiceThreshold: (v) => `${Math.round(v ?? 18)} %`,
  voiceMouthScale: (v) => `${Number(v ?? 1).toFixed(2)}×`,
  gamepadTimeout: (v) => `${Math.round(v ?? 8)} s`,
};

const prettyShortcut = (acc) =>
  String(acc || '')
    .replace('CommandOrControl', 'Ctrl')
    .replace('Control', 'Ctrl');

function populateCoatDropdowns(lang) {
  const en = lang === 'en';
  const select = $('#coatSelect');
  if (select && Array.isArray(catCoatsCache) && catCoatsCache.length > 0) {
    const prevVal = current.coatId || select.value;
    select.innerHTML = '';
    for (const c of catCoatsCache) {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = en ? (c.labelEn || c.label) : c.label;
      select.appendChild(opt);
    }
    if (prevVal) select.value = prevVal;
  }

  const gSelect = $('#ganutriaCoatSelect');
  if (gSelect && Array.isArray(ganutriaCoatsCache) && ganutriaCoatsCache.length > 0) {
    const prevVal = current.ganutriaCoatId || gSelect.value;
    gSelect.innerHTML = '';
    for (const c of ganutriaCoatsCache) {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = en ? (c.labelEn || c.label) : c.label;
      gSelect.appendChild(opt);
    }
    if (prevVal) gSelect.value = prevVal;
  }

  const lpSelect = $('#lowpolyCoatSelect');
  if (lpSelect && Array.isArray(lowpolyCoatsCache) && lowpolyCoatsCache.length > 0) {
    const prevVal = current.lowpolyCoatId || lpSelect.value;
    lpSelect.innerHTML = '';
    for (const c of lowpolyCoatsCache) {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = en ? (c.labelEn || c.label) : c.label;
      lpSelect.appendChild(opt);
    }
    if (prevVal) lpSelect.value = prevVal;
  }
}

function applyLanguage(lang) {
  const dict = I18N[lang] || I18N.es;
  document.documentElement.lang = lang;

  $('#btnToggleAll')?.setAttribute('title', dict.toggleAllTitle);
  $('#btnMinimizeWin')?.setAttribute('title', dict.minTitle);
  $('#btnCloseWin')?.setAttribute('title', dict.closeTitle);

  for (const el of $$('[data-i18n]')) {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.textContent = dict[key];
  }

  for (const el of $$('[data-i18n-html]')) {
    const key = el.dataset.i18nHtml;
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  }

  for (const inp of $$('[data-shortcut]')) {
    inp.placeholder = dict.pressKeyPlaceholder;
  }

  if (btnMoveCat) {
    btnMoveCat.textContent = moveModeActive ? dict.btnMoveCatActive : dict.btnMoveCat;
  }

  populateCoatDropdowns(lang);

  for (const btn of $$('[data-lang]')) {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  }
}

function render(s) {
  current = s;
  const lang = getLang();
  applyLanguage(lang);

  // Controles directos data-key
  for (const input of $$('[data-key]')) {
    const key = input.dataset.key;
    if (document.activeElement === input && input.type === 'text') continue;
    if (input.type === 'checkbox') input.checked = Boolean(s[key]);
    else if (s[key] !== undefined) input.value = s[key];
  }

  // Habilitar / deshabilitar filas dependientes (Frenesí, Voz, Mando)
  $('#voidThresholdRow')?.classList.toggle('disabled', s.voidEnabled === false);
  $('#petNameRow')?.classList.toggle('disabled', s.showName === false);
  $('#gamepadTimeoutRow')?.classList.toggle('disabled', s.showGamepad === false);
  const voiceOff = !s.voiceEnabled;
  for (const id of ['#voiceDeviceRow', '#voiceMeterBox', '#voiceThresholdRow', '#voiceMouthScaleRow', '#voiceHeadBobRow', '#voiceWakeRow']) {
    $(id)?.classList.toggle('disabled', voiceOff);
  }
  const threshMark = $('#voiceThresholdMarker');
  if (threshMark) threshMark.style.left = `${Math.max(4, Math.min(96, s.voiceThreshold ?? 18))}%`;
  updateGpBadge();

  // Outputs formateados
  for (const out of $$('[data-out]')) {
    const key = out.dataset.out;
    out.textContent = formatters[key] ? formatters[key](s[key]) : s[key];
  }

  // Atajos configurables
  for (const inp of $$('[data-shortcut]')) {
    if (inp.classList.contains('recording')) continue;
    const key = inp.dataset.shortcut;
    inp.value = prettyShortcut(s[key]);
  }

  // Pelaje personalizado del Gato
  const cc = s.customCoat || {};
  const ccPattern = $('#ccPattern');
  if (ccPattern && cc.pattern) ccPattern.value = cc.pattern;
  for (const input of $$('[data-cc]')) {
    const k = input.dataset.cc;
    if (cc[k]) input.value = cc[k];
  }
  if (s.coatId === 'custom') {
    $('#customCoatDetails')?.setAttribute('open', '');
  }

  // Pelaje personalizado de la Ganutria
  const gcc = s.ganutriaCustomCoat || {};
  for (const input of $$('[data-gcc]')) {
    const k = input.dataset.gcc;
    if (gcc[k]) input.value = gcc[k];
  }
  if (s.ganutriaCoatId === 'ganutria-custom') {
    $('#ganutriaCustomCoatDetails')?.setAttribute('open', '');
  }

  // Pelaje personalizado del Gato Low-Poly
  const lcc = s.lowpolyCustomCoat || {};
  for (const input of $$('[data-lcc]')) {
    const k = input.dataset.lcc;
    if (lcc[k]) input.value = lcc[k];
  }
  if (s.lowpolyCoatId === 'lowpoly-custom') {
    $('#lowpolyCustomCoatDetails')?.setAttribute('open', '');
  }

  // Controles de anatomía 3D independientes por personaje (Gato / Ganutria / Low-Poly)
  const activeChar = getActiveChar(s);
  const shapeKey = getShapeKeyFor(activeChar);
  const defaultShape = getDefaultShapeFor(activeChar);
  const sh = { ...defaultShape, ...(s[shapeKey] || {}) };
  for (const input of $$('[data-shape]')) {
    const k = input.dataset.shape;
    input.value = sh[k];
    const out = $(`[data-shape-out="${k}"]`);
    if (out) out.textContent = Number(sh[k]).toFixed(2);
  }

  // Selector de personaje (Gato vs Ganutria)
  for (const btn of $$('[data-char]')) {
    btn.classList.toggle('active', btn.dataset.char === activeChar);
  }

  // Swatches de color
  for (const group of $$('.swatches')) {
    const value = String(s[group.dataset.target] || '').toLowerCase();
    for (const b of group.children) b.classList.toggle('active', b.dataset.color === value);
  }

  renderStats(lastStats);
}

function renderStats(st) {
  lastStats = st || lastStats;
  const loc = getLang() === 'en' ? 'en-US' : 'es';
  $('#statToday').textContent = (lastStats.today || 0).toLocaleString(loc);
  $('#statTotal').textContent = (lastStats.total || 0).toLocaleString(loc);
  $('#statClicks').textContent = (lastStats.clicks || 0).toLocaleString(loc);
}

const send = (patch) => window.gato.updateSettings(patch).then(render);

// Controles de ventana (Minimizar y Cerrar) en la esquina superior derecha del recuadro
$('#btnMinimizeWin')?.addEventListener('click', () => {
  window.gato.minimizeSettings?.();
});
$('#btnCloseWin')?.addEventListener('click', () => {
  window.gato.closeSettings?.();
});

// Acordeón moderno estilo Flow UI para los 9 bloques principales
for (const block of $$('.nav-block')) {
  const trigger = block.querySelector('.nav-trigger');
  trigger?.addEventListener('click', () => {
    const isOpen = block.classList.toggle('open');
    trigger.setAttribute('aria-expanded', String(isOpen));
  });
}

// Botón superior para expandir o contraer todos los bloques de golpe
$('#btnToggleAll')?.addEventListener('click', () => {
  const blocks = $$('.nav-block');
  const anyClosed = blocks.some((b) => !b.classList.contains('open'));
  for (const b of blocks) {
    b.classList.toggle('open', anyClosed);
    b.querySelector('.nav-trigger')?.setAttribute('aria-expanded', String(anyClosed));
  }
});

// Botones de selección de personaje (Gato vs Ganutria)
for (const btn of $$('[data-char]')) {
  btn.addEventListener('click', () => send({ character: btn.dataset.char }));
}

// Botones de selección de idioma (Español vs English)
for (const btn of $$('[data-lang]')) {
  btn.addEventListener('click', () => send({ language: btn.dataset.lang }));
}

// Botones de trucos y reacciones en vivo
for (const btn of $$('[data-act]')) {
  btn.addEventListener('click', () => window.gato.triggerAction(btn.dataset.act));
}

// Controles generales con data-key
for (const input of $$('[data-key]')) {
  const key = input.dataset.key;
  const handler = () => {
    if (input.type === 'checkbox') return send({ [key]: input.checked });
    if (input.type === 'range') {
      const v = Number(input.value);
      const out = $(`[data-out="${key}"]`);
      if (out) out.textContent = formatters[key] ? formatters[key](v) : v;
      return send({ [key]: v });
    }
    if (input.type === 'text') {
      clearTimeout(textTimer);
      textTimer = setTimeout(() => send({ [key]: input.value.trim() || 'MirrorCat' }), 250);
      return undefined;
    }
    if (key === 'coatId') {
      const targetChar = current.character === 'lowpoly' ? 'lowpoly' : 'cat';
      return send({ character: targetChar, coatId: input.value });
    }
    if (key === 'ganutriaCoatId') {
      const targetChar = current.character === 'ganutria-lowpoly' ? 'ganutria-lowpoly' : 'ganutria';
      return send({ character: targetChar, ganutriaCoatId: input.value });
    }
    if (key === 'lowpolyCoatId') {
      return send({ character: 'lowpoly', lowpolyCoatId: input.value });
    }
    return send({ [key]: input.value });
  };
  const evName = (input.type === 'checkbox' || input.tagName === 'SELECT') ? 'change' : 'input';
  input.addEventListener(evName, handler);
}

// Grabador interactivo de teclas de atajo (Modo Fantasma, Modo Privado, Mostrar/Esconder)
function eventToAccelerator(e) {
  const modOnly = ['Control', 'Shift', 'Alt', 'Meta', 'OS'];
  if (modOnly.includes(e.key)) return null;

  const parts = [];
  if (e.ctrlKey || e.metaKey) parts.push('CommandOrControl');
  if (e.altKey) parts.push('Alt');
  if (e.shiftKey) parts.push('Shift');

  let key = e.key;
  if (key === ' ') key = 'Space';
  else if (key === 'Escape') return 'Escape';
  else if (key === 'ArrowUp') key = 'Up';
  else if (key === 'ArrowDown') key = 'Down';
  else if (key === 'ArrowLeft') key = 'Left';
  else if (key === 'ArrowRight') key = 'Right';
  else if (key === '+') key = 'Plus';
  else if (key.length === 1) key = key.toUpperCase();

  parts.push(key);
  return parts.join('+');
}

for (const inp of $$('[data-shortcut]')) {
  const key = inp.dataset.shortcut;

  inp.addEventListener('focus', () => {
    inp.classList.add('recording');
    inp.value = t('pressKeyPlaceholder');
  });

  inp.addEventListener('blur', () => {
    inp.classList.remove('recording');
    inp.value = prettyShortcut(current[key]);
  });

  inp.addEventListener('keydown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const acc = eventToAccelerator(e);
    if (!acc) return;
    if (acc === 'Escape') {
      inp.blur();
      return;
    }
    inp.classList.remove('recording');
    send({ [key]: acc }).then(() => inp.blur());
  });
}

// Controles de pelaje personalizado del Gato y Gato Low-Poly
$('#ccPattern')?.addEventListener('change', (e) => {
  const targetChar = current.character === 'lowpoly' ? 'lowpoly' : 'cat';
  send({
    character: targetChar,
    coatId: 'custom',
    customCoat: { ...(current.customCoat || {}), pattern: e.target.value },
  });
});

for (const input of $$('[data-cc]')) {
  input.addEventListener('input', () => {
    const k = input.dataset.cc;
    const targetChar = current.character === 'lowpoly' ? 'lowpoly' : 'cat';
    send({
      character: targetChar,
      coatId: 'custom',
      customCoat: { ...(current.customCoat || {}), [k]: input.value },
    });
  });
}

// Controles de pelaje personalizado de la Ganutria y Ganutria Low-Poly
for (const input of $$('[data-gcc]')) {
  input.addEventListener('input', () => {
    const k = input.dataset.gcc;
    const targetChar = current.character === 'ganutria-lowpoly' ? 'ganutria-lowpoly' : 'ganutria';
    send({
      character: targetChar,
      ganutriaCoatId: 'ganutria-custom',
      ganutriaCustomCoat: { ...(current.ganutriaCustomCoat || {}), [k]: input.value },
    });
  });
}

// Controles de pelaje personalizado del Gato Low-Poly
for (const input of $$('[data-lcc]')) {
  input.addEventListener('input', () => {
    const k = input.dataset.lcc;
    send({
      character: 'lowpoly',
      lowpolyCoatId: 'lowpoly-custom',
      lowpolyCustomCoat: { ...(current.lowpolyCustomCoat || {}), [k]: input.value },
    });
  });
}

// Controles de anatomía 3D (shape para Gato, ganutriaShape para Ganutria, lowpolyShape para Low-Poly)
for (const input of $$('[data-shape]')) {
  input.addEventListener('input', () => {
    const k = input.dataset.shape;
    const v = Number(input.value);
    const out = $(`[data-shape-out="${k}"]`);
    if (out) out.textContent = v.toFixed(2);
    const activeChar = getActiveChar(current);
    const shapeKey = getShapeKeyFor(activeChar);
    const defaultShape = getDefaultShapeFor(activeChar);
    send({ [shapeKey]: { ...(current[shapeKey] || defaultShape), [k]: v } });
  });
}

$('#resetShape')?.addEventListener('click', () => {
  const activeChar = getActiveChar(current);
  const shapeKey = getShapeKeyFor(activeChar);
  const defaultShape = getDefaultShapeFor(activeChar);
  send({ [shapeKey]: { ...defaultShape } });
});

// Botones de movimiento libre del gato por toda la pantalla
const btnMoveCat = $('#btnMoveCat');
btnMoveCat?.addEventListener('click', () => {
  window.gato.toggleMoveMode();
});
$('#btnResetPos')?.addEventListener('click', () => {
  window.gato.resetPosition();
});
window.gato.onMoveMode?.((active) => {
  moveModeActive = Boolean(active);
  if (!btnMoveCat) return;
  btnMoveCat.classList.toggle('active-move', moveModeActive);
  btnMoveCat.textContent = moveModeActive ? t('btnMoveCatActive') : t('btnMoveCat');
});

function updateGpBadge() {
  const badge = $('#gpStatusBadge');
  if (!badge) return;
  badge.classList.toggle('connected', gamepadConnected);
  badge.textContent = gamepadConnected ? t('gpConnected') : t('gpDisconnected');
}

async function populateMicrophones() {
  const sel = $('#voiceDeviceSelect');
  if (!sel) return;
  const saved = current.voiceDeviceId || '';
  sel.innerHTML = '';
  const defOpt = document.createElement('option');
  defOpt.value = '';
  defOpt.textContent = t('voiceDefaultMic');
  sel.appendChild(defOpt);
  try {
    if (navigator.mediaDevices?.enumerateDevices) {
      const devices = await navigator.mediaDevices.enumerateDevices();
      let idx = 1;
      for (const d of devices) {
        if (d.kind !== 'audioinput') continue;
        if (!d.deviceId || d.deviceId === 'default' || d.deviceId === 'communications') continue;
        const opt = document.createElement('option');
        opt.value = d.deviceId;
        opt.textContent = d.label || `Mic ${idx++}`;
        sel.appendChild(opt);
      }
    }
  } catch { /* ignore */ }
  sel.value = [...sel.options].some((o) => o.value === saved) ? saved : '';
}

$('#btnRefreshMics')?.addEventListener('click', () => populateMicrophones());

for (const btn of $$('[data-gp-preset]')) {
  btn.addEventListener('click', () => {
    const preset = GP_PRESETS[btn.dataset.gpPreset];
    if (preset) send(preset);
  });
}

// Muestras rápidas de color
for (const group of $$('.swatches')) {
  for (const b of group.children) {
    b.style.background = b.dataset.color;
    b.addEventListener('click', () => send({ [group.dataset.target]: b.dataset.color }));
  }
}

$('#resetStats').addEventListener('click', async () => {
  if (confirm(t('confirmResetStats'))) renderStats(await window.gato.resetStats());
});
$('#resetSettings').addEventListener('click', async () => {
  render(await window.gato.resetSettings());
});

(async function init() {
  const [s, st, info] = await Promise.all([
    window.gato.getSettings(), window.gato.getStats(), window.gato.getInfo(),
  ]);

  if ($('#versionTag') && info?.version) {
    $('#versionTag').textContent = `v${info.version}`;
  }

  catCoatsCache = info.catCoats || info.coats || [];
  ganutriaCoatsCache = info.ganutriaCoats || [];
  lowpolyCoatsCache = info.lowpolyCoats || [];
  gamepadConnected = Boolean(info.gamepadConnected);

  lastStats = st;
  render(s);
  renderStats(st);
  await populateMicrophones();
  $('#hookWarning').classList.toggle('hidden', info.hookActive);

  window.gato.onSettings((next) => {
    render(next);
    if (next?.voiceEnabled) populateMicrophones();
  });
  window.gato.onStats(renderStats);
  window.gato.onGamepad?.((gp) => {
    gamepadConnected = Boolean(gp?.connected);
    updateGpBadge();
  });
  window.gato.onVoiceLevel?.((rawPct) => {
    const pct = Math.max(0, Math.min(100, Math.round(Number(rawPct) || 0)));
    const fill = $('#voiceMeterFill');
    const out = $('#voiceMeterPct');
    if (fill) {
      fill.style.width = `${pct}%`;
      fill.classList.toggle('speaking', pct > (current.voiceThreshold ?? 18));
    }
    if (out) out.textContent = `${pct} %`;
  });
})();
