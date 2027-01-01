import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import App from './App.jsx';
import store, { persistor } from './store/store.js';

import './App.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate
        persistor={persistor}
        loading={
          <p className="text-center p-6 text-gray-500">
            Cargando sesión...
          </p>
        }
      >
        <App />
      </PersistGate>
    </Provider>
  </StrictMode>
);