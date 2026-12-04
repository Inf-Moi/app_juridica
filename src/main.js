const { app, BrowserWindow, Menu, dialog, ipcMain, shell } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');

let mainWindow;

function categoryFromExtension(extension) {
  const types = {
    pdf: 'PDF', doc: 'Documento', docx: 'Documento', odt: 'Documento', txt: 'Texto',
    xls: 'Hoja de cálculo', xlsx: 'Hoja de cálculo', csv: 'Hoja de cálculo',
    ppt: 'Presentación', pptx: 'Presentación',
    png: 'Imagen', jpg: 'Imagen', jpeg: 'Imagen', gif: 'Imagen', webp: 'Imagen',
    zip: 'Comprimido', rar: 'Comprimido'
  };
  return types[extension.toLowerCase()] || 'Archivo';
}

async function metadataFromPath(filePath, index) {
  const stats = await fs.stat(filePath);
  const extension = path.extname(filePath).replace('.', '').toLowerCase();
  return {
    id: 'local-' + Date.now() + '-' + index,
    name: path.basename(filePath),
    extension: extension,
    category: categoryFromExtension(extension),
    size: stats.size,
    modifiedAt: stats.mtime.toISOString(),
    filePath: filePath
  };
}

async function filesInFolder(folderPath, maximumFiles) {
  const result = [];

  async function visit(currentPath) {
    if (result.length >= maximumFiles) return;
    let entries;
    try {
      entries = await fs.readdir(currentPath, { withFileTypes: true });
    } catch (error) {
      return;
    }

    for (const entry of entries) {
      if (result.length >= maximumFiles) break;
      if (entry.name.startsWith('.')) continue;
      const itemPath = path.join(currentPath, entry.name);
      if (entry.isDirectory()) {
        await visit(itemPath);
      } else if (entry.isFile()) {
        try {
          result.push(await metadataFromPath(itemPath, result.length));
        } catch (error) {
          // Un archivo inaccesible no debe interrumpir el análisis de la carpeta.
        }
      }
    }
  }

  await visit(folderPath);
  return result;
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1080,
    minHeight: 720,
    title: 'App Jurídica',
    backgroundColor: '#f5f7fb',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  mainWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
}

function createMenu() {
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    {
      label: 'Archivo',
      submenu: [
        { label: 'Seleccionar archivos…', accelerator: 'Ctrl+O', click: () => mainWindow.webContents.send('menu:select-files') },
        { type: 'separator' },
        { role: 'quit', label: 'Salir' }
      ]
    },
    {
      label: 'Vista',
      submenu: [
        { role: 'reload', label: 'Recargar' },
        { role: 'toggleDevTools', label: 'Herramientas de desarrollo' }
      ]
    },
    {
      label: 'Ayuda',
      submenu: [{ label: 'Acerca de App Jurídica', click: () => dialog.showMessageBox(mainWindow, {
        type: 'info',
        title: 'App Jurídica',
        message: 'App Jurídica — prototipo de Fase 1',
        detail: 'Gestión visual de archivos para la propuesta inicial del proyecto.'
      }) }]
    }
  ]));
}

ipcMain.handle('files:pick', async () => {
  const selection = await dialog.showOpenDialog(mainWindow, {
    title: 'Seleccionar archivos',
    properties: ['openFile', 'multiSelections'],
    filters: [
      { name: 'Todos los archivos', extensions: ['*'] },
      { name: 'Documentos', extensions: ['pdf', 'doc', 'docx', 'odt', 'txt'] },
      { name: 'Hojas de cálculo', extensions: ['xls', 'xlsx', 'csv'] },
      { name: 'Imágenes', extensions: ['png', 'jpg', 'jpeg', 'gif', 'webp'] }
    ]
  });
  if (selection.canceled) return [];
  const results = await Promise.all(selection.filePaths.map(async (filePath, index) => {
    try {
      return await metadataFromPath(filePath, index);
    } catch (error) {
      return null;
    }
  }));
  return results.filter(Boolean);
});

ipcMain.handle('files:reveal', (_event, filePath) => {
  if (typeof filePath !== 'string' || !filePath) return false;
  shell.showItemInFolder(filePath);
  return true;
});

ipcMain.handle('files:open', async (_event, filePath) => {
  if (typeof filePath !== 'string' || !filePath) {
    return 'Ruta de archivo no válida.';
  }
  return shell.openPath(filePath);
});

ipcMain.handle('storage:choose-folder', async () => {
  const selection = await dialog.showOpenDialog(mainWindow, {
    title: 'Seleccionar carpeta de expedientes',
    properties: ['openDirectory']
  });

  if (selection.canceled || !selection.filePaths[0]) {
    return { canceled: true, folderPath: '', files: [] };
  }

  const folderPath = selection.filePaths[0];
  return {
    canceled: false,
    folderPath: folderPath,
    files: await filesInFolder(folderPath, 500)
  };
});

app.whenReady().then(() => {
  createMenu();
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
