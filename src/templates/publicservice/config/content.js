/**
 * Content for the public-service / corporate template.
 *
 * Business identity comes from the URL like every other template (see
 * src/config/siteConfig.js): ?business=, ?service=, ?tagline=, ?intro=,
 * ?location=, ?email=, ?phone=, ?cta=, ?logo=, ?accent=, ?year=, ?bundle=.
 * Everything else below is sample copy for a fictional company.
 *
 * NOTE: statistics, standards marks and testimonials are illustrative demo
 * content and must be replaced with verified information before real use.
 */
import { siteConfig as c } from '../../../config/siteConfig.js'
import { photo } from './images.js'

/** An image for `key`, with this alt unless a ?bundle= photo brings its own. */
const img = (key, alt) => {
  const { src, alt: bundleAlt } = photo(key)
  return { src, alt: bundleAlt || alt }
}

const name = c.business
const where = c.location || 'Singapore'

const company = {
  name,
  shortName: name.split(' ')[0],
  legalName: name,
  industry: c.service,
  tagline: c.tagline,
  description: c.intro,
  logo: c.logo,
}

const contact = {
  email: c.email || 'hello@example.com',
  location: where,
  /** Shown only when ?phone= is a plausible number. */
  phone: c.phone,
  telUrl: c.telUrl,
  whatsappUrl: c.whatsappUrl,
  responseTime: 'We reply within two business days.',
  /**
   * Where the contact form POSTs JSON. Leave empty to run the form in demo
   * mode (validates, but clearly tells the visitor nothing was sent).
   * Can also be set with the VITE_CONTACT_ENDPOINT environment variable.
   */
  formEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT ?? '',
  /** Same behaviour for the footer newsletter form. */
  newsletterEndpoint: import.meta.env.VITE_NEWSLETTER_ENDPOINT ?? '',
}

const ctas = {
  primary: { label: 'Explore Our Solutions', href: '#solutions' },
  secondary: { label: c.cta, href: '#contact' },
}

const services = [
  {
    id: 'infrastructure-modernization',
    number: '01',
    title: 'Infrastructure Modernization',
    summary:
      'Re-engineer ageing facilities and IT estates into efficient, monitorable systems — without stopping the operations that depend on them.',
    capabilities: ['Facility & data-centre retrofits', 'Energy-aware system design', 'Phased migration planning'],
  },
  {
    id: 'industrial-asset-management',
    number: '02',
    title: 'Industrial Asset Management',
    summary:
      'Know the condition, cost and remaining life of every critical asset, and make maintenance decisions on evidence rather than schedules.',
    capabilities: ['Condition monitoring', 'Lifecycle cost modelling', 'Predictive maintenance programmes'],
  },
  {
    id: 'technology-recovery',
    number: '03',
    title: 'Technology Recovery',
    summary:
      'Retire hardware securely, redeploy what still has life in it, and route the remainder into certified material recovery streams.',
    capabilities: ['Secure data sanitisation', 'Refurbishment & redeployment', 'Material recovery reporting'],
  },
  {
    id: 'sustainability-consulting',
    number: '04',
    title: 'Sustainability Consulting',
    summary:
      'Turn environmental targets into an operating plan: baselines, roadmaps and reporting your board and your auditors can rely on.',
    capabilities: ['Emissions baselining', 'Circularity roadmaps', 'Disclosure-ready reporting'],
  },
]

const navigation = [
  {
    id: 'solutions',
    label: 'Solutions',
    href: '#solutions',
    menu: {
      heading: 'Solutions',
      description:
        'Four connected practices that take infrastructure from installation to recovery — designed to lower cost, risk and footprint together.',
      links: services.map((service) => ({
        label: service.title,
        href: '#services',
        description: service.capabilities.slice(0, 2).join(' · '),
      })),
      cta: { label: 'View all solutions', href: '#services' },
      featured: {
        eyebrow: 'Featured solution',
        title: 'Intelligent infrastructure that pays for its own upgrade',
        href: '#solutions',
        image: img('menuIndustrialPipework', 'Stainless steel industrial pipework and motor housing'),
      },
    },
  },
  {
    id: 'industries',
    label: 'Industries',
    href: '#industries',
    menu: {
      heading: 'Industries',
      description:
        'We work where infrastructure is mission-critical and downtime is expensive — from production floors to regional data estates.',
      links: [
        { label: 'Advanced Manufacturing', href: '#industries', description: 'Automation, uptime and line efficiency' },
        { label: 'Data Centres & IT', href: '#industries', description: 'Capacity, cooling and hardware lifecycles' },
        { label: 'Energy & Utilities', href: '#industries', description: 'Grid assets and renewable integration' },
        { label: 'Enterprise & Real Estate', href: '#industries', description: 'Portfolio-wide facility performance' },
      ],
      cta: { label: 'Explore industries', href: '#industries' },
      featured: {
        eyebrow: 'In the field',
        title: 'How field teams keep critical assets running longer',
        href: '#solutions',
        image: img('menuFieldTechnician', 'Technician in a hard hat servicing an electrical panel'),
      },
    },
  },
  {
    id: 'sustainability',
    label: 'Sustainability',
    href: '#impact',
    menu: {
      heading: 'Sustainability',
      description:
        'Sustainability is not a separate service line for us — it is the measure every project is held to, from design to end of life.',
      links: [
        { label: 'Our Impact', href: '#impact', description: 'The numbers we track and report' },
        {
          label: 'Circular Technology',
          href: '#circular-technology',
          description: 'Keeping materials in productive use',
        },
        { label: 'Standards & Frameworks', href: '#standards', description: 'How we hold ourselves to account' },
      ],
      cta: { label: 'See our impact', href: '#impact' },
      featured: {
        eyebrow: 'Perspective',
        title: 'Why grid-ready infrastructure is the next efficiency frontier',
        href: '#resources',
        image: img('menuPowerGridSunset', 'Electricity pylons silhouetted against a sunset'),
      },
    },
  },
  {
    id: 'about',
    label: 'About Us',
    href: '#about',
    menu: {
      heading: 'About Us',
      description:
        `An engineering-led team headquartered in ${where}, built around one idea: progress should leave more behind than it takes.`,
      links: [
        { label: 'Who We Are', href: '#about', description: 'Our purpose and approach' },
        { label: 'Global Reach', href: '#global', description: 'Where and how we operate' },
        { label: 'What Clients Say', href: '#testimonials', description: 'Partnerships in their words' },
      ],
      cta: { label: `Meet ${company.shortName}`, href: '#about' },
      featured: {
        eyebrow: 'Our people',
        title: 'Engineers, analysts and operators working as one team',
        href: '#about',
        image: img('menuTeamCollaboration', 'Colleagues collaborating around laptops at a shared table'),
      },
    },
  },
  {
    id: 'resources',
    label: 'Resources',
    href: '#resources',
    menu: {
      heading: 'Resources',
      description:
        'Practical thinking on infrastructure, asset lifecycles and the economics of sustainable operations.',
      links: [
        { label: 'Insights', href: '#resources', description: 'Articles and points of view' },
        { label: 'Impact Figures', href: '#impact', description: 'Our headline indicators' },
        { label: 'Standards', href: '#standards', description: 'Frameworks we align to' },
      ],
      cta: { label: 'Browse insights', href: '#resources' },
      featured: {
        eyebrow: 'Outlook 2027',
        title: 'The Circular Infrastructure Outlook',
        href: '#resources',
        image: img('menuAerialSolarFarm', 'Aerial view of a solar farm among green fields'),
      },
    },
  },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

const features = [
  {
    id: 'intelligent-infrastructure',
    label: 'Intelligent Infrastructure',
    title: 'Modernize your operations with scalable technology.',
    body: 'We design infrastructure that measures itself. Sensors, controls and analytics are built in from the start, so every upgrade arrives with the data to prove its value — and to plan the next one.',
    points: ['Retrofit without shutdown', 'Real-time performance visibility', 'Built to scale with demand'],
    cta: { label: 'Discuss your infrastructure', href: '#contact' },
    image: img('featureDataCenterRacks', 'Rows of server racks with neatly bundled cabling in a data centre'),
  },
  {
    id: 'responsible-asset-management',
    label: 'Responsible Asset Management',
    title: 'Extend equipment lifecycles. Maximize every resource.',
    body: 'Most equipment is replaced on a calendar, not on its condition. We give operations teams the diagnostics and decision models to keep assets productive for longer — safely, and at lower total cost.',
    points: ['Condition-based maintenance', 'Lifecycle cost transparency', 'Fewer, better replacements'],
    cta: { label: 'Explore asset management', href: '#services' },
    image: img('featureEngineerAssetDiagnostics', 'Engineer working at a laptop beside industrial test equipment'),
  },
  {
    id: 'circular-technology',
    label: 'Circular Technology',
    title: 'Transform surplus technology into new opportunities.',
    body: 'Retired hardware still holds value — in reuse, in components and in recoverable materials. Our recovery programmes return that value to you, with secure handling and a documented chain of custody.',
    points: ['Secure, verifiable data handling', 'Redeployment and resale', 'Transparent material recovery'],
    cta: { label: 'Start a recovery programme', href: '#contact' },
    image: img('featureNetworkCablingRecovery', 'Close-up of network switch ports with patch cables'),
  },
]

const statistics = [
  { value: 120, suffix: '+', label: 'Projects delivered', note: 'Across modernization, asset and recovery programmes' },
  { value: 18, label: 'Countries reached', note: 'Served through regional delivery partners' },
  {
    value: 85,
    suffix: '%',
    label: 'Resource recovery rate',
    note: 'Average share of retired material put back into use',
  },
  { value: 250, suffix: '+', label: 'Business partners', note: 'Clients, specialists and recovery facilities' },
]

const industries = [
  {
    id: 'manufacturing',
    name: 'Advanced Manufacturing',
    summary: 'Automated lines that run longer, waste less and report on both.',
    image: img('heroRoboticAssemblyLine', 'Robotic arms on an automotive assembly line'),
  },
  {
    id: 'data-centres',
    name: 'Data Centres & IT',
    summary: 'Capacity, cooling and hardware refresh cycles planned as one system.',
    image: img('featureDataCenterRacks', 'Server racks inside a data centre'),
  },
  {
    id: 'energy',
    name: 'Energy & Utilities',
    summary: 'Grid-connected assets maintained on condition, not on calendar.',
    image: img('industryWindSunset', 'Wind turbines on farmland at sunset'),
  },
  {
    id: 'fabrication',
    name: 'Heavy Industry',
    summary: 'Safer, more efficient plants with a clear path to lower emissions.',
    image: img('industryWeldingFabrication', 'Welder at work surrounded by sparks'),
  },
  {
    id: 'real-estate',
    name: 'Enterprise & Real Estate',
    summary: 'Portfolio-wide facility performance, measured building by building.',
    image: img('industryCorporateTowers', 'Glass office towers seen from street level'),
  },
]

const regions = [
  {
    id: 'apac',
    name: 'Asia Pacific',
    summary: `Headquarters and core engineering team in ${where}.`,
    pin: 'apac',
  },
  {
    id: 'europe',
    name: 'Europe',
    summary: 'Programme delivery with specialist partners.',
    pin: 'europe',
  },
  {
    id: 'mea',
    name: 'Middle East & Africa',
    summary: 'Energy and industrial projects through partners.',
    pin: 'mea',
  },
  {
    id: 'americas',
    name: 'Americas',
    summary: 'Remote advisory and recovery coordination.',
    pin: 'americas',
  },
]

const certifications = [
  { mark: 'EMS', name: 'Environmental Management', detail: 'Framework-aligned system' },
  { mark: 'QMS', name: 'Quality Management', detail: 'Documented processes' },
  { mark: 'ISMS', name: 'Information Security', detail: 'Data handling controls' },
  { mark: 'OHS', name: 'Health & Safety', detail: 'Site safety programme' },
  { mark: 'CoC', name: 'Chain of Custody', detail: 'Asset tracking & audit' },
  { mark: 'GHG', name: 'Emissions Accounting', detail: 'Protocol-based reporting' },
]

const testimonials = [
  {
    quote:
      'They treated our plant like a system rather than a list of machines. The retrofit plan paid for itself sooner than our own model predicted.',
    role: 'Head of Operations',
    organization: 'Regional manufacturing group',
  },
  {
    quote:
      'For the first time we can show exactly where our retired hardware went, and what it was worth. That changed the conversation with our auditors.',
    role: 'Director of IT Infrastructure',
    organization: 'Financial services firm',
  },
  {
    quote:
      'Clear baselines, a realistic roadmap and reporting our board actually reads. Sustainability finally has an owner and a budget.',
    role: 'Chief Sustainability Officer',
    organization: 'Logistics & real estate operator',
  },
]

const insights = [
  {
    category: 'Outlook',
    date: 'Nov 2026',
    title: 'The Circular Infrastructure Outlook',
    summary:
      'Why the cheapest asset is often the one you already own — and how operators are building refresh cycles around reuse, refurbishment and recovery instead of replacement.',
  },
  {
    category: 'Perspective',
    date: 'Oct 2026',
    title: 'Measuring what we leave behind',
    summary:
      'Emissions are only part of the story. We look at material recovery, asset life and water use as the next set of metrics boards will ask for.',
  },
  {
    category: 'Field notes',
    date: 'Sep 2026',
    title: 'Retrofit without shutdown',
    summary:
      'A practical look at phasing upgrades in facilities that cannot stop: sequencing, temporary capacity and the monitoring that makes it safe.',
  },
]

const social = [
  { platform: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { platform: 'x', label: 'X', href: 'https://x.com/' },
  { platform: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/' },
  { platform: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/' },
]

const legal = [
  {
    id: 'privacy',
    label: 'Privacy Policy',
    title: 'Privacy Policy',
    paragraphs: [
      'This is a demonstration website for a fictional company. No personal data is collected, stored or shared by this demo.',
      'Replace this text with your organization’s privacy policy, covering what data you collect, why, how long you keep it and how visitors can exercise their rights.',
    ],
  },
  {
    id: 'terms',
    label: 'Terms of Use',
    title: 'Terms of Use',
    paragraphs: [
      'This is a demonstration website. Content, figures and testimonials are illustrative and do not describe a real business.',
      'Replace this text with the terms that govern use of your website.',
    ],
  },
  {
    id: 'cookies',
    label: 'Cookie Notice',
    title: 'Cookie Notice',
    paragraphs: [
      'This demo does not set analytics or advertising cookies.',
      'Replace this text with a description of any cookies or similar technologies your website uses.',
    ],
  },
]

export const siteConfig = {
  company,
  contact,
  ctas,
  navigation,

  announcement: {
    badge: 'New',
    text: 'The Circular Infrastructure Outlook 2027 is now available.',
    link: { label: 'Read the summary', href: '#resources' },
  },

  hero: {
    eyebrow: c.service,
    headline: c.tagline,
    body: 'Transforming industrial infrastructure through smarter technology, responsible resource management, and forward-thinking solutions.',
    primaryCta: ctas.primary,
    secondaryCta: ctas.secondary,
    image: img('heroRoboticAssemblyLine', 'Robotic arms assembling vehicle bodies on a modern production line'),
    featured: {
      eyebrow: 'Featured resource',
      title: 'Circular Infrastructure Outlook 2027',
      href: '#resources',
      image: img('resourceSolarArray', 'Solar panels under a blue sky'),
    },
  },

  servicesIntro: {
    label: 'What we do',
    title: 'Four practices. One lifecycle.',
    body: 'From the first retrofit to the final recovery report, our services are designed to work together — so the decisions made at installation still make sense at end of life.',
  },
  services,

  featuresIntro: {
    label: 'Featured solutions',
    title: 'Technology that works harder, lasts longer and leaves less behind.',
  },
  features,

  statisticsIntro: {
    label: 'Impact',
    title: 'Progress you can measure.',
    disclaimer: 'Illustrative figures for a fictional company — replace with verified data.',
  },
  statistics,

  about: {
    label: `About ${company.shortName}`,
    title: 'Progress Is Measured by What We Leave Behind.',
    body: [
      `${name} was founded by engineers who had spent years installing infrastructure that was obsolete long before it wore out. We set out to build a company that thinks about the whole lifecycle from day one.`,
      'Today we bring together infrastructure engineering, asset analytics and technology recovery under one roof — so efficiency, resilience and responsibility stop competing for the same budget.',
    ],
    values: [
      { title: 'Engineering first', body: 'Decisions grounded in data and field experience.' },
      { title: 'Whole-lifecycle thinking', body: 'Every asset planned from install to recovery.' },
      { title: 'Accountable outcomes', body: 'Results we report, not just promise.' },
    ],
    cta: { label: 'Work with us', href: '#contact' },
    primaryImage: img('aboutLabEngineeringTeam', 'Engineers in lab coats working together in a technology laboratory'),
    secondaryImage: img('aboutHandsSeedling', 'Cupped hands holding a young green seedling'),
  },

  industriesIntro: {
    label: 'Industries',
    title: 'Built for environments where uptime matters.',
    body: 'We specialise in sectors where infrastructure is critical, capital-intensive and long-lived.',
  },
  industries,

  globalPresence: {
    label: 'Global presence',
    title: 'Regional expertise, delivered globally.',
    body: `Our core team works from ${where} and delivers programmes worldwide through a vetted network of engineering and recovery partners — so clients get one accountable team, wherever their assets are.`,
    stats: [
      { value: '4', label: 'Operating regions' },
      { value: '18', label: 'Countries served' },
      { value: '24/7', label: 'Remote monitoring' },
    ],
    headquarters: `${where} HQ`,
    regions,
    cta: { label: 'Talk to a regional specialist', href: '#contact' },
    backgroundImage: img('globalEarthNightNetwork', ''),
  },

  certificationsIntro: {
    label: 'Standards & frameworks',
    title: 'The standards we build our work around.',
    body: 'Our processes are designed around widely recognised management-system frameworks.',
    disclaimer: 'Placeholder marks for a fictional company. They do not represent certifications held.',
    cta: { label: 'Ask about our processes', href: '#contact' },
  },
  certifications,

  testimonialsIntro: { label: 'Client perspectives' },
  testimonials,

  insightsIntro: {
    label: 'Resources',
    title: 'Insights & perspectives',
    body: 'Practical thinking from our engineers and analysts.',
  },
  insights,

  cta: {
    label: 'Start a conversation',
    title: 'Let’s Build Something More Sustainable.',
    body: 'Discover how our solutions can help your organization create lasting operational value.',
    primary: { label: 'Contact Our Team', href: '#contact' },
    secondary: { label: 'Explore Our Solutions', href: '#solutions' },
    image: img('ctaWindTurbinesHills', 'Wind turbines on rolling green hills under a soft sky'),
  },

  contactSection: {
    label: 'Contact',
    title: 'Tell us what you’re working on.',
    body: 'Share a little about your organization and goals. A specialist will follow up to arrange a conversation.',
    nextSteps: [
      'A specialist reviews your enquiry',
      'We schedule a 30-minute discovery call',
      'You receive a scoped recommendation',
    ],
    industries: [
      'Advanced Manufacturing',
      'Data Centres & IT',
      'Energy & Utilities',
      'Heavy Industry',
      'Enterprise & Real Estate',
      'Public Sector',
      'Other',
    ],
    countries: [
      'Singapore',
      'Australia',
      'Germany',
      'India',
      'Indonesia',
      'Japan',
      'Malaysia',
      'Netherlands',
      'Philippines',
      'Saudi Arabia',
      'South Africa',
      'Thailand',
      'United Arab Emirates',
      'United Kingdom',
      'United States',
      'Vietnam',
      'Other',
    ],
  },

  footer: {
    columns: [
      {
        title: 'Solutions',
        links: services.map((service) => ({ label: service.title, href: '#services' })),
      },
      {
        title: 'Company',
        links: [
          { label: 'About Us', href: '#about' },
          { label: 'Industries', href: '#industries' },
          { label: 'Global Presence', href: '#global' },
          { label: 'Sustainability', href: '#impact' },
        ],
      },
      {
        title: 'Resources',
        links: [
          { label: 'Insights', href: '#resources' },
          { label: 'Standards', href: '#standards' },
          { label: 'Client Perspectives', href: '#testimonials' },
          { label: 'Contact', href: '#contact' },
        ],
      },
    ],
    newsletter: {
      title: 'Stay informed',
      body: 'Quarterly insights on infrastructure and sustainable operations. No spam.',
    },
    demoNotice: 'Demo website: figures, standards marks and testimonials are placeholders.',
    year: c.year,
  },

  social,
  legal,
}
