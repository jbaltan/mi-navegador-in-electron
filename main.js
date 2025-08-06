const { app, BrowserWindow } = require('electron')

let mainWindow

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,  // Importante por seguridad
      contextIsolation: true,  // Importante por seguridad
      enableRemoteModule: false // Importante por seguridad
    }
  })

  // Cargar Google
  mainWindow.loadURL('https://www.google.com')

  // Esperar a que la página cargue completamente
  mainWindow.webContents.on('did-finish-load', () => {
    // Inyectar JavaScript después de 5 segundos
    setTimeout(() => {
      mainWindow.webContents.executeJavaScript(`
        alert('¡Han pasado 5 segundos!');
        console.log('Este mensaje aparece en la consola de desarrollador');
      `).catch(err => console.error(err))
    }, 5000)
  })
}

app.whenReady().then(createWindow)