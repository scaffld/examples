/**
 * Photo bundle spec: for each template, themed bundles that fill the template's
 * image slots. Each slot is an Unsplash search query (+ optional orientation).
 *
 * Run `npm run bundles` to search Unsplash and regenerate src/bundles/<template>.js.
 * Edit a query (or pin a photo with `pin: '<unsplash photo id>'`) and re-run.
 *
 * Templates without photo slots (wedding: drawn in SVG) are absent on purpose.
 */

const L = 'landscape'
const P = 'portrait'

/* Property: 8 roles in src/data/images.js. */
const property = (theme) => ({
  hero: [`${theme} house exterior dusk`, L],
  about: [`${theme} open plan living room`, L],
  mission: [`${theme} architecture detail staircase`, P],
  projectExterior: [`${theme} house exterior`, L],
  projectDining: [`${theme} dining room`, L],
  projectLiving: [`${theme} living room windows`, L],
  expertise: [`${theme} interior design`, P],
  values: [`${theme} bedroom view`, L],
})

/* Portfolio: 8 project tiles, mostly 3:2. */
const portfolio = (queries) => Object.fromEntries(queries.map((q, i) => [`project-0${i + 1}`, [q, L]]))

/* Hotel / villa: the keys of src/templates/hotel/data/photos.js. */
const hotel = (t) => ({
  hero: [`${t.place} villa pool`, L],
  exterior: [`${t.place} villa exterior`, L],
  modern: [`${t.place} modern villa`, L],
  residence: [`${t.place} villa terrace`, L],
  detail: [`${t.place} villa architecture detail`, L],
  living: [`${t.place} villa living room`, L],
  interiorDetail: [`${t.place} hotel room interior`, L],
  pool: [`${t.place} private pool`, L],
  forestHouse: [`${t.nature} cabin`, L],
  forestHouse2: [`${t.nature} house`, L],
  hut: [`${t.nature} bungalow`, L],
  hills: [`${t.nature} landscape`, L],
  village: [`${t.place} village`, L],
  kitchenIsland: [`${t.place} villa kitchen`, L],
  kitchenCozy: [`cozy ${t.nature} kitchen`, L],
  kitchenWindow: [`kitchen window ${t.nature} view`, L],
})

/* Resto (showcase): atmosphere slots only; dish photos stay matched to the menu. */
const resto = (t) => ({
  hero: [`${t} food table spread`, L],
  tungku: [`${t} kitchen fire`, P],
  interior: [`${t} restaurant interior lights`, L],
  flame: [`${t} grill flame`, L],
  wok: [`${t} chef cooking wok`, P],
  wokFire: [`wok fire cooking`, L],
  cook: [`${t} cook kitchen`, P],
  table: [`${t} dishes on table`, P],
  spread: [`${t} rice plate`, L],
  feast: [`${t} feast plate`, L],
})

/* Service (public service / corporate): the 17 keys of templates/publicservice/config/images.js. */
const SERVICE_KEYS = [
  'heroRoboticAssemblyLine', // hero, full-bleed
  'resourceSolarArray', // small hero card
  'featureDataCenterRacks', // feature 1
  'featureEngineerAssetDiagnostics', // feature 2
  'featureNetworkCablingRecovery', // feature 3
  'aboutLabEngineeringTeam', // about, team at work
  'aboutHandsSeedling', // about, square detail
  'globalEarthNightNetwork', // faint background behind the map
  'ctaWindTurbinesHills', // closing call to action, wide
  'menuIndustrialPipework', // mega-menu cards (5)
  'menuFieldTechnician',
  'menuPowerGridSunset',
  'menuTeamCollaboration',
  'menuAerialSolarFarm',
  'industryWeldingFabrication', // industry panels (3)
  'industryCorporateTowers',
  'industryWindSunset',
]
const service = (queries) => Object.fromEntries(SERVICE_KEYS.map((key, i) => [key, [queries[i], L]]))

export const SPEC = {
  property: [
    { id: 'tropical', label: 'Tropical villa (Bali)', slots: { ...property('tropical bali villa'), hero: ['bali villa exterior pool', L] } },
    { id: 'city', label: 'City apartments', slots: property('luxury city apartment') },
    { id: 'japandi', label: 'Minimal / Japandi', slots: { ...property('minimalist japandi'), hero: ['japanese modern house exterior', L] } },
    { id: 'cabin', label: 'Mountain cabin', slots: property('mountain cabin wood') },
  ],
  portfolio: [
    {
      id: 'architecture',
      label: 'Architecture photography',
      slots: portfolio([
        'modern architecture facade',
        'brutalist concrete building',
        'architecture interior light',
        'spiral staircase architecture',
        'glass skyscraper looking up',
        'minimal white architecture',
        'museum architecture',
        'bridge architecture night',
      ]),
    },
    {
      id: 'portrait',
      label: 'Portrait photography',
      slots: portfolio([
        'portrait natural light woman',
        'portrait man studio',
        'black and white portrait',
        'portrait golden hour',
        'editorial fashion portrait',
        'portrait window light',
        'couple portrait outdoor',
        'elderly portrait',
      ]),
    },
    {
      id: 'wedding',
      label: 'Wedding photography',
      slots: portfolio([
        'wedding couple sunset',
        'wedding ceremony',
        'bride portrait',
        'wedding rings',
        'wedding reception table',
        'wedding bouquet',
        'wedding first dance',
        'wedding couple beach',
      ]),
    },
    {
      id: 'product',
      label: 'Product photography',
      slots: portfolio([
        'product photography perfume bottle',
        'product photography watch',
        'skincare product flatlay',
        'sneaker product photography',
        'headphones product',
        'coffee beans packaging bag mockup',
        'cosmetics product shot',
        'camera product photography',
      ]),
    },
    {
      id: 'landscape',
      label: 'Landscape & travel',
      slots: portfolio([
        'mountain landscape sunrise',
        'ocean coast aerial',
        'desert dunes',
        'forest fog',
        'rice terraces indonesia',
        'lake reflection mountains',
        'volcano landscape',
        'waterfall jungle',
      ]),
    },
    {
      id: 'food',
      label: 'Food photography',
      slots: portfolio([
        'food photography dark moody',
        'dessert food styling',
        'breakfast flatlay',
        'pasta dish restaurant',
        'cocktail photography',
        'sourdough bread loaf',
        'fruit still life',
        'coffee latte art',
      ]),
    },
  ],
  hotel: [
    { id: 'beach', label: 'Beach resort', slots: { ...hotel({ place: 'beach resort', nature: 'tropical beach' }), village: ['fishing village boats beach', L] } },
    { id: 'mountain', label: 'Mountain lodge', slots: {
        ...hotel({ place: 'mountain lodge', nature: 'pine forest' }),
        hero: ['mountain infinity pool', L],
        kitchenCozy: ['rustic cabin kitchen', L],
      },
    },
    { id: 'ricefield', label: 'Rice-field villas (Ubud)', slots: {
        ...hotel({ place: 'ubud', nature: 'rice field' }),
        kitchenCozy: ['tropical open kitchen', L],
        village: ['bali temple village', L],
      },
    },
  ],
  resto: [
    { id: 'streetfood', label: 'Street food night', slots: resto('asian street food') },
    { id: 'seafood', label: 'Seafood', slots: resto('seafood') },
    { id: 'modern', label: 'Modern fine dining', slots: resto('fine dining') },
  ],
  service: [
    {
      id: 'water',
      label: 'Water & utilities',
      slots: service([
        'water treatment plant',
        'clean water tap',
        'water pipes infrastructure',
        'engineer water quality testing',
        'water pump station',
        'utility workers team',
        'hands holding water',
        'city lights at night aerial',
        'dam reservoir landscape',
        'industrial pipes valves',
        'utility worker hard hat',
        'water tower',
        'engineers meeting blueprint',
        'river aerial view',
        'pipeline construction',
        'modern city skyline',
        'irrigation canal fields',
      ]),
    },
    {
      id: 'transport',
      label: 'Transport & public works',
      slots: service([
        'highway interchange aerial',
        'train station platform',
        'road construction workers',
        'bridge inspection engineer',
        'traffic control room',
        'civil engineers construction site',
        'surveyor equipment',
        'city traffic light trails night',
        'bridge over river sunset',
        'construction crane',
        'construction worker safety vest',
        'railway tracks',
        'urban planning meeting',
        'port container terminal aerial',
        'steel bridge structure',
        'city bus street',
        'airport runway',
      ]),
    },
    {
      id: 'health',
      label: 'Health & public services',
      slots: service([
        'modern hospital building',
        'doctor with tablet',
        'hospital corridor',
        'medical laboratory research',
        'ambulance emergency',
        'healthcare team meeting',
        'stethoscope',
        'city at night lights',
        'community park people',
        'medical equipment',
        'nurse caring patient',
        'public library interior',
        'community volunteers',
        'school building',
        'pharmacy shelves',
        'government building',
        'public square city',
      ]),
    },
  ],
}
