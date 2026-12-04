const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopAPI', {
  pickFiles: () => ipcRenderer.invoke('files:pick'),
  revealFile: (filePath) => ipcRenderer.invoke('files:reveal', filePath),
  openFile: (filePath) => ipcRenderer.invoke('files:open', filePath),
  chooseFolder: () => ipcRenderer.invoke('storage:choose-folder'),
  onSelectFilesFromMenu: (handler) => ipcRenderer.on('menu:select-files', handler)
});
