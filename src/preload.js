const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopAPI', {
  pickFiles: () => ipcRenderer.invoke('files:pick'),
  inspectFile: (filePath) => ipcRenderer.invoke('files:inspect', filePath),
  revealFile: (filePath) => ipcRenderer.invoke('files:reveal', filePath),
  openFile: (filePath) => ipcRenderer.invoke('files:open', filePath),
  previewFile: (filePath) => ipcRenderer.invoke('files:preview', filePath),
  copyFile: (filePath) => ipcRenderer.invoke('files:copy', filePath),
  saveTextFile: (payload) => ipcRenderer.invoke('files:save-text', payload),
  chooseFolder: () => ipcRenderer.invoke('storage:choose-folder'),
  rescanFolder: (folderPath) => ipcRenderer.invoke('storage:rescan-folder', folderPath),
  checkUpdates: () => ipcRenderer.invoke('updates:check'),
  getUpdateStatus: () => ipcRenderer.invoke('updates:status'),
  exportBackup: (payload) => ipcRenderer.invoke('backup:export', payload),
  importBackup: () => ipcRenderer.invoke('backup:import'),
  onUpdateStatus: (handler) => ipcRenderer.on('updates:status', (_event, status) => handler(status)),
  onSelectFilesFromMenu: (handler) => ipcRenderer.on('menu:select-files', handler)
});
