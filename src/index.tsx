import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.scss';
import { App } from './app';
import { Provider } from 'react-redux';
import { store } from './services/store';

const rootElement = document.getElementById('root') as HTMLElement;
const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
);
