export const site = {
  name: 'Trident Glass Services',
  legalName: 'Trident Glass Services Pty Ltd',
  tagline: 'Glass experts you can trust.',
  phone: '02 8605 3794',
  phoneHref: 'tel:0286053794',
  email: 'info@tridentglassservices.com.au',
  address: 'Unit 7, 3 Tollis Place, Seven Hills NSW 2147',
  mapHref: 'https://maps.google.com/?q=Unit+7,+3+Tollis+Place,+Seven+Hills+NSW+2147',
  abn: '73 652 767 845',
  agwa: '35383',
  nswSupplierUrl: 'https://buy.nsw.gov.au/supplier/profile/137158',
  years: '14+',
  // Google rating snapshot — used until live Google reviews are connected (see lib/reviews.ts)
  rating: '4.9',
  reviewCount: 102,
  // Google Business Profile Place ID (Seven Hills listing). TRIDENT_PLACE_ID in Vercel overrides it.
  googlePlaceId: 'ChIJv8rbqkt9H4ERJNFlsp8a6h8',
  googleReviewsUrl: 'https://www.google.com/search?q=Trident+Glass+Services+Seven+Hills+reviews',
  suburbsCount: 38,
  url: 'https://www.tridentglassservices.com.au',
  socials: {
    facebook: 'https://www.facebook.com/tridentglassservices',
    instagram: 'https://www.instagram.com/tridentglassservices',
    linkedin: 'https://www.linkedin.com/company/tridentglassservices',
    x: 'https://x.com/trident_glass',
    tiktok: 'https://www.tiktok.com/@trident_glass_services',
    youtube: 'https://www.youtube.com/@TridentGlassServices',
  },
};

export const nav: { label: string; href: string; dropdown?: boolean }[] = [
  { label: 'About us', href: '/#why-us' },
  { label: 'Services', href: '/services', dropdown: true },
  { label: 'Projects', href: '/#projects' },
  { label: 'Consultation', href: '/consultation' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact us', href: '/#quote' },
];

export type Service = {
  slug: string;
  name: string;
  short: string;
  intro: string;
  points: string[];
  image: string;
  group: 'Repairs & Replacement' | 'Doors & Windows' | 'Bathroom & Kitchen' | 'Commercial' | 'Outdoor & Safety';
  featured?: boolean;
};

// NOTE: service copy is a starting draft — review wording before going live.
export const services: Service[] = [
  {
    slug: 'glass-repairs-services',
    name: 'Glass Repairs',
    short: 'Broken, cracked or damaged glass made safe and fixed fast — 24/7.',
    intro: 'Broken glass is a safety and security risk. Our glaziers respond day or night to board up, make safe and repair damaged glass in homes and businesses across Sydney.',
    points: ['24/7 emergency call-outs', 'Same-day response', 'Make-safe and board-up', 'Homes and businesses'],
    image: '/projects/door-repair-8.jpg',
    group: 'Repairs & Replacement',
    featured: true,
  },
  {
    slug: 'glass-replacement',
    name: 'Glass Replacement',
    short: 'Replace foggy, scratched or outdated glass with the right glass for the job.',
    intro: 'Whether your glass is cracked, foggy, scratched or simply outdated, we measure, supply and fit replacement glass that suits your frame, budget and the way you use the space.',
    points: ['Measured and cut to size', 'Safety and toughened glass options', 'Residential and commercial', 'Clean, tidy installation'],
    image: '/projects/window-2.jpg',
    group: 'Repairs & Replacement',
    featured: true,
  },
  {
    slug: 'sliding-glass-door',
    name: 'Sliding Glass Doors',
    short: 'Sliding door glass, rollers and tracks repaired so they glide like new.',
    intro: 'Stiff, noisy or damaged sliding doors are one of the most common jobs we see. We replace glass, rollers, tracks and locks so your door slides smoothly and seals properly again.',
    points: ['Glass replacement', 'Roller and track repairs', 'Lock and handle hardware', 'Patio and balcony doors'],
    image: '/projects/sliding-door-blacktown.jpg',
    group: 'Doors & Windows',
    featured: true,
  },
  {
    slug: 'shower-screens-repairs',
    name: 'Shower Screens',
    short: 'Shower screen repairs, replacement and new installations.',
    intro: 'From pivot doors to sliding and corner enclosures, we repair, replace and install shower screens that look clean, seal well and are built for daily use.',
    points: ['Shower screen repairs', 'Shower screen replacement', 'New installations', 'Framed, semi-frameless and frameless'],
    image: '/projects/shower-3.jpg',
    group: 'Bathroom & Kitchen',
    featured: true,
  },
  {
    slug: 'glass-office-partitions',
    name: 'Office Partitions',
    short: 'Glass partitions that open up workspaces and let the light through.',
    intro: 'Glass office partitions create meeting rooms and private offices without losing natural light. We design, supply and install partition systems for offices of every size.',
    points: ['Meeting rooms and offices', 'Framed and frameless systems', 'Glass doors and hardware', 'Fit-outs and alterations'],
    image: '/projects/partition-7.jpg',
    group: 'Commercial',
    featured: true,
  },
  {
    slug: 'glass-pool-fencing',
    name: 'Pool Fencing',
    short: 'Glass pool fencing that keeps the view open and the area secure.',
    intro: 'Glass pool fencing gives you a clear view of the water and a clean, modern look. We supply, install and repair glass pool fence panels, posts and gates.',
    points: ['Clear, open views', 'Panel and post replacement', 'Gate hardware', 'Repairs and new installs'],
    image: '/projects/pool-4.jpg',
    group: 'Outdoor & Safety',
    featured: true,
  },
  {
    slug: 'window-glazing-service',
    name: 'Window Glazing',
    short: 'Window glass for homes and buildings, cut and fitted to size.',
    intro: 'We glaze and re-glaze windows of all types, from small bathroom windows to large living-room panes, using glass suited to safety, privacy and comfort.',
    points: ['Re-glazing', 'Frosted and privacy glass', 'Safety glass', 'All window styles'],
    image: '/projects/window-1.jpg',
    group: 'Doors & Windows',
    featured: true,
  },
  {
    slug: 'shop-fronts',
    name: 'Shop Fronts',
    short: 'Shopfront glass and doors repaired quickly so you can keep trading.',
    intro: 'A broken shopfront affects security and trade. We repair and replace shopfront glass and entry doors fast, with emergency make-safe available around the clock.',
    points: ['Emergency make-safe', 'Shopfront glass replacement', 'Entry door glass', 'Commercial properties'],
    image: '/projects/shopfront-door.jpg',
    group: 'Commercial',
    featured: true,
  },
  {
    slug: 'double-glazing-services',
    name: 'Double Glazing',
    short: 'Double glazed units for a quieter, more comfortable home.',
    intro: 'Double glazing helps reduce outside noise and improve comfort. We supply and install double glazed units to suit your existing frames or new windows.',
    points: ['Noise reduction', 'Improved comfort', 'Units made to measure', 'Retrofit options'],
    image: '/projects/window-7.jpg',
    group: 'Doors & Windows',
  },
  {
    slug: 'glass-windows-doors',
    name: 'Windows & Doors',
    short: 'New and replacement windows and doors, supplied and installed.',
    intro: 'We supply and install windows and doors for renovations and replacements, and repair the hardware that keeps them working smoothly.',
    points: ['Supply and install', 'Hardware repairs', 'Hinges, handles and locks', 'Residential and commercial'],
    image: '/projects/sliding-door-2.jpg',
    group: 'Doors & Windows',
  },
  {
    slug: 'glass-balustrade-services',
    name: 'Glass Balustrade',
    short: 'Glass balustrades for balconies, stairs and decks.',
    intro: 'Glass balustrades keep balconies, stairs and decks safe while keeping the outlook open. We install and repair balustrade glass and fixings.',
    points: ['Balconies and decks', 'Stairs and landings', 'Panel replacement', 'Fixings and hardware'],
    image: '/projects/window-6.jpg',
    group: 'Outdoor & Safety',
  },
  {
    slug: 'glass-roof-services',
    name: 'Glass Roof',
    short: 'Glass roofing and skylight panels that bring light in.',
    intro: 'Glass roofs and roof panels bring natural light into living areas and outdoor spaces. We supply, install and replace roof glass.',
    points: ['Roof panels', 'Skylight glass', 'Replacement panels', 'Pergolas and outdoor areas'],
    image: '/projects/outdoor-kitchen-2.jpg',
    group: 'Outdoor & Safety',
  },
  {
    slug: 'glass-splashbacks',
    name: 'Glass Splashbacks',
    short: 'Easy-clean glass splashbacks for kitchens and laundries.',
    intro: 'Glass splashbacks are easy to clean and add colour and depth to kitchens, laundries and bathrooms. We measure, supply and install them to fit.',
    points: ['Kitchens and laundries', 'Custom colours', 'Measured on site', 'Cut-outs for power points'],
    image: '/projects/outdoor-kitchen-1.jpg',
    group: 'Bathroom & Kitchen',
  },
  {
    slug: 'mirrors-and-lift-mirrors',
    name: 'Mirrors & Lift Mirrors',
    short: 'Wall, bathroom, gym and lift mirrors cut and installed to size.',
    intro: 'We cut and install mirrors for bathrooms, wardrobes, gyms and lifts, sized to your space and fixed securely.',
    points: ['Bathroom and wardrobe mirrors', 'Gym mirrors', 'Lift mirrors', 'Cut to size'],
    image: '/projects/shower-1.jpg',
    group: 'Bathroom & Kitchen',
  },
  {
    slug: 'table-tops-repairs',
    name: 'Table Tops',
    short: 'Glass table tops cut, edged and finished to size.',
    intro: 'Protect timber furniture or create a modern finish with a glass table top, cut and edged to your exact size and shape.',
    points: ['Cut to any size', 'Polished edges', 'Clear and tinted glass', 'Home and office'],
    image: '/projects/partition-6.jpg',
    group: 'Commercial',
  },
  {
    slug: 'switch-glass',
    name: 'Switch Glass',
    short: 'Smart glass that switches from clear to private.',
    intro: 'Switchable glass changes from clear to frosted at the flick of a switch — ideal for meeting rooms, offices and bathrooms.',
    points: ['Instant privacy', 'Meeting rooms', 'Bathrooms', 'Supply and install'],
    image: '/projects/partition-4.jpg',
    group: 'Commercial',
  },
  {
    slug: 'custom-glass',
    name: 'Custom Glass',
    short: 'One-off glass made to your design and measurements.',
    intro: 'Have something specific in mind? We supply custom glass to your measurements and design for residential and commercial projects.',
    points: ['Made to measure', 'Shaped and edged', 'Range of glass types', 'Design advice'],
    image: '/projects/partition-8.jpg',
    group: 'Commercial',
  },
];

export const serviceHref = (slug: string) => `/services/${slug}`;

export const serviceGroups = Array.from(new Set(services.map((s) => s.group)));

export type Project = { src: string; title: string; category: string; location?: string };

export const projects: Project[] = [
  { src: '/projects/partition-7.jpg', title: 'Glass meeting rooms', category: 'Office Partitions' },
  { src: '/projects/sliding-door-blacktown.jpg', title: 'Sliding glass door', category: 'Doors', location: 'Blacktown' },
  { src: '/projects/pool-4.jpg', title: 'Glass pool fencing', category: 'Pool Fencing' },
  { src: '/projects/shower-3.jpg', title: 'Corner shower screen', category: 'Shower Screens' },
  { src: '/projects/window-6.jpg', title: 'Commercial window glass', category: 'Windows' },
  { src: '/projects/partition-8.jpg', title: 'Frameless office partition', category: 'Office Partitions' },
  { src: '/projects/shopfront-door.jpg', title: 'Shopfront entry door', category: 'Doors' },
  { src: '/projects/shower-2.jpg', title: 'Sliding shower screen', category: 'Shower Screens' },
  { src: '/projects/window-1.jpg', title: 'Fixed window replacement', category: 'Windows' },
  { src: '/projects/pool-1.jpg', title: 'Pool fence panels', category: 'Pool Fencing' },
  { src: '/projects/sliding-door-2.jpg', title: 'Balcony sliding door', category: 'Doors' },
  { src: '/projects/partition-5.jpg', title: 'Office fit-out glazing', category: 'Office Partitions' },
  { src: '/projects/outdoor-kitchen-1.jpg', title: 'Outdoor kitchen glazing', category: 'Outdoor' },
  { src: '/projects/shower-1.jpg', title: 'Pivot shower door', category: 'Shower Screens' },
  { src: '/projects/window-2.jpg', title: 'Large window glazing', category: 'Windows' },
  { src: '/projects/door-repair-1.jpg', title: 'Door glass repair', category: 'Doors' },
  { src: '/projects/pool-2.jpg', title: 'Poolside glass fence', category: 'Pool Fencing' },
  { src: '/projects/partition-4.jpg', title: 'Glass partition with views', category: 'Office Partitions' },
  { src: '/projects/window-3.jpg', title: 'Window glass replacement', category: 'Windows' },
  { src: '/projects/sliding-door-3.jpg', title: 'Sliding door glass', category: 'Doors' },
  { src: '/projects/outdoor-kitchen-2.jpg', title: 'Alfresco glass windows', category: 'Outdoor' },
  { src: '/projects/bifold-hinge.jpg', title: 'Bi-fold hinge repair', category: 'Doors' },
  { src: '/projects/window-7.jpg', title: 'Commercial facade glass', category: 'Windows' },
  { src: '/projects/pool-3.jpg', title: 'Pool fence corner', category: 'Pool Fencing' },
];

export const suburbs = [
  'Parramatta', 'Castle Hill', 'Chatswood', 'Liverpool', 'Westmead', 'Blacktown', 'Seven Hills', 'Penrith',
  'Merrylands', 'Guildford', 'Girraween', 'Doonside', 'Warwick Farm',
];

export const regions = [
  { name: 'Western Sydney', count: 11 },
  { name: 'Hills District', count: 8 },
  { name: 'Northern Sydney', count: 6 },
  { name: 'Inner West', count: 5 },
  { name: 'South Sydney', count: 5 },
  { name: 'Eastern Suburbs', count: 1 },
  { name: 'Northern Beaches', count: 1 },
];

export const faqs = [
  { q: 'Do you offer emergency glass repairs?', a: 'Yes. We take emergency call-outs 24/7 for homes and businesses, with same-day response to make broken glass safe and get it repaired.' },
  { q: 'How much will my job cost?', a: 'It depends on the glass type, size and access. Send us a few photos and measurements, or call us, and we will give you a free, no-obligation quote.' },
  { q: 'Do you work on commercial properties?', a: 'Yes. We work with property managers, offices, shops and strata, including partitions, shopfronts, lift mirrors and emergency make-safe.' },
  { q: 'Which areas do you cover?', a: `We service ${38} suburbs across Sydney from our base in Seven Hills, including Parramatta, the Hills District, Northern Sydney and the Inner West.` },
  { q: 'Do you offer discounts for seniors?', a: 'Yes, we offer seniors discounts. Mention it when you request a quote and we will apply it.' },
];

export const clients = [
  { name: 'CBRE', logo: '/clients/cbre.png', h: 'h-7 sm:h-9' },
  { name: 'JLL', logo: '/clients/jll.png', h: 'h-9 sm:h-12' },
  { name: 'CM3', logo: '/clients/cm3.svg', h: 'h-10 sm:h-14' },
];

// Show the holiday ribbon at the top of the page (set to false after the holidays).
export const holiday = {
  enabled: true,
  message: 'Merry Christmas & Happy New Year from the Trident team!',
  note: 'Emergency repairs still available 24/7 over the holidays.',
};

export const quickLinks = [
  { label: 'About us', href: '/#why-us' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Consultation', href: '/consultation' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact us', href: '/#quote' },
  { label: 'Privacy Policy', href: `${site.url}/privacy-policy` },
];

// Current job openings. Leave empty to show the expression-of-interest form only.
export type Job = { title: string; type: string; location: string; summary: string; points: string[] };
export const jobs: Job[] = [];

export type Location = { slug: string; name: string; city: 'Sydney' | 'Perth'; region: string; lat: number; lng: number };

// Service locations shown on the map. Each one has its own page at /<slug> —
// slugs match the current tridentglassservices.com.au suburb pages so existing links and rankings carry over.
export const hq = { name: 'Trident Glass HQ — Seven Hills', lat: -33.779, lng: 150.948 };
export const locations: Location[] = [
  { slug: 'parramatta-nsw', name: 'Parramatta', city: 'Sydney', region: 'Western Sydney', lat: -33.815, lng: 151.0011 },
  { slug: 'westmead-nsw', name: 'Westmead', city: 'Sydney', region: 'Western Sydney', lat: -33.8076, lng: 150.9877 },
  { slug: 'blacktown-nsw', name: 'Blacktown', city: 'Sydney', region: 'Western Sydney', lat: -33.771, lng: 150.9057 },
  { slug: 'seven-hills-nsw', name: 'Seven Hills', city: 'Sydney', region: 'Western Sydney', lat: -33.774, lng: 150.936 },
  { slug: 'doonside-nsw', name: 'Doonside', city: 'Sydney', region: 'Western Sydney', lat: -33.765, lng: 150.869 },
  { slug: 'girraween-nsw', name: 'Girraween', city: 'Sydney', region: 'Western Sydney', lat: -33.8, lng: 150.948 },
  { slug: 'glass-repair-services-guilford-nsw', name: 'Guildford', city: 'Sydney', region: 'Western Sydney', lat: -33.853, lng: 150.987 },
  { slug: 'merrylands-nsw', name: 'Merrylands', city: 'Sydney', region: 'Western Sydney', lat: -33.836, lng: 150.992 },
  { slug: 'penrith-nsw', name: 'Penrith', city: 'Sydney', region: 'Western Sydney', lat: -33.751, lng: 150.6942 },
  { slug: 'auburn-nsw', name: 'Auburn', city: 'Sydney', region: 'Western Sydney', lat: -33.849, lng: 151.033 },
  { slug: 'installation-services-liverpool-nsw', name: 'Liverpool', city: 'Sydney', region: 'South West Sydney', lat: -33.92, lng: 150.923 },
  { slug: 'warwick', name: 'Warwick Farm', city: 'Sydney', region: 'South West Sydney', lat: -33.913, lng: 150.935 },
  { slug: 'campbelltown-nsw', name: 'Campbelltown', city: 'Sydney', region: 'South West Sydney', lat: -34.065, lng: 150.814 },
  { slug: 'castle-hills-nsw', name: 'Castle Hill', city: 'Sydney', region: 'Hills District', lat: -33.731, lng: 151.004 },
  { slug: 'baulkham-hills-nsw', name: 'Baulkham Hills', city: 'Sydney', region: 'Hills District', lat: -33.76, lng: 150.993 },
  { slug: 'bella-vista-nsw', name: 'Bella Vista', city: 'Sydney', region: 'Hills District', lat: -33.741, lng: 150.954 },
  { slug: 'norwest-nsw', name: 'Norwest', city: 'Sydney', region: 'Hills District', lat: -33.733, lng: 150.962 },
  { slug: 'kellyville-nsw', name: 'Kellyville', city: 'Sydney', region: 'Hills District', lat: -33.71, lng: 150.959 },
  { slug: 'rouse-hill-nsw', name: 'Rouse Hill', city: 'Sydney', region: 'Hills District', lat: -33.682, lng: 150.915 },
  { slug: 'the-ponds-nsw', name: 'The Ponds', city: 'Sydney', region: 'Hills District', lat: -33.703, lng: 150.907 },
  { slug: 'chatswood-nsw', name: 'Chatswood', city: 'Sydney', region: 'Northern Sydney', lat: -33.797, lng: 151.183 },
  { slug: 'st-ives-nsw', name: 'St Ives', city: 'Sydney', region: 'Northern Sydney', lat: -33.73, lng: 151.158 },
  { slug: 'mosman-nsw', name: 'Mosman', city: 'Sydney', region: 'Northern Sydney', lat: -33.829, lng: 151.244 },
  { slug: 'epping-nsw', name: 'Epping', city: 'Sydney', region: 'Northern Sydney', lat: -33.7728, lng: 151.082 },
  { slug: 'hornsby-nsw', name: 'Hornsby', city: 'Sydney', region: 'Northern Sydney', lat: -33.703, lng: 151.099 },
  { slug: 'concord-nsw', name: 'Concord', city: 'Sydney', region: 'Inner West', lat: -33.847, lng: 151.104 },
  { slug: 'lidcombe-nsw', name: 'Lidcombe', city: 'Sydney', region: 'Inner West', lat: -33.8644, lng: 151.0447 },
  { slug: 'ashfield-nsw', name: 'Ashfield', city: 'Sydney', region: 'Inner West', lat: -33.888, lng: 151.125 },
  { slug: 'mortlake-nsw', name: 'Mortlake', city: 'Sydney', region: 'Inner West', lat: -33.843, lng: 151.107 },
  { slug: 'surry-hills-nsw', name: 'Surry Hills', city: 'Sydney', region: 'Eastern Suburbs', lat: -33.8886, lng: 151.2094 },
  { slug: 'mona-vale-nsw', name: 'Mona Vale', city: 'Sydney', region: 'Northern Beaches', lat: -33.677, lng: 151.303 },
  { slug: 'perth', name: 'Perth', city: 'Perth', region: 'Western Australia', lat: -31.9523, lng: 115.8613 },
];

export const locationHref = (slug: string) => `/${slug}`;
export const locationByName = (name: string) => locations.find((l) => l.name === name);

/** Straight-line distance in km. */
export function kmBetween(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const r = (d: number) => (d * Math.PI) / 180;
  const h = Math.sin(r(b.lat - a.lat) / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lng - a.lng) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}
