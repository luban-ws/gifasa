// Check if the renderer and main bundles are built (for electron-vite)
const path = require('path');
const chalk = require('chalk');
const fs = require('fs');

function CheckBuildsExist() {
  // electron-vite outputs to out/ directory
  const mainPath = path.join(__dirname, '..', '..', 'out', 'main', 'index.js');
  const preloadPath = path.join(
    __dirname,
    '..',
    '..',
    'out',
    'preload',
    'index.js'
  );
  const rendererPath = path.join(
    __dirname,
    '..',
    '..',
    'out',
    'renderer',
    'index.html'
  );

  if (!fs.existsSync(mainPath)) {
    throw new Error(
      chalk.whiteBright.bgRed.bold(
        'The main process is not built yet. Build it by running "yarn build"'
      )
    );
  }

  if (!fs.existsSync(preloadPath)) {
    throw new Error(
      chalk.whiteBright.bgRed.bold(
        'The preload process is not built yet. Build it by running "yarn build"'
      )
    );
  }

  if (!fs.existsSync(rendererPath)) {
    throw new Error(
      chalk.whiteBright.bgRed.bold(
        'The renderer process is not built yet. Build it by running "yarn build"'
      )
    );
  }
}

CheckBuildsExist();
