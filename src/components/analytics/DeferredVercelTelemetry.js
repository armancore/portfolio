import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Suspense, lazy, useEffect, useState } from 'react';
const Analytics = lazy(() => import('@vercel/analytics/react').then((module) => ({ default: module.Analytics })));
const SpeedInsights = lazy(() => import('@vercel/speed-insights/react').then((module) => ({
    default: module.SpeedInsights,
})));
const DeferredVercelTelemetry = () => {
    const [enabled, setEnabled] = useState(false);
    useEffect(() => {
        if (import.meta.env.DEV)
            return undefined;
        const hasIdleCallback = typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function';
        const schedule = (callback) => hasIdleCallback ? window.requestIdleCallback(callback) : window.setTimeout(callback, 1800);
        const cancel = (id) => hasIdleCallback ? window.cancelIdleCallback(id) : window.clearTimeout(id);
        const taskId = schedule(() => setEnabled(true));
        return () => cancel(taskId);
    }, []);
    if (!enabled)
        return null;
    return (_jsxs(Suspense, { fallback: null, children: [_jsx(Analytics, {}), _jsx(SpeedInsights, {})] }));
};
export default DeferredVercelTelemetry;
