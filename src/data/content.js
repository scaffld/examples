/**
 * Editable page copy. Everything here is sample content written to be replaced.
 * Functions receive the URL-driven site config so copy adapts to each prospect.
 */
import { images } from './images.js'

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
]

const inLocation = (c, fallback = '') => (c.hasLocation ? ` in ${c.location}` : fallback)

export const getAbout = (c) => ({
  eyebrow: 'About',
  heading: 'A considered approach to every square metre.',
  body: [
    c.intro,
    `Our work in ${c.serviceLower} is guided by a simple belief: the decisions that matter most are rarely the visible ones. Site, orientation, light, structure and long-term value are settled early, so that what follows can be refined rather than rescued.`,
  ],
  stats: [
    { value: '15+', label: 'Years of combined experience' },
    { value: '40', label: 'Residences delivered' },
    { value: '1', label: 'Point of contact, start to finish' },
  ],
})

export const getMission = (c) => ({
  eyebrow: 'Our point of view',
  statement:
    'We would rather build fewer things, properly. Quality is not a finish applied at the end. It is a standard held at every stage.',
  body: `Each ${c.business} project is held to the same brief: honest materials, generous proportions and details that will still feel right in twenty years.`,
})

/** Demo projects: replace names, places and descriptions with real work. */
export const getProjects = (c) => {
  const place = c.hasLocation ? c.location : 'Coastal district'
  return [
    {
      name: 'The Gum Tree House',
      location: place,
      category: 'Private residence',
      year: '2024',
      description:
        'A family home folded around a century-old eucalyptus, with timber cladding that will silver gracefully over time.',
      image: images.projectExterior,
    },
    {
      name: 'Courtyard Residence',
      location: c.hasLocation ? `${c.location} hills` : 'Hillside',
      category: 'New build',
      year: '2023',
      description:
        'Concrete, oak and glass arranged around a sheltered courtyard that brings morning light deep into the plan.',
      image: images.projectDining,
    },
    {
      name: 'Atrium Lane',
      location: place,
      category: 'Renovation & extension',
      year: '2023',
      description:
        'A dated townhouse opened up into a single light-filled volume, connected by a floating timber stair.',
      image: images.projectLiving,
    },
  ]
}

export const getExpertise = (c) => ({
  eyebrow: 'Approach',
  statement: 'Design-led. Delivery-minded.',
  body: `We sit between ambition and execution. Every concept is tested against cost, programme and buildability before it is drawn in detail, so the ${c.serviceLower} our clients are promised is the result they receive.`,
  points: [
    'Feasibility before form',
    'Transparent costs at each stage',
    'A single accountable team',
  ],
})

/**
 * Five process stages. Wording adapts to the service category where it reads
 * naturally; edit freely.
 */
export const getServices = (c) => {
  const s = c.serviceLower
  const isDesign = /interior|architect|design/.test(s)
  const isManagement = /manag|rental|leasing|letting/.test(s)
  const isSales = /sale|agen|brok/.test(s)

  return [
    {
      title: 'Opportunity & Discovery',
      body: isSales
        ? `We listen first: what you want from a property, what you want to avoid, and the shortlist of places${inLocation(c)} worth seeing.`
        : `We start with the site and the people behind it, mapping the opportunity, constraints and ambitions before anything is drawn${inLocation(c)}.`,
      image: images.hero,
    },
    {
      title: 'Strategy & Feasibility',
      body: `Budgets, timelines and returns are modelled early and honestly, so every later decision about your ${s} sits on solid ground.`,
      image: images.projectExterior,
    },
    {
      title: 'Partners & Planning',
      body: isDesign
        ? 'We assemble consultants, makers and suppliers suited to the brief, and coordinate approvals and documentation on your behalf.'
        : 'We bring together the right architects, engineers, builders and advisors, and steer the project through approvals.',
      image: images.mission,
    },
    {
      title: isManagement ? 'Property Management' : 'Project Management',
      body: isManagement
        ? 'Tenants, maintenance, compliance and reporting handled by one accountable team, with clear monthly statements.'
        : 'One point of contact keeps cost, quality and programme under control, with clear reporting at every milestone.',
      image: images.projectDining,
    },
    {
      title: 'Delivery & Execution',
      body: 'We stay on site until the final detail is right, then hand over a finished place, complete with documentation and aftercare.',
      image: images.projectLiving,
    },
  ]
}

export const getValues = (c) => ({
  eyebrow: 'What we stand for',
  statement: 'Long after handover, our name is still on the work.',
  body: `Most of ${c.business}'s clients come to us through people we have built for before. We protect that trust with plain dealing, realistic promises and a standard of finish we are proud to revisit.`,
})

export const getEnquiryTypes = (c) => [
  'Start a new project',
  c.service,
  'Partnership or investment',
  'General enquiry',
]
