import { useEffect } from 'react';
import { routeMeta } from '../../routes';
const updateMeta = (selector, value) => {
    const element = document.querySelector(selector);
    if (element) {
        element.setAttribute('content', value);
    }
};
const PageMeta = ({ path }) => {
    const { title, shareTitle, description } = routeMeta(path);
    useEffect(() => {
        const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
        document.title = title;
        updateMeta('meta[name="description"]', description);
        updateMeta('meta[property="og:title"]', shareTitle);
        updateMeta('meta[property="og:description"]', description);
        updateMeta('meta[property="og:url"]', canonicalUrl);
        updateMeta('meta[name="twitter:title"]', shareTitle);
        updateMeta('meta[name="twitter:description"]', description);
        const canonical = document.querySelector('link[rel="canonical"]');
        if (canonical)
            canonical.setAttribute('href', canonicalUrl);
    }, [title, shareTitle, description]);
    return null;
};
export default PageMeta;
