// Detail content for each /services/<slug> page.
// Source: the current tridentglassservices.com.au service pages, with copy that belonged to
// other services (pool fencing / Perth text repeated across pages) left out.
// FAQ answers are written from the facts on those pages — review before going live.

export type ServiceDetail = {
  metaTitle: string;
  metaDescription: string;
  headline: string; // H1 lead-in; the service name is highlighted after it
  typesTitle: string;
  types: { name: string; text: string }[];
  included: string[];
  specs: { label: string; value: string }[];
  faqs: { q: string; a: string }[];
  gallery?: string[];
  related: string[];
};

const quoteA = 'It depends on the size, glass type, hardware and access. We measure on site for free and give you a fixed, written quote before any work starts — no surprises.';

export const serviceDetails: Record<string, ServiceDetail> = {
  'glass-repairs-services': {
    metaTitle: 'Glass Repairs Sydney | 24/7 Emergency Glazier',
    metaDescription: '24/7 emergency glass repairs across Sydney. Broken windows, doors and shopfronts made safe and repaired fast by NSW-licensed glaziers. Free measure and quote.',
    headline: 'Fast, safe',
    typesTitle: 'Glass we repair and supply',
    types: [
      { name: 'Safety glass', text: 'Toughened and laminated glass for doors, low-level windows and high-traffic areas.' },
      { name: 'Energy-efficient glass', text: 'Low-E, double and triple glazing with argon-filled options to keep heat in or out.' },
      { name: 'Toughened glass', text: 'Heat-treated glass around five times stronger than standard glass of the same thickness.' },
      { name: 'Decorative & custom', text: 'Frosted, tinted and patterned glass cut to suit your frame and style.' },
    ],
    included: [
      '24/7 emergency call-outs with same-day response',
      'Make-safe and board-up for broken glass',
      'Doors, windows, sashes, French and bi-fold doors',
      'In-house glass processing — often fitted within 24 hours',
      'Free measure and quote',
    ],
    specs: [
      { label: 'Availability', value: '24/7, same-day response' },
      { label: 'Turnaround', value: 'Often within 24 hours' },
      { label: 'Glass', value: 'Toughened, laminated, Low-E, double glazed' },
      { label: 'Licensing', value: 'NSW-licensed glaziers · AGWA member' },
    ],
    faqs: [
      { q: 'Can a broken piece of glass be repaired?', a: 'Small chips can sometimes be polished, but cracked or broken glass is a safety risk and is normally replaced. We make the area safe first, then measure and fit new glass.' },
      { q: 'How long does a glass repair take?', a: 'We respond the same day for urgent jobs. Because we process glass in-house, many repairs are completed within 24 hours.' },
      { q: 'Will the new glass match what was there before?', a: 'Yes — we match the glass type and thickness, or recommend an upgrade such as toughened or laminated safety glass where it is required or safer.' },
      { q: 'How much does a glass repair cost?', a: quoteA },
    ],
    gallery: ['/projects/door-repair-8.jpg', '/projects/door-repair-1.jpg', '/projects/door-repair-3.jpg', '/projects/bifold-hinge.jpg'],
    related: ['glass-replacement', 'window-glazing-service', 'sliding-glass-door', 'shop-fronts'],
  },

  'glass-replacement': {
    metaTitle: 'Glass Replacement Sydney | Windows, Doors & More',
    metaDescription: 'Replace cracked, foggy or outdated glass with toughened, laminated or energy-efficient glass. Free on-site measure, upfront pricing and a written workmanship guarantee.',
    headline: 'The right glass,',
    typesTitle: 'Replacement glass options',
    types: [
      { name: 'Safety glass', text: 'Toughened and laminated glass where building rules and everyday safety call for it.' },
      { name: 'Energy-efficient glass', text: 'Low-E and double glazing that improve comfort and cut heat loss and gain.' },
      { name: 'Toughened glass', text: 'Around five times stronger than standard glass, and breaks into small, blunt pieces.' },
      { name: 'Decorative & custom', text: 'Frosted, tinted and patterned glass for privacy and style.' },
    ],
    included: [
      'Free on-site measure',
      'Upfront pricing with a fixed written quote',
      '6mm and 10mm toughened and laminated glass',
      '24-hour turnaround in most cases',
      'Written workmanship guarantee',
    ],
    specs: [
      { label: 'Standard', value: 'AS/NZS 2208:1996 safety glazing' },
      { label: 'Thickness', value: '6mm and 10mm toughened / laminated' },
      { label: 'Turnaround', value: '24 hours in most cases' },
      { label: 'Licensing', value: 'NSW licensed (Home Building Act 1989)' },
    ],
    faqs: [
      { q: 'When should glass be replaced rather than repaired?', a: 'If glass is cracked, shattered, fogged between panes or deeply scratched, replacement is the safe and lasting fix.' },
      { q: 'Can you replace glass without replacing the frame?', a: 'In most cases, yes. We measure the existing frame and cut new glass to fit, so you keep your windows and doors.' },
      { q: 'How quickly can you replace glass?', a: 'Most replacements are done within 24 hours, and we make broken glass safe the same day.' },
      { q: 'How much does glass replacement cost?', a: quoteA },
    ],
    gallery: ['/projects/window-2.jpg', '/projects/window-3.jpg', '/projects/window-1.jpg', '/projects/door-repair-2.jpg'],
    related: ['glass-repairs-services', 'window-glazing-service', 'double-glazing-services', 'glass-windows-doors'],
  },

  'sliding-glass-door': {
    metaTitle: 'Sliding Glass Door Repairs & Installation Sydney',
    metaDescription: 'Sliding glass door repairs, glass replacement and new installations across Sydney — patio, wardrobe, shower and French doors. Free measure and quote.',
    headline: 'Smooth-gliding',
    typesTitle: 'Doors we work on',
    types: [
      { name: 'Interior sliding doors', text: 'Shower, wardrobe and French-style internal glass doors.' },
      { name: 'Exterior sliding doors', text: 'Patio and balcony doors, storm doors, front doors and glass inserts.' },
      { name: 'French doors', text: 'Hinged glass doors with panels replaced or upgraded to safety glass.' },
    ],
    included: [
      'Glass panel replacement, custom cut to size',
      'Fixing stiff, sticking or noisy doors',
      'Rollers, tracks, locks and handles',
      'New sliding door installation',
      'Free measure and quote',
    ],
    specs: [
      { label: 'Glass', value: 'Toughened and laminated safety glass' },
      { label: 'Panels', value: 'Custom cut to your frame' },
      { label: 'Response', value: 'Same-day for urgent repairs' },
      { label: 'Licensing', value: 'NSW-licensed glaziers' },
    ],
    faqs: [
      { q: 'Why is my sliding door hard to open?', a: 'Worn rollers, a dirty or damaged track, or a door that has dropped out of alignment are the usual causes. We clean, adjust or replace the rollers and track so it glides again.' },
      { q: 'Can you replace just the glass?', a: 'Yes. We remove the damaged panel, cut new safety glass to size and refit it in your existing frame.' },
      { q: 'Are sliding glass doors energy efficient?', a: 'They can be. Double-glazed or Low-E glass reduces heat transfer, and good seals stop draughts.' },
      { q: 'How much does a sliding door repair cost?', a: quoteA },
    ],
    gallery: ['/projects/sliding-door-blacktown.jpg', '/projects/sliding-door-2.jpg', '/projects/sliding-door-3.jpg', '/projects/door-repair-5.jpg'],
    related: ['glass-windows-doors', 'glass-repairs-services', 'shower-screens-repairs', 'double-glazing-services'],
  },

  'shower-screens-repairs': {
    metaTitle: 'Shower Screen Repairs, Replacement & Installation Sydney',
    metaDescription: 'Frameless, semi-frameless and framed shower screens repaired, replaced and installed across Sydney. Toughened safety glass to AS/NZS 2208. Free measure.',
    headline: 'Clean, sealed',
    typesTitle: 'Shower screen styles',
    types: [
      { name: 'Frameless', text: '10mm toughened glass, hinged or sliding, for a clean and open look.' },
      { name: 'Semi-frameless', text: '6mm or 10mm glass with minimal framing — a balance of style and budget.' },
      { name: 'Framed', text: '6mm glass in a full frame — the most affordable option.' },
      { name: 'Slimline', text: 'Fine-profile framing for a modern look in tight bathrooms.' },
    ],
    included: [
      'Custom-cut screens to fit any bathroom',
      'Seal replacement and leak fixes',
      'Hinge and hardware repairs',
      'Panel replacement and frame straightening',
      'Scratch polishing and maintenance',
      'Free measure and quote',
    ],
    specs: [
      { label: 'Standard', value: 'AS/NZS 2208:1996 safety glazing' },
      { label: 'Frameless', value: '10mm toughened glass' },
      { label: 'Semi / framed', value: '6mm or 10mm toughened glass' },
      { label: 'Lifespan', value: 'Well-maintained screens last 10–15 years' },
    ],
    faqs: [
      { q: 'Can a leaking shower screen be fixed without replacing it?', a: 'Often, yes. Most leaks come from worn seals or loose hardware, which we replace without changing the glass.' },
      { q: 'Frameless or semi-frameless — which should I choose?', a: 'Frameless (10mm glass) gives the cleanest look; semi-frameless costs less and suits most bathrooms. We can show you both at the measure.' },
      { q: 'How long does a shower screen last?', a: 'With regular care, a good shower screen lasts 10–15 years. Seals and hardware may need replacing along the way.' },
      { q: 'How much does a new shower screen cost?', a: quoteA },
    ],
    gallery: ['/projects/shower-3.jpg', '/projects/shower-2.jpg', '/projects/shower-1.jpg'],
    related: ['mirrors-and-lift-mirrors', 'glass-splashbacks', 'sliding-glass-door', 'custom-glass'],
  },

  'glass-office-partitions': {
    metaTitle: 'Glass Office Partitions Sydney | Design & Install',
    metaDescription: 'Frameless, double-glazed, framed and demountable glass office partitions designed and installed across Sydney. Site inspection and fixed written quote.',
    headline: 'Light-filled',
    typesTitle: 'Partition systems',
    types: [
      { name: 'Frameless', text: '12mm toughened glass with minimal hardware for a clean, open office.' },
      { name: 'Double-glazed', text: 'Two panes for better acoustics, with the option of blinds in the cavity.' },
      { name: 'Aluminium-framed', text: 'A durable, cost-effective frame for meeting rooms and offices.' },
      { name: 'Demountable', text: 'Partitions that can be moved and reconfigured as your team changes.' },
      { name: 'Combination', text: 'Glass mixed with solid panels for privacy where it is needed.' },
    ],
    included: [
      'Site inspection and measure',
      'The same crew surveys and installs',
      'Staged work to keep your office running',
      'Frosted manifestations, printed vinyl and tint',
      'Glass doors and hardware',
      'Fixed written quote',
    ],
    specs: [
      { label: 'Standard', value: 'AS/NZS 2208 safety glazing' },
      { label: 'Frameless', value: '12mm toughened glass' },
      { label: 'Acoustics', value: 'STC-rated options available' },
      { label: 'On review', value: 'Fire-rated and curved glass' },
    ],
    faqs: [
      { q: 'Do glass partitions block noise?', a: 'Double-glazed and acoustic-rated systems reduce noise significantly. We can advise on STC ratings for meeting rooms.' },
      { q: 'Can we keep working while you install?', a: 'Yes. We can stage the work and schedule around your business hours to keep disruption low.' },
      { q: 'Can you add privacy to glass partitions?', a: 'Yes — frosted manifestations, printed vinyl, tint, or switchable glass that turns opaque at the flick of a switch.' },
      { q: 'How much do glass office partitions cost?', a: quoteA },
    ],
    gallery: ['/projects/partition-7.jpg', '/projects/partition-8.jpg', '/projects/partition-5.jpg', '/projects/partition-4.jpg', '/projects/partition-2.jpg', '/projects/partition-1.jpg'],
    related: ['switch-glass', 'shop-fronts', 'mirrors-and-lift-mirrors', 'custom-glass'],
  },

  'glass-pool-fencing': {
    metaTitle: 'Glass Pool Fencing Sydney | Frameless & Semi-Frameless',
    metaDescription: 'Compliant glass pool fencing across Sydney — frameless, semi-frameless, tinted and frosted. Design, installation, repairs and panel replacement to AS 1926.1.',
    headline: 'Safe, compliant',
    typesTitle: 'Pool fence styles',
    types: [
      { name: 'Frameless', text: 'Toughened panels on stainless spigots for an uninterrupted view of the pool.' },
      { name: 'Semi-frameless', text: 'Glass panels between slim posts — strong and cost-effective.' },
      { name: 'Tinted', text: 'Tinted glass that softens glare around the pool.' },
      { name: 'Frosted', text: 'Frosted glass for privacy around the pool area.' },
    ],
    included: [
      'Consultation and layout design',
      'Gate and hardware selection',
      'Supply and installation',
      'Repairs and replacement of non-compliant panels',
      'Maintenance and custom hardware finishes',
    ],
    specs: [
      { label: 'Standards', value: 'AS 1926.1 · AS/NZS 2208' },
      { label: 'Glass', value: '10mm or 12mm toughened' },
      { label: 'Gates', value: 'Self-closing, self-latching' },
      { label: 'Licensing', value: 'NSW-licensed glaziers' },
    ],
    faqs: [
      { q: 'Is glass pool fencing safe?', a: 'Yes. Toughened safety glass of 10mm or 12mm is very strong, and when installed to AS 1926.1 it meets pool barrier requirements.' },
      { q: 'Can you replace a single damaged panel?', a: 'Yes. We replace individual panels and upgrade non-compliant panels or hardware.' },
      { q: 'Frameless or semi-frameless?', a: 'Frameless gives the clearest view; semi-frameless uses slim posts and usually costs less.' },
      { q: 'How much does glass pool fencing cost?', a: quoteA },
    ],
    gallery: ['/projects/pool-4.jpg', '/projects/pool-1.jpg', '/projects/pool-2.jpg', '/projects/pool-3.jpg'],
    related: ['glass-balustrade-services', 'custom-glass', 'glass-repairs-services', 'glass-roof-services'],
  },

  'window-glazing-service': {
    metaTitle: 'Window Glazing Sydney | Window Glass Replacement',
    metaDescription: 'Window glazing and re-glazing across Sydney — window glass replacement, stacking windows and custom glazing for homes and businesses. Free measure and quote.',
    headline: 'Expert',
    typesTitle: 'Window glazing services',
    types: [
      { name: 'Window glass replacement', text: 'Broken, cracked or fogged panes replaced to fit your existing frame.' },
      { name: 'Glass stacking windows', text: 'Stacking and sliding window systems glazed and repaired.' },
      { name: 'Single or full replacement', text: 'One window or the whole house — measured and fitted to size.' },
      { name: 'Custom glazing', text: 'Frosted, tinted, laminated and energy-efficient glass to suit each room.' },
    ],
    included: [
      'Re-glazing of existing windows',
      'Frosted and privacy glass',
      'Safety and energy-efficient glass',
      'All window styles, residential and commercial',
      'Free measure and quote',
    ],
    specs: [
      { label: 'Glass', value: 'Toughened, laminated, Low-E, frosted' },
      { label: 'Standard', value: 'AS/NZS 2208 safety glazing' },
      { label: 'Response', value: '24/7 emergency call-outs' },
      { label: 'Licensing', value: 'NSW-licensed glaziers' },
    ],
    faqs: [
      { q: 'What is window glazing?', a: 'Glazing is fitting glass into a window frame. Re-glazing replaces the glass while keeping the existing frame.' },
      { q: 'Can new glazing be done on existing windows?', a: 'Yes, in most cases. We measure the existing frames and fit new glass, including upgrades to safety or energy-efficient glass.' },
      { q: 'What are the benefits of re-glazing?', a: 'Better safety, privacy, comfort and appearance — without the cost of replacing whole windows.' },
      { q: 'How much does window glazing cost?', a: quoteA },
    ],
    gallery: ['/projects/window-1.jpg', '/projects/window-2.jpg', '/projects/window-3.jpg', '/projects/window-6.jpg'],
    related: ['double-glazing-services', 'glass-replacement', 'glass-windows-doors', 'glass-repairs-services'],
  },

  'shop-fronts': {
    metaTitle: 'Shop Front Glass Repairs & Installation Sydney',
    metaDescription: 'Shopfront glass and entry doors repaired, replaced and installed across Sydney. Frameless, framed, sliding and bi-fold. Work scheduled around trading hours.',
    headline: 'Secure, striking',
    typesTitle: 'Shopfront options',
    types: [
      { name: 'Frameless', text: 'Maximum display area with minimal hardware.' },
      { name: 'Aluminium-framed', text: 'Durable, secure and cost-effective for most retail fronts.' },
      { name: 'Semi-frameless', text: 'A modern look with added support where needed.' },
      { name: 'Sliding & bi-fold', text: 'Open the whole front for cafés and busy stores.' },
      { name: 'Toughened & laminated', text: 'Safety and security glass for street-facing glazing.' },
      { name: 'Tinted, frosted & custom', text: 'Tint, privacy, curved, double-glazed and security options.' },
    ],
    included: [
      'Measured, cut and built in-house',
      'Priority repairs and emergency make-safe',
      'Scheduling around your trading hours',
      'Entry doors and hardware',
      'Clear pricing with no add-ons',
    ],
    specs: [
      { label: 'Glass', value: 'Toughened and laminated safety glass' },
      { label: 'Response', value: '24/7 emergency make-safe' },
      { label: 'Install', value: 'Scheduled around trading hours' },
      { label: 'Licensing', value: 'NSW-licensed glaziers' },
    ],
    faqs: [
      { q: 'What is the best glass for a shopfront?', a: 'Toughened or laminated safety glass. Laminated glass holds together when broken, adding security for street-facing windows.' },
      { q: 'Can you replace the glass without changing the frame?', a: 'Yes. If the frame is in good condition, we replace just the glass.' },
      { q: 'Can you work outside our trading hours?', a: 'Yes. We schedule installs around your trading hours, and broken shopfronts get priority.' },
      { q: 'How much does shopfront glass cost?', a: quoteA },
    ],
    gallery: ['/projects/shopfront-door.jpg', '/projects/window-7.jpg', '/projects/door-repair-9.jpg'],
    related: ['glass-office-partitions', 'glass-repairs-services', 'switch-glass', 'glass-windows-doors'],
  },

  'double-glazing-services': {
    metaTitle: 'Double Glazing Sydney | Retrofit & New Windows',
    metaDescription: 'Double glazing for quieter, more comfortable homes. Retrofit, failed IGU replacement and new windows to AS 4666:2012. Free site assessment across Sydney.',
    headline: 'Quieter, warmer',
    typesTitle: 'Build your double glazed unit',
    types: [
      { name: 'Inner pane', text: 'Tinted, toughened, laminated (VLam Hush acoustic) or Low-E glass.' },
      { name: 'Outer pane', text: 'Reflective, tinted (bronze, grey, green), toughened, laminated or Low-E.' },
      { name: 'Cavity', text: 'Air or argon gas fill for better insulation.' },
      { name: 'Custom shapes', text: 'Arched, raked-head and heritage windows, plus replacement frames.' },
    ],
    included: [
      'Retrofit double glazing into existing frames',
      'Failed (foggy) IGU replacement',
      'New double glazed windows',
      'Compliance documents',
      'Written guarantee',
      'Free site assessment',
    ],
    specs: [
      { label: 'Standards', value: 'AS 4666:2012 · AS/NZS 2208' },
      { label: 'Cavity', value: 'Air or argon' },
      { label: 'Acoustic', value: 'VLam Hush laminated option' },
      { label: 'Licensing', value: 'NSW-licensed glaziers' },
    ],
    faqs: [
      { q: 'Can double glazing be added to my existing windows?', a: 'Often, yes. Retrofitting fits a double glazed unit into suitable existing frames; otherwise we can supply new frames.' },
      { q: 'Why is my double glazing foggy?', a: 'Fogging between the panes means the unit’s seal has failed. We replace the failed IGU without replacing the whole window.' },
      { q: 'Does double glazing reduce noise?', a: 'Yes. Using an acoustic laminated pane such as VLam Hush gives a noticeable reduction in outside noise.' },
      { q: 'How much does double glazing cost?', a: quoteA },
    ],
    gallery: ['/projects/window-7.jpg', '/projects/window-6.jpg', '/projects/window-2.jpg'],
    related: ['window-glazing-service', 'glass-windows-doors', 'glass-replacement', 'sliding-glass-door'],
  },

  'glass-windows-doors': {
    metaTitle: 'Glass Windows & Doors Sydney | Repairs & Maintenance',
    metaDescription: 'Glass window and door installation, repairs and maintenance across Sydney — scratch removal, polishing, safety glass and 24/7 emergency repairs.',
    headline: 'Well-kept',
    typesTitle: 'What we do',
    types: [
      { name: 'Glass installation', text: 'New and replacement glass for windows and doors.' },
      { name: 'Emergency repairs', text: 'Urgent repair or replacement of broken glass, 24/7.' },
      { name: 'Scratch removal & polishing', text: 'Scratches polished out to restore clarity and shine.' },
      { name: 'Door glass maintenance', text: 'Hinges, handles, locks, rollers and seals kept in good order.' },
      { name: 'Safety glass', text: 'Toughened and laminated glass where safety is required.' },
      { name: 'Homes & businesses', text: 'Residential and commercial windows and doors.' },
    ],
    included: [
      'Supply and installation',
      'Deep cleaning, scratch removal and polishing',
      'Hardware repairs — hinges, handles and locks',
      '24/7 emergency call-outs, same-day response',
      'Free measure and quote',
    ],
    specs: [
      { label: 'Response', value: '24/7, same-day' },
      { label: 'Glass', value: 'Toughened, laminated, Low-E' },
      { label: 'Membership', value: `AGWA #35383` },
      { label: 'Licensing', value: 'NSW-licensed glaziers' },
    ],
    faqs: [
      { q: 'How often should I clean my glass windows and doors?', a: 'Regular cleaning every few months keeps glass clear and stops hard-water and grime build-up from etching the surface.' },
      { q: 'How do I remove hard water stains from glass?', a: 'Light marks come off with a mild cleaner and a microfiber cloth. Stubborn stains and scratches need professional polishing — we can help.' },
      { q: 'What should I do if my glass is cracked or chipped?', a: 'Avoid using the window or door, tape the crack if it is safe to do so, and call us. We make it safe the same day and replace the glass.' },
      { q: 'Do you supply new windows and doors?', a: 'Yes. We supply and install windows and doors for renovations and replacements.' },
    ],
    gallery: ['/projects/sliding-door-2.jpg', '/projects/window-3.jpg', '/projects/bifold-hinge.jpg', '/projects/door-repair-1.jpg'],
    related: ['sliding-glass-door', 'window-glazing-service', 'double-glazing-services', 'glass-repairs-services'],
  },

  'glass-balustrade-services': {
    metaTitle: 'Glass Balustrade Sydney | Frameless & Framed',
    metaDescription: 'Frameless and framed glass balustrades for balconies, stairs, decks and pools across Sydney. Measured on site and signed off to NCC and Australian Standards.',
    headline: 'Open-view',
    typesTitle: 'Balustrade systems',
    types: [
      { name: 'Frameless', text: 'Toughened panels on stainless spigots — no posts or rails. Suits pools, balconies and alfresco edges.' },
      { name: 'Framed', text: 'An aluminium or stainless frame carries the load, allowing thinner glass. Suits stairs, ramps and retrofits.' },
      { name: 'Pool balustrade', text: 'Custom-measured barriers with self-closing, self-latching gates.' },
    ],
    included: [
      'On-site measure and specification',
      'Supply, fabrication and installation in one price',
      'Panel replacement and new installs',
      'Compliance documents and sign-off before handover',
      'Written workmanship guarantee',
      'Measured and installed by our own glaziers — never subcontracted',
    ],
    specs: [
      { label: 'Glass', value: '6–15mm, set by span, height and wind load' },
      { label: 'Frameless', value: '12mm toughened (15mm on exposed sites)' },
      { label: 'Standards', value: 'AS/NZS 2208 · AS 1170.1 · NCC F4.4' },
      { label: 'Hardware', value: 'Marine-grade 316 stainless' },
    ],
    faqs: [
      { q: 'What is a glass balustrade?', a: 'A safety barrier made of toughened or laminated glass panels, used on balconies, stairs, decks and around pools.' },
      { q: 'Are glass balustrades good around pools?', a: 'Yes. Frameless glass keeps the view open, and when built to AS 1926.1 with compliant gates it works as a pool barrier.' },
      { q: 'How thick is balustrade glass?', a: 'Between 6mm and 15mm depending on span, height and wind load. Frameless panels are usually 12mm toughened.' },
      { q: 'How much does a glass balustrade cost?', a: quoteA },
    ],
    gallery: ['/projects/pool-2.jpg', '/projects/pool-3.jpg'],
    related: ['glass-pool-fencing', 'glass-roof-services', 'custom-glass', 'glass-repairs-services'],
  },

  'glass-roof-services': {
    metaTitle: 'Glass Roof & Glass Awnings Sydney',
    metaDescription: 'Glass roofs, custom glass awnings and skylight glass across Sydney — advice, design, supply, installation and replacement. Free measure and quote.',
    headline: 'Bright, sheltered',
    typesTitle: 'Glass roof options',
    types: [
      { name: 'Glass roof awning', text: 'Overhead glass cover that shelters while letting daylight through.' },
      { name: 'Custom glass awning', text: 'Made-to-order awnings in sizes and designs to suit your home or business.' },
      { name: 'Skylight glass', text: 'Supply and replacement of skylight glass panels.' },
      { name: 'Panel finishes', text: 'Toughened, laminated or frosted panels — or a combination.' },
    ],
    included: [
      'Advice and consultation',
      'Design and customisation',
      'Supply and installation',
      'Panel replacement',
      'Emergency glass repairs',
      'Free measure and quote',
    ],
    specs: [
      { label: 'Glass', value: 'Toughened, laminated, frosted' },
      { label: 'Uses', value: 'Pergolas, alfresco, entries, skylights' },
      { label: 'Response', value: '24/7 emergency repairs' },
      { label: 'Licensing', value: 'NSW-licensed glaziers' },
    ],
    faqs: [
      { q: 'What are the benefits of a glass roof?', a: 'It brings natural light into living and outdoor areas while keeping out rain, dust and debris.' },
      { q: 'Do glass roofs leak?', a: 'A correctly sealed and installed glass roof should not leak. We check seals and flashings as part of every install and repair.' },
      { q: 'Which glass is used overhead?', a: 'Overhead glass is usually laminated or toughened safety glass, chosen to suit the span and location.' },
      { q: 'How much does a glass roof cost?', a: quoteA },
    ],
    gallery: ['/projects/outdoor-kitchen-2.jpg', '/projects/outdoor-kitchen-1.jpg'],
    related: ['glass-balustrade-services', 'custom-glass', 'glass-pool-fencing', 'double-glazing-services'],
  },

  'glass-splashbacks': {
    metaTitle: 'Glass Splashbacks Sydney | Kitchen & Bathroom',
    metaDescription: 'Kitchen, bathroom, mirrored and printed glass splashbacks across Sydney. 6mm toughened glass, heat resistant to 400°C, measured and fitted with cut-outs.',
    headline: 'Easy-clean',
    typesTitle: 'Splashback styles',
    types: [
      { name: 'Kitchen splashbacks', text: 'Toughened glass for large panels and areas near cooktops, including metallic fleck.' },
      { name: 'Bathroom splashbacks', text: 'Protect bathroom and laundry walls with a seamless, wipe-clean surface.' },
      { name: 'Mirrored splashbacks', text: 'A reflective finish that makes the kitchen feel larger.' },
      { name: 'Printed splashbacks', text: 'Your own image, printed in high resolution and cut to fit.' },
      { name: 'Commercial splashbacks', text: 'For foyers, meeting rooms, medical centres and apartment buildings.' },
    ],
    included: [
      'Full measure and fitting service',
      'Cut-outs for power points and switches',
      'Custom colours and prints',
      'Replacement and maintenance',
      'Free measure and quote',
    ],
    specs: [
      { label: 'Glass', value: '6mm toughened' },
      { label: 'Heat', value: 'Resistant up to 400°C' },
      { label: 'Panel length', value: 'Up to 3m standard' },
      { label: 'Finish', value: 'Colour, metallic, mirror or print' },
    ],
    faqs: [
      { q: 'What is a glass splashback?', a: 'A toughened glass panel fixed to the wall behind a cooktop, sink or vanity to protect it from splashes, oil and food.' },
      { q: 'Can glass go behind a cooktop?', a: 'Yes. Our 6mm toughened splashback glass is heat resistant up to 400°C.' },
      { q: 'Are colours and designs available?', a: 'Yes — custom colours, metallic fleck, mirrored and fully printed designs.' },
      { q: 'How much does a glass splashback cost?', a: quoteA },
    ],
    related: ['mirrors-and-lift-mirrors', 'shower-screens-repairs', 'custom-glass', 'table-tops-repairs'],
  },

  'mirrors-and-lift-mirrors': {
    metaTitle: 'Mirrors & Lift Mirrors Sydney | Repair & Replacement',
    metaDescription: 'Bathroom, gym, commercial and lift mirrors measured, cut in-house and installed across Sydney. Mirror repairs and replacement. Free measure and quote.',
    headline: 'Made-to-measure',
    typesTitle: 'Mirrors we install',
    types: [
      { name: 'Bathroom mirrors', text: 'Frameless mirrors from wall to wall or vanity to ceiling.' },
      { name: 'Gym & pilates mirrors', text: 'Large mirror walls for gyms, studios and home workout rooms.' },
      { name: 'Commercial mirrors', text: 'Custom shapes for salons, restaurants, shops, bars, lobbies and receptions.' },
      { name: 'Lift mirrors', text: 'Mirrors for passenger lifts, fixed securely for daily use.' },
    ],
    included: [
      'Measure, supply and installation',
      'Cut and fabricated in our own workshop',
      'Mirror repair and replacement',
      'Design advice for homes and businesses',
      'Free measure and quote',
    ],
    specs: [
      { label: 'Fabrication', value: 'Cut to size in-house' },
      { label: 'Shapes', value: 'Standard and custom' },
      { label: 'Uses', value: 'Bathrooms, gyms, lifts, retail' },
      { label: 'Licensing', value: 'NSW-licensed glaziers' },
    ],
    faqs: [
      { q: 'What is a lift mirror?', a: 'A mirror panel installed inside a passenger lift. It makes the car feel larger and is fixed to suit daily use.' },
      { q: 'Can mirrors be made to fit a specific space?', a: 'Yes. We measure on site and cut every mirror to size and shape in our own workshop.' },
      { q: 'How should I clean a mirror?', a: 'Use a mild glass cleaner on a microfiber cloth and avoid spraying liquid onto the edges, which can damage the backing.' },
      { q: 'How much does a custom mirror cost?', a: quoteA },
    ],
    related: ['glass-splashbacks', 'shower-screens-repairs', 'custom-glass', 'glass-office-partitions'],
  },

  'table-tops-repairs': {
    metaTitle: 'Glass Table Tops Sydney | Repairs & Replacement',
    metaDescription: 'Glass table tops repaired, replaced and made to measure across Sydney — dining, coffee, patio, office and conference tables with polished edge finishes.',
    headline: 'Made-to-measure',
    typesTitle: 'Table tops we make',
    types: [
      { name: 'Dining & coffee tables', text: 'Glass tops for dining tables and low coffee tables.' },
      { name: 'Patio tables', text: 'Glass tops for outdoor tables.' },
      { name: 'Office & conference', text: 'Desk tops and meeting tables for workplaces.' },
      { name: 'Furniture protection', text: 'Glass tops to protect timber, metal and other furniture bases.' },
    ],
    included: [
      'Repair and replacement of damaged tops',
      'Matched to your existing glass type and size',
      'Custom shapes and glass types',
      'Design and texture engraving',
      'Free quote for custom projects',
    ],
    specs: [
      { label: 'Edges', value: 'Bevelled, flat polished, ogee, pencil' },
      { label: 'Shapes', value: 'Any size or shape' },
      { label: 'Frames', value: 'Metal and timber bases' },
      { label: 'Extras', value: 'Engraving and textures' },
    ],
    faqs: [
      { q: 'Can a cracked glass table top be repaired?', a: 'A cracked top is not safe to keep using, so we replace it — matched to the original size, glass type and edge.' },
      { q: 'Can chipped edges be fixed?', a: 'Small chips can sometimes be ground and re-polished. Larger damage is best fixed with a new top.' },
      { q: 'Which edge finish should I choose?', a: 'Flat or pencil polished edges suit modern tables; bevelled and ogee edges add a decorative finish.' },
      { q: 'How much does a glass table top cost?', a: quoteA },
    ],
    related: ['custom-glass', 'mirrors-and-lift-mirrors', 'glass-splashbacks', 'glass-office-partitions'],
  },

  'switch-glass': {
    metaTitle: 'Switch Glass Sydney | Smart Privacy Glass',
    metaDescription: 'Switchable smart glass that turns from clear to private at the flick of a switch — for offices, meeting rooms, homes and healthcare across Sydney.',
    headline: 'Instant-privacy',
    typesTitle: 'Switch glass options',
    types: [
      { name: 'Standard', text: 'Clear-to-opaque glass for meeting rooms, offices and bathrooms.' },
      { name: 'Coloured', text: 'Switch glass with a coloured finish to suit your interior.' },
      { name: 'Acoustic', text: 'Combines on-demand privacy with better sound control.' },
      { name: 'Curved & custom', text: 'Curved panels and custom sizes, types and styles.' },
    ],
    included: [
      'Advice and consultation',
      'Property assessment',
      'Custom design',
      'Supply and installation',
      'Free quote',
    ],
    specs: [
      { label: 'Function', value: 'Clear ↔ opaque on demand' },
      { label: 'Uses', value: 'Offices, homes, hospitals, banks' },
      { label: 'Sizes', value: 'Standard and custom' },
      { label: 'Licensing', value: 'NSW-licensed glaziers' },
    ],
    faqs: [
      { q: 'What is switch glass?', a: 'Smart glass that changes from clear to opaque when switched, giving you privacy on demand without blinds.' },
      { q: 'Where is switch glass used?', a: 'Meeting rooms, offices, bathrooms, hospitals, universities, government buildings and banks.' },
      { q: 'Can it be made to a custom size?', a: 'Yes — we supply standard and custom sizes, including curved panels.' },
      { q: 'How much does switch glass cost?', a: 'It depends on panel sizes, type and wiring. We assess your property and give you a written quote.' },
    ],
    gallery: ['/projects/partition-4.jpg', '/projects/partition-3.jpg'],
    related: ['glass-office-partitions', 'shop-fronts', 'custom-glass', 'shower-screens-repairs'],
  },

  'custom-glass': {
    metaTitle: 'Custom Glass Sydney | Cut to Size',
    metaDescription: 'Custom glass and safety glass cut to size for doors, windows, bathrooms, roofs and partitions across Sydney. Toughened, laminated, frosted and tinted.',
    headline: 'Cut-to-size',
    typesTitle: 'Custom glass types',
    types: [
      { name: 'Toughened glass', text: 'Safety-rated toughened glass cut to your size.' },
      { name: 'Laminated glass', text: 'Holds together if broken — ideal for safety and security.' },
      { name: 'Frosted glass', text: 'Privacy glass for doors, sidelights and bathrooms.' },
      { name: 'Grey tinted glass', text: 'Reduces glare and adds a modern tone.' },
      { name: 'Custom mirrors', text: 'Mirrors cut to size, plus mirror repairs.' },
    ],
    included: [
      'Design and cutting to size',
      'Doors, windows, bathrooms, roofs and partitions',
      'Shopfronts, low-level glazing and sliding mirror doors',
      'Installation and repairs',
      'Free measure and quote',
    ],
    specs: [
      { label: 'Glass', value: 'Toughened, laminated, frosted, tinted' },
      { label: 'Safety', value: 'Safety glass for high-traffic areas' },
      { label: 'Membership', value: 'AGWA #35383 · NSW Gov. supplier' },
      { label: 'Licensing', value: 'NSW-licensed glaziers' },
    ],
    faqs: [
      { q: 'Can custom glass be used for commercial projects?', a: 'Yes. We supply custom glass for shopfronts, offices, partitions and other commercial work.' },
      { q: 'When do I need safety glass?', a: 'In high-traffic areas and anywhere glass could be struck — doors, low-level windows and bathrooms. Toughened or laminated glass reduces the risk of injury.' },
      { q: 'How long does custom glass take?', a: 'It depends on the glass type and size. We confirm the timeframe with your quote.' },
      { q: 'How much does custom glass cost?', a: quoteA },
    ],
    gallery: ['/projects/partition-8.jpg', '/projects/window-6.jpg', '/projects/shower-2.jpg'],
    related: ['glass-replacement', 'mirrors-and-lift-mirrors', 'table-tops-repairs', 'glass-splashbacks'],
  },
};
