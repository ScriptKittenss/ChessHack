const { app, BrowserWindow, ipcMain, screen } = require('electron');
const path = require('path');
const fs = require('fs');

const DEBUG = process.argv.includes('--debug');

let mainWin;
let chessWin;
let currentConfig = {};

const read = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8');

function createMainWindow() {
  const { height } = screen.getPrimaryDisplay().workAreaSize;
  const h = Math.min(700, height - 20);
  mainWin = new BrowserWindow({
    width: 440,
    height: h,
    minWidth: 440, maxWidth: 440, minHeight: h, maxHeight: h,
    maximizable: false,
    frame: false,
    transparent: false,
    backgroundColor: '#070405',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    icon: path.join(__dirname, 'assets', 'icon.ico'),
    title: 'Chess Master',
  });

  mainWin.loadFile(path.join(__dirname, 'renderer', 'index.html'));
}

function injectScript(win) {
  const bundle = [
    `if (!window.__SK_LOADED__ && location.hostname.endsWith('chess.com')) {`,
    `window.__SK_LOADED__ = true;`,
    `window.__SK_CONFIG__ = ${JSON.stringify(currentConfig)};`,
    `var GM_info = { script: { version: '2.3' } };`,
    `if (!localStorage.getItem('vasara-storedpersistentstate')) localStorage.setItem('vasara-storedpersistentstate', '[]');`,
    read('vasara.js'),
    read('betafish.js'),
    read('chesshook.js'),
    `}`,
  ].join('\n');

  win.webContents.executeJavaScript(bundle).catch((err) => {
    console.error('[SK] injection error:', err);
  });
}

function createChessWindow() {
  if (chessWin && !chessWin.isDestroyed()) {
    chessWin.focus();
    return;
  }

  chessWin = new BrowserWindow({
    width: 1280,
    height: 820,
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: false,
    },
    title: 'Chess.com',
    icon: path.join(__dirname, 'assets', 'icon.ico'),
  });

  const ua = chessWin.webContents.getUserAgent()
    .replace(/\s*Electron\/\S+/, '')
    .replace(/\s*sk-chess-master\/\S+/, '');
  chessWin.webContents.setUserAgent(ua);

  if (DEBUG) {
    chessWin.webContents.on('console-message', (_e, level, message) => {
      if (/chesshook|vasara|\[SK\]|Uncaught/i.test(message)) console.log('[page]', message);
    });
  }

  chessWin.webContents.on('dom-ready', () => injectScript(chessWin));
  chessWin.loadURL('https://www.chess.com/play/computer');

  chessWin.on('closed', () => { chessWin = null; });
}

ipcMain.on('launch-chess', (_e, config) => {
  currentConfig = config;
  createChessWindow();
});

ipcMain.on('update-config', (_e, config) => {
  currentConfig = { ...currentConfig, ...config };
  if (chessWin && !chessWin.isDestroyed()) {
    chessWin.webContents.executeJavaScript(
      `window.chesshook && window.chesshook.applyConfig && window.chesshook.applyConfig(${JSON.stringify(config)})`
    ).catch(() => {});
  }
});

ipcMain.on('window-close', () => app.quit());
ipcMain.on('window-minimize', () => mainWin?.minimize());

app.whenReady().then(createMainWindow);
app.on('window-all-closed', () => app.quit());
