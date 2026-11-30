/** Prefix a site-relative path with the deploy base (e.g. `/portfolio/`). */
export const withBase = (path = '') => `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}${path.replace(/^\//, '')}`;
