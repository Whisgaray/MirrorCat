// Puente seguro entre las ventanas (gato / ajustes) y el proceso principal
const { contextBridge, ipcRenderer } = require('electron');

const on = (channel) => (cb) => {
  const handler = (_event, data) => cb(data);
  ipcRenderer.on(channel, handler);
  return () => ipcRenderer.removeListener(channel, handler);
};

contextBridge.exposeInMainWorld('gato', {
  onCursor: on('cursor'),
  onInput: on('input'),
  onSettings: on('settings'),
  onStats: on('stats'),
  onAction: on('action'),
  onMoveMode: on('move-mode'),
  onGamepad: on('gamepad'),
  onVoiceLevel: on('voice-level'),
  getSettings: () => ipcRenderer.invoke('settings:get'),
  updateSettings: (patch) => ipcRenderer.invoke('settings:update', patch),
  resetSettings: () => ipcRenderer.invoke('settings:reset'),
  getStats: () => ipcRenderer.invoke('stats:get'),
  resetStats: () => ipcRenderer.invoke('stats:reset'),
  getInfo: () => ipcRenderer.invoke('app:info'),
  openSettings: () => ipcRenderer.send('open-settings'),
  minimizeSettings: () => ipcRenderer.send('settings:minimize'),
  closeSettings: () => ipcRenderer.send('settings:close'),
  triggerAction: (act) => ipcRenderer.send('cat:action', act),
  startDrag: () => ipcRenderer.send('window:drag-start'),
  stopDrag: () => ipcRenderer.send('window:drag-end'),
  toggleMoveMode: () => ipcRenderer.send('window:toggle-move-mode'),
  resetPosition: () => ipcRenderer.send('window:reset-position'),
  setHit: (hit) => ipcRenderer.send('window:set-hit', Boolean(hit)),
  showContextMenu: () => ipcRenderer.send('window:context-menu'),
  sendVoiceLevel: (level) => ipcRenderer.send('voice:level', Number(level) || 0),
});
