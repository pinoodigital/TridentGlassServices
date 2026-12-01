// Blog posts. Add a new post by adding an object to this list (newest first).
// NOTE: these three posts are starter drafts — review before publishing.

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // YYYY-MM-DD
  readMins: number;
  image: string;
  body: { h?: string; p?: string; list?: string[] }[];
};

export const posts: Post[] = [
  {
    slug: 'broken-window-what-to-do',
    title: 'Broken window? What to do before the glazier arrives',
    excerpt: 'A cracked or smashed pane is a safety and security risk. Here is how to keep everyone safe and protect your home until it is repaired.',
    category: 'Emergency repairs',
    date: '2026-12-01',
    readMins: 4,
    image: '/projects/door-repair-8.jpg',
    body: [
      { p: 'Broken glass is stressful, especially at night or when you have kids and pets at home. The good news is that a few simple steps will keep everyone safe until a glazier can make it secure.' },
      { h: '1. Keep people and pets away' },
      { p: 'Close off the room if you can. Glass splinters travel further than you think, so assume the floor within a couple of metres is unsafe.' },
      { h: '2. Protect yourself before you touch anything' },
      { list: ['Wear closed shoes and heavy gloves', 'Pick up large pieces first and wrap them in newspaper or cardboard', 'Vacuum small fragments rather than sweeping them into gaps', 'Never press on a cracked pane to “test” it'] },
      { h: '3. Make the opening secure' },
      { p: 'If the glass is cracked but still in place, run strong tape across it in a criss-cross pattern to stop it falling. If the pane is gone, cover the opening from the inside with plywood or heavy plastic sheeting to keep out weather and intruders.' },
      { h: '4. Take photos' },
      { p: 'Photos help with insurance claims and let your glazier see the frame, glass type and size before they arrive, so they can bring the right materials.' },
      { h: '5. Call a glazier' },
      { p: 'Our team takes emergency call-outs 24/7 across Sydney. We can make the opening safe the same day and arrange permanent replacement glass to suit your frame.' },
    ],
  },
  {
    slug: 'sliding-door-hard-to-open',
    title: 'Sliding door hard to open? Common causes and fixes',
    excerpt: 'A sticking, noisy or jumping sliding door usually has a simple cause. Here is what to check and when to call in a professional.',
    category: 'Doors',
    date: '2026-11-24',
    readMins: 5,
    image: '/projects/sliding-door-blacktown.jpg',
    body: [
      { p: 'Sliding glass doors get a lot of use, and over time they can start to drag, grind or jump off the track. Most problems come down to a handful of causes.' },
      { h: 'Dirty or damaged tracks' },
      { p: 'Grit, leaves and pet hair build up in the bottom track and stop the rollers from turning freely. Vacuum the track, then wipe it with a damp cloth. Avoid oil-based lubricants, which attract more dirt; a dry silicone spray is better.' },
      { h: 'Worn rollers' },
      { p: 'If the door is still heavy after cleaning, the rollers are often worn or flat-spotted. You may hear a grinding noise or see the door sitting low on one side. Rollers can usually be replaced without replacing the door.' },
      { h: 'Out of adjustment' },
      { p: 'Many doors have adjustment screws at the bottom of the panel. If the door rubs against the frame or does not latch properly, it may need to be raised or levelled.' },
      { h: 'When to call a glazier' },
      { list: ['The door has come off the track', 'The glass is cracked or the panel feels loose', 'The lock or handle no longer lines up', 'Cleaning and adjusting has not helped'] },
      { p: 'We repair rollers, tracks, locks and glass on sliding doors across Sydney, so your door slides smoothly and seals properly again.' },
    ],
  },
  {
    slug: 'frameless-vs-semi-frameless-shower-screens',
    title: 'Frameless vs semi-frameless shower screens: which is right for you?',
    excerpt: 'Both look great and both are built to last. The right choice depends on your bathroom, budget and how you like to clean.',
    category: 'Bathrooms',
    date: '2026-11-17',
    readMins: 4,
    image: '/projects/shower-3.jpg',
    body: [
      { p: 'Choosing a shower screen is one of the bigger decisions in a bathroom renovation. Here is a plain-English comparison of the two most popular styles.' },
      { h: 'Frameless' },
      { p: 'Frameless screens use thicker toughened glass held by minimal hinges and brackets. They give a clean, open look that makes small bathrooms feel larger.' },
      { list: ['Minimal metal, so fewer places for grime to build up', 'Modern look that suits most styles', 'Usually the higher-cost option'] },
      { h: 'Semi-frameless' },
      { p: 'Semi-frameless screens have a slim frame around the outside but no frame on the door. They balance a modern look with a lower price.' },
      { list: ['Good value with a contemporary finish', 'Frame helps with sealing in some layouts', 'Slightly more edges to clean'] },
      { h: 'Other things to consider' },
      { list: ['The size and shape of your shower space', 'Whether the walls and floor are square', 'Door swing and clearance in the bathroom', 'Glass finish: clear, frosted or tinted'] },
      { p: 'Not sure which suits your bathroom? Book a consultation and we will measure up and talk you through the options.' },
    ],
  },
];

export const formatDate = (d: string) => new Date(d + 'T00:00:00').toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' });
