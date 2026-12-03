/**
 * Portfolio template content. Everything here is placeholder copy meant to be
 * replaced. Name, email and phone come from the URL (?business=, ?email=, ?phone=).
 */
import { siteConfig as c } from '../../config/siteConfig.js'
import { bundlePhotos, unsplashUrl } from '../../bundles/index.js'

const img = (file) => `${import.meta.env.BASE_URL}images/${file}`

/** ?bundle= swaps every project image for the bundle's photo (cropped to the tile's ratio). */
const bundle = bundlePhotos('portfolio', c.bundle)

export const PROFILE = {
  firstName: c.business.split(' ')[0],
  fullName: c.business,
  role: c.service,
  email: c.email || 'hello@example.com',
  phone: c.phone || '+00 000 000 000',
  phoneHref: c.telUrl || 'tel:+000000000',
  address: c.location || 'City, Country',
  socials: [
    { label: 'instagram', href: '#' },
    { label: 'behance', href: '#' },
    { label: 'linkedin', href: '#' },
  ],
  instagram: '#',
}

export const NAV_SECTIONS = ['about', 'works', 'contact']

export const t = {
  nav: { about: 'About', works: 'Works', contact: 'Contact', menu: 'Open menu', close: 'Close menu' },
  hero: {
    hi: 'Hi,',
    iam: `I am ${PROFILE.fullName}.`,
    /** Each title is a list of lines; the hero cycles through them. */
    titles: [
      ['headline', '+ one'],
      ['headline', '+ two'],
      ['headline', '+ three'],
    ],
    intro: 'Placeholder intro: one or two sentences about who you are and what you do.',
    passion: 'Placeholder text: a second short paragraph about your approach or interests.',
    explore: 'Explore my work',
    slide: 'Show slide',
  },
  works: {
    iDo: 'Placeholder sentence: I do',
    for: 'for different types of projects, like',
    forShort: 'for',
    all: 'all',
    title: 'section title',
    loadMore: 'Load more',
    empty: 'No project in this category yet.',
    projectsCount: (n) => `${n} project${n === 1 ? '' : 's'}`,
    filterHint: 'Filter projects',
  },
  gotProject: 'Placeholder kicker',
  talk: {
    title: "let's talk",
    availability: 'Placeholder availability line',
    cta: c.cta,
  },
  awards: { kicker: 'Awards placeholder', personal: 'personal project', client: 'client', agency: 'agency' },
  about: {
    kicker: 'About placeholder',
    title: 'about me',
    disciplines: ['Skill One', 'Skill Two', 'Skill Three', 'Skill Four', 'Skill Five', 'Skill Six', '&more'],
    story: [
      ['Placeholder paragraph, first sentence.', 'Second sentence of the first paragraph.', 'Third sentence.'],
      ['Placeholder paragraph two.', 'Another sentence to show the layout.'],
      [
        'Placeholder paragraph three, a longer one to show how the text wraps across several lines in this column.',
        'Replace these lines with a real story about background, experience and the kind of work you take on.',
      ],
    ],
    rate: 'Placeholder note about rates or how to start a project.',
    proofBefore: '(Placeholder line with a link to ',
    proofLink: 'Instagram',
    proofAfter: '.)',
  },
  partners: { kicker: 'Partners placeholder', prev: 'Previous partners', next: 'Next partners' },
  contact: { portraitAlt: 'Portrait placeholder', backToTop: 'Back to top', rights: 'All rights reserved' },
}

/* ------------------------------------------------------------- Categories */

export const DISCIPLINES = [
  { id: 'service-a', label: 'Service A' },
  { id: 'service-b', label: 'Service B' },
  { id: 'service-c', label: 'Service C' },
  { id: 'service-d', label: 'Service D' },
]

export const PROJECT_TYPES = [
  { id: 'type-a', label: 'Type A' },
  { id: 'type-b', label: 'Type B' },
  { id: 'type-c', label: 'Type C' },
]

export const TAG_LABELS = Object.fromEntries([...DISCIPLINES, ...PROJECT_TYPES].map((cat) => [cat.id, cat.label]))

/* --------------------------------------------------------------- Projects */

const placeholderProject = (n, image, ratio, color, categories) => ({
  slug: `project-${n}`,
  title: `Project ${n}`,
  categories,
  slogan: ['short', 'slogan', 'here'],
  description: 'Short project description placeholder.',
  image: bundle?.[`project-${n}`] ? unsplashUrl(bundle[`project-${n}`].id, { w: 1600, h: Math.round(1600 / ratio) }) : img(image),
  ratio,
  color,
})

/** Replace each entry with real work. `ratio` is width / height; `color` shows while the image loads. */
export const PROJECTS = [
  placeholderProject('01', 'hero-villa.jpg', 1.5, '#2b2a26', ['service-a', 'type-a']),
  placeholderProject('02', 'architecture-exterior.jpg', 1.5, '#3a3f37', ['service-b', 'type-b']),
  placeholderProject('03', 'project-modern-home.jpg', 1.47, '#5b4a3a', ['service-a', 'service-c', 'type-c']),
  placeholderProject('04', 'project-residence.jpg', 1.5, '#2f2c28', ['service-d', 'type-a']),
  placeholderProject('05', 'architecture-detail.jpg', 1.5, '#6c675d', ['service-b', 'type-b']),
  placeholderProject('06', 'interior-detail.jpg', 1.5, '#4b4943', ['service-c', 'type-a']),
  placeholderProject('07', 'interior-living.jpg', 1.33, '#5a5246', ['service-a', 'type-c']),
  placeholderProject('08', 'landscape-pool.jpg', 1.5, '#33382f', ['service-d', 'service-b', 'type-b']),
]

export const countByCategory = (id) => PROJECTS.filter((p) => p.categories.includes(id)).length

/* ----------------------------------------------------------------- Awards */

export const AWARDS = Array.from({ length: 6 }, (_, i) => ({
  title: `Award entry ${String(i + 1).padStart(2, '0')}`,
  client: i === 0 ? undefined : 'Client name',
  agency: i === 0 ? undefined : 'Agency name',
  personal: i === 0,
  disciplines: [DISCIPLINES[i % DISCIPLINES.length].id],
  awards: ['Award placeholder', 'Second award placeholder'],
  url: '#',
}))

/* --------------------------------------------------------------- Partners */

export const PARTNERS = [
  { name: 'Partner One', wordmark: 'P1', style: 'heavy', role: 'Partner role', url: '#' },
  { name: 'Partner Two', wordmark: 'Partner Two', style: 'wide', role: 'Partner role', url: '#' },
  { name: 'Partner Three', wordmark: 'P3', style: 'stacked', role: 'Partner role', url: '#' },
  { name: 'Partner Four', wordmark: 'Partner', style: 'script', role: 'Partner role', url: '#' },
  { name: 'Partner Five', wordmark: 'partner—five', style: 'mono', role: 'Partner role', url: '#' },
]
