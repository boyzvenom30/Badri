export type AppRoute =
  | '/'
  | '/services'
  | '/specialties'
  | '/how-it-works'
  | '/hubs'
  | '/about'
  | '/contact';

export const VALID_ROUTES: AppRoute[] = [
  '/',
  '/services',
  '/specialties',
  '/how-it-works',
  '/hubs',
  '/about',
  '/contact',
];

const RAW_BASE = import.meta.env.BASE_URL || '/';
const BASE_PREFIX = RAW_BASE.replace(/\/+$/, ''); // '' for '/', '/Badri' for '/Badri/'

export function assetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  return `${RAW_BASE}${clean}`;
}

export function routeHref(route: AppRoute): string {
  if (!BASE_PREFIX) return route;
  return route === '/' ? `${BASE_PREFIX}/` : `${BASE_PREFIX}${route}`;
}

export function normalizeRoute(pathname: string): AppRoute {
  let path = pathname;
  if (BASE_PREFIX && path.toLowerCase().startsWith(BASE_PREFIX.toLowerCase())) {
    path = path.slice(BASE_PREFIX.length) || '/';
  }
  const cleaned = path.replace(/\/+$/, '') || '/';
  return (VALID_ROUTES.includes(cleaned as AppRoute) ? cleaned : '/') as AppRoute;
}
