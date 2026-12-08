import { jsx as _jsx } from "react/jsx-runtime";
import { StaticRouter } from 'react-router';
import { renderToString } from 'react-dom/server';
import App from './App';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
export { ROUTES, SITE_ORIGIN } from './routes';
const pages = { Home, About, Projects, ProjectDetail, Contact, NotFound };
export function render(url) {
    return Promise.resolve(renderToString(_jsx(StaticRouter, { location: url, children: _jsx(App, { pages: pages }) })));
}
