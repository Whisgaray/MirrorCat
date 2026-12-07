// MirrorCat — Proceso principal de Electron
// Motor 3D completo (seguimiento ocular/cabeza 3D, teclado 3D tecla por tecla,
// ratón 3D con rueda y animaciones vivas), modo pantalla completa para juegos,
// atajos personalizables para Modo Fantasma y Modo Privado, y Frenesí Cósmico.

const {
  app, BrowserWindow, Tray, Menu, nativeImage, screen, ipcMain, globalShortcut, dialog, session,
} = require('electron');
const path = require('path');
const fs = require('fs');

// XInput nativo en Windows vía koffi (lectura de mando Xbox en segundo plano incluso encima de juegos)
let koffi = null;
try {
  koffi = require('koffi');
} catch (err) {
  console.warn('[MirrorCat] koffi no disponible para XInput:', err.message);
}

// Actualizador automático (electron-updater)
let autoUpdater = null;
try {
  ({ autoUpdater } = require('electron-updater'));
} catch (err) {
  console.warn('[MirrorCat] electron-updater no disponible:', err.message);
}

// Hook global de teclado/mouse
let uIOhook = null;
let UiohookKey = {};
try {
  ({ uIOhook, UiohookKey } = require('uiohook-napi'));
} catch (err) {
  console.warn('[MirrorCat] uiohook-napi no disponible:', err.message);
}

// ---------------------------------------------------------------------------
// Constantes y Ajustes por defecto
// ---------------------------------------------------------------------------
const BASE_W = 236;
const BASE_H = 204;
const HEAD_Y_RATIO = 74 / BASE_H;

// Proporciones predeterminadas del Gato 2D (estilo chibi: cabeza grande y cuerpo compacto)
const DEFAULT_CAT_SHAPE = {
  headSize: 1.06,
  earSize: 1.12,
  eyeSize: 1.24,
  eyeTilt: -0.05,
  bodyW: 0.90,
  footSize: 0.98,
  tailThick: 0.94,
};

// Proporciones predeterminadas de la Ganutria 2D (estilo chibi: cabecita ancha, orejitas redondas y cuerpo compacto)
const DEFAULT_GANUTRIA_SHAPE = {
  headSize: 1.00,
  earSize: 0.84,
  eyeSize: 1.18,
  eyeTilt: -0.02,
  bodyW: 0.82,
  footSize: 0.82,
  tailThick: 0.86,
};

// Proporciones predeterminadas del Gato Low-Poly (chibi, cabeza más grande y cuerpo compacto)
const DEFAULT_LOWPOLY_SHAPE = {
  headSize: 1.04,
  earSize: 1.08,
  eyeSize: 1.08,
  eyeTilt: -0.04,
  bodyW: 0.90,
  footSize: 0.96,
  tailThick: 0.96,
};

// Proporciones predeterminadas de Ganutria Low-Poly (nutria chibi facetada con cabecita ancha y patitas compactas)
const DEFAULT_GANUTRIA_LOWPOLY_SHAPE = {
  headSize: 0.94,
  earSize: 0.96,
  eyeSize: 1.06,
  eyeTilt: -0.02,
  bodyW: 0.80,
  footSize: 0.82,
  tailThick: 0.84,
};

const DEFAULT_SHAPE = DEFAULT_CAT_SHAPE;

const DEFAULT_CUSTOM_COAT = {
  pattern: 'solid',
  fur: '#0d0b14',
  white: '#f8f6ef',
  stripe: '#1d1533',
  spotA: '#e9973f',
  spotB: '#1d1c1a',
  ear: '#0d0b14',
  tail: '#0d0b14',
  inner: '#6f42c1',
  eyeLeft: '#c6ff4d',
  eyeRight: '#c6ff4d',
  pupilLeft: '#0b0b0b',
  pupilRight: '#0b0b0b',
};

const DEFAULT_GANUTRIA_CUSTOM_COAT = {
  fur: '#B4968C',
  patch: '#E2D0C6',
  bean: '#F2A7B0',
  stripe: '#9E8076',
  inner: '#ECA2A8',
  eye: '#181214',
};

const DEFAULT_LOWPOLY_CUSTOM_COAT = {
  fur: '#F1D7B9',
  patch: '#FAF5E9',
  sole: '#9E8B78',
  ear: '#EED2B2',
  inner: '#F29CA7',
  eye: '#C67B39',
};

const DEFAULTS = {
  name: 'MirrorCat',
  language: 'en',
  character: 'cat',
  coatId: 'void',
  ganutriaCoatId: 'ganutria',
  lowpolyCoatId: 'lowpoly-cosmic',
  fur: '#0d0b14',
  eye: '#c6ff4d',
  accent: '#9b6bff',
  customCoat: { ...DEFAULT_CUSTOM_COAT },
  ganutriaCustomCoat: { ...DEFAULT_GANUTRIA_CUSTOM_COAT },
  lowpolyCustomCoat: { ...DEFAULT_LOWPOLY_CUSTOM_COAT },
  shape: { ...DEFAULT_CAT_SHAPE },
  ganutriaShape: { ...DEFAULT_GANUTRIA_SHAPE },
  lowpolyShape: { ...DEFAULT_LOWPOLY_SHAPE },
  ganutriaLowpolyShape: { ...DEFAULT_GANUTRIA_LOWPOLY_SHAPE },
  shapeVersion: 4,
  showCollar: false,
  scale: 1,
  opacity: 1,
  outline: false,
  greenScreen: false,
  showKeyboard: true,
  showMouse: true,
  showGamepad: true,
  gamepadTimeout: 8,
  gpBodyColor: '#23262f',
  gpGripColor: '#16181f',
  gpStickColor: '#111319',
  gpBtnAColor: '#2ecc71',
  gpBtnBColor: '#e74c3c',
  gpBtnXColor: '#3498db',
  gpBtnYColor: '#f1c40f',
  gpAccentColor: '#c6ff4d',
  voiceEnabled: false,
  voiceDeviceId: '',
  voiceThreshold: 18,
  voiceMouthScale: 1.0,
  voiceHeadBob: true,
  voiceWakeOnTalk: true,
  leftHandedMouse: false,
  keyLabels: true,
  capLetters: true,
  holdKeys: true,
  followEverywhere: true,
  privacyMode: false,
  privacyMark: true,
  boardColor: '#15121e',
  keyColor: '#9b6bff',
  mouseBodyColor: '#2d3138',
  mouseColor: '#c6ff4d',
  chipBgColor: '#100d1a',
  chipTextColor: '#c6ff4d',
  chipBorderColor: '#9b6bff',
  alwaysOnTop: true,
  overFullscreen: true,
  clickThrough: false,
  freeMove: true,
  particles: true,
  voidEnabled: true,
  sleepAfter: 60,
  voidThreshold: 6,
  launchAtLogin: false,
  visibleShortcut: 'CommandOrControl+Alt+G',
  ghostShortcut: 'CommandOrControl+Alt+T',
  privacyShortcut: 'CommandOrControl+Alt+P',
  moveShortcut: 'CommandOrControl+Alt+M',
  voiceShortcut: 'CommandOrControl+Alt+V',
  x: null,
  y: null,
};

const CAT_COAT_LIST = [
  { id: 'void', label: '✦ MirrorCat · Cósmico', labelEn: '✦ MirrorCat · Cosmic' },
  { id: 'lowpoly-peach', label: 'Durazno Chibi · Low-Poly', labelEn: 'Chibi Peach · Low-Poly' },
  { id: 'nebula', label: '✦ Nebulosa · Heterocromía', labelEn: '✦ Nebula · Heterochromia' },
  { id: 'eclipse', label: '✦ Eclipse Solar', labelEn: '✦ Solar Eclipse' },
  { id: 'bengal', label: 'Bengalí · Rosetado', labelEn: 'Bengal · Rosetted' },
  { id: 'ragdoll', label: 'Ragdoll · Bicolor Azul', labelEn: 'Ragdoll · Blue Bicolor' },
  { id: 'tuxedo', label: 'Esmoquin · Imperial (Tuxedo)', labelEn: 'Tuxedo · Imperial' },
  { id: 'orange', label: 'Naranja · Marmalade', labelEn: 'Orange · Marmalade' },
  { id: 'tabby', label: 'Maine Coon · Atigrado', labelEn: 'Maine Coon · Tabby' },
  { id: 'calico', label: 'Calicó · Mi-ke Japonés', labelEn: 'Calico · Japanese Mi-ke' },
  { id: 'siamese', label: 'Siamés · Seal Point', labelEn: 'Siamese · Seal Point' },
  { id: 'silver', label: 'Chinchilla · Plateado', labelEn: 'Chinchilla · Silver' },
  { id: 'blue', label: 'Azul Ruso · Pelaje de Felpa', labelEn: 'Russian Blue · Plush Coat' },
  { id: 'tortie', label: 'Carey · Ámbar y Obsidiana', labelEn: 'Tortoiseshell · Amber & Obsidian' },
  { id: 'white', label: 'Angora Turco · Blanco Heterocromía', labelEn: 'Turkish Angora · White Heterochromia' },
  { id: 'gray-white', label: 'Británico · Azul y Blanco', labelEn: 'British · Blue & White' },
  { id: 'orange-white', label: 'Naranja y Blanco · Solar', labelEn: 'Orange & White · Solar' },
  { id: 'cream', label: 'Persa · Crema Durazno', labelEn: 'Persian · Peach Cream' },
  { id: 'black-green', label: 'Bombay · Pantera Ojos Jade', labelEn: 'Bombay · Jade-Eyed Panther' },
  { id: 'black-blue', label: 'Pantera · Ojos Zafiro', labelEn: 'Panther · Sapphire Eyes' },
  { id: 'black-gold', label: 'Bombay · Ojos Cobre', labelEn: 'Bombay · Copper Eyes' },
  { id: 'custom', label: '🎨 Personalizado (Gato)…', labelEn: '🎨 Custom (Cat)…' },
];

const GANUTRIA_COAT_LIST = [
  { id: 'ganutria', label: 'Ganutria · Original', labelEn: 'Ganutria · Original' },
  { id: 'ganutria-river', label: 'Ganutria · Nutria de Río (Chocolate)', labelEn: 'Ganutria · River Otter (Chocolate)' },
  { id: 'ganutria-arctic', label: 'Ganutria · Nutria Ártica (Nieve)', labelEn: 'Ganutria · Arctic Otter (Snow)' },
  { id: 'ganutria-sakura', label: 'Ganutria · Sakura Pastel', labelEn: 'Ganutria · Pastel Sakura' },
  { id: 'ganutria-golden', label: 'Ganutria · Miel Dorada', labelEn: 'Ganutria · Golden Honey' },
  { id: 'ganutria-midnight', label: 'Ganutria · Medianoche Lunar', labelEn: 'Ganutria · Lunar Midnight' },
  { id: 'ganutria-custom', label: 'Personalizada (Ganutria)…', labelEn: 'Custom (Ganutria)…' },
];

const LOWPOLY_COAT_LIST = [
  { id: 'lowpoly-peach', label: 'Low-Poly · Durazno Original', labelEn: 'Low-Poly · Original Peach' },
  { id: 'lowpoly-cosmic', label: '✦ Low-Poly · MirrorCat Cósmico', labelEn: '✦ Low-Poly · MirrorCat Cosmic' },
  { id: 'lowpoly-tuxedo', label: 'Low-Poly · Esmoquin', labelEn: 'Low-Poly · Tuxedo' },
  { id: 'lowpoly-orange', label: 'Low-Poly · Naranja', labelEn: 'Low-Poly · Orange' },
  { id: 'lowpoly-siamese', label: 'Low-Poly · Siamés', labelEn: 'Low-Poly · Siamese' },
  { id: 'lowpoly-arctic', label: 'Low-Poly · Blanco Nieve', labelEn: 'Low-Poly · Snow White' },
  { id: 'lowpoly-custom', label: '🎨 Personalizado (Low-Poly)…', labelEn: '🎨 Custom (Low-Poly)…' },
];

const COAT_LIST = [...CAT_COAT_LIST, ...GANUTRIA_COAT_LIST, ...LOWPOLY_COAT_LIST];

// ---------------------------------------------------------------------------
// Persistencia (gatovoid.json compatible para conservar estadísticas)
// ---------------------------------------------------------------------------
const localStorePath = () => path.join(__dirname, 'gatovoid.json');
const storePath = () => (app.isPackaged
  ? path.join(app.getPath('userData'), 'gatovoid.json')
  : localStorePath());
const today = () => new Date().toLocaleDateString('sv');

let settings = {
  ...DEFAULTS,
  customCoat: { ...DEFAULT_CUSTOM_COAT },
  ganutriaCustomCoat: { ...DEFAULT_GANUTRIA_CUSTOM_COAT },
  lowpolyCustomCoat: { ...DEFAULT_LOWPOLY_CUSTOM_COAT },
  shape: { ...DEFAULT_CAT_SHAPE },
  ganutriaShape: { ...DEFAULT_GANUTRIA_SHAPE },
  lowpolyShape: { ...DEFAULT_LOWPOLY_SHAPE },
  ganutriaLowpolyShape: { ...DEFAULT_GANUTRIA_LOWPOLY_SHAPE },
};
let stats = { date: today(), today: 0, total: 0, clicks: 0 };
let saveTimer = null;

function loadStore() {
  try {
    const targetPath = storePath();
    const readPath = (!fs.existsSync(targetPath) && fs.existsSync(localStorePath()))
      ? localStorePath()
      : targetPath;
    const data = JSON.parse(fs.readFileSync(readPath, 'utf8'));
    const rawSettings = data.settings || {};
    // Si settings.eye quedó con el color oscuro de Ganutria (#181214) de versiones anteriores, restaurar el verde neón cósmico (#c6ff4d)
    if (rawSettings.eye && rawSettings.eye.toLowerCase() === '#181214') {
      rawSettings.eye = '#c6ff4d';
    }
    delete rawSettings.renderMode;
    // Si coatId tenía un pelaje de Ganutria guardado de versiones anteriores, separarlo limpiamente
    if (typeof rawSettings.coatId === 'string' && rawSettings.coatId.startsWith('ganutria')) {
      rawSettings.ganutriaCoatId = rawSettings.ganutriaCoatId || rawSettings.coatId;
      rawSettings.coatId = 'void';
    }
    if (!CAT_COAT_LIST.some((c) => c.id === rawSettings.coatId)) {
      rawSettings.coatId = 'void';
    }
    if (!GANUTRIA_COAT_LIST.some((c) => c.id === rawSettings.ganutriaCoatId)) {
      rawSettings.ganutriaCoatId = 'ganutria';
    }
    if (!LOWPOLY_COAT_LIST.some((c) => c.id === rawSettings.lowpolyCoatId)) {
      rawSettings.lowpolyCoatId = 'lowpoly-cosmic';
    }
    // Migrar a las nuevas proporciones chibi predeterminadas por personaje
    if (rawSettings.shapeVersion !== 4) {
      rawSettings.shape = { ...DEFAULT_CAT_SHAPE };
      rawSettings.ganutriaShape = { ...DEFAULT_GANUTRIA_SHAPE };
      rawSettings.lowpolyShape = { ...DEFAULT_LOWPOLY_SHAPE };
      rawSettings.ganutriaLowpolyShape = { ...DEFAULT_GANUTRIA_LOWPOLY_SHAPE };
      rawSettings.shapeVersion = 4;
    }
    settings = {
      ...DEFAULTS,
      ...rawSettings,
      customCoat: { ...DEFAULT_CUSTOM_COAT, ...(rawSettings.customCoat || {}) },
      ganutriaCustomCoat: { ...DEFAULT_GANUTRIA_CUSTOM_COAT, ...(rawSettings.ganutriaCustomCoat || {}) },
      lowpolyCustomCoat: { ...DEFAULT_LOWPOLY_CUSTOM_COAT, ...(rawSettings.lowpolyCustomCoat || {}) },
      shape: { ...DEFAULT_CAT_SHAPE, ...(rawSettings.shape || {}) },
      ganutriaShape: { ...DEFAULT_GANUTRIA_SHAPE, ...(rawSettings.ganutriaShape || {}) },
      lowpolyShape: { ...DEFAULT_LOWPOLY_SHAPE, ...(rawSettings.lowpolyShape || {}) },
      ganutriaLowpolyShape: { ...DEFAULT_GANUTRIA_LOWPOLY_SHAPE, ...(rawSettings.ganutriaLowpolyShape || {}) },
    };
    stats = { ...stats, ...(data.stats || {}) };
  } catch {
    // primera ejecución
  }
  rollDay();
}

function saveStore(immediate = false) {
  clearTimeout(saveTimer);
  const write = () => {
    try {
      fs.mkdirSync(path.dirname(storePath()), { recursive: true });
      fs.writeFileSync(storePath(), JSON.stringify({ settings, stats }, null, 2));
    } catch (err) {
      console.error('[MirrorCat] no se pudo guardar:', err.message);
    }
  };
  if (immediate) write();
  else saveTimer = setTimeout(write, 1200);
}

function rollDay() {
  const d = today();
  if (stats.date !== d) {
    stats.date = d;
    stats.today = 0;
  }
}

// ---------------------------------------------------------------------------
// Ventanas y Modo Pantalla Completa
// ---------------------------------------------------------------------------
let catWin = null;
let settingsWin = null;
let tray = null;
let quitting = false;
let dragState = null;
let moveMode = false;
let moveModeStartedAt = 0;
let overModelHit = false;
let lastAppliedIgnore = null;
let recreatingCatWin = false;

function applyClickThrough(force = false) {
  if (!catWin || catWin.isDestroyed()) return;
  let shouldIgnore = false;
  if (settings.greenScreen) {
    shouldIgnore = false;
  } else if (settings.clickThrough && !moveMode) {
    shouldIgnore = true;
  } else if (moveMode || dragState || overModelHit) {
    shouldIgnore = false;
  } else {
    shouldIgnore = true;
  }
  if (!force && lastAppliedIgnore === shouldIgnore) return;
  lastAppliedIgnore = shouldIgnore;
  if (shouldIgnore) {
    catWin.setIgnoreMouseEvents(true, { forward: true });
  } else {
    catWin.setIgnoreMouseEvents(false);
  }
}

function elevateCatWindow() {
  if (!catWin || catWin.isDestroyed() || !catWin.isVisible()) return;
  if (settings.greenScreen || dragState) return;
  if (!settings.clickThrough && overModelHit) return;
  if (settings.overFullscreen) {
    // Alternar el nivel invalida la caché interna de Electron en Windows y fuerza SetWindowPos(HWND_TOPMOST) en C++
    catWin.setAlwaysOnTop(true, 'pop-up-menu', 1);
    catWin.setAlwaysOnTop(true, 'screen-saver', 2);
  } else if (settings.alwaysOnTop) {
    catWin.setAlwaysOnTop(true, 'floating', 1);
  }
}

function catSize(scale = settings.scale) {
  return { width: Math.round(BASE_W * scale), height: Math.round(BASE_H * scale) };
}

function moveCatWindow(x, y) {
  if (!catWin || catWin.isDestroyed()) return;
  const rx = Math.round(x);
  const ry = Math.round(y);
  if (settings.greenScreen) {
    catWin.setPosition(rx, ry);
    return;
  }
  const size = catSize();
  catWin.setMinimumSize(size.width, size.height);
  catWin.setMaximumSize(size.width, size.height);
  catWin.setBounds({ x: rx, y: ry, width: size.width, height: size.height });
  const after = catWin.getBounds();
  if (after.width !== size.width || after.height !== size.height) {
    catWin.setResizable(true);
    catWin.setSize(size.width, size.height);
    catWin.setContentSize(size.width, size.height);
    catWin.setResizable(false);
  }
}

function defaultPosition(size) {
  const wa = screen.getPrimaryDisplay().workArea;
  return { x: wa.x + wa.width - size.width - 24, y: wa.y + wa.height - size.height };
}

function validPosition(x, y, size) {
  if (typeof x !== 'number' || typeof y !== 'number') return false;
  const center = { x: x + size.width / 2, y: y + size.height / 2 };
  // Usar bounds completos de la pantalla para permitir colocar al gato en cualquier parte del monitor
  return screen.getAllDisplays().some(({ bounds: b }) =>
    center.x >= b.x - 40 && center.x <= b.x + b.width + 40 &&
    center.y >= b.y - 40 && center.y <= b.y + b.height + 40);
}

function setMoveMode(active) {
  const next = Boolean(active);
  if (moveMode === next) return;
  moveMode = next;
  moveModeStartedAt = Date.now();
  lastCursor.x = NaN;
  if (catWin && !catWin.isDestroyed()) {
    if (moveMode) {
      catWin.showInactive();
      applyClickThrough(true);
    } else {
      const [x, y] = catWin.getPosition();
      settings.x = x;
      settings.y = y;
      saveStore();
      applyWindowFlags();
    }
  }
  refreshTray();
  broadcast('move-mode', moveMode);
}

function toggleMoveMode() {
  setMoveMode(!moveMode);
}

function finishDrag() {
  if (!dragState) return;
  const wasMoved = dragState.moved;
  dragState = null;
  lastCursor.x = NaN;
  if (catWin && !catWin.isDestroyed()) {
    const [x, y] = catWin.getPosition();
    settings.x = x;
    settings.y = y;
    saveStore();
  }
  if (moveMode && wasMoved) {
    setMoveMode(false);
  } else {
    applyClickThrough(true);
  }
}

function createCatWindow(showOnReady = true) {
  const isGreen = Boolean(settings.greenScreen);
  const size = catSize();
  const pos = validPosition(settings.x, settings.y, size)
    ? { x: settings.x, y: settings.y }
    : defaultPosition(size);

  const winOpts = isGreen
    ? {
      // Mini ventana real, opaca y sin WS_EX_TOOLWINDOW para que OBS Studio la detecte directamente en Captura de ventana
      ...size,
      ...pos,
      useContentSize: true,
      frame: true,
      transparent: false,
      backgroundColor: '#00ff00',
      resizable: false,
      maximizable: false,
      minimizable: true,
      fullscreenable: false,
      skipTaskbar: false,
      hasShadow: true,
      focusable: true,
      autoHideMenuBar: true,
      show: false,
      title: 'MirrorCat - OBS Green Screen',
      icon: makeIcon(settings.eye, settings.fur, settings.accent),
      webPreferences: {
        preload: path.join(__dirname, 'preload.js'),
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
        backgroundThrottling: false,
      },
    }
    : {
      ...size,
      ...pos,
      minWidth: size.width,
      maxWidth: size.width,
      minHeight: size.height,
      maxHeight: size.height,
      useContentSize: true,
      frame: false,
      transparent: true,
      backgroundColor: '#00000000',
      resizable: false,
      maximizable: false,
      minimizable: false,
      fullscreenable: false,
      skipTaskbar: true,
      type: 'toolbar',
      hasShadow: false,
      focusable: false,
      show: false,
      title: 'MirrorCat',
      icon: makeIcon(settings.eye, settings.fur, settings.accent),
      webPreferences: {
        preload: path.join(__dirname, 'preload.js'),
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
        backgroundThrottling: false,
      },
    };

  catWin = new BrowserWindow(winOpts);
  if (isGreen) catWin.setMenu(null);

  catWin.loadFile(path.join(__dirname, 'src', 'cat.html'));
  catWin.once('ready-to-show', () => {
    applyWindowFlags();
    if (showOnReady) {
      if (isGreen) catWin.show();
      else catWin.showInactive();
    }
  });

  catWin.on('moved', () => {
    const [x, y] = catWin.getPosition();
    settings.x = x;
    settings.y = y;
    saveStore();
  });

  catWin.on('system-context-menu', (event) => {
    event.preventDefault();
    buildMenu().popup({ window: catWin });
  });

  catWin.on('close', (event) => {
    if (!quitting && !recreatingCatWin) {
      event.preventDefault();
      catWin.hide();
      refreshTray();
    }
  });
}

function recreateCatWindow() {
  let wasVisible = true;
  if (catWin && !catWin.isDestroyed()) {
    wasVisible = catWin.isVisible();
    const [x, y] = catWin.getPosition();
    settings.x = x;
    settings.y = y;
    dragState = null;
    recreatingCatWin = true;
    catWin.destroy();
    recreatingCatWin = false;
  }
  createCatWindow(wasVisible);
}

function applyWindowFlags() {
  if (!catWin || catWin.isDestroyed()) return;
  lastAppliedIgnore = null;
  if (settings.greenScreen) {
    // En modo mini ventana OBS: ventana estándar interactiva (nunca click-through ni oculta a OBS)
    catWin.setAlwaysOnTop(Boolean(settings.alwaysOnTop));
    catWin.setVisibleOnAllWorkspaces(false);
    applyClickThrough(true);
    return;
  }
  if (settings.alwaysOnTop || settings.overFullscreen) {
    if (settings.overFullscreen) {
      catWin.setAlwaysOnTop(true, 'pop-up-menu', 1);
      catWin.setAlwaysOnTop(true, 'screen-saver', 2);
      catWin.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
    } else {
      catWin.setAlwaysOnTop(true, 'floating', 1);
      catWin.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: false });
    }
  } else {
    catWin.setAlwaysOnTop(false);
    catWin.setVisibleOnAllWorkspaces(false);
  }
  applyClickThrough(true);
}

function openSettings() {
  if (settingsWin && !settingsWin.isDestroyed()) {
    if (settingsWin.isMinimized()) settingsWin.restore();
    settingsWin.show();
    settingsWin.focus();
    return;
  }
  settingsWin = new BrowserWindow({
    width: 700,
    height: 550,
    frame: false,
    transparent: true,
    backgroundColor: '#00000000',
    resizable: false,
    maximizable: false,
    fullscreenable: false,
    hasShadow: true,
    title: 'MirrorCat',
    autoHideMenuBar: true,
    icon: makeIcon(settings.eye, settings.fur, settings.accent),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  settingsWin.setMenu(null);
  settingsWin.loadFile(path.join(__dirname, 'src', 'settings.html'));
  settingsWin.on('closed', () => { settingsWin = null; });
}

function broadcast(channel, payload) {
  for (const win of BrowserWindow.getAllWindows()) {
    if (!win.isDestroyed()) win.webContents.send(channel, payload);
  }
}

// ---------------------------------------------------------------------------
// Atajos globales configurables
// ---------------------------------------------------------------------------
function registerShortcuts() {
  globalShortcut.unregisterAll();
  const tryReg = (acc, fn) => {
    if (!acc || typeof acc !== 'string') return false;
    try {
      return Boolean(globalShortcut.register(acc, fn));
    } catch (err) {
      console.warn('[MirrorCat] atajo inválido:', acc, err.message);
      return false;
    }
  };
  tryReg(settings.visibleShortcut, toggleVisible);
  tryReg(settings.ghostShortcut, () => updateSettings({ clickThrough: !settings.clickThrough }));
  tryReg(settings.privacyShortcut, () => updateSettings({ privacyMode: !settings.privacyMode }));
  tryReg(settings.moveShortcut, toggleMoveMode);
  tryReg(settings.voiceShortcut, () => updateSettings({ voiceEnabled: !settings.voiceEnabled }));
}

// ---------------------------------------------------------------------------
// Sanitización y Actualización de Ajustes
// ---------------------------------------------------------------------------
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const isHex = (v) => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
const isShortcut = (v) => typeof v === 'string' && v.trim().length >= 1 && v.trim().length <= 64;

function sanitize(patch) {
  const out = {};
  for (const [key, value] of Object.entries(patch || {})) {
    if (!(key in DEFAULTS) || key === 'x' || key === 'y') continue;
    switch (key) {
      case 'name':
        out.name = String(value).slice(0, 24) || DEFAULTS.name;
        break;
      case 'language':
        if (value === 'es' || value === 'en') out.language = value;
        break;
      case 'character':
        if (value === 'cat' || value === 'ganutria' || value === 'lowpoly' || value === 'ganutria-lowpoly') out.character = value;
        break;
      case 'coatId':
        if (typeof value === 'string' && CAT_COAT_LIST.some((c) => c.id === value)) out.coatId = value;
        break;
      case 'ganutriaCoatId':
        if (typeof value === 'string' && GANUTRIA_COAT_LIST.some((c) => c.id === value)) out.ganutriaCoatId = value;
        break;
      case 'lowpolyCoatId':
        if (typeof value === 'string' && LOWPOLY_COAT_LIST.some((c) => c.id === value)) out.lowpolyCoatId = value;
        break;
      case 'fur':
      case 'eye':
      case 'accent':
      case 'boardColor':
      case 'keyColor':
      case 'mouseBodyColor':
      case 'mouseColor':
      case 'chipBgColor':
      case 'chipTextColor':
      case 'chipBorderColor':
      case 'gpBodyColor':
      case 'gpGripColor':
      case 'gpStickColor':
      case 'gpBtnAColor':
      case 'gpBtnBColor':
      case 'gpBtnXColor':
      case 'gpBtnYColor':
      case 'gpAccentColor':
        if (isHex(value)) out[key] = value;
        break;
      case 'voiceDeviceId':
        out.voiceDeviceId = typeof value === 'string' ? value.slice(0, 256) : '';
        break;
      case 'voiceThreshold':
        out.voiceThreshold = clamp(Math.round(Number(value) || 18), 4, 80);
        break;
      case 'voiceMouthScale':
        out.voiceMouthScale = clamp(Number(value) || 1, 0.5, 1.8);
        break;
      case 'gamepadTimeout':
        out.gamepadTimeout = clamp(Math.round(Number(value) || 8), 2, 60);
        break;
      case 'visibleShortcut':
      case 'ghostShortcut':
      case 'privacyShortcut':
      case 'moveShortcut':
      case 'voiceShortcut':
        if (isShortcut(value)) out[key] = value.trim();
        break;
      case 'scale':
        out.scale = clamp(Number(value) || 1, 0.5, 2.5);
        break;
      case 'opacity':
        out.opacity = clamp(Number(value) || 1, 0.2, 1);
        break;
      case 'sleepAfter':
        out.sleepAfter = clamp(Math.round(Number(value) || 60), 10, 3600);
        break;
      case 'voidThreshold':
        out.voidThreshold = clamp(Number(value) || 6, 2, 20);
        break;
      case 'customCoat':
        if (value && typeof value === 'object') {
          const cc = { ...settings.customCoat };
          const validPatterns = ['solid', 'tuxedo', 'bicolor', 'tabby', 'tabbyWhite', 'bengal', 'calico', 'tortie', 'points', 'ragdoll'];
          if (validPatterns.includes(value.pattern)) cc.pattern = value.pattern;
          for (const k of ['fur', 'white', 'stripe', 'spotA', 'spotB', 'ear', 'tail', 'inner', 'eyeLeft', 'eyeRight', 'pupilLeft', 'pupilRight']) {
            if (isHex(value[k])) cc[k] = value[k];
          }
          out.customCoat = cc;
        }
        break;
      case 'ganutriaCustomCoat':
        if (value && typeof value === 'object') {
          const gc = { ...(settings.ganutriaCustomCoat || DEFAULT_GANUTRIA_CUSTOM_COAT) };
          for (const k of ['fur', 'patch', 'bean', 'stripe', 'inner', 'eye']) {
            if (isHex(value[k])) gc[k] = value[k];
          }
          out.ganutriaCustomCoat = gc;
        }
        break;
      case 'lowpolyCustomCoat':
        if (value && typeof value === 'object') {
          const lc = { ...(settings.lowpolyCustomCoat || DEFAULT_LOWPOLY_CUSTOM_COAT) };
          for (const k of ['fur', 'patch', 'sole', 'ear', 'inner', 'eye']) {
            if (isHex(value[k])) lc[k] = value[k];
          }
          out.lowpolyCustomCoat = lc;
        }
        break;
      case 'shape':
      case 'ganutriaShape':
      case 'lowpolyShape':
      case 'ganutriaLowpolyShape':
        if (value && typeof value === 'object') {
          const base = key === 'ganutriaShape'
            ? (settings.ganutriaShape || DEFAULT_GANUTRIA_SHAPE)
            : (key === 'lowpolyShape'
              ? (settings.lowpolyShape || DEFAULT_LOWPOLY_SHAPE)
              : (key === 'ganutriaLowpolyShape'
                ? (settings.ganutriaLowpolyShape || DEFAULT_GANUTRIA_LOWPOLY_SHAPE)
                : (settings.shape || DEFAULT_CAT_SHAPE)));
          const sh = { ...base };
          const limits = {
            headSize: [0.65, 1.45],
            earSize: [0.5, 1.6],
            eyeSize: [0.6, 1.8],
            eyeTilt: [-0.6, 0.6],
            bodyW: [0.65, 1.45],
            footSize: [0.6, 1.6],
            tailThick: [0.4, 1.7],
          };
          for (const [sk, [min, max]] of Object.entries(limits)) {
            if (sk in value && Number.isFinite(Number(value[sk]))) {
              sh[sk] = clamp(Number(value[sk]), min, max);
            }
          }
          out[key] = sh;
        }
        break;
      default:
        out[key] = Boolean(value);
    }
  }
  return out;
}

function updateSettings(patch) {
  const clean = sanitize(patch);
  const prev = settings;
  // Cada personaje conserva su propio pelaje independiente (coatId para Gato, ganutriaCoatId para Ganutria, lowpolyCoatId para Low-Poly)
  if (clean.character && clean.character !== prev.character) {
    if (clean.character === 'ganutria') {
      clean.outline = false;
      clean.boardColor = '#C8BCB2';
      clean.mouseBodyColor = '#D6C9BF';
      clean.mouseColor = '#4D342F';
    } else if (clean.character === 'ganutria-lowpoly') {
      clean.outline = false;
      clean.boardColor = '#C8BCB2';
      clean.mouseBodyColor = '#E5DBD1';
      clean.mouseColor = '#8C6255';
    } else if (clean.character === 'lowpoly') {
      clean.outline = false;
      clean.boardColor = '#DFD1BF';
      clean.mouseBodyColor = '#F7F1E5';
      clean.mouseColor = '#C67B39';
    } else if (clean.character === 'cat') {
      clean.boardColor = '#15121e';
      clean.mouseBodyColor = '#2d3138';
      clean.mouseColor = '#c6ff4d';
    }
  }
  settings = { ...settings, ...clean };

  if ('greenScreen' in clean && clean.greenScreen !== prev.greenScreen) {
    recreateCatWindow();
  } else if (catWin && !catWin.isDestroyed() && clean.scale !== undefined && clean.scale !== prev.scale) {
    const size = catSize();
    const [x, y] = catWin.getPosition();
    if (settings.greenScreen) {
      catWin.setResizable(true);
      catWin.setContentSize(size.width, size.height);
      catWin.setResizable(false);
    } else {
      const nx = x + Math.round(BASE_W * prev.scale) - size.width;
      const ny = y + Math.round(BASE_H * prev.scale) - size.height;
      catWin.setResizable(true);
      catWin.setMinimumSize(size.width, size.height);
      catWin.setMaximumSize(size.width, size.height);
      catWin.setBounds({ x: nx, y: ny, ...size });
      catWin.setContentSize(size.width, size.height);
      catWin.setResizable(false);
      settings.x = nx;
      settings.y = ny;
    }
  }
  if ('alwaysOnTop' in clean || 'clickThrough' in clean || 'overFullscreen' in clean || 'character' in clean || 'scale' in clean) {
    lastCursor.x = NaN;
    applyWindowFlags();
  }
  if ('visibleShortcut' in clean || 'ghostShortcut' in clean || 'privacyShortcut' in clean || 'moveShortcut' in clean || 'voiceShortcut' in clean) {
    registerShortcuts();
  }
  if ('launchAtLogin' in clean) {
    try { app.setLoginItemSettings({ openAtLogin: settings.launchAtLogin }); } catch { /* ignore */ }
  }
  if ('eye' in clean || 'fur' in clean || 'accent' in clean) {
    const icon = makeIcon(settings.eye, settings.fur, settings.accent);
    tray?.setImage(icon);
    catWin?.setIcon(icon);
    settingsWin?.setIcon(icon);
  }

  saveStore();
  refreshTray();
  broadcast('settings', settings);
  return settings;
}

// ---------------------------------------------------------------------------
// Bandeja del sistema y Menú contextual
// ---------------------------------------------------------------------------
function toggleVisible() {
  if (!catWin || catWin.isDestroyed()) return;
  if (catWin.isVisible()) catWin.hide();
  else {
    applyWindowFlags();
    catWin.showInactive();
  }
  refreshTray();
}

function resetPosition() {
  if (!catWin || catWin.isDestroyed()) return;
  const pos = defaultPosition(catSize());
  moveCatWindow(pos.x, pos.y);
  settings.x = pos.x;
  settings.y = pos.y;
  applyWindowFlags();
  catWin.showInactive();
  saveStore();
}

function triggerCatAction(act) {
  if (catWin && !catWin.isDestroyed()) {
    catWin.showInactive();
    catWin.webContents.send('action', act);
  }
}

function buildMenu() {
  const visible = catWin && !catWin.isDestroyed() && catWin.isVisible();
  const sizes = [0.6, 0.8, 1, 1.25, 1.5, 2];
  const en = settings.language === 'en';
  const loc = en ? 'en-US' : 'es';
  return Menu.buildFromTemplate([
    { label: en ? `🐈‍⬛ MirrorCat · ${stats.today.toLocaleString(loc)} keys today` : `🐈‍⬛ MirrorCat · ${stats.today.toLocaleString(loc)} teclas hoy`, enabled: false },
    { type: 'separator' },
    { label: en ? (visible ? 'Hide cat' : 'Show cat') : (visible ? 'Esconder al gato' : 'Mostrar al gato'), accelerator: settings.visibleShortcut, click: toggleVisible },
    {
      label: en
        ? (moveMode ? '✓ Lock cat position' : '✥ Move cat around screen')
        : (moveMode ? '✓ Fijar posición del gato' : '✥ Mover al gato por la pantalla'),
      accelerator: settings.moveShortcut,
      click: toggleMoveMode,
    },
    { label: en ? 'Customize MirrorCat…' : 'Personalizar MirrorCat…', click: openSettings },
    { type: 'separator' },
    {
      label: en ? 'Character' : 'Personaje',
      submenu: [
        {
          label: en ? 'Cat' : 'Gato',
          type: 'radio',
          checked: settings.character !== 'ganutria' && settings.character !== 'lowpoly' && settings.character !== 'ganutria-lowpoly',
          click: () => updateSettings({ character: 'cat' }),
        },
        {
          label: 'Ganutria',
          type: 'radio',
          checked: settings.character === 'ganutria',
          click: () => updateSettings({ character: 'ganutria' }),
        },
        {
          label: en ? 'Low-Poly Cat' : 'Gato Low-Poly',
          type: 'radio',
          checked: settings.character === 'lowpoly',
          click: () => updateSettings({ character: 'lowpoly' }),
        },
        {
          label: en ? 'Low-Poly Ganutria' : 'Ganutria Low-Poly',
          type: 'radio',
          checked: settings.character === 'ganutria-lowpoly',
          click: () => updateSettings({ character: 'ganutria-lowpoly' }),
        },
      ],
    },
    {
      label: en ? '🐱 Cat Fur' : '🐱 Pelaje del Gato',
      submenu: CAT_COAT_LIST.map((c) => ({
        label: en ? (c.labelEn || c.label) : c.label,
        type: 'radio',
        checked: (settings.character !== 'ganutria' && settings.character !== 'ganutria-lowpoly') && settings.coatId === c.id,
        click: () => updateSettings({
          character: settings.character === 'lowpoly' ? 'lowpoly' : 'cat',
          coatId: c.id,
        }),
      })),
    },
    {
      label: en ? '🦦 Ganutria Fur' : '🦦 Pelaje de la Ganutria',
      submenu: GANUTRIA_COAT_LIST.map((c) => ({
        label: en ? (c.labelEn || c.label) : c.label,
        type: 'radio',
        checked: (settings.character === 'ganutria' || settings.character === 'ganutria-lowpoly') && settings.ganutriaCoatId === c.id,
        click: () => updateSettings({
          character: settings.character === 'ganutria-lowpoly' ? 'ganutria-lowpoly' : 'ganutria',
          ganutriaCoatId: c.id,
        }),
      })),
    },
    {
      label: en ? 'Do a trick ✦' : 'Hacer un truco ✦',
      submenu: [
        { label: en ? '♥ Pet / Happy' : '♥ Acariciar / Feliz', click: () => triggerCatAction('happy') },
        { label: en ? '🐾 Lick paw' : '🐾 Lamerse la patita', click: () => triggerCatAction('lick') },
        { label: en ? '🙆 Stretch' : '🙆 Estirarse', click: () => triggerCatAction('stretch') },
        { label: en ? '🥱 Yawn' : '🥱 Bostezar', click: () => triggerCatAction('yawn') },
        { label: en ? '⚡ Pounce' : '⚡ Saltar (Pounce)', click: () => triggerCatAction('pounce') },
        { label: en ? '👂 Twitch ears' : '👂 Sacudir orejas', click: () => triggerCatAction('ear') },
        { label: en ? '🤔 Tilt head' : '🤔 Ladear cabeza', click: () => triggerCatAction('tilt') },
        { label: en ? '💤 Sleep now (zZz)' : '💤 Dormir ahora (zZz)', click: () => triggerCatAction('sleep') },
      ],
    },
    {
      label: en ? '🌐 Language' : '🌐 Idioma',
      submenu: [
        {
          label: 'Español',
          type: 'radio',
          checked: settings.language !== 'en',
          click: () => updateSettings({ language: 'es' }),
        },
        {
          label: 'English',
          type: 'radio',
          checked: settings.language === 'en',
          click: () => updateSettings({ language: 'en' }),
        },
      ],
    },
    { type: 'separator' },
    {
      label: en ? 'Click-through (ghost mode)' : 'Atravesar clics (modo fantasma)',
      type: 'checkbox',
      checked: settings.clickThrough,
      accelerator: settings.ghostShortcut,
      click: (item) => updateSettings({ clickThrough: item.checked }),
    },
    {
      label: en ? 'Private mode (hide exact keys)' : 'Modo privado (ocultar teclas exactas)',
      type: 'checkbox',
      checked: settings.privacyMode,
      accelerator: settings.privacyShortcut,
      click: (item) => updateSettings({ privacyMode: item.checked }),
    },
    {
      label: en ? 'Voice mode (microphone lip-sync)' : 'Modo voz (mover boca con micrófono)',
      type: 'checkbox',
      checked: settings.voiceEnabled,
      accelerator: settings.voiceShortcut,
      click: (item) => updateSettings({ voiceEnabled: item.checked }),
    },
    {
      label: en ? 'Cosmic Frenzy (when typing fast)' : 'Frenesí Cósmico (al escribir rápido)',
      type: 'checkbox',
      checked: settings.voidEnabled,
      click: (item) => updateSettings({ voidEnabled: item.checked }),
    },
    {
      label: en ? 'Show over fullscreen (games)' : 'Mostrar en pantalla completa (juegos)',
      type: 'checkbox',
      checked: settings.overFullscreen,
      click: (item) => updateSettings({ overFullscreen: item.checked }),
    },
    {
      label: en ? 'Always on top' : 'Siempre encima',
      type: 'checkbox',
      checked: settings.alwaysOnTop,
      click: (item) => updateSettings({ alwaysOnTop: item.checked }),
    },
    {
      label: en ? 'Size' : 'Tamaño',
      submenu: sizes.map((s) => ({
        label: `${Math.round(s * 100)} %`,
        type: 'radio',
        checked: Math.abs(settings.scale - s) < 0.01,
        click: () => updateSettings({ scale: s }),
      })),
    },
    { label: en ? 'Return to corner' : 'Volver a la esquina', click: resetPosition },
    {
      label: en ? 'Launch with Windows' : 'Iniciar con Windows',
      type: 'checkbox',
      checked: settings.launchAtLogin,
      click: (item) => updateSettings({ launchAtLogin: item.checked }),
    },
    { type: 'separator' },
    { label: en ? 'Quit MirrorCat' : 'Salir de MirrorCat', click: () => { quitting = true; app.quit(); } },
  ]);
}

function refreshTray() {
  if (!tray) return;
  const en = settings.language === 'en';
  const loc = en ? 'en-US' : 'es';
  tray.setToolTip(en ? `MirrorCat (${stats.today.toLocaleString(loc)} keys today)` : `MirrorCat (${stats.today.toLocaleString(loc)} teclas hoy)`);
  tray.setContextMenu(buildMenu());
}

function createTray() {
  tray = new Tray(makeIcon(settings.eye, settings.fur, settings.accent));
  tray.on('click', toggleVisible);
  tray.on('double-click', openSettings);
  refreshTray();
}

// Icono oficial de la aplicación y bandeja del sistema
let cachedAppIcon = null;
function makeIcon() {
  if (cachedAppIcon && !cachedAppIcon.isEmpty()) return cachedAppIcon;
  const icoPath = path.join(__dirname, 'src', 'assets', 'app-icon.ico');
  const pngPath = path.join(__dirname, 'src', 'assets', 'app-icon.png');
  if (fs.existsSync(icoPath)) {
    cachedAppIcon = nativeImage.createFromPath(icoPath);
  } else if (fs.existsSync(pngPath)) {
    cachedAppIcon = nativeImage.createFromPath(pngPath);
  } else {
    cachedAppIcon = nativeImage.createEmpty();
  }
  return cachedAppIcon;
}

// ---------------------------------------------------------------------------
// Entrada global: Sondeo de cursor + Arrastre de ventana + Hook de teclado/mouse
// ---------------------------------------------------------------------------
let cursorTimer = null;
let fullscreenTimer = null;
let lastCursor = { x: NaN, y: NaN, bx: NaN, by: NaN };

function startCursorPolling() {
  cursorTimer = setInterval(() => {
    if (!catWin || catWin.isDestroyed() || !catWin.isVisible()) return;
    const p = screen.getCursorScreenPoint();

    // Solo mover al gato cuando el usuario lo arrastra con el mouse (nunca teletransportarlo al cursor)
    if (dragState && (settings.freeMove !== false || moveMode)) {
      const targetX = Math.round(p.x - dragState.offsetX);
      const targetY = Math.round(p.y - dragState.offsetY);
      if (Math.hypot(targetX - dragState.startX, targetY - dragState.startY) > 4) {
        dragState.moved = true;
      }
      if (dragState.moved && (targetX !== dragState.lastX || targetY !== dragState.lastY)) {
        dragState.lastX = targetX;
        dragState.lastY = targetY;
        moveCatWindow(targetX, targetY);
      }
    }

    const b = catWin.getBounds();
    const fixedSize = catSize();
    if (p.x === lastCursor.x && p.y === lastCursor.y && b.x === lastCursor.bx && b.y === lastCursor.by) return;
    lastCursor = { x: p.x, y: p.y, bx: b.x, by: b.y };

    const nx = ((p.x - b.x) / Math.max(1, fixedSize.width)) * 2 - 1;
    const ny = ((p.y - b.y) / Math.max(1, fixedSize.height)) * 2 - 1;

    catWin.webContents.send('cursor', {
      dx: p.x - (b.x + fixedSize.width / 2),
      dy: p.y - (b.y + fixedSize.height * HEAD_Y_RATIO),
      nx,
      ny,
      inside: p.x >= b.x && p.x < b.x + fixedSize.width && p.y >= b.y && p.y < b.y + fixedSize.height,
    });
  }, 16);

  // Reafirmar prioridad Z-order constantemente cuando el modo pantalla completa está activo
  fullscreenTimer = setInterval(() => {
    if (!catWin || catWin.isDestroyed() || !catWin.isVisible()) return;
    if (settings.overFullscreen) {
      elevateCatWindow();
    }
  }, 300);
}

let statsTimer = null;
function bumpStats(kind) {
  rollDay();
  if (kind === 'key') { stats.today++; stats.total++; } else { stats.clicks++; }
  saveStore();
  if (!statsTimer) {
    statsTimer = setTimeout(() => {
      statsTimer = null;
      broadcast('stats', stats);
    }, 120);
  }
}

function sendInput(payload) {
  if (catWin && !catWin.isDestroyed()) catWin.webContents.send('input', payload);
}

function buildKeycodeMap(K) {
  const map = new Map();
  const add = (uioName, domCode) => {
    if (K[uioName] !== undefined) map.set(K[uioName], domCode);
  };
  for (const ch of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') add(ch, `Key${ch}`);
  for (const d of '0123456789') {
    add(d, `Digit${d}`);
    add(`Numpad${d}`, `Digit${d}`);
  }
  for (let f = 1; f <= 12; f++) add(`F${f}`, `F${f}`);

  const direct = [
    'Backquote', 'Minus', 'Equal', 'Backspace', 'Tab',
    'BracketLeft', 'BracketRight', 'Backslash', 'CapsLock',
    'Semicolon', 'Quote', 'Enter', 'Comma', 'Period', 'Slash',
    'Space', 'Escape', 'Delete',
    'ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown',
    'ShiftRight', 'AltRight',
  ];
  for (const name of direct) add(name, name);

  add('Shift', 'ShiftLeft');
  add('Ctrl', 'ControlLeft');
  add('CtrlRight', 'ControlRight');
  add('Alt', 'AltLeft');
  add('Meta', 'MetaLeft');
  add('MetaRight', 'MetaRight');
  add('NumpadEnter', 'Enter');
  add('NumpadAdd', 'Equal');
  add('NumpadSubtract', 'Minus');
  add('NumpadDivide', 'Slash');
  add('NumpadDecimal', 'Period');

  return map;
}

function startInputHook() {
  if (!uIOhook) return false;

  const K = UiohookKey;
  const codeMap = buildKeycodeMap(K);
  const leftCodes = new Set([
    'Escape', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6',
    'Backquote', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5',
    'Tab', 'KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT',
    'CapsLock', 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG',
    'ShiftLeft', 'KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB',
    'ControlLeft', 'MetaLeft', 'AltLeft',
  ]);

  const heldKeys = new Map();

  uIOhook.on('keydown', (e) => {
    if (heldKeys.has(e.keycode)) return;
    const code = codeMap.get(e.keycode) || `Key_${e.keycode}`;
    const side = code === 'Space' ? 'both' : leftCodes.has(code) ? 'left' : 'right';
    heldKeys.set(e.keycode, { code, side });
    bumpStats('key');
    sendInput({ type: 'key', code, side, down: true });
  });

  uIOhook.on('keyup', (e) => {
    const info = heldKeys.get(e.keycode);
    if (!info) return;
    heldKeys.delete(e.keycode);
    sendInput({ type: 'key', code: info.code, side: info.side, down: false });
  });

  uIOhook.on('mousedown', (e) => {
    bumpStats('click');
    if (settings.overFullscreen) elevateCatWindow();
    // Si el Modo Mover está activo y el usuario hace clic izquierdo dentro del recuadro del gato,
    // iniciar el arrastre directamente a nivel de sistema operativo para que nunca falle.
    if (e.button === 1 && moveMode && catWin && !catWin.isDestroyed() && catWin.isVisible()) {
      const p = screen.getCursorScreenPoint();
      const b = catWin.getBounds();
      if (p.x >= b.x && p.x <= b.x + b.width && p.y >= b.y && p.y <= b.y + b.height) {
        dragState = {
          offsetX: p.x - b.x,
          offsetY: p.y - b.y,
          startX: b.x,
          startY: b.y,
          moved: false,
        };
      }
    }
    const btnName = e.button === 2 ? 'right' : e.button === 3 ? 'middle' : 'left';
    sendInput({ type: 'mouse', button: e.button, btnName, down: true });
  });

  uIOhook.on('mouseup', (e) => {
    if (dragState && e.button === 1) finishDrag();
    const btnName = e.button === 2 ? 'right' : e.button === 3 ? 'middle' : 'left';
    sendInput({ type: 'mouse', button: e.button, btnName, down: false });
  });

  uIOhook.on('wheel', (e) => {
    sendInput({ type: 'wheel', dir: (e.rotation || 1) > 0 ? 1 : -1 });
  });

  try {
    uIOhook.start();
    return true;
  } catch (err) {
    console.warn('[MirrorCat] no se pudo iniciar el hook:', err.message);
    return false;
  }
}

// ---------------------------------------------------------------------------
// Sondeo nativo de mando Xbox (Windows XInput en segundo plano sobre juegos)
// ---------------------------------------------------------------------------
let gamepadTimer = null;
let xinputGetState = null;
let gamepadConnected = false;

function initXInput() {
  if (!koffi || process.platform !== 'win32') return null;
  const buf = Buffer.alloc(16);
  for (const dll of ['xinput1_4.dll', 'xinput9_1_0.dll', 'xinput1_3.dll']) {
    try {
      const lib = koffi.load(dll);
      const fn = lib.func('uint32 __stdcall XInputGetState(uint32 dwUserIndex, _Out_ uint8_t *pState)');
      const r = fn(0, buf);
      if (r === 0 || r === 1167) {
        return fn;
      }
    } catch {
      // probar siguiente DLL
    }
  }
  return null;
}

function startGamepadPolling() {
  xinputGetState = initXInput();
  if (!xinputGetState) return;
  const buf = Buffer.alloc(16);
  let lastSig = '';
  let activeSlot = -1;
  let lastSlowCheck = 0;

  const normAxis = (v, dz = 0.16) => {
    const n = Math.max(-1, Math.min(1, v / 32767));
    if (Math.abs(n) < dz) return 0;
    return Math.sign(n) * ((Math.abs(n) - dz) / (1 - dz));
  };

  gamepadTimer = setInterval(() => {
    const now = Date.now();
    // Si no hay mando conectado, revisar cada ~350 ms para no consumir CPU
    if (!gamepadConnected && now - lastSlowCheck < 350) return;
    if (!gamepadConnected) lastSlowCheck = now;

    let foundSlot = -1;
    if (activeSlot >= 0 && xinputGetState(activeSlot, buf) === 0) {
      foundSlot = activeSlot;
    } else {
      for (let i = 0; i < 4; i++) {
        if (xinputGetState(i, buf) === 0) {
          foundSlot = i;
          break;
        }
      }
    }

    if (foundSlot < 0) {
      if (gamepadConnected) {
        gamepadConnected = false;
        activeSlot = -1;
        lastSig = '';
        const offPayload = { connected: false, justConnected: false, hasMotion: false };
        if (catWin && !catWin.isDestroyed()) catWin.webContents.send('gamepad', offPayload);
        if (settingsWin && !settingsWin.isDestroyed()) settingsWin.webContents.send('gamepad', offPayload);
      }
      return;
    }

    const justConnected = !gamepadConnected;
    gamepadConnected = true;
    activeSlot = foundSlot;

    const pkt = buf.readUInt32LE(0);
    const btns = buf.readUInt16LE(4);
    const ltRaw = buf.readUInt8(6) / 255;
    const rtRaw = buf.readUInt8(7) / 255;
    const lt = ltRaw > 0.10 ? ltRaw : 0;
    const rt = rtRaw > 0.10 ? rtRaw : 0;
    const lx = normAxis(buf.readInt16LE(8));
    const ly = normAxis(buf.readInt16LE(10));
    const rx = normAxis(buf.readInt16LE(12));
    const ry = normAxis(buf.readInt16LE(14));

    const sig = `${foundSlot}:${pkt}:${btns}:${lt.toFixed(2)}:${rt.toFixed(2)}:${lx.toFixed(2)}:${ly.toFixed(2)}:${rx.toFixed(2)}:${ry.toFixed(2)}`;
    if (!justConnected && sig === lastSig) return;
    lastSig = sig;

    const hasMotion = Boolean(
      btns !== 0 || lt > 0.10 || rt > 0.10 ||
      Math.abs(lx) > 0.02 || Math.abs(ly) > 0.02 ||
      Math.abs(rx) > 0.02 || Math.abs(ry) > 0.02
    );

    const payload = {
      connected: true,
      justConnected,
      hasMotion,
      lx,
      ly,
      rx,
      ry,
      lt,
      rt,
      dUp: Boolean(btns & 0x0001),
      dDown: Boolean(btns & 0x0002),
      dLeft: Boolean(btns & 0x0004),
      dRight: Boolean(btns & 0x0008),
      start: Boolean(btns & 0x0010),
      back: Boolean(btns & 0x0020),
      l3: Boolean(btns & 0x0040),
      r3: Boolean(btns & 0x0080),
      lb: Boolean(btns & 0x0100),
      rb: Boolean(btns & 0x0200),
      a: Boolean(btns & 0x1000),
      b: Boolean(btns & 0x2000),
      x: Boolean(btns & 0x4000),
      y: Boolean(btns & 0x8000),
    };

    if (catWin && !catWin.isDestroyed()) catWin.webContents.send('gamepad', payload);
    if (justConnected && settingsWin && !settingsWin.isDestroyed()) {
      settingsWin.webContents.send('gamepad', { connected: true });
    }
  }, 16);
}

// ---------------------------------------------------------------------------
// IPC
// ---------------------------------------------------------------------------
let hookActive = false;

ipcMain.handle('settings:get', () => settings);
ipcMain.handle('settings:update', (_e, patch) => updateSettings(patch));
ipcMain.handle('settings:reset', () => {
  const { x, y } = settings;
  updateSettings({
    ...DEFAULTS,
    customCoat: { ...DEFAULT_CUSTOM_COAT },
    ganutriaCustomCoat: { ...DEFAULT_GANUTRIA_CUSTOM_COAT },
    lowpolyCustomCoat: { ...DEFAULT_LOWPOLY_CUSTOM_COAT },
    shape: { ...DEFAULT_CAT_SHAPE },
    ganutriaShape: { ...DEFAULT_GANUTRIA_SHAPE },
    lowpolyShape: { ...DEFAULT_LOWPOLY_SHAPE },
    ganutriaLowpolyShape: { ...DEFAULT_GANUTRIA_LOWPOLY_SHAPE },
  });
  settings.x = x;
  settings.y = y;
  return settings;
});
ipcMain.handle('stats:get', () => stats);
ipcMain.handle('stats:reset', () => {
  stats = { date: today(), today: 0, total: 0, clicks: 0 };
  saveStore();
  broadcast('stats', stats);
  refreshTray();
  return stats;
});
ipcMain.handle('app:info', () => ({
  hookActive,
  gamepadConnected,
  version: app.getVersion(),
  coats: CAT_COAT_LIST,
  catCoats: CAT_COAT_LIST,
  ganutriaCoats: GANUTRIA_COAT_LIST,
  lowpolyCoats: LOWPOLY_COAT_LIST,
}));
ipcMain.on('open-settings', openSettings);
ipcMain.on('settings:minimize', () => {
  if (settingsWin && !settingsWin.isDestroyed()) settingsWin.minimize();
});
ipcMain.on('settings:close', () => {
  if (settingsWin && !settingsWin.isDestroyed()) settingsWin.close();
});
ipcMain.on('cat:action', (_e, act) => triggerCatAction(act));
ipcMain.on('window:context-menu', () => {
  if (catWin && !catWin.isDestroyed()) buildMenu().popup({ window: catWin });
});
ipcMain.on('voice:level', (_e, level) => {
  if (settingsWin && !settingsWin.isDestroyed()) {
    settingsWin.webContents.send('voice-level', Number(level) || 0);
  }
});
ipcMain.on('window:drag-start', () => {
  if (!catWin || catWin.isDestroyed()) return;
  if (!moveMode && (settings.clickThrough || settings.freeMove === false)) return;
  if (dragState) return;
  const p = screen.getCursorScreenPoint();
  const [wx, wy] = catWin.getPosition();
  dragState = {
    offsetX: p.x - wx,
    offsetY: p.y - wy,
    startX: wx,
    startY: wy,
    moved: false,
  };
  applyClickThrough(true);
});
ipcMain.on('window:drag-end', () => {
  finishDrag();
});
ipcMain.on('window:toggle-move-mode', () => {
  toggleMoveMode();
});
ipcMain.on('window:reset-position', () => {
  setMoveMode(false);
  resetPosition();
});
ipcMain.on('window:set-hit', (_e, hit) => {
  overModelHit = Boolean(hit);
  applyClickThrough(false);
});

// ---------------------------------------------------------------------------
// Actualizaciones automáticas (electron-updater)
// ---------------------------------------------------------------------------
let autoUpdaterInitialized = false;

function setupAutoUpdater() {
  if (!autoUpdater || !app.isPackaged || autoUpdaterInitialized) return;
  autoUpdaterInitialized = true;

  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;

  autoUpdater.on('checking-for-update', () => {
    console.log('[MirrorCat][Updater] Buscando actualizaciones...');
  });

  autoUpdater.on('update-available', (info) => {
    console.log(`[MirrorCat][Updater] Actualización disponible: v${info?.version || 'desconocida'}. Descargando...`);
  });

  autoUpdater.on('update-not-available', (info) => {
    console.log(`[MirrorCat][Updater] MirrorCat ya está actualizado (v${info?.version || app.getVersion()}).`);
  });

  autoUpdater.on('download-progress', (progress) => {
    const pct = Math.round(progress?.percent || 0);
    const speedKb = Math.round((progress?.bytesPerSecond || 0) / 1024);
    console.log(`[MirrorCat][Updater] Descargando actualización: ${pct}% (${speedKb} KB/s)`);
  });

  autoUpdater.on('update-downloaded', async (info) => {
    const ver = info?.version || '';
    console.log(`[MirrorCat][Updater] Actualización v${ver} descargada y lista para instalar.`);
    const en = settings.language === 'en';
    const parentWin = (settingsWin && !settingsWin.isDestroyed()) ? settingsWin : undefined;

    try {
      const dialogOptions = {
        type: 'info',
        title: en ? 'MirrorCat Update Ready' : 'Actualización de MirrorCat lista',
        message: en
          ? `A new version of MirrorCat (${ver ? `v${ver}` : 'latest'}) has been downloaded.`
          : `Se ha descargado una nueva versión de MirrorCat (${ver ? `v${ver}` : 'reciente'}).`,
        detail: en
          ? 'Restart MirrorCat now to install the update automatically, or it will be installed the next time you quit the app.'
          : 'Reinicia MirrorCat ahora para instalar la actualización automáticamente, o se instalará la próxima vez que cierres la aplicación.',
        buttons: en
          ? ['Restart & Install', 'Later']
          : ['Reiniciar e instalar', 'Más tarde'],
        defaultId: 0,
        cancelId: 1,
        icon: makeIcon(),
      };
      const { response } = parentWin
        ? await dialog.showMessageBox(parentWin, dialogOptions)
        : await dialog.showMessageBox(dialogOptions);

      if (response === 0) {
        quitting = true;
        autoUpdater.quitAndInstall();
      }
    } catch (err) {
      console.error('[MirrorCat][Updater] Error al mostrar el diálogo de actualización:', err?.message || err);
    }
  });

  autoUpdater.on('error', (err) => {
    console.error('[MirrorCat][Updater] Error durante la actualización automática:', err?.message || err);
  });

  autoUpdater.checkForUpdatesAndNotify().catch((err) => {
    console.error('[MirrorCat][Updater] No se pudo verificar actualizaciones:', err?.message || err);
  });
}

// ---------------------------------------------------------------------------
// Ciclo de vida
// ---------------------------------------------------------------------------
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    catWin?.showInactive();
    openSettings();
  });

  app.whenReady().then(() => {
    app.setAppUserModelId('com.mirrorcat.app');
    // Conceder permiso de micrófono para la detección de voz 100 % local
    try {
      session.defaultSession.setPermissionCheckHandler((_wc, permission) => (
        permission === 'media' || permission === 'microphone' || permission === 'audioCapture'
      ));
      session.defaultSession.setPermissionRequestHandler((_wc, permission, callback) => {
        callback(permission === 'media' || permission === 'microphone' || permission === 'audioCapture');
      });
    } catch { /* ignore */ }
    loadStore();
    createCatWindow();
    createTray();
    startCursorPolling();
    startGamepadPolling();
    hookActive = startInputHook();
    registerShortcuts();
    setupAutoUpdater();

    setInterval(() => { rollDay(); refreshTray(); }, 60_000);
  });

  app.on('window-all-closed', () => { /* vive en la bandeja */ });

  app.on('before-quit', () => {
    quitting = true;
    clearInterval(cursorTimer);
    clearInterval(fullscreenTimer);
    clearInterval(gamepadTimer);
    globalShortcut.unregisterAll();
    try { uIOhook?.stop(); } catch { /* ya detenido */ }
    saveStore(true);
  });
}
