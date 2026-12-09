/**
 * Resolves a file in /public (written as "/badges/x.png") against the site's base path, so it also works when
 * the site is served from a subpath such as GitHub Pages' "/<repo>/". Full URLs are returned unchanged.
 */
export const assetUrl = (path: string) => (path && !/^[a-z]+:/i.test(path) ? `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}` : path);
