// Landing-page copy for the wedding invitation service template.
// Business name and contact details come from the URL (config/siteConfig.js).
// Package contents and timings are sample text: confirm them with the owner.
import { siteConfig as c } from '../../config/siteConfig.js'

export const brand = {
  name: c.business,
  category: c.service,
  headline: ['Your Story,', 'Beautifully Invited.'],
  intro: c.intro,
  meta: ['Digital invitations', 'Made with love', 'Shared with ease'],
  footnote: c.hasLocation ? `An invitation studio in ${c.location}` : 'A digital invitation studio',
  logo: c.logo,
}

export const contact = {
  whatsapp: c.phoneDigits,
  whatsappDisplay: c.phone,
  email: c.email,
}

export const nav = [
  { href: '#invitations', label: 'Invitations' },
  { href: '#packages', label: 'Packages' },
  { href: '#exclusive', label: 'Exclusive' },
  { href: '#process', label: 'Process' },
  { href: '#faq', label: 'FAQ' },
]

export const intro = {
  body: 'Everything your guests need to know, wrapped in a beautiful little experience.',
  phrases: ['Your story,', 'your details,', 'your special day,', 'all in one link.'],
  benefits: [
    { icon: 'link', title: 'Easy to share', text: 'One link, sent over WhatsApp, Instagram, or anywhere your guests already are.' },
    { icon: 'heart', title: 'Personal to you', text: 'Your names, your photographs, your song. Never a generic card.' },
    { icon: 'device', title: 'Opens on any device', text: 'Designed for the phone first, and just as lovely on a laptop.' },
    { icon: 'pin', title: 'Every detail in one place', text: 'Date, venue, map, schedule, and gift details, always up to date.' },
    { icon: 'rsvp', title: 'RSVP made simple', text: 'Guests confirm attendance from the invitation itself.' },
    { icon: 'image', title: 'Your memories, on show', text: 'A gallery of your favourite moments for everyone to enjoy.' },
  ],
}

// Invitation designs. Each is drawn live by MockInvite (no screenshots).
export const designs = [
  { id: 'elegance', name: 'Elegance', category: 'Classic', description: 'Deep navy and gold with an envelope cover. Formal, timeless, and grand.', swatches: ['#071a3a', '#163d73', '#c9ad70', '#f7f4ed'] },
  { id: 'polaroid', name: 'Polaroid', category: 'Romantic', description: 'Cream paper, taped polaroids, and handwritten notes. Warm and personal.', swatches: ['#f3ece0', '#d9cbb3', '#c4553b', '#2d2a26'] },
  { id: 'botanical', name: 'Botanical', category: 'Floral', description: 'Sage green and terracotta, arched frames and leaves. Fresh and quietly modern.', swatches: ['#f6f3ec', '#8a9a7b', '#4c5b45', '#c97d5d'] },
  { id: 'journal', name: 'Journal', category: 'Romantic', description: 'A notebook of black-and-white moments, paper clips, a handwritten letter, and a guestbook.', swatches: ['#edeae4', '#ffffff', '#b8352a', '#222222'] },
  { id: 'noir', name: 'Noir', category: 'Modern', description: 'Deep black, full-screen photographs, and high-contrast serif type. Cinematic.', swatches: ['#0c0c0d', '#151516', '#a6a29a', '#f1eee8'] },
  { id: 'tiket', name: 'Tiket', category: 'Modern', description: 'A sky-blue boarding pass with a tear-off stub and a departures board. Playful and fresh.', swatches: ['#e6eff6', '#ffffff', '#e8552a', '#14213d'] },
  { id: 'majalah', name: 'Majalah', category: 'Editorial', description: 'A magazine cover in black, white, and red, with big headlines and drop caps.', swatches: ['#fbfaf7', '#131313', '#c4121f', '#5e5b56'] },
].map((d, i) => ({ ...d, index: String(i + 1).padStart(2, '0') }))

export const designCategories = ['All', ...new Set(designs.map((d) => d.category))]

export const packages = [
  {
    id: 'basic',
    name: 'Basic',
    formula: ['Template', 'your details'],
    tagline: 'Beautiful and simple, ready to share.',
    description: 'A thoughtfully designed invitation using our existing templates, personalized with your wedding details.',
    features: [
      'Selection from our invitation templates',
      'Personalized couple names',
      'Wedding date and event details',
      'Guest-specific invitation links',
      'RSVP functionality',
      'Location and map integration',
      'Background music',
      'Photo gallery with up to 10 photos',
      'Digital wishes and gift information',
    ],
    deliveryEstimate: 'Ready in about 2 working days',
    examples: ['botanical', 'noir', 'polaroid'],
    cta: { label: 'Explore Basic Templates', href: '#invitations' },
  },
  {
    id: 'premium',
    name: 'Premium',
    formula: ['Customization', 'your story'],
    tagline: 'More personal, more expressive.',
    description: 'For couples who want more than a template. A customized invitation with additional storytelling and visual details.',
    features: [
      'Customization beyond standard templates',
      'More personalized visual direction',
      'Up to 30 photographs and video',
      "The couple's love story",
      'Two-language support',
      'Multiple event sessions where required',
      'RSVP functionality',
      'Custom content arrangement',
    ],
    deliveryEstimate: 'Ready in about 3 working days',
    examples: ['elegance', 'journal', 'majalah'],
    featured: true,
    cta: { label: 'Talk About Premium', whatsapp: true },
  },
  {
    id: 'exclusive',
    name: 'Exclusive',
    formula: ['Your vision', 'designed from zero'],
    tagline: 'A completely bespoke digital experience.',
    description: 'Your story deserves its own design. A custom-built invitation created around your vision, style, and celebration.',
    features: [
      'Fully custom website design',
      'Unique layouts and visual identity',
      'Custom animations',
      'Personalized storytelling',
      'Custom domain option',
      'Live-stream integration where required',
      'Advanced interactive elements',
      'Custom sections and functionality',
    ],
    deliveryEstimate: 'About 5–7 working days, depending on scope',
    examples: ['tiket', 'noir'],
    cta: { label: 'Discuss an Exclusive Project', whatsapp: true },
  },
]

export const comparison = [
  {
    group: 'Design',
    rows: [
      { label: 'Design starting point', values: ['Ready-made template', 'Customized design', 'Designed from scratch'] },
      { label: 'Personalized visual direction', values: [false, true, true] },
      { label: 'Unique layout and visual identity', values: [false, false, true] },
      { label: 'Custom animations', values: [false, false, true] },
    ],
  },
  {
    group: 'Your story',
    rows: [
      { label: 'Couple names, date, and event details', values: [true, true, true] },
      { label: 'Photo gallery', values: ['Up to 10 photos', 'Up to 30 photos + video', 'Shaped to your story'] },
      { label: 'Love story section', values: [false, true, true] },
      { label: 'Two-language support', values: [false, true, true] },
      { label: 'Multiple event sessions', values: [false, true, true] },
      { label: 'Custom content arrangement', values: [false, true, true] },
    ],
  },
  {
    group: 'For your guests',
    rows: [
      { label: 'Guest-specific invitation links', values: [true, true, true] },
      { label: 'RSVP', values: [true, true, true] },
      { label: 'Location and map', values: [true, true, true] },
      { label: 'Background music', values: [true, true, true] },
      { label: 'Digital wishes and gift information', values: [true, true, true] },
      { label: 'Live-stream integration', values: [false, false, 'Where required'] },
      { label: 'Advanced interactive elements', values: [false, false, true] },
      { label: 'Custom domain', values: [false, false, 'Optional'] },
    ],
  },
  {
    group: 'Timing',
    rows: [{ label: 'Estimated delivery', values: ['~2 working days', '~3 working days', '~5–7 working days'] }],
  },
]

export const exclusive = {
  eyebrow: 'Exclusive',
  body: 'Some stories need a little more room to unfold. Our Exclusive invitations are designed from the ground up, with every detail shaped around your story.',
  facts: [
    ['Package', 'Exclusive'],
    ['Starting point', 'A blank page'],
    ['Built for', 'Phone, tablet and desktop'],
    ['Delivery', 'About 5–7 working days'],
  ],
  note: 'The invitation shown here is a drawn sample with made-up names. Yours would be designed around your own story.',
  highlights: [
    { title: 'Two languages, one tap', text: 'Guests switch language and the whole invitation follows, down to the date and the countdown labels.', art: 'lang' },
    { title: 'A letter, revealed line by line', text: 'Your message to your guests appears gently as they scroll, like a letter being read.', art: 'letter' },
    { title: 'A reply in three steps', text: 'Attendance, a short memory, then the details you need: name, contact, and dietary notes.', art: 'reply' },
    { title: 'A dress code with its own palette', text: 'The theme of the day, the story behind it, and suggested colours for guests.', art: 'palette' },
  ],
  more: ['Live countdown to the day', 'Smooth scrolling, parallax, and masked reveals', 'Full-screen menu, schedule, and venue map'],
}

export const steps = [
  { no: '01', title: 'Choose', text: 'Browse our collection and find a design you love.', art: 'choose' },
  { no: '02', title: 'Personalize', text: 'Send us your wedding details, photographs, and preferences.', art: 'personalize' },
  { no: '03', title: 'Preview', text: 'We prepare your invitation and share a preview for review.', art: 'preview' },
  { no: '04', title: 'Share', text: 'Your invitation is ready. Send your link to friends and family.', art: 'share' },
]

export const features = [
  { icon: 'name', title: 'Personalized guest names', text: 'Each guest is greeted by name on the cover.', in: ['basic', 'premium', 'exclusive'] },
  { icon: 'rsvp', title: 'RSVP', text: 'Attendance confirmed in a tap.', in: ['basic', 'premium', 'exclusive'] },
  { icon: 'pin', title: 'Google Maps', text: 'Directions to every venue.', in: ['basic', 'premium', 'exclusive'] },
  { icon: 'clock', title: 'Countdown', text: 'Days, hours, minutes to the big day, plus save-to-calendar.', in: ['basic', 'premium', 'exclusive'] },
  { icon: 'music', title: 'Background music', text: 'Your song, playing as they read.', in: ['basic', 'premium', 'exclusive'] },
  { icon: 'image', title: 'Photo gallery', text: 'Up to 10 photos, or 30 plus video with Premium.', in: ['basic', 'premium', 'exclusive'] },
  { icon: 'wish', title: 'Digital wishes', text: 'Kind words from guests, kept in one place.', in: ['basic', 'premium', 'exclusive'] },
  { icon: 'gift', title: 'Gift information', text: 'Account details guests can copy in one tap.', in: ['basic', 'premium', 'exclusive'] },
  { icon: 'calendar', title: 'Event schedule', text: 'Ceremony, reception, and every session in order.', in: ['basic', 'premium', 'exclusive'] },
  { icon: 'story', title: 'Love story', text: 'How it all began, told your way.', in: ['premium', 'exclusive'] },
  { icon: 'globe', title: 'Two languages', text: 'For families near and far.', in: ['premium', 'exclusive'] },
  { icon: 'layout', title: 'Custom sections', text: 'Anything your celebration needs.', in: ['exclusive'] },
  { icon: 'live', title: 'Live-stream', text: 'For loved ones who can’t be there in person.', in: ['exclusive'] },
]

export const occasions = {
  title: 'Made for weddings. Ready for every celebration.',
  primary: 'Weddings',
  others: ['Engagements', 'Birthdays', 'Aqiqah', 'Khitanan', 'Company events'],
}

export const faqs = [
  { q: 'How do digital invitations work?', a: 'Your invitation is a small website with its own link. Guests open it on their phone or computer to see your names, date, venue and map, photographs, and music, and they can RSVP and leave their wishes. You share the link over WhatsApp, Instagram, or anywhere you like.' },
  { q: 'Can I choose my own design?', a: 'Yes. With Basic you choose from our template collection. Premium adapts the design to your own visual direction, and Exclusive is designed from scratch around your ideas.' },
  { q: 'Can I personalize the invitation?', a: 'Every invitation carries your names, wedding date, event details, photographs, and music. Premium adds your love story, two-language content, and a custom arrangement. Exclusive is personal down to the layout and animation.' },
  { q: 'Can each guest receive a personalized link?', a: 'Yes. Each guest can receive their own link that greets them by name on the invitation cover. We help you prepare the links for your guest list, ready to send.' },
  { q: 'Can guests RSVP through the website?', a: 'Yes. Guests confirm their attendance from the invitation, and the confirmation is sent straight to you on WhatsApp.' },
  { q: 'Can I change wedding details after the invitation is finished?', a: 'Small corrections, like a time or a venue detail, can be made after your invitation is finished. Let us know what needs to change on WhatsApp and we’ll confirm how quickly we can update it.' },
  { q: 'Can I use my own photographs and music?', a: 'Of course, and we recommend it. Send us your photographs and the song you’d like. Basic includes up to 10 photos; Premium includes up to 30 photos and video.' },
  { q: 'Can I request a fully custom design?', a: 'Yes. That is our Exclusive package: a bespoke invitation with its own layouts, visual identity, and animations, designed around your story.' },
  { q: 'How long does the process take?', a: 'About 2 working days for Basic, about 3 for Premium, and around 5–7 for Exclusive, depending on scope. Timing starts once we have your details and photographs.' },
  { q: 'Can the invitation be opened on mobile?', a: 'Yes. Every invitation is designed for the phone first, since most guests open it from WhatsApp, and it works just as well on tablets and computers.' },
  { q: 'How do I order?', a: 'Pick a template or package and message us on WhatsApp; the buttons on this page prepare the message for you. We’ll ask for your details, prepare your invitation, and send a preview for your review before you share it.' },
]

export const closing = {
  body: 'Tell us a little about your special day. We’ll help you find the right invitation.',
}

// Sample couple and guest shown on the drawn invitation previews.
export const sampleCouple = { a: 'Raka', b: 'Sekar', date: '12 · 09 · 2027', day: 'Sunday, 12 September 2027' }
export const sampleGuest = 'Andi & Partner'
