export function assetUrl(path: `/src/assets/${string}`): string {
  const baseUrl = typeof import.meta.env === 'undefined' ? '/' : import.meta.env.BASE_URL;
  return `${baseUrl}${path.slice(1)}`;
}
