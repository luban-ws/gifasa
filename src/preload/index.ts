// Preload script to expose Node.js APIs to renderer process
// This runs in a sandboxed environment with access to Node.js APIs

const { contextBridge } = require('electron');
const getDimensions = require('get-video-dimensions');
const getVideoDuration = require('get-video-duration');
const fs = require('fs');
const path = require('path');
const base64ImageToFile = require('base64image-to-file');

// Create the API object
const electronAPI = {
  getVideoDimensions: (filePath: string) => getDimensions(filePath),
  getVideoDuration: (filePath: string) => {
    const streamFile = fs.createReadStream(filePath);
    return getVideoDuration.getVideoDurationInSeconds(streamFile);
  },
  saveGifFile: (
    base64Image: string,
    outputPath: string,
    fileName: string,
    callback: () => void
  ) => {
    base64ImageToFile(base64Image, outputPath, fileName, callback);
  },
  fileExists: (filePath: string) => fs.existsSync(filePath),
  pathJoin: (...paths: string[]) => path.join(...paths),
  pathDirname: (filePath: string) => path.dirname(filePath),
  pathBasename: (filePath: string) => path.basename(filePath),
  pathSplit: (filePath: string) => filePath.split(path.sep)
};

// Expose protected methods that allow the renderer process to use
// Node.js APIs without exposing the entire Node.js API
if (process.contextIsolated) {
  // If contextIsolation is enabled, use contextBridge
  contextBridge.exposeInMainWorld('electronAPI', electronAPI);
} else {
  // If contextIsolation is disabled, expose directly to window
  // This is the current configuration (contextIsolation: false)
  (window as any).electronAPI = electronAPI;
}

// Also inject environment variables
(window as any).__ENV__ = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  HOT: process.env.START_HOT === '1' || process.env.NODE_ENV === 'development',
  PORT: parseInt(process.env.PORT || '1212', 10)
};
