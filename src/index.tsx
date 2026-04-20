import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.scss';
import { App } from './app';

// 1. Find the root element in your HTML (index.html)
const rootElement = document.getElementById('root') as HTMLElement;

// 2. Create the React root
const root = ReactDOM.createRoot(rootElement);

// 3. Render the App component wrapped in StrictMode for development checks
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
