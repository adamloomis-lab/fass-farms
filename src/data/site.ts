export const company = {
  name: 'Fass Farms LLC',
  legalName: 'Fass Farms LLC',
  tagline: 'Rooted in agriculture and driven by results',
  founded: 2013,
  owners: 'Amanda & Eric Fass',
  shortBlurb:
    'A faith- and family-driven Nebraska farm raising premium beef and partnering with livestock producers on feed and nutrition.',
  mission:
    "We strive to provide the best quality of care to our livestock, the environment, and its resources — while helping to feed the world, one family at a time, with a high-quality and healthy meat source.",
  scripture: {
    text: 'Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.',
    ref: 'Joshua 1:9',
  },
  email: 'aefeeds.admdealer@gmail.com',
  emailHref: 'mailto:aefeeds.admdealer@gmail.com',
  address: {
    street: '1054 S 26th Rd',
    city: 'Syracuse',
    state: 'NE',
    zip: '68446',
  },
  addressOneLine: '1054 S 26th Rd, Syracuse, NE 68446',
  geo: { lat: 40.6709, lng: -96.1856 },
  mapsDir:
    'https://www.google.com/maps/dir/?api=1&destination=1054+S+26th+Rd+Syracuse+NE+68446',
  mapsEmbed:
    'https://www.google.com/maps?q=1054+S+26th+Rd+Syracuse+NE+68446&output=embed',
  review: 'https://g.page/r/CewuUzYDpe4JEAE/review',
  social: {
    facebook: 'https://www.facebook.com/Fassfarms',
    youtube: 'https://www.youtube.com/@DownHomeBeef',
  },
} as const

// The two brands the homepage routes into.
export const brands = {
  beef: {
    key: 'beef',
    name: 'Down Home Beef',
    path: '/down-home-beef',
    logo: '/images/logo-down-home-beef.png',
    tagline: 'From Our Nebraska Farm to Your Family',
    subTagline: 'Only the Best, From Our Home to Yours.',
    blurb:
      'Source-verified, grass-fed, grain-finished, dry-aged beef — sold by the quarter, half, or whole and processed locally at MK Meats in Unadilla, NE.',
    cta: 'Shop Beef',
    hero: '/images/farm-6693.jpg',
  },
  feed: {
    key: 'feed',
    name: 'A & E Feeds',
    path: '/feed',
    logo: '/images/logo-ae-feeds.png',
    tagline: 'Feed You Can Trust, Results You Can See',
    blurb:
      'Your local ADM feed dealer — custom rations and proven nutrition for cattle, swine, poultry, sheep, goats, show animals, and equine.',
    cta: 'Explore Feed',
    hero: '/images/feed-in-hands.webp',
  },
} as const

export const beefShopUrl = 'https://app.barn2door.com/fassfarms/all'

export const beefShares = [
  {
    name: 'Quarter Beef',
    freezer: '~4 cubic feet of freezer space',
    blurb:
      'A great entry option for families — a balanced mix of steaks, roasts, and ground beef to fill the freezer.',
  },
  {
    name: 'Half Beef',
    freezer: '~8 cubic feet of freezer space',
    blurb:
      'Ideal for families who cook often and want a deep, varied supply of premium cuts on hand year-round.',
  },
  {
    name: 'Whole Beef',
    freezer: '~16 cubic feet of freezer space',
    blurb:
      'Best value per pound — the full selection of cuts for big families, sharing partners, or serious home cooks.',
  },
]

export const beefReasons = [
  {
    title: 'Quality You Can Taste',
    blurb:
      'Grassfed, grain-finished, and dry-aged for flavor and tenderness you remember long after the plate is clean. Mother Nature approved.',
  },
  {
    title: 'Authenticity You Can Trust',
    blurb:
      'Raised by multi-family Nebraska ranchers — including our partners at Argo Cattle — and source-verified back to our own pastures.',
  },
  {
    title: 'Values You Can Feel',
    blurb:
      'Built on faith, resilience, and a love for community. Every share supports a real Nebraska family doing things the right way.',
  },
]

// Amanda's signature saying — the heart of the resilience story.
export const amandaQuote = {
  text: 'God can take anything that is broken and make it great again — all you need is faith.',
  attribution: 'Amanda Fass',
}

// "No weird stuff" promise triad from the live beef page.
export const beefTriad = [
  { title: 'Trust', blurb: 'Know exactly where your beef comes from — source-verified and traceable to our pastures.' },
  { title: 'Connection', blurb: 'Every purchase supports a real Nebraska family doing things the right way.' },
  { title: 'Resilience', blurb: 'A story of faith and perseverance that flavors every single cut.' },
]

export const beefSteps = [
  { n: 1, label: 'Reserve Your Share', text: 'Choose a quarter, half, or whole and reserve online in minutes.' },
  { n: 2, label: 'Customize Your Cuts', text: 'Pick cut thickness, portion size, and packaging through MK Meats.' },
  { n: 3, label: 'Get the Call', text: "You'll receive a notification with pickup details once your order is ready." },
  { n: 4, label: 'Pick Up Local', text: 'Collect your beef directly from the locker at MK Meats in Unadilla, NE.' },
]

export const feedPromises = [
  'We will show up — rain or shine.',
  "We will treat your herd like it's our own.",
  'We will share what we know to help you grow.',
  'We will put relationships before sales.',
]

export const feedReasons = [
  {
    title: 'Custom Rations',
    blurb:
      'Programs designed around your forage, genetics, and herd goals — not a one-size-fits-all bag off the shelf.',
  },
  {
    title: 'Local & Family-Owned',
    blurb:
      "When you call us, you won't get a sales pitch. We'll listen first — to your challenges, your goals, and your resources.",
  },
  {
    title: 'Results You Can Measure',
    blurb:
      'Better gains, healthier cattle, and stronger ROI — backed by ADM’s proven product lines and local support.',
  },
]

// A & E Feeds — full ADM product catalog, grouped by species (verbatim from the live site).
export const feedCatalog: { species: string; products: string[]; note?: string }[] = [
  {
    species: 'Beef Cattle',
    products: [
      'Roughage Buster 80', 'Rough-N-Ready Creep', 'Beef Cube 20', 'Mintrate Products',
      'Beef Mineral Products', 'AMPT Minerals', 'MasterGain', "MoorMan's", 'Seasonal Minerals',
      'IGR Minerals', 'AminoGain', 'StressFighter', 'Beef-Trate', 'BovaGain', 'CitriStim®',
      'COOL-aid', 'Depteracide', 'JustiFly / ClariFly', 'Garlium', 'Safe-Guard® (Merck)',
      "MoorMan's MoorGuard Mineral", 'Endo-Fighter®', 'RumeNext®',
    ],
  },
  {
    species: 'Swine',
    products: ['Swine 700', 'Swine 75', 'Nursery Feed DEN 12/15', 'MotivAte', 'MaxLean', 'Parity Plus'],
  },
  {
    species: 'Poultry',
    products: [
      'Chicken Starter Grower (Regular)', 'Chicken Starter Grower (Medicated)', 'Meat Maker',
      'Egg Maker Complete', 'Egg Maker Balancer', 'Egg Maker Concentrate', 'Feather Maker',
      'Scratch Grains', 'Scratch Block', 'Select Layer', 'Total Flock', 'Prime',
    ],
  },
  {
    species: 'Sheep & Goats',
    products: [
      'Goat Power Complete', 'Goat Power Mineral', 'Goat Power Block', 'Goat/Beef Tub',
      'Complete Lamb', 'Lamb Creep', 'Sheep Concentrate', "MoorMan's Sheep Mineral",
      "MoorMan's ShowTec Ewe Breeder", 'Mintrate Sheep Block', 'Sheep Tub',
    ],
  },
  {
    species: 'Show Animals',
    products: ['ShowTec Beef', 'ShowTec Swine', 'ShowTec Goat', 'ShowTec Sheep', 'ShowTec Poultry'],
  },
  {
    species: 'Equine',
    products: ['Forage First Equine Nutrition', 'GroStrong®', 'Glo®', 'Patriot®'],
  },
  {
    species: 'Specialty & Wildlife',
    note: 'Wildlife and specialty nutrition programs are available on request — from deer and game to other custom needs. Get in touch and we’ll build the right program for you.',
    products: [],
  },
]

export const feedAudiences = [
  'Livestock producers', 'Hobby farmers', 'Show animal families', 'Wildlife customers',
]

export const faqs = [
  {
    group: 'Down Home Beef',
    items: [
      { q: 'What cuts of beef do you offer?', a: 'We sell beef in quarter, half, and whole shares. Each includes a variety of steaks, roasts, and ground beef.' },
      { q: 'How do I place an order?', a: "Simply reserve your share online. You'll receive a notification with pickup details once your order is ready." },
      { q: 'Where do I pick up my beef?', a: 'All orders are processed through MK Meats in Unadilla, Nebraska. Customers are responsible for pickup directly from the locker.' },
      { q: 'Do you ship beef?', a: 'Not yet — currently all orders are pickup only. We are exploring cold storage options for future shipping.' },
      { q: 'How is your beef raised?', a: 'Our cattle are grass-fed, grain-finished, and dry-aged for premium flavor and tenderness. Everything is raised locally in Southeast Nebraska.' },
      { q: 'How much freezer space do I need?', a: 'A quarter beef needs about 4 cubic feet, a half needs about 8 cubic feet, and a whole needs about 16 cubic feet.' },
      { q: 'Can I customize my order?', a: 'Yes! When you reserve, you can choose cut thickness, portion size, and packaging options through MK Meats.' },
    ],
  },
  {
    group: 'A & E Feeds',
    items: [
      { q: 'What types of feed do you provide?', a: 'We offer ADM feed products, including custom rations tailored to your herd’s needs.' },
      { q: 'How do I request pricing?', a: 'Feed pricing changes with market and freight. Contact us with details about your livestock and we’ll put together a quote.' },
      { q: 'Do you deliver feed?', a: 'Yes. We provide dependable, on-time deliveries directly to your operation.' },
      { q: 'Do you only serve Nebraska producers?', a: 'While most of our customers are in Southeast Nebraska, we can discuss service options for nearby areas.' },
      { q: 'What makes A & E Feeds different?', a: 'We’re a family-owned, faith-driven business that focuses on results, not just sales. We customize programs based on your herd’s needs.' },
    ],
  },
  {
    group: 'General',
    items: [
      { q: 'Who runs Fass Farms?', a: 'Fass Farms is family-owned and operated by Amanda and Eric Fass, along with trusted local partners.' },
      { q: 'What values guide your business?', a: 'Our farm is rooted in faith, family, and community. The business emphasizes honesty, resilience, and care for both people and animals.' },
      { q: 'How do I contact you?', a: 'Use our contact form or email us directly. We’ll respond as quickly as possible.' },
    ],
  },
]

export const storyValues = [
  { title: 'Faith', blurb: 'Everything we do is grounded in faith — it’s the foundation our family and our farm are built on.' },
  { title: 'Family', blurb: 'A multi-family operation that believes farming is a way to strengthen families and communities.' },
  { title: 'Community', blurb: 'We support local businesses like MK Meats and put relationships before sales, every time.' },
]
