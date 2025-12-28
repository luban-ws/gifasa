import React from 'react';
import { createRoot } from 'react-dom/client';
import Root from './Root';
import { configureStore } from './store/configureStore';
import './styles/global.scss';

try {
  console.log('Starting React app...');

  const store = configureStore();
  console.log('Store created:', store);
  console.log('Store state:', store.getState());

  const container = document.getElementById('root');
  if (!container) {
    throw new Error('Root element not found');
  }
  console.log('Container found:', container);

  console.log('Creating root...');
  const root = createRoot(container);

  console.log('Rendering Root component...');
  root.render(
    <React.StrictMode>
      <Root store={store} />
    </React.StrictMode>
  );
  console.log('Root component rendered');

  // Vite HMR
  if (import.meta.hot) {
    import.meta.hot.accept('./Root', (newModule) => {
      if (newModule?.default) {
        const NextRoot = newModule.default;
        root.render(
          <React.StrictMode>
            <NextRoot store={store} />
          </React.StrictMode>
        );
      }
    });
  }
} catch (error) {
  console.error('Error rendering React app:', error);
  const container = document.getElementById('root');
  if (container) {
    container.innerHTML = `
      <div style="color: red; padding: 20px; font-family: monospace;">
        <h1>React Render Error</h1>
        <pre>${error instanceof Error ? error.stack : String(error)}</pre>
      </div>
    `;
  }
}
