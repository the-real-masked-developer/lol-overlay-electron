const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("overlay", {
  resizeToContent: (w, h) => ipcRenderer.send("resize-to-content", { w, h }),
  setIgnoreMouse: (ignore) => ipcRenderer.send("set-ignore-mouse", { ignore }),
  onToggleLock: (cb) => ipcRenderer.on("toggle-lock", cb),
});
