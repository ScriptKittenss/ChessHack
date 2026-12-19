const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('sk', {
  launchChess: (config) => ipcRenderer.send('launch-chess', config),
  updateConfig: (config) => ipcRenderer.send('update-config', config),
  close: () => ipcRenderer.send('window-close'),
  minimize: () => ipcRenderer.send('window-minimize'),
});
