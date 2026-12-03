/**
 * Placeholder photos: the project's own stock images in public/images plus a few
 * Unsplash photos (free licence). None of them show a real client's property.
 * Replace them with the client's own photos before launch.
 */
const local = (file) => `${import.meta.env.BASE_URL}images/${file}`
const unsplash = (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=72&w=${w}`

export const photos = {
  hero: local('hero-villa.jpg'),
  exterior: local('architecture-exterior.jpg'),
  modern: local('project-modern-home.jpg'),
  residence: local('project-residence.jpg'),
  detail: local('architecture-detail.jpg'),
  living: local('interior-living.jpg'),
  interiorDetail: local('interior-detail.jpg'),
  pool: local('landscape-pool.jpg'),
  forestHouse: unsplash('1638356436029-0f9d3d69d561'),
  forestHouse2: unsplash('1638356435991-4c79b00ebef3'),
  hut: unsplash('1544503376-c3d0b6497c28'),
  hills: unsplash('1590744423939-42071377019f'),
  village: unsplash('1738459591584-b2f0fdbd7824'),
  kitchenIsland: unsplash('1672631279070-baa1b56a68ac'),
  kitchenCozy: unsplash('1774927627349-1db481522e9b'),
  kitchenWindow: unsplash('1713514374038-656f7bbde9db'),
}
