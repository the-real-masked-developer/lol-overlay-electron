const { app, BrowserWindow, ipcMain, globalShortcut } = require("electron");
const path = require("path");

let win;
function createWindow() {
  win = new BrowserWindow({
    width: 520,
    height: 220,
    frame: false,
    transparent: true,
    resizable: true,
    movable: true,
    alwaysOnTop: true,
    useContentSize: true,
    backgroundColor: "#00000000",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  win.loadFile("index.html");
  win.setAlwaysOnTop(true, "screen-saver");

  // Raccourci : lock/unlock
  globalShortcut.register("Ctrl+Shift+L", () => {
    win.webContents.send("toggle-lock");
  });
}

ipcMain.on("resize-to-content", (_e, { w, h }) => {
  win.setSize(Math.ceil(w), Math.ceil(h), true);
});

ipcMain.on("set-ignore-mouse", (_e, { ignore }) => {
  win.setIgnoreMouseEvents(!!ignore, { forward: true });
});

app.whenReady().then(createWindow);
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
