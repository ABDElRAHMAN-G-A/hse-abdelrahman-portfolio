/**
 * Resolve a file from /public so it works with any deployment base path.
 * External URLs (http, https, mailto…) are returned unchanged.
 */
export function asset(path = '') {
  if (/^([a-z]+:)?\/\//i.test(path) || /^(mailto|tel):/i.test(path)) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}
