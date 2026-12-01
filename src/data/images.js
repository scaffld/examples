/**
 * Image roles → local files in /public/images.
 * Swap a file here (or replace the file on disk) to re-art-direct the page.
 * Note: filenames come from the asset pack and don't always describe the photo;
 * roles below are assigned by what each photo actually shows.
 * `position` is the CSS object-position used for the crop.
 */
const img = (file, alt, width, height, position = '50% 50%') => ({
  src: `${import.meta.env.BASE_URL}images/${file}`, // BASE_URL keeps paths valid under /<repo>/ on GitHub Pages
  alt,
  width,
  height,
  position,
})

export const images = {
  hero: img(
    'hero-villa.jpg',
    'Contemporary stone and glass villa at dusk, lit from within, with a pool in the foreground',
    2400,
    1600,
    '42% 55%',
  ),
  about: img(
    'project-modern-home.jpg',
    'Open-plan living room with a timber feature wall, pale sofa and a kitchen beyond',
    1800,
    1224,
    '45% 60%',
  ),
  mission: img(
    'architecture-detail.jpg',
    'Floating timber staircase against a wall of large-format concrete panels',
    1400,
    933,
    '28% 40%',
  ),
  projectExterior: img(
    'architecture-exterior.jpg',
    'Two-storey timber and render house wrapped around a mature eucalyptus at twilight',
    1800,
    1200,
    '50% 55%',
  ),
  projectDining: img(
    'project-residence.jpg',
    'Dining space with a black table, concrete-panelled stair and a glazed courtyard',
    1800,
    1200,
    '35% 55%',
  ),
  projectLiving: img(
    'interior-detail.jpg',
    'Light-filled living room with full-height glazing and a floating timber stair',
    1600,
    1067,
    '40% 55%',
  ),
  expertise: img(
    'interior-living.jpg',
    'Sunlit living room with leather sofa, framed photographs and tall windows',
    1600,
    1200,
    '50% 55%',
  ),
  values: img(
    'landscape-pool.jpg',
    'Quiet bedroom opening onto treetops through full-height black-framed doors',
    1800,
    1200,
    '50% 50%',
  ),
}
