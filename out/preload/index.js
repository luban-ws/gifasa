"use strict";
const { contextBridge } = require("electron");
const getDimensions = require("get-video-dimensions");
const getVideoDuration = require("get-video-duration");
const fs = require("fs");
const path = require("path");
const base64ImageToFile = require("base64image-to-file");
const electronAPI = {
  getVideoDimensions: (filePath) => getDimensions(filePath),
  getVideoDuration: (filePath) => {
    const streamFile = fs.createReadStream(filePath);
    return getVideoDuration.getVideoDurationInSeconds(streamFile);
  },
  saveGifFile: (base64Image, outputPath, fileName, callback) => {
    base64ImageToFile(base64Image, outputPath, fileName, callback);
  },
  fileExists: (filePath) => fs.existsSync(filePath),
  pathJoin: (...paths) => path.join(...paths),
  pathDirname: (filePath) => path.dirname(filePath),
  pathBasename: (filePath) => path.basename(filePath),
  pathSplit: (filePath) => filePath.split(path.sep)
};
if (process.contextIsolated) {
  contextBridge.exposeInMainWorld("electronAPI", electronAPI);
} else {
  window.electronAPI = electronAPI;
}
window.__ENV__ = {
  NODE_ENV: process.env.NODE_ENV || "development",
  HOT: process.env.START_HOT === "1" || process.env.NODE_ENV === "development",
  PORT: parseInt(process.env.PORT || "1212", 10)
};
