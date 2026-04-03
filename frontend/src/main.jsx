import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

console.log("main.jsx: Starting React render...");
const rootElement = document.getElementById('root');

if (!rootElement) {
    console.error("main.jsx: Root element not found!");
} else {
    createRoot(rootElement).render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
    console.log("main.jsx: Render called.");
}
