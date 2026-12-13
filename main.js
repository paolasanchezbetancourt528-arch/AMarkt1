const { app, BrowserWindow, shell } = require('electron');
function crear() {
  const w = new BrowserWindow({ width: 1280, height: 820, autoHideMenuBar: true,
    webPreferences: { nodeIntegration: true, contextIsolation: false } });
  w.loadFile('index.html');
  w.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
}
app.whenReady().then(crear);
app.on('window-all-closed', () => app.quit());
