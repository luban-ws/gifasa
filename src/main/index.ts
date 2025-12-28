/* eslint global-require: off */

import { app, BrowserWindow } from 'electron';
import { autoUpdater } from 'electron-updater';
import log from 'electron-log';
import is from 'electron-is';
import path from 'path';
import MenuBuilder from './menu';

export default class AppUpdater {
  constructor() {
    log.transports.file.level = 'info';
    autoUpdater.logger = log;
    autoUpdater.checkForUpdatesAndNotify();
  }
}

let mainWindow: BrowserWindow | null = null;

if (process.env.NODE_ENV === 'production') {
  const sourceMapSupport = require('source-map-support');
  sourceMapSupport.install();
}

if (
  process.env.NODE_ENV === 'development' ||
  process.env.DEBUG_PROD === 'true'
) {
  // Disable devtron loading as it's incompatible with Electron 28
  // Set showDevTools to false to prevent devtron from loading
  require('electron-debug')({
    devtools: false,
    showDevTools: false,
  });
}

const installExtensions = async () => {
  try {
    const installer = require('electron-devtools-installer');
    const forceDownload = !!process.env.UPGRADE_EXTENSIONS;
    const extensions = ['REACT_DEVELOPER_TOOLS', 'REDUX_DEVTOOLS'];

    // Install each extension individually to prevent one failure from affecting others
    const results = await Promise.allSettled(
      extensions.map((name: string) =>
        installer
          .default(installer[name], forceDownload)
          .catch((_err: Error) => {
            // Silently ignore individual extension installation errors
            // This prevents unhandled promise rejections
            return null;
          })
      )
    );

    // Check if any extensions failed (optional: log in verbose mode)
    const failed = results.filter((r) => r.status === 'rejected');
    if (failed.length > 0 && process.env.DEBUG_PROD === 'true') {
      console.log('Some devtools extensions failed to install:', failed);
    }
  } catch (error) {
    // Silently ignore extension installation errors
    // This prevents unhandled promise rejections
    if (process.env.DEBUG_PROD === 'true') {
      console.log('Extension installation failed:', error);
    }
  }
};

/**
 * Add event listeners...
 */

app.on('window-all-closed', () => {
  // Respect the OSX convention of having the application in memory even
  // after all windows have been closed
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('browser-window-created', function (_e, window) {
  window.setMenu(null);
});

app.on('ready', async () => {
  if (
    process.env.NODE_ENV === 'development' ||
    process.env.DEBUG_PROD === 'true'
  ) {
    await installExtensions();
  }

  const options: Electron.BrowserWindowConstructorOptions = {
    show: false,
    width: 800,
    height: 600,
    backgroundColor: '#373834', // Solid background color
    vibrancy: 'dark' as any, // Electron 28 uses different vibrancy types, cast to any for compatibility
    transparent: false, // Disable transparency to ensure window is visible
    resizable: true, // Enable resizing for debugging
    titleBarStyle: 'hiddenInset',
    maximizable: true, // Enable maximizing for debugging
    frame: true, // Enable frame temporarily to see if window is visible
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      sandbox: false, // Disable sandbox to prevent sandboxed_renderer errors
      // In development, electron-vite builds preload to out/preload/index.js
      // In production, use the same path
      preload: path.resolve(__dirname, '../preload/index.js'),
    },
  };

  if (is.macOS()) {
    delete options.backgroundColor;
  }

  mainWindow = new BrowserWindow(options);

  // Load the renderer process
  if (process.env.NODE_ENV === 'development') {
    // Development: load from Vite dev server
    mainWindow.loadURL('http://localhost:1212');
  } else {
    // Production: load from built files
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  // Use 'ready-to-show' event to prevent window flashing
  // https://www.electronjs.org/docs/latest/api/browser-window#using-ready-to-show-event
  const showWindow = () => {
    if (!mainWindow) {
      throw new Error('"mainWindow" is not defined');
    }
    if (process.env.START_MINIMIZED) {
      mainWindow.minimize();
    } else {
      mainWindow.show();
      mainWindow.focus();
    }
  };

  mainWindow.once('ready-to-show', () => {
    console.log('ready-to-show event fired');
    showWindow();
  });

  // Fallback: if ready-to-show doesn't fire, show window after page loads
  mainWindow.webContents.once('did-finish-load', () => {
    console.log('Page loaded, checking window visibility...');
    // Only show if ready-to-show hasn't fired yet
    if (!mainWindow?.isVisible()) {
      console.log('Window not visible, showing now...');
      showWindow();
    } else {
      console.log('Window is already visible');
    }
  });

  // Additional fallback: show window after a short delay
  setTimeout(() => {
    if (mainWindow && !mainWindow.isVisible()) {
      console.log('Fallback: forcing window to show after timeout');
      showWindow();
    }
  }, 2000);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Build menu
  const menuBuilder = new MenuBuilder(mainWindow);
  menuBuilder.buildMenu();

  // Remove this if your app does not use auto updates
  // eslint-disable-next-line
  new AppUpdater();
});
