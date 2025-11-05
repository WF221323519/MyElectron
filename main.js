const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

//写入文件
function writeFile(_, data) {
  fs.writeFileSync("D:/hello.txt", data);
}

//读取文件
function readFile() {
  const res = fs.readFileSync("D:/hello.txt").toString();
  return res;
}

function createWindow() {
  //当app准备好后，执行createWindow创建窗口
  const win = new BrowserWindow({
    width: 800, //窗口宽度
    height: 600, //窗口高度
    //  autoHideMenuBar: true, //自动隐藏菜单档
    // alwaysOnTop: true, //置顶
    webPreferences: {
      preload: path.resolve(__dirname, "./preload.js"), // 绝对路径，引入预加载js
    },
  });

  ipcMain.on("file-save", writeFile);
  ipcMain.handle("file-read", readFile);
  win.loadFile("./pages/index.html");
  // win.openDevTools(); //自动打开调试窗口
}

app.on("ready", () => {
  createWindow();

  //兼容核心代码 1
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

//兼容核心代码 2
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
