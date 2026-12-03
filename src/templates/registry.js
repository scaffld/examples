/** Lazy loaders, so each page only downloads the template (and CSS) it shows. */
export const loaders = {
  property: () => import('./property/index.jsx'),
  restaurant: () => import('./restaurant/index.jsx'),
  portfolio: () => import('./portfolio/index.jsx'),
  hotel: () => import('./hotel/index.jsx'),
  resto: () => import('./resto/index.jsx'),
  wedding: () => import('./wedding/index.jsx'),
}
