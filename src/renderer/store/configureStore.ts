import configureStoreDev from './configureStore.dev';
import configureStoreProd from './configureStore.prod';

// Use import.meta.env.MODE instead of process.env.NODE_ENV in Vite
// In renderer process, import.meta.env is available
const isProduction =
  typeof import.meta !== 'undefined' && import.meta.env?.MODE === 'production';
const selectedConfigureStore = isProduction
  ? configureStoreProd
  : configureStoreDev;

export const { configureStore } = selectedConfigureStore;
// History is no longer needed with React Router 6
export const history = null;
