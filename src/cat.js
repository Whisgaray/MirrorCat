// MirrorCat — Controlador principal de la ventana del gato 3D
// - Las caricias SOLO se activan al hacer clic directamente en el gato (nunca al pasar el mouse).
// - Los trucos y reacciones en vivo hacen que el gato suelte automáticamente el mouse.
// - Modo Frenesí Cósmico configurable, partículas y movimiento libre por toda la pantalla.

import { ue as createCat3D } from './cat3d.js';

const $ = (sel) => document.querySelector(sel);
const root = document.documentElement;
const rand = (min, max) => min + Math.random() * (max - min);

// ---------------------------------------------------------------------------
// Elementos DOM
// ---------------------------------------------------------------------------
const scene3dEl = $('#scene3d');
const fx = $('#fx');
const moveBadge = $('#moveBadge');
const privacyBadge = $('#privacyBadge');

// ---------------------------------------------------------------------------
// Estado
// ---------------------------------------------------------------------------
let cat3d = null;
let settings = null;
let moveMode = false;

const activeKeys = new Set();
const activeButtons = new Set();

let voidUntil = 0;
let voidActive = false;
let keyTimes = [];
let lastCursor = null;
let lastCursorNorm = null;
let lastHeartTime = 0;
let lastHitState = null;

function recheckHit(force = false) {
  if (!cat3d || !lastCursorNorm) return;
  const { nx, ny } = lastCursorNorm;
  const inBounds = Math.abs(nx) <= 1 && Math.abs(ny) <= 1;
  const hit = inBounds && Boolean(cat3d.overPet?.(nx, ny));
  if (force || hit !== lastHitState) {
    lastHitState = hit;
    window.gato.setHit?.(hit);
  }
}

// Estado de Voz (Web Audio API 100 % local)
let voiceAudioCtx = null;
let voiceStream = null;
let voiceAnalyser = null;
let voiceData = null;
let voiceDeviceRunning = null;
let voiceRunning = false;
let lastVoiceSentAt = 0;

// Estado de Mando tipo Xbox (XInput + fallback Web Gamepad API con cambio automático)
let gamepadActive = false;
let gamepadConnected = false;
let gamepadLastMotionAt = 0;
let lastWebGpSig = '';
let lastXInputEventAt = 0;

// ---------------------------------------------------------------------------
// Colores y aplicación de ajustes
// ---------------------------------------------------------------------------
const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt((h || '#9b6bff').slice(i, i + 2), 16));
const rgba = (h, a) => `rgba(${hexToRgb(h).join(', ')}, ${a})`;

function applySettings(s) {
  settings = s;
  root.style.setProperty('--fur', s.fur);
  root.style.setProperty('--eye', s.eye);
  root.style.setProperty('--accent', s.accent);
  root.style.setProperty('--accent-soft', rgba(s.accent, 0.38));
  root.style.setProperty('--chip-bg', rgba(s.chipBgColor || '#100d1a', 0.92));
  root.style.setProperty('--chip-text', s.chipTextColor || s.eye || '#c6ff4d');
  root.style.setProperty('--chip-border', s.chipBorderColor || s.accent || '#9b6bff');
  root.style.setProperty('--chip-shadow', rgba(s.chipBorderColor || s.accent || '#9b6bff', 0.38));

  root.classList.toggle('green-screen', Boolean(s.greenScreen));
  document.title = s.greenScreen ? 'MirrorCat - OBS Green Screen' : 'MirrorCat';
  const fixedW = Math.round(236 * (s.scale || 1));
  const fixedH = Math.round(204 * (s.scale || 1));
  scene3dEl.style.width = `${fixedW}px`;
  scene3dEl.style.height = `${fixedH}px`;
  scene3dEl.style.opacity = String(s.opacity ?? 1);
  if (moveBadge) {
    moveBadge.textContent = s.language === 'en'
      ? '✥ Drag the cat anywhere you like'
      : '✥ Arrastra al gato al lugar donde te guste';
  }
  privacyBadge?.classList.add('hidden');

  // Si se desactiva el Frenesí Cósmico, apagarlo de inmediato
  if (s.voidEnabled === false && voidActive) {
    voidUntil = 0;
    setVoidMode(false);
  }

  if (cat3d) {
    const sleepMin = Math.max(0.15, (s.sleepAfter || 60) / 60);
    const isGanutria = s.character === 'ganutria' || s.character === 'ganutria-lowpoly';
    const isLowpoly = s.character === 'lowpoly' || s.character === 'ganutria-lowpoly';
    const activeCoat = isGanutria
      ? (s.ganutriaCoatId || 'ganutria')
      : (s.coatId || 'void');
    const activeShape = s.character === 'ganutria'
      ? (s.ganutriaShape || s.shape)
      : (s.character === 'ganutria-lowpoly'
        ? (s.ganutriaLowpolyShape || s.ganutriaShape || s.shape)
        : (s.character === 'lowpoly' ? (s.lowpolyShape || s.shape) : s.shape));
    cat3d.setVoidExtras({
      ganutriaCustomCoat: s.ganutriaCustomCoat,
      lowpolyCustomCoat: s.lowpolyCustomCoat,
      character: s.character || 'cat',
      privacyMode: Boolean(s.privacyMode),
      showCollar: false,
      accent: s.accent,
      tagColor: s.eye,
      outline: Boolean(s.outline),
      voidMode: voidActive && s.voidEnabled !== false,
      shape: activeShape,
      voiceMouthScale: s.voiceMouthScale ?? 1.0,
      voiceHeadBob: s.voiceHeadBob !== false,
      gamepadActive: Boolean(gamepadActive && s.showGamepad !== false),
      gamepadColors: {
        body: s.gpBodyColor || '#23262f',
        grip: s.gpGripColor || '#16181f',
        stick: s.gpStickColor || '#111319',
        btnA: s.gpBtnAColor || '#2ecc71',
        btnB: s.gpBtnBColor || '#e74c3c',
        btnX: s.gpBtnXColor || '#3498db',
        btnY: s.gpBtnYColor || '#f1c40f',
        accent: s.gpAccentColor || '#c6ff4d',
      },
    });
    cat3d.setOptions({
      showKeyboard: s.showKeyboard !== false,
      showMouse: s.showMouse !== false,
      leftMouse: Boolean(s.leftHandedMouse),
      coat: activeCoat,
      customCoat: s.customCoat,
      sleepMinutes: sleepMin,
      outline: Boolean(s.outline),
      everywhere: s.followEverywhere !== false,
      holdKeys: s.holdKeys !== false,
      keyLabels: s.keyLabels !== false && !s.privacyMode,
      capLetters: s.capLetters !== false,
      eyeColor: activeCoat === 'void' && s.eye && s.eye.toLowerCase() !== '#181214' ? s.eye : '',
      keyColor: s.keyColor || s.accent,
      mouseColor: s.mouseColor || s.eye,
      boardColor: s.boardColor || '#15121e',
      mouseBodyColor: s.mouseBodyColor || '#fbfbf3',
      followKeys: !s.privacyMode && s.showKeyboard !== false,
    });
  }

  if (s.showGamepad === false && gamepadActive) {
    setGamepadActive(false);
  }
  if (s.clickThrough && pointerDownInfo) {
    pointerDownInfo = null;
  }
  // Re-sincronizar hitbox inmediatamente tras cambiar de modelo, escala o desactivar modo fantasma
  lastHitState = null;
  requestAnimationFrame(() => recheckHit(true));
  setTimeout(() => recheckHit(true), 80);
  syncVoiceEngine(s);
}

// ---------------------------------------------------------------------------
// Motor de Voz 100 % local (Web Audio API → Boca animada estilo bostezo)
// ---------------------------------------------------------------------------
function stopVoiceEngine() {
  voiceRunning = false;
  voiceDeviceRunning = null;
  if (voiceStream) {
    try { voiceStream.getTracks().forEach((tr) => tr.stop()); } catch { /* ignore */ }
    voiceStream = null;
  }
  if (voiceAudioCtx) {
    try { voiceAudioCtx.close(); } catch { /* ignore */ }
    voiceAudioCtx = null;
  }
  voiceAnalyser = null;
  voiceData = null;
  cat3d?.setVoiceLevel?.(0, false);
  window.gato.sendVoiceLevel?.(0);
}

async function syncVoiceEngine(s) {
  const want = Boolean(s?.voiceEnabled);
  const devId = s?.voiceDeviceId || '';
  if (!want) {
    if (voiceRunning || voiceStream || voiceAudioCtx) stopVoiceEngine();
    return;
  }
  if (voiceRunning && voiceDeviceRunning === devId) return;

  stopVoiceEngine();
  voiceRunning = true;
  voiceDeviceRunning = devId;

  try {
    const audioConstraints = {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
    };
    if (devId) audioConstraints.deviceId = { ideal: devId };
    const stream = await navigator.mediaDevices.getUserMedia({ audio: audioConstraints, video: false });
    if (!voiceRunning || voiceDeviceRunning !== devId) {
      stream.getTracks().forEach((tr) => tr.stop());
      return;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const src = ctx.createMediaStreamSource(stream);
    // Filtro pasa-banda enfocado en voz humana (reduce golpes de teclado y ventiladores)
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 140;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 3400;
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.55;
    src.connect(hp);
    hp.connect(lp);
    lp.connect(analyser);

    voiceStream = stream;
    voiceAudioCtx = ctx;
    voiceAnalyser = analyser;
    voiceData = new Uint8Array(analyser.fftSize);
  } catch (err) {
    console.warn('[MirrorCat] No se pudo iniciar el micrófono:', err?.message || err);
    stopVoiceEngine();
  }
}

function updateVoiceFrame(now) {
  if (!voiceRunning || !voiceAnalyser || !voiceData) return;
  voiceAnalyser.getByteTimeDomainData(voiceData);
  let sumSq = 0;
  for (let i = 0; i < voiceData.length; i++) {
    const d = (voiceData[i] - 128) / 128;
    sumSq += d * d;
  }
  const rms = Math.sqrt(sumSq / voiceData.length);
  // Escalar RMS de voz típica (~0.01..0.28) a 0..100 %
  const rawPct = Math.min(100, Math.round(rms * 380));
  const thresh = settings?.voiceThreshold ?? 18;
  const level = rawPct > thresh
    ? Math.min(1, (rawPct - thresh) / Math.max(12, 72 - thresh * 0.5))
    : 0;

  cat3d?.setVoiceLevel?.(level, settings?.voiceWakeOnTalk !== false);

  if (now - lastVoiceSentAt > 55) {
    lastVoiceSentAt = now;
    window.gato.sendVoiceLevel?.(rawPct);
  }
}

// ---------------------------------------------------------------------------
// Auto-switch Mando tipo Xbox ↔ Teclado (XInput nativo + fallback Web Gamepad)
// ---------------------------------------------------------------------------
function setGamepadActive(next) {
  const val = Boolean(next) && settings?.showGamepad !== false;
  if (gamepadActive === val) return;
  gamepadActive = val;
  if (gamepadActive) {
    activeKeys.clear();
    activeButtons.clear();
  }
  cat3d?.setGamepadState?.({ active: gamepadActive });
}

function handleGamepadPayload(gp, fromXInput = true) {
  if (!gp) return;
  const now = Date.now();
  if (fromXInput) lastXInputEventAt = now;

  if (!gp.connected) {
    gamepadConnected = false;
    setGamepadActive(false);
    return;
  }

  const wasConnected = gamepadConnected;
  gamepadConnected = true;

  if (settings?.showGamepad === false) {
    setGamepadActive(false);
    return;
  }

  // Al conectar el mando o al detectar cualquier movimiento/botón -> pasar en automático a modo mando
  if (gp.justConnected || !wasConnected || gp.hasMotion) {
    gamepadLastMotionAt = now;
    setGamepadActive(true);
  }

  cat3d?.setGamepadState?.({ ...gp, active: gamepadActive });
}

function pollWebGamepadFallback(now) {
  if (settings?.showGamepad === false) return;
  // Si XInput nativo envió estado recientemente, priorizar XInput (funciona encima de juegos)
  if (now - lastXInputEventAt < 500) return;
  if (!navigator.getGamepads) return;
  const pads = navigator.getGamepads();
  let pad = null;
  for (const p of pads) {
    if (p && p.connected) { pad = p; break; }
  }
  if (!pad) {
    if (gamepadConnected && now - lastXInputEventAt > 1500) {
      handleGamepadPayload({ connected: false }, false);
    }
    return;
  }
  const dz = (v) => (Math.abs(v || 0) < 0.16 ? 0 : Math.sign(v) * ((Math.abs(v) - 0.16) / 0.84));
  const lx = dz(pad.axes[0]);
  const ly = -dz(pad.axes[1]);
  const rx = dz(pad.axes[2]);
  const ry = -dz(pad.axes[3]);
  const b = pad.buttons || [];
  const pBtn = (idx) => Boolean(b[idx]?.pressed);
  const lt = (b[6]?.value || 0) > 0.10 ? b[6].value : 0;
  const rt = (b[7]?.value || 0) > 0.10 ? b[7].value : 0;
  const a = pBtn(0), bb = pBtn(1), x = pBtn(2), y = pBtn(3);
  const lb = pBtn(4), rb = pBtn(5), back = pBtn(8), start = pBtn(9), l3 = pBtn(10), r3 = pBtn(11);
  const dUp = pBtn(12), dDown = pBtn(13), dLeft = pBtn(14), dRight = pBtn(15);

  const hasMotion = Boolean(
    a || bb || x || y || lb || rb || back || start || l3 || r3 ||
    dUp || dDown || dLeft || dRight || lt > 0.10 || rt > 0.10 ||
    Math.abs(lx) > 0.02 || Math.abs(ly) > 0.02 || Math.abs(rx) > 0.02 || Math.abs(ry) > 0.02
  );
  const sig = `${pad.index}:${lx.toFixed(2)}:${ly.toFixed(2)}:${rx.toFixed(2)}:${ry.toFixed(2)}:${lt.toFixed(2)}:${rt.toFixed(2)}:${a}${bb}${x}${y}${lb}${rb}${dUp}${dDown}${dLeft}${dRight}`;
  if (gamepadConnected && sig === lastWebGpSig) return;
  lastWebGpSig = sig;

  handleGamepadPayload({
    connected: true,
    justConnected: !gamepadConnected,
    hasMotion,
    lx, ly, rx, ry, lt, rt,
    a, b: bb, x, y, lb, rb, back, start, l3, r3,
    dUp, dDown, dLeft, dRight,
  }, false);
}

// ---------------------------------------------------------------------------
// Partículas
// ---------------------------------------------------------------------------
function spawn(text, x, y, cls, opts = {}) {
  if (!settings?.particles && !opts.force) return;
  const k = (fx.clientWidth || 320) / 300;
  const el = document.createElement('span');
  el.className = `p ${cls}`;
  el.textContent = text;
  el.style.left = `${x * k}px`;
  el.style.top = `${y * k}px`;
  el.style.setProperty('--dx', `${opts.dx ?? rand(-22, 22) * k}px`);
  el.style.setProperty('--dy', `${opts.dy ?? 55 * k}px`);
  el.style.setProperty('--rot', `${opts.rot ?? rand(-25, 25)}deg`);
  if (opts.dur) el.style.setProperty('--dur', `${opts.dur}s`);
  el.addEventListener('animationend', () => el.remove());
  fx.appendChild(el);
}

function setVoidMode(active) {
  const effective = active && settings?.voidEnabled !== false;
  if (voidActive === effective) return;
  voidActive = effective;
  root.classList.toggle('void', effective);
  if (cat3d) cat3d.setVoidExtras({ voidMode: effective });
}

// ---------------------------------------------------------------------------
// Entrada de teclado, mouse, rueda y cursor
// ---------------------------------------------------------------------------
function sync3dInput() {
  if (!cat3d) return;
  const keysToPass = settings?.privacyMode ? new Set() : activeKeys;
  const btnsToPass = settings?.showMouse !== false ? activeButtons : new Set();
  cat3d.setInput(keysToPass, btnsToPass);
}

function onKey({ code, side, down }) {
  if (down) {
    // Al escribir en el teclado, salir de inmediato del modo mando y volver al teclado
    if (gamepadActive) setGamepadActive(false);
    if (cat3d) {
      if (settings?.privacyMode || !code || code.startsWith('Key_')) {
        cat3d.tap(side === 'left' ? 'Left' : 'Right');
      } else {
        activeKeys.add(code);
        sync3dInput();
      }
    }

    // Modo Frenesí Cósmico (solo si está habilitado en ajustes)
    if (settings?.voidEnabled !== false) {
      const now = Date.now();
      keyTimes.push(now);
      keyTimes = keyTimes.filter((t) => now - t < 2000);
      if (keyTimes.length / 2 >= (settings?.voidThreshold ?? 6)) {
        voidUntil = now + 1800;
        setVoidMode(true);
      }
      if (now < voidUntil) {
        spawn('✦', rand(35, 265), rand(45, 195), 'star', { dy: rand(35, 75), dur: 1.1 });
      }
    }
  } else if (code && activeKeys.has(code)) {
    activeKeys.delete(code);
    sync3dInput();
  }
}

function onMouse({ button, btnName, down }) {
  const bName = btnName || (button === 2 ? 'right' : button === 3 ? 'middle' : 'left');
  if (down) {
    if (gamepadActive) setGamepadActive(false);
    activeButtons.add(bName);
    sync3dInput();
  } else {
    activeButtons.delete(bName);
    sync3dInput();
  }
}

function onWheel({ dir }) {
  if (gamepadActive) setGamepadActive(false);
  if (cat3d && settings?.showMouse !== false) {
    cat3d.wheel(dir);
  }
}

function onCursor({ dx, dy, nx, ny }) {
  const scale = settings?.scale ?? 1;
  const ux = dx / scale;
  const uy = dy / scale;

  // Solo seguimiento de mirada y movimiento del mini-ratón (NUNCA acariciar solo por pasar el mouse)
  if (cat3d && Number.isFinite(nx) && Number.isFinite(ny)) {
    const distNorm = Math.hypot(nx, ny);
    if (settings?.followEverywhere !== false || distNorm < 2.4) {
      cat3d.lookAt(nx, ny);
    }
    if (settings?.showMouse !== false) {
      cat3d.pointerMoved(nx, ny);
    }
    // Hitbox ajustada exactamente a la silueta 3D del personaje, teclado y ratón
    lastCursorNorm = { nx, ny };
    recheckHit(false);
  }

  if (lastCursor) {
    const moved = Math.hypot(ux - lastCursor.ux, uy - lastCursor.uy);
    if (moved > 1.5 && cat3d && !gamepadActive && settings?.showMouse !== false) {
      cat3d.mouseMoved();
    }
  }
  lastCursor = { ux, uy };
}

// ---------------------------------------------------------------------------
// Interacción directa con la ventana: Acariciar por clic, Arrastrar y Menú
// ---------------------------------------------------------------------------
let pointerDownInfo = null;

window.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  try {
    document.body.setPointerCapture?.(e.pointerId);
  } catch {
    // ignore
  }
  if (moveMode) {
    cat3d?.cancelPet?.();
    pointerDownInfo = { x: e.clientX, y: e.clientY, pointerId: e.pointerId, dragging: true };
    window.gato.startDrag();
    return;
  }
  pointerDownInfo = { x: e.clientX, y: e.clientY, pointerId: e.pointerId, dragging: false };
  // Si hizo clic directamente sobre el gato (sin arrastrarlo), lanzar partículas de caricia
  setTimeout(() => {
    if (pointerDownInfo && !pointerDownInfo.dragging && !moveMode && cat3d?.isPetting()) {
      spawn('♥', rand(95, 205), rand(25, 65), 'heart');
      spawn('prrr', rand(185, 245), 72, 'purr', { dx: 12, dy: 32 });
      lastHeartTime = Date.now();
    }
  }, 140);
});

window.addEventListener('pointermove', (e) => {
  if (!pointerDownInfo) return;
  if ((e.buttons & 1) === 0) {
    endDrag();
    return;
  }
  if (pointerDownInfo.dragging) return;
  if (settings?.freeMove === false && !moveMode) return;
  if (Math.hypot(e.clientX - pointerDownInfo.x, e.clientY - pointerDownInfo.y) > 4) {
    pointerDownInfo.dragging = true;
    cat3d?.cancelPet?.();
    window.gato.startDrag();
  }
});

const endDrag = (e) => {
  if (e?.pointerId !== undefined) {
    try { document.body.releasePointerCapture?.(e.pointerId); } catch { /* ignore */ }
  }
  if (pointerDownInfo?.dragging) window.gato.stopDrag();
  pointerDownInfo = null;
};
window.addEventListener('pointerup', endDrag);
window.addEventListener('blur', () => {
  activeKeys.clear();
  activeButtons.clear();
  cat3d?.clear();
});

window.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  window.gato.showContextMenu();
});

// ---------------------------------------------------------------------------
// Bucle de animación general (Frenesí Cósmico y partículas al mantener clic)
// ---------------------------------------------------------------------------
function frame() {
  const now = Date.now();

  // Mientras mantiene clic presionado sobre el gato (sin arrastrar), soltar corazones
  if (pointerDownInfo && !pointerDownInfo.dragging && !moveMode && cat3d?.isPetting()) {
    if (now - lastHeartTime > 420) {
      lastHeartTime = now;
      spawn('♥', rand(95, 205), rand(25, 65), 'heart');
      if (Math.random() < 0.35) spawn('prrr', rand(185, 245), 72, 'purr', { dx: 12, dy: 32 });
    }
  }

  if (voidActive && now > voidUntil) setVoidMode(false);

  // Actualizar análisis de voz (lip-sync)
  updateVoiceFrame(now);

  // Fallback Web Gamepad API y regreso automático al modo teclado tras inactividad del mando
  pollWebGamepadFallback(now);
  if (gamepadActive) {
    const timeoutMs = Math.max(2000, (settings?.gamepadTimeout ?? 8) * 1000);
    if (now - gamepadLastMotionAt > timeoutMs) {
      setGamepadActive(false);
    }
  }

  requestAnimationFrame(frame);
}

// ---------------------------------------------------------------------------
// Inicialización
// ---------------------------------------------------------------------------
(async function init() {
  const s = await window.gato.getSettings();
  const fixedW = Math.round(236 * (s.scale || 1));
  const fixedH = Math.round(204 * (s.scale || 1));
  scene3dEl.style.width = `${fixedW}px`;
  scene3dEl.style.height = `${fixedH}px`;

  const initialCoat = (s.character === 'ganutria' || s.character === 'ganutria-lowpoly')
    ? (s.ganutriaCoatId || 'ganutria')
    : (s.coatId || 'void');
  cat3d = createCat3D(scene3dEl, {
    coat: initialCoat,
    sleepMinutes: Math.max(0.15, (s.sleepAfter || 60) / 60),
    outline: Boolean(s.outline),
    capLetters: s.capLetters !== false,
    keyLabels: s.keyLabels !== false,
    holdKeys: s.holdKeys !== false,
  });

  applySettings(s);

  window.gato.onSettings(applySettings);
  window.gato.onMoveMode((active) => {
    moveMode = Boolean(active);
    root.classList.toggle('moving', moveMode);
    moveBadge?.classList.toggle('hidden', !moveMode);
    if (moveMode) cat3d?.releasePet();
  });
  window.gato.onCursor(onCursor);
  window.gato.onGamepad?.((gp) => handleGamepadPayload(gp, true));
  window.gato.onInput((e) => {
    if (e.type === 'key') onKey(e);
    else if (e.type === 'wheel') onWheel(e);
    else onMouse(e);
  });
  window.gato.onAction((act) => {
    // Al activar cualquier truco o reacción en vivo, limpiar botones del mouse
    // para que el gato suelte el mouse inmediatamente y ejecute la animación.
    activeButtons.clear();
    activeKeys.clear();
    cat3d?.clear();
    if (act === 'happy') {
      spawn('♥', rand(100, 200), rand(30, 60), 'heart', { force: true });
      spawn('prrr', rand(190, 240), 70, 'purr', { dx: 12, dy: 30, force: true });
    }
    cat3d?.triggerAction(act);
  });

  requestAnimationFrame(frame);
})();
