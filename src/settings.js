// MirrorCat — Modern Settings Controller (v1.3.0, English default / Español)
'use strict';

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

const DEFAULT_CAT_SHAPE = {
  headSize: 1.06,
  earSize: 1.12,
  eyeSize: 1.24,
  eyeTilt: -0.05,
  bodyW: 0.90,
  footSize: 0.98,
  tailThick: 0.94,
};

const DEFAULT_GANUTRIA_SHAPE = {
  headSize: 1.00,
  earSize: 0.84,
  eyeSize: 1.18,
  eyeTilt: -0.02,
  bodyW: 0.82,
  footSize: 0.82,
  tailThick: 0.86,
};

const DEFAULT_LOWPOLY_SHAPE = {
  headSize: 1.04,
  earSize: 1.08,
  eyeSize: 1.08,
  eyeTilt: -0.04,
  bodyW: 0.90,
  footSize: 0.96,
  tailThick: 0.96,
};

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
  en: {
    minTitle: 'Minimize',
    closeTitle: 'Close',
    hookWarning: 'Global keyboard detection could not be enabled. Your companion will follow your mouse, but will not react to keys outside its window.',

    // Tabs
    tabCompanion: 'Companion',
    tabControls: 'Controls',
    tabVoice: 'Voice',
    tabWindow: 'Window & OBS',
    tabShortcuts: 'Shortcuts & Stats',

    // Pane headers
    paneCompanionTitle: 'Your Companion',
    paneCompanionSub: 'Pick a character, choose a fur style, and customize its look.',
    paneControlsTitle: 'Controls & Effects',
    paneControlsSub: 'Keyboard, mouse, controller, and Cosmic Frenzy reactions.',
    paneVoiceTitle: 'Voice & Microphone',
    paneWindowTitle: 'Window & OBS',
    paneWindowSub: 'Streaming capture, screen placement, and desktop behavior.',
    paneShortcutsTitle: 'Shortcuts & Stats',
    paneShortcutsSub: 'Your local keystroke counter and global hotkeys.',

    // Companion tab
    cardCharacter: 'Character',
    charCat: 'Cat',
    charGanutria: 'Ganutria',
    charLowpoly: 'Low-Poly Cat',
    charGanutriaLowpoly: 'Low-Poly Ganutria',
    tagChibi: 'Chibi 2D',
    tagLowpoly: '3D Faceted',

    catFurTitle: 'Cat Fur',
    catFurLabel: 'Coat style',
    catCustomCoatSummary: 'Customize cat fur & eyes',
    ccPatternLabel: 'Fur pattern',
    patSolid: 'Minimalist solid',
    patTuxedo: 'Tuxedo',
    patBicolor: 'Bicolor (V-mask)',
    patTabby: 'Minimalist tabby',
    patTabbyWhite: 'Maine Coon',
    patBengal: 'Bengal rosettes',
    patCalico: 'Calico patches',
    patTortie: 'Tortoiseshell',
    patPoints: 'Siamese points',
    patRagdoll: 'Ragdoll',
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
    otterFurLabel: 'Coat style',
    otterCustomCoatSummary: 'Customize Ganutria colors',
    gccFur: 'Base coat',
    gccPatch: 'Chest & muzzle',
    gccBean: 'Paw pads',
    gccStripe: 'Hands, paws & tail',
    gccInner: 'Inner ears',
    gccEye: 'Eye color',

    cardAppearance: 'Appearance',
    scaleLabel: 'Size',
    opacityLabel: 'Opacity',
    outlineLabel: 'Light outline around character',
    advModelSummary: 'Sculpt proportions (Advanced)',
    shHead: 'Head size',
    shEar: 'Ear size',
    shEye: 'Eye size',
    shTilt: 'Eye tilt',
    shBody: 'Body width',
    shFoot: 'Paw size',
    shTail: 'Tail thickness',
    resetShapeBtn: 'Reset proportions',

    cardTricks: 'Live Reactions ✦',
    actHappy: '♥ Pet',
    actLick: '🐾 Lick paw',
    actStretch: '🙆 Stretch',
    actYawn: '🥱 Yawn',
    actPounce: '⚡ Pounce',
    actEar: '👂 Ears',
    actTilt: '🤔 Tilt head',
    actSleep: '💤 Sleep',

    // Controls tab
    cardKeyboardMouse: 'Keyboard & Mouse',
    showKeyboard: 'Show keyboard',
    showMouse: 'Show mouse & scroll wheel',
    leftHandedMouse: 'Left-handed layout',
    capLetters: 'Show letters on keys',
    keyLabels: 'Floating pressed-key badge',
    holdKeys: 'Hold paw down while key is pressed',
    kbMouseColorsSummary: 'Customize keyboard, mouse & badge colors',
    boardColor: 'Keyboard base',
    keyColor: 'Key glow',
    mouseBodyColor: 'Mouse body',
    mouseColor: 'Clicks & wheel',
    chipBg: 'Badge background',
    chipText: 'Badge text',
    chipBorder: 'Badge border',

    gpSectionTitle: 'Controller',
    gpConnected: 'Connected',
    gpDisconnected: 'No controller',
    showGamepad: 'Auto-switch to controller when active',
    gamepadTimeoutLabel: 'Return to keyboard after',
    gpColorsSummary: 'Customize controller colors',
    gpPresetDark: 'Classic Black',
    gpPresetWhite: 'Classic White',
    gpPresetCosmic: 'Cosmic',
    gpPresetSakura: 'Sakura',
    gpBodyColor: 'Shell',
    gpGripColor: 'Grips & triggers',
    gpStickColor: 'Sticks & D-Pad',
    gpAccentColor: 'Center glow',
    gpBtnAColor: 'Button A',
    gpBtnBColor: 'Button B',
    gpBtnXColor: 'Button X',
    gpBtnYColor: 'Button Y',

    cosmicSummary: 'Cosmic Frenzy ✦',
    voidEnabledShort: 'Aura & sparks when typing fast',
    voidThresholdLabel: 'Trigger speed',
    cosmicColorsSummary: 'Cosmic eye & aura colors',
    eyeColorLabel: 'Cosmic eye color',
    accentColorLabel: 'Aura & particle color',

    // Voice tab
    voiceDesc: 'Animates your companion’s mouth when you talk. 100% local — never records or sends audio.',
    cardMic: 'Microphone',
    localBadge: '100% Local',
    voiceEnabledShort: 'Enable voice lip-sync',
    voiceDeviceLabel: 'Input device',
    voiceDefaultMic: 'System default',
    voiceMeterLabel: 'Live input level',
    cardVoiceTuning: 'Voice Tuning',
    voiceThresholdLabel: 'Noise gate threshold',
    voiceMouthScaleLabel: 'Mouth opening',
    voiceHeadBob: 'Gentle head bob while talking',
    voiceWakeOnTalk: 'Wake companion when you speak',

    // Window & OBS tab
    cardObs: 'OBS / Streaming',
    greenScreenShort: 'Green screen mini window',
    greenScreenNote: 'Turns your companion into a standalone window ("MirrorCat - OBS Green Screen") ready for OBS Window Capture.',
    cardPosition: 'Position',
    freeMoveShort: 'Move freely anywhere on screen',
    dragModeRow: 'Quick placement',
    btnMoveCat: '✥ Enable drag',
    btnMoveCatActive: '✓ Dragging active',
    btnResetPos: '⤾ Reset corner',
    cardBehavior: 'Behavior',
    overFullscreenShort: 'Stay visible over fullscreen games',
    overFullscreenNote: 'For DirectX 11/12 or Vulkan games, use Borderless Fullscreen (Borderless Window).',
    alwaysOnTop: 'Always on top of windows',
    clickThrough: 'Ghost mode (click-through)',
    privacyMode: 'Private mode (sunglasses & hide keys)',
    followEverywhere: 'Follow mouse cursor everywhere',
    particles: 'Particles (hearts, purrs & sparks)',
    sleepAfterLabel: 'Falls asleep after',
    launchAtLogin: 'Launch with Windows',

    // Shortcuts & Stats tab
    navStats: 'Activity',
    statTodayLabel: 'Keys today',
    statTotalLabel: 'Total keys',
    statClicksLabel: 'Clicks',
    statsNote: '100% local & private: counts presses only, never logs typed text.',
    navShortcuts: 'Global Shortcuts',
    shortcutsDescHtml: 'Click any field and press a key or combo (e.g. <kbd>F8</kbd>, <kbd>Ctrl+Alt+T</kbd>).',
    scMoveShort: 'Move companion',
    scGhostShort: 'Ghost mode (click-through)',
    scPrivacyShort: 'Private mode',
    scVisibleShort: 'Show / Hide companion',
    scVoiceShort: 'Toggle voice mode',
    pressKeyPlaceholder: 'Press a key…',

    resetStatsBtn: 'Reset stats',
    resetSettingsBtn: 'Restore defaults',
    confirmResetStats: 'Reset all keystroke statistics?',
    confirmResetSettings: 'Restore all settings to defaults?',
    keysPerSec: 'keys/s',
  },
  es: {
    minTitle: 'Minimizar',
    closeTitle: 'Cerrar',
    hookWarning: 'No se pudo activar la detección global del teclado. Tu compañero seguirá tu mouse, pero no reaccionará a teclas fuera de su ventana.',

    // Tabs
    tabCompanion: 'Compañero',
    tabControls: 'Controles',
    tabVoice: 'Voz',
    tabWindow: 'Ventana y OBS',
    tabShortcuts: 'Atajos y Stats',

    // Pane headers
    paneCompanionTitle: 'Tu Compañero',
    paneCompanionSub: 'Elige tu personaje, su pelaje y ajusta su apariencia.',
    paneControlsTitle: 'Controles y Efectos',
    paneControlsSub: 'Teclado, ratón, mando y reacciones de Frenesí Cósmico.',
    paneVoiceTitle: 'Voz y Micrófono',
    paneWindowTitle: 'Ventana y OBS',
    paneWindowSub: 'Captura para streaming, posición y comportamiento en escritorio.',
    paneShortcutsTitle: 'Atajos y Estadísticas',
    paneShortcutsSub: 'Tu contador local de pulsaciones y teclas rápidas.',

    // Companion tab
    cardCharacter: 'Personaje',
    charCat: 'Gato',
    charGanutria: 'Ganutria',
    charLowpoly: 'Gato Low-Poly',
    charGanutriaLowpoly: 'Ganutria Low-Poly',
    tagChibi: 'Chibi 2D',
    tagLowpoly: '3D Low-Poly',

    catFurTitle: 'Pelaje del Gato',
    catFurLabel: 'Estilo de pelaje',
    catCustomCoatSummary: 'Personalizar pelaje y ojos del gato',
    ccPatternLabel: 'Patrón de pelaje',
    patSolid: 'Liso minimalista',
    patTuxedo: 'Esmoquin',
    patBicolor: 'Bicolor (máscara en V)',
    patTabby: 'Atigrado minimalista',
    patTabbyWhite: 'Maine Coon',
    patBengal: 'Bengalí (rosetas)',
    patCalico: 'Calicó (parches)',
    patTortie: 'Carey',
    patPoints: 'Siamés',
    patRagdoll: 'Ragdoll',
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
    otterFurLabel: 'Estilo de pelaje',
    otterCustomCoatSummary: 'Personalizar colores de la Ganutria',
    gccFur: 'Pelaje base',
    gccPatch: 'Pecho y hocico',
    gccBean: 'Almohadillas',
    gccStripe: 'Manos, patas y cola',
    gccInner: 'Interior orejas',
    gccEye: 'Color de ojos',

    cardAppearance: 'Apariencia',
    scaleLabel: 'Tamaño',
    opacityLabel: 'Opacidad',
    outlineLabel: 'Borde claro alrededor del personaje',
    advModelSummary: 'Esculpir proporciones (Avanzado)',
    shHead: 'Tamaño de cabeza',
    shEar: 'Tamaño de orejas',
    shEye: 'Tamaño de ojos',
    shTilt: 'Inclinación de ojos',
    shBody: 'Ancho del cuerpo',
    shFoot: 'Tamaño de patitas',
    shTail: 'Grosor de la cola',
    resetShapeBtn: 'Restaurar proporciones',

    cardTricks: 'Reacciones en Vivo ✦',
    actHappy: '♥ Acariciar',
    actLick: '🐾 Patita',
    actStretch: '🙆 Estirar',
    actYawn: '🥱 Bostezar',
    actPounce: '⚡ Saltar',
    actEar: '👂 Orejas',
    actTilt: '🤔 Ladear',
    actSleep: '💤 Dormir',

    // Controls tab
    cardKeyboardMouse: 'Teclado y Ratón',
    showKeyboard: 'Mostrar teclado',
    showMouse: 'Mostrar ratón con rueda',
    leftHandedMouse: 'Modo zurdo',
    capLetters: 'Mostrar letras en teclas',
    keyLabels: 'Etiqueta flotante de tecla',
    holdKeys: 'Mantener patita al pulsar',
    kbMouseColorsSummary: 'Personalizar colores de teclado, ratón y etiqueta',
    boardColor: 'Base del teclado',
    keyColor: 'Brillo de teclas',
    mouseBodyColor: 'Cuerpo del ratón',
    mouseColor: 'Clics y rueda',
    chipBg: 'Fondo de etiqueta',
    chipText: 'Texto de etiqueta',
    chipBorder: 'Borde de etiqueta',

    gpSectionTitle: 'Mando',
    gpConnected: 'Conectado',
    gpDisconnected: 'Sin mando',
    showGamepad: 'Cambiar automáticamente al usar mando',
    gamepadTimeoutLabel: 'Volver al teclado tras',
    gpColorsSummary: 'Personalizar colores del mando',
    gpPresetDark: 'Negro Clásico',
    gpPresetWhite: 'Blanco Clásico',
    gpPresetCosmic: 'Cósmico',
    gpPresetSakura: 'Sakura',
    gpBodyColor: 'Carcasa',
    gpGripColor: 'Agarres y gatillos',
    gpStickColor: 'Palancas y cruceta',
    gpAccentColor: 'Luz central',
    gpBtnAColor: 'Botón A',
    gpBtnBColor: 'Botón B',
    gpBtnXColor: 'Botón X',
    gpBtnYColor: 'Botón Y',

    cosmicSummary: 'Frenesí Cósmico ✦',
    voidEnabledShort: 'Aura y chispas al escribir rápido',
    voidThresholdLabel: 'Velocidad de activación',
    cosmicColorsSummary: 'Colores de ojos y aura cósmica',
    eyeColorLabel: 'Color de ojos (Cósmico)',
    accentColorLabel: 'Color de aura y partículas',

    // Voice tab
    voiceDesc: 'Mueve la boca del personaje en vivo al hablar. 100 % local — nunca graba ni envía audio.',
    cardMic: 'Micrófono',
    localBadge: '100 % Local',
    voiceEnabledShort: 'Activar detección de voz',
    voiceDeviceLabel: 'Dispositivo',
    voiceDefaultMic: 'Predeterminado del sistema',
    voiceMeterLabel: 'Nivel en vivo',
    cardVoiceTuning: 'Ajustes de Voz',
    voiceThresholdLabel: 'Umbral (filtro de ruido)',
    voiceMouthScaleLabel: 'Apertura de boca',
    voiceHeadBob: 'Mover cabecita al hablar',
    voiceWakeOnTalk: 'Despertar al escuchar tu voz',

    // Window & OBS tab
    cardObs: 'OBS / Streaming',
    greenScreenShort: 'Mini ventana de pantalla verde',
    greenScreenNote: 'Convierte al personaje en una ventana independiente ("MirrorCat - OBS Green Screen") lista para Captura de ventana en OBS.',
    cardPosition: 'Posición',
    freeMoveShort: 'Mover libremente por toda la pantalla',
    dragModeRow: 'Ubicación rápida',
    btnMoveCat: '✥ Activar arrastre',
    btnMoveCatActive: '✓ Arrastre activo',
    btnResetPos: '⤾ Volver a esquina',
    cardBehavior: 'Comportamiento',
    overFullscreenShort: 'Visible encima de juegos fullscreen',
    overFullscreenNote: 'En juegos DirectX 11/12 o Vulkan, usa Pantalla completa sin bordes (Borderless Window).',
    alwaysOnTop: 'Siempre encima de ventanas',
    clickThrough: 'Modo fantasma (atravesar clics)',
    privacyMode: 'Modo privado (lentes y ocultar teclas)',
    followEverywhere: 'Seguir cursor por toda la pantalla',
    particles: 'Partículas (corazones, ronroneos y chispas)',
    sleepAfterLabel: 'Se duerme tras',
    launchAtLogin: 'Iniciar con Windows',

    // Shortcuts & Stats tab
    navStats: 'Actividad',
    statTodayLabel: 'Teclas hoy',
    statTotalLabel: 'Teclas en total',
    statClicksLabel: 'Clics',
    statsNote: '100 % local y privado: solo cuenta pulsaciones, jamás registra texto.',
    navShortcuts: 'Atajos Globales',
    shortcutsDescHtml: 'Haz clic en un campo y presiona una tecla o combinación (ej. <kbd>F8</kbd>, <kbd>Ctrl+Alt+T</kbd>).',
    scMoveShort: 'Mover compañero',
    scGhostShort: 'Modo fantasma (atravesar clics)',
    scPrivacyShort: 'Modo privado',
    scVisibleShort: 'Mostrar / Esconder',
    scVoiceShort: 'Activar / Desactivar voz',
    pressKeyPlaceholder: 'Presiona una tecla…',

    resetStatsBtn: 'Reiniciar stats',
    resetSettingsBtn: 'Restaurar valores',
    confirmResetStats: '¿Reiniciar todas las estadísticas?',
    confirmResetSettings: '¿Restaurar toda la configuración por defecto?',
    keysPerSec: 'teclas/s',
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

const getLang = () => (current.language === 'es' ? 'es' : 'en');
const t = (key) => (I18N[getLang()] && I18N[getLang()][key]) || I18N.en[key] || key;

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

// Sidebar tab navigation
for (const tabBtn of $$('.tab-btn')) {
  tabBtn.addEventListener('click', () => {
    const target = tabBtn.dataset.tab;
    for (const b of $$('.tab-btn')) {
      const active = b.dataset.tab === target;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    }
    for (const pane of $$('.tab-pane')) {
      pane.classList.toggle('active', pane.dataset.pane === target);
    }
    const content = $('.content');
    if (content) content.scrollTop = 0;
  });
}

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
}

function applyLanguage(lang) {
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang;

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

  for (const input of $$('[data-key]')) {
    const key = input.dataset.key;
    if (document.activeElement === input && input.type === 'text') continue;
    if (input.type === 'checkbox') input.checked = Boolean(s[key]);
    else if (s[key] !== undefined) input.value = s[key];
  }

  // Contextual fur card: only show the active species's fur selector
  const activeChar = getActiveChar(s);
  const isGanutria = activeChar === 'ganutria' || activeChar === 'ganutria-lowpoly';
  $('#catSkinsSection')?.classList.toggle('hidden', isGanutria);
  $('#ganutriaSkinsSection')?.classList.toggle('hidden', !isGanutria);

  // Dependent row states
  $('#voidThresholdRow')?.classList.toggle('disabled', s.voidEnabled === false);
  $('#gamepadTimeoutRow')?.classList.toggle('disabled', s.showGamepad === false);
  const voiceOff = !s.voiceEnabled;
  for (const id of ['#voiceDeviceRow', '#voiceMeterBox', '#voiceThresholdRow', '#voiceMouthScaleRow', '#voiceHeadBobRow', '#voiceWakeRow']) {
    $(id)?.classList.toggle('disabled', voiceOff);
  }
  const threshMark = $('#voiceThresholdMarker');
  if (threshMark) threshMark.style.left = `${Math.max(4, Math.min(96, s.voiceThreshold ?? 18))}%`;
  updateGpBadge();

  for (const out of $$('[data-out]')) {
    const key = out.dataset.out;
    out.textContent = formatters[key] ? formatters[key](s[key]) : s[key];
  }

  for (const inp of $$('[data-shortcut]')) {
    if (inp.classList.contains('recording')) continue;
    const key = inp.dataset.shortcut;
    inp.value = prettyShortcut(s[key]);
  }

  // Custom Cat coat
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

  // Custom Ganutria coat
  const gcc = s.ganutriaCustomCoat || {};
  for (const input of $$('[data-gcc]')) {
    const k = input.dataset.gcc;
    if (gcc[k]) input.value = gcc[k];
  }
  if (s.ganutriaCoatId === 'ganutria-custom') {
    $('#ganutriaCustomCoatDetails')?.setAttribute('open', '');
  }

  // 3D anatomy controls per active character
  const shapeKey = getShapeKeyFor(activeChar);
  const defaultShape = getDefaultShapeFor(activeChar);
  const sh = { ...defaultShape, ...(s[shapeKey] || {}) };
  for (const input of $$('[data-shape]')) {
    const k = input.dataset.shape;
    input.value = sh[k];
    const out = $(`[data-shape-out="${k}"]`);
    if (out) out.textContent = Number(sh[k]).toFixed(2);
  }

  for (const btn of $$('[data-char]')) {
    btn.classList.toggle('active', btn.dataset.char === activeChar);
  }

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

$('#btnMinimizeWin')?.addEventListener('click', () => window.gato.minimizeSettings?.());
$('#btnCloseWin')?.addEventListener('click', () => window.gato.closeSettings?.());

for (const btn of $$('[data-char]')) {
  btn.addEventListener('click', () => send({ character: btn.dataset.char }));
}

for (const btn of $$('[data-lang]')) {
  btn.addEventListener('click', () => send({ language: btn.dataset.lang }));
}

for (const btn of $$('[data-act]')) {
  btn.addEventListener('click', () => window.gato.triggerAction(btn.dataset.act));
}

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
    return send({ [key]: input.value });
  };
  const evName = (input.type === 'checkbox' || input.tagName === 'SELECT') ? 'change' : 'input';
  input.addEventListener(evName, handler);
}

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

const btnMoveCat = $('#btnMoveCat');
btnMoveCat?.addEventListener('click', () => window.gato.toggleMoveMode());
$('#btnResetPos')?.addEventListener('click', () => window.gato.resetPosition());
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

for (const group of $$('.swatches')) {
  for (const b of group.children) {
    b.style.background = b.dataset.color;
    b.addEventListener('click', () => send({ [group.dataset.target]: b.dataset.color }));
  }
}

$('#resetStats')?.addEventListener('click', async () => {
  if (confirm(t('confirmResetStats'))) renderStats(await window.gato.resetStats());
});
$('#resetSettings')?.addEventListener('click', async () => {
  if (confirm(t('confirmResetSettings'))) render(await window.gato.resetSettings());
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
