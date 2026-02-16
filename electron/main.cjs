const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1512,
    height: 982,
    backgroundColor: '#1f1f1f', // Matches Slate-900
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false, // For MVP file access
    },
  });

  const isDev = process.env.NODE_ENV === 'development';
  
  if (isDev) {
    win.loadURL('http://localhost:5173');
  } else {
    win.loadFile(path.join(__dirname, '../dist/index.html'));
  }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  app.quit(); 
});