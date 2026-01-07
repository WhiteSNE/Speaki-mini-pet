const { app, BrowserWindow, ipcMain } = require('electron');
const { exec } = require('child_process');
const path = require('path');

// Mencegah bug kotak hitam pada latar belakang transparan
app.disableHardwareAcceleration();

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 400, 
    height: 600,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    resizable: false,
    skipTaskbar: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      // PENTING: Mengizinkan SFX berbunyi otomatis tanpa klik pertama dari user
      autoplayPolicy: 'no-user-gesture-required'
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  // Mencegah "bleeding" sprite akibat fitur zoom atau scaling Windows
  mainWindow.webContents.on('did-finish-load', () => {
    mainWindow.webContents.setZoomLevel(0);
    mainWindow.webContents.setVisualZoomLevelLimits(1, 1);
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// --- IPC LISTENERS ---

// Memindahkan posisi jendela berdasarkan koordinat dari index.html
ipcMain.on('move-pet', (event, { x, y }) => {
  if (mainWindow) {
    mainWindow.setPosition(Math.floor(x), Math.floor(y));
  }
});

// Fitur Click-Through: mengabaikan klik pada area transparan
ipcMain.on('set-ignore-mouse', (event, ignore, options) => {
  if (mainWindow) {
    mainWindow.setIgnoreMouseEvents(ignore, options);
  }
});

// Pengaturan Jalankan saat Startup (Auto-start)
ipcMain.on('toggle-autostart', (event, shouldStart) => {
  app.setLoginItemSettings({
    openAtLogin: shouldStart,
    path: app.getPath('exe'), 
  });
});

// Membuka aplikasi shortcut dari menu pet
ipcMain.on('launch-app', (event, appPath) => {
  exec(`start "" "${appPath}"`, (err) => {
    if (err) console.error("Gagal membuka aplikasi:", err);
  });
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});