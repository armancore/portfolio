import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Moon, Sun } from 'lucide-react';
import { applyTheme, currentTheme } from '../../lib/theme';
import { NAV_COPY } from '../../constants';
const ThemeToggle = ({ className }) => (_jsxs("button", { type: "button", className: className ? `theme-toggle ${className}` : 'theme-toggle', onClick: () => applyTheme(currentTheme() === 'light' ? 'dark' : 'light'), "aria-label": NAV_COPY.toggleTheme, title: NAV_COPY.toggleTheme, children: [_jsx(Sun, { size: 18, "aria-hidden": "true", className: "theme-toggle__dark" }), _jsx(Moon, { size: 18, "aria-hidden": "true", className: "theme-toggle__light" })] }));
export default ThemeToggle;
