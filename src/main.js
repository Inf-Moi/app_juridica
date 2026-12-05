const { app, BrowserWindow, Menu, dialog, ipcMain, shell } = require('electron');
const { autoUpdater } = require('electron-updater');
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

let mainWindow;
let updateCheckInProgress = false;
let manualUpdateCheck = false;
const updateStatus = {
  state: 'idle',
  currentVersion: app.getVersion(),
  availableVersion: null
};
const allowedDocumentExtensions = new Set([
  'pdf', 'doc', 'docx', 'odt', 'txt',
  'xls', 'xlsx', 'csv',
  'ppt', 'pptx',
  'png', 'jpg', 'jpeg', 'gif', 'webp',
  'zip', 'rar'
]);
const ignoredDirectoryNames = new Set([
  'node_modules', 'release', 'dist', 'build', '.git', '.svn', '.hg'
]);

function showUpdateDialog(options) {
  if (mainWindow && !mainWindow.isDestroyed()) {
    return dialog.showMessageBox(mainWindow, options);
  }
  return dialog.showMessageBox(options);
}

function publishUpdateStatus() {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send('updates:status', updateStatus);
  }
}

function friendlyUpdateError(error) {
  const detail = error && error.message ? error.message : String(error || '');
  const normalized = detail.toLowerCase();
  if (normalized.includes('no published versions') || normalized.includes('404')) {
    return 'No hay una versión publicada disponible para comprobar en este momento.';
  }
  if (normalized.includes('enotfound') || normalized.includes('network') || normalized.includes('timeout') || normalized.includes('econn')) {
    return 'No fue posible comprobar las actualizaciones. Verifique su conexión a Internet.';
  }
  return 'No fue posible comprobar las actualizaciones en este momento.';
}

function showUpdateStatusDialog() {
  const detail = updateStatus.availableVersion
    ? 'Versión actual: ' + updateStatus.currentVersion + '\nDisponible: ' + updateStatus.availableVersion
    : 'Versión instalada: ' + updateStatus.currentVersion + '\nEstado: ' + (updateStatus.state === 'downloaded' ? 'Actualización lista para instalar' : 'Aplicación actualizada');
  return showUpdateDialog({
    type: 'info',
    title: 'Acerca de app_juridica',
    message: 'app_juridica',
    detail: detail
  });
}

async function checkForUpdates(manual) {
  if (!app.isPackaged) {
    console.info('[updater] Actualizaciones desactivadas durante el desarrollo.');
    if (manual) {
      await showUpdateDialog({
        type: 'info',
        title: 'Actualizaciones',
        message: 'Las actualizaciones están desactivadas durante el desarrollo.',
        detail: 'Versión actual: ' + app.getVersion()
      });
    }
    return { state: 'development', currentVersion: app.getVersion() };
  }

  if (updateCheckInProgress) {
    if (manual) {
      await showUpdateDialog({
        type: 'info',
        title: 'Actualizaciones',
        message: 'Ya se está comprobando una actualización.'
      });
    }
    return updateStatus;
  }

  manualUpdateCheck = Boolean(manual);
  updateCheckInProgress = true;
  updateStatus.state = 'checking';
  publishUpdateStatus();

  try {
    await autoUpdater.checkForUpdates();
  } catch (error) {
    updateCheckInProgress = false;
    updateStatus.state = 'error';
    publishUpdateStatus();
    console.error('[updater] Error no controlado al iniciar la comprobación:', error);
    if (manualUpdateCheck) {
      await showUpdateDialog({
        type: 'warning',
        title: 'Actualizaciones',
        message: friendlyUpdateError(error)
      });
    }
    manualUpdateCheck = false;
  }
  return updateStatus;
}

function configureAutoUpdater() {
  if (!app.isPackaged) {
    console.info('[updater] Actualizaciones desactivadas durante el desarrollo.');
    return;
  }

  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;

  autoUpdater.on('checking-for-update', () => {
    updateStatus.state = 'checking';
    publishUpdateStatus();
    console.info('[updater] Comprobando actualizaciones...');
  });

  autoUpdater.on('update-available', (info) => {
    updateCheckInProgress = false;
    updateStatus.state = 'available';
    updateStatus.availableVersion = info.version;
    publishUpdateStatus();
    console.info('[updater] Actualización disponible:', info.version);
    showUpdateDialog({
      type: 'info',
      title: 'Actualización disponible',
      message: 'Hay una nueva actualización disponible.',
      detail: 'Versión actual: ' + updateStatus.currentVersion + '\nNueva versión: ' + info.version + '\nLa descarga iniciará automáticamente.'
    });
  });

  autoUpdater.on('update-not-available', (info) => {
    updateCheckInProgress = false;
    updateStatus.state = 'up-to-date';
    updateStatus.availableVersion = null;
    publishUpdateStatus();
    console.info('[updater] No hay actualizaciones. Versión actual:', info.version);
    if (manualUpdateCheck) {
      showUpdateDialog({
        type: 'info',
        title: 'Actualizaciones',
        message: 'app_juridica está actualizada.',
        detail: 'Versión actual: ' + updateStatus.currentVersion
      });
    }
    manualUpdateCheck = false;
  });

  autoUpdater.on('download-progress', (progress) => {
    updateStatus.state = 'downloading';
    publishUpdateStatus();
    console.info('[updater] Descarga: ' + Math.round(progress.percent) + '% (' + progress.transferred + '/' + progress.total + ' bytes)');
  });

  autoUpdater.on('update-downloaded', async (info) => {
    updateCheckInProgress = false;
    updateStatus.state = 'downloaded';
    updateStatus.availableVersion = info.version;
    publishUpdateStatus();
    console.info('[updater] Actualización descargada:', info.version);
    const response = await showUpdateDialog({
      type: 'info',
      title: 'Actualización lista',
      message: 'La actualización ' + info.version + ' ya está lista para instalarse.',
      detail: 'Reinicia la aplicación para completar la instalación.',
      buttons: ['Reiniciar ahora', 'Más tarde'],
      defaultId: 0,
      cancelId: 1,
      noLink: true
    });

    if (response.response === 0) {
      autoUpdater.quitAndInstall();
    }
  });

  autoUpdater.on('error', (error) => {
    updateCheckInProgress = false;
    updateStatus.state = 'error';
    publishUpdateStatus();
    console.error('[updater] Error al buscar o descargar actualizaciones:', error);
    if (manualUpdateCheck) {
      showUpdateDialog({
        type: 'warning',
        title: 'Actualizaciones',
        message: friendlyUpdateError(error)
      });
    }
    manualUpdateCheck = false;
  });

  checkForUpdates(false);
}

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

function createFileError(code, message) {
  const error = new Error(message);
  error.code = code;
  return error;
}

function isIgnoredFile(filePath) {
  const normalizedPath = path.resolve(filePath);
  const parts = normalizedPath.split(path.sep).map((part) => part.toLowerCase());
  const baseName = path.basename(normalizedPath).toLowerCase();
  if (baseName.startsWith('~$') || baseName.startsWith('.') || baseName === 'thumbs.db' || baseName === 'desktop.ini') {
    return true;
  }
  if (baseName.endsWith('.tmp') || baseName.endsWith('.temp') || baseName.endsWith('.lock') || baseName.endsWith('.lnk') || baseName.endsWith('.part')) {
    return true;
  }
  return parts.some((part) => ignoredDirectoryNames.has(part));
}

async function metadataFromPath(filePath, index) {
  if (isIgnoredFile(filePath)) {
    throw createFileError('IGNORED', 'Archivo temporal o técnico ignorado.');
  }
  const stats = await fs.stat(filePath);
  if (!stats.isFile()) {
    throw createFileError('NOT_A_FILE', 'La ruta seleccionada no corresponde a un archivo.');
  }
  const extension = path.extname(filePath).replace('.', '').toLowerCase();
  if (!extension || !allowedDocumentExtensions.has(extension)) {
    throw createFileError('UNSUPPORTED_TYPE', 'El tipo de archivo no está permitido.');
  }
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
  let ignored = 0;
  let unreadable = 0;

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
      const itemPath = path.join(currentPath, entry.name);
      if (isIgnoredFile(itemPath)) {
        ignored += 1;
        continue;
      }
      if (entry.isDirectory()) {
        await visit(itemPath);
      } else if (entry.isFile()) {
        try {
          result.push(await metadataFromPath(itemPath, result.length));
        } catch (error) {
          if (error.code === 'IGNORED' || error.code === 'UNSUPPORTED_TYPE') {
            ignored += 1;
          } else {
            unreadable += 1;
          }
        }
      }
    }
  }

  await visit(folderPath);
  return { files: result, ignored: ignored, unreadable: unreadable };
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1080,
    minHeight: 720,
    title: 'app-judicial',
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
      submenu: [
        { label: 'Buscar actualizaciones', click: () => checkForUpdates(true) },
        { label: 'Acerca de app_juridica', click: () => showUpdateStatusDialog() }
      ]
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

ipcMain.handle('files:inspect', async (_event, filePath) => {
  try {
    return { ok: true, file: await metadataFromPath(filePath, 0) };
  } catch (error) {
    return { ok: false, code: error.code || 'UNAVAILABLE' };
  }
});

ipcMain.handle('files:open', async (_event, filePath) => {
  if (typeof filePath !== 'string' || !filePath) {
    return { ok: false, code: 'UNAVAILABLE' };
  }
  try {
    await metadataFromPath(filePath, 0);
    const result = await shell.openPath(filePath);
    return result ? { ok: false, code: 'OPEN_FAILED' } : { ok: true };
  } catch (error) {
    console.error('[documents] No fue posible abrir el archivo:', error);
    return { ok: false, code: error.code || 'OPEN_FAILED' };
  }
});

ipcMain.handle('files:preview', async (_event, filePath) => {
  if (typeof filePath !== 'string' || !filePath) return { ok: false, code: 'UNAVAILABLE' };
  try {
    await metadataFromPath(filePath, 0);
    const previewWindow = new BrowserWindow({ width: 1100, height: 800, minWidth: 760, minHeight: 600, title: path.basename(filePath), parent: mainWindow, modal: false, webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true } });
    await previewWindow.loadURL(pathToFileURL(filePath).href);
    return { ok: true };
  } catch (error) {
    console.error('[documents] No fue posible abrir la vista previa:', error);
    return { ok: false, code: error.code || 'PREVIEW_FAILED' };
  }
});

ipcMain.handle('files:reveal', async (_event, filePath) => {
  if (typeof filePath !== 'string' || !filePath) {
    return { ok: false, code: 'UNAVAILABLE' };
  }
  try {
    await metadataFromPath(filePath, 0);
    shell.showItemInFolder(filePath);
    return { ok: true };
  } catch (error) {
    console.error('[documents] No fue posible mostrar la ubicación:', error);
    return { ok: false, code: error.code || 'UNAVAILABLE' };
  }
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
  const scan = await filesInFolder(folderPath, 500);
  return {
    canceled: false,
    folderPath: folderPath,
    files: scan.files,
    ignored: scan.ignored,
    unreadable: scan.unreadable
  };
});

ipcMain.handle('storage:rescan-folder', async (_event, folderPath) => {
  if (typeof folderPath !== 'string' || !folderPath || isIgnoredFile(folderPath)) {
    return { ok: false, code: 'INVALID_FOLDER', files: [], ignored: 0, unreadable: 0 };
  }
  try {
    const stats = await fs.stat(folderPath);
    if (!stats.isDirectory()) {
      return { ok: false, code: 'INVALID_FOLDER', files: [], ignored: 0, unreadable: 0 };
    }
    const scan = await filesInFolder(folderPath, 500);
    return Object.assign({ ok: true, folderPath: folderPath }, scan);
  } catch (error) {
    console.error('[documents] No fue posible volver a escanear la carpeta:', error);
    return { ok: false, code: 'UNAVAILABLE_FOLDER', files: [], ignored: 0, unreadable: 0 };
  }
});



ipcMain.handle('files:copy', async (_event, filePath) => {
  if (typeof filePath !== 'string' || !filePath) {
    return { ok: false, code: 'UNAVAILABLE' };
  }
  try {
    await metadataFromPath(filePath, 0);
    const result = await dialog.showSaveDialog(mainWindow, {
      title: 'Guardar una copia del documento',
      defaultPath: path.basename(filePath)
    });
    if (result.canceled || !result.filePath) return { canceled: true };
    await fs.copyFile(filePath, result.filePath);
    return { ok: true, filePath: result.filePath };
  } catch (error) {
    console.error('[documents] No fue posible guardar la copia:', error);
    return { ok: false, code: error.code || 'COPY_FAILED' };
  }
});


ipcMain.handle('files:save-text', async (_event, payload) => {
  try {
    const data = payload || {};
    const result = await dialog.showSaveDialog(mainWindow, {
      title: data.title || 'Guardar archivo',
      defaultPath: data.defaultPath || 'exportacion.txt',
      filters: data.filters || [{ name: 'Texto', extensions: ['txt'] }]
    });
    if (result.canceled || !result.filePath) return { canceled: true };
    await fs.writeFile(result.filePath, String(data.content || ''), 'utf8');
    return { ok: true, filePath: result.filePath };
  } catch (error) {
    console.error('[files] No fue posible guardar:', error);
    return { ok: false, code: 'SAVE_FAILED' };
  }
});

ipcMain.handle('backup:export', async (_event, payload) => {
  try {
    const result = await dialog.showSaveDialog(mainWindow, {
      title: 'Exportar respaldo de app_juridica',
      defaultPath: 'app_juridica_respaldo.json',
      filters: [{ name: 'Archivo JSON', extensions: ['json'] }]
    });
    if (result.canceled || !result.filePath) return { canceled: true };
    await fs.writeFile(result.filePath, JSON.stringify(payload || {}, null, 2), 'utf8');
    return { ok: true, filePath: result.filePath };
  } catch (error) {
    console.error('[backup] No fue posible exportar:', error);
    return { ok: false, code: 'BACKUP_EXPORT_FAILED' };
  }
});

ipcMain.handle('backup:import', async () => {
  try {
    const result = await dialog.showOpenDialog(mainWindow, {
      title: 'Importar respaldo de app_juridica',
      properties: ['openFile'],
      filters: [{ name: 'Archivo JSON', extensions: ['json'] }]
    });
    if (result.canceled || !result.filePaths[0]) return { canceled: true };
    const text = await fs.readFile(result.filePaths[0], 'utf8');
    const data = JSON.parse(text);
    if (!data || !Array.isArray(data.clients) || !Array.isArray(data.documents)) {
      return { ok: false, code: 'INVALID_BACKUP' };
    }
    return { ok: true, data };
  } catch (error) {
    console.error('[backup] No fue posible importar:', error);
    return { ok: false, code: 'BACKUP_IMPORT_FAILED' };
  }
});

ipcMain.handle('updates:check', () => checkForUpdates(true));
ipcMain.handle('updates:status', () => Object.assign({}, updateStatus, {
  development: !app.isPackaged
}));

app.whenReady().then(() => {
  createMenu();
  createWindow();
  configureAutoUpdater();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
