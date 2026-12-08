import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App';
import DeferredVercelTelemetry from './components/analytics/DeferredVercelTelemetry';
import DeferredGoogleAnalytics from './components/analytics/DeferredGoogleAnalytics';
const rootElement = document.getElementById('root');
if (!rootElement)
    throw new Error('Root element #root is missing from index.html');
const tree = (_jsxs(StrictMode, { children: [_jsx(BrowserRouter, { children: _jsx(App, {}) }), _jsx(DeferredVercelTelemetry, {}), _jsx(DeferredGoogleAnalytics, {})] }));
if (rootElement.hasChildNodes()) {
    hydrateRoot(rootElement, tree);
}
else {
    createRoot(rootElement).render(tree);
}
