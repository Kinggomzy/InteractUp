/** Prefix a root-relative path with the deploy base (empty at the domain root, "/Repo" on GitHub Pages). */
export const url = (path: string) => (path.startsWith('/') && !path.startsWith('//') ? import.meta.env.BASE_URL.replace(/\/$/, '') + path : path);
