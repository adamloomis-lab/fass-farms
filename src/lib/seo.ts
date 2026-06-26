import { company, brands, beefShares, feedCatalog } from '../data/site'

// Production target domain. Canonicals, sitemap, OG and schema all point here so
// SEO value lands on the live host the moment DNS flips from the old Duda site.
export const SITE_URL = 'https://www.fassfarms.com'

const OG_IMAGE = '/images/farm-6693.jpg'

export const abs = (path: string) => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`

// Netlify serves pages with a trailing slash; keep canonical/sitemap URLs aligned.
export const pageUrl = (path: string) =>
  abs(path === '/' ? '/' : path.endsWith('/') ? path : `${path}/`)

const postalAddress = () => {
  const a = company.address
  return {
    '@type': 'PostalAddress',
    streetAddress: a.street,
    addressLocality: a.city,
    addressRegion: a.state,
    postalCode: a.zip,
    addressCountry: 'US',
  }
}

const geo = () => ({
  '@type': 'GeoCoordinates',
  latitude: company.geo.lat,
  longitude: company.geo.lng,
})

const areaServed = [
  { '@type': 'AdministrativeArea', name: 'Southeast Nebraska' },
  { '@type': 'City', name: 'Syracuse, NE' },
  { '@type': 'City', name: 'Lincoln, NE' },
  { '@type': 'City', name: 'Omaha, NE' },
]

// Parent farm organization.
export function farmSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${SITE_URL}/#business`,
    name: company.name,
    url: SITE_URL,
    image: abs(OG_IMAGE),
    logo: abs('/images/logo-fass-farms.png'),
    email: company.email,
    description: company.shortBlurb,
    slogan: company.tagline,
    foundingDate: String(company.founded),
    founder: { '@type': 'Person', name: 'Eric & Amanda Fass' },
    address: postalAddress(),
    geo: geo(),
    areaServed,
    sameAs: [company.social.facebook, company.social.youtube],
  }
}

// Down Home Beef — sells food product to consumers.
function beefSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/down-home-beef/#beef`,
    name: 'Down Home Beef',
    parentOrganization: { '@id': `${SITE_URL}/#business` },
    url: pageUrl('/down-home-beef'),
    image: abs('/images/beef-steaks.jpg'),
    description: brands.beef.blurb,
    address: postalAddress(),
    areaServed,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Beef Shares',
      itemListElement: beefShares.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Product', name: s.name, category: 'Grass-fed, dry-aged beef' },
      })),
    },
  }
}

// A & E Feeds — ADM feed dealer.
function feedSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/feed/#feed`,
    name: 'A & E Feeds LLC',
    parentOrganization: { '@id': `${SITE_URL}/#business` },
    url: pageUrl('/feed'),
    image: abs('/images/feed-cattle.jpg'),
    description: brands.feed.blurb,
    address: postalAddress(),
    areaServed,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'ADM Feed Products',
      itemListElement: feedCatalog.map((c) => ({
        '@type': 'OfferCatalog',
        name: c.species,
        itemListElement: c.products.map((p) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Product', name: p, category: `${c.species} feed` },
        })),
      })),
    },
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: company.name,
    publisher: { '@id': `${SITE_URL}/#business` },
  }
}

function breadcrumb(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: pageUrl(it.path),
    })),
  }
}

export type PageMeta = {
  title: string
  description: string
  canonical: string
  ogImage: string
  jsonLd: object[]
}

const crumb = (name: string, path: string) =>
  breadcrumb([{ name: 'Home', path: '/' }, { name, path }])

export function getPageMeta(rawPath: string): PageMeta {
  const path = rawPath !== '/' ? rawPath.replace(/\/$/, '') : '/'
  const ogImage = abs(OG_IMAGE)

  switch (path) {
    case '/':
      return {
        title: 'Fass Farms LLC | Down Home Beef & A & E Feeds — Syracuse, NE',
        description: `${company.shortBlurb} Family-owned in Syracuse, Nebraska since ${company.founded}.`,
        canonical: pageUrl('/'),
        ogImage,
        jsonLd: [farmSchema(), websiteSchema(), beefSchema(), feedSchema()],
      }
    case '/our-story':
      return {
        title: 'Our Story | Fass Farms — A Faith & Family Nebraska Farm',
        description:
          'From five mama cows in 2013 to a faith-driven, multi-family Nebraska operation — meet the family behind Down Home Beef and A & E Feeds.',
        canonical: pageUrl('/our-story'),
        ogImage: abs('/images/farm-4842.jpg'),
        jsonLd: [farmSchema(), crumb('Our Story', '/our-story')],
      }
    case '/down-home-beef':
      return {
        title: 'Down Home Beef | Grass-Fed, Dry-Aged Nebraska Beef — Quarter, Half & Whole',
        description:
          'Source-verified, grass-fed, grain-finished, dry-aged beef by the quarter, half, or whole. Raised on our Southeast Nebraska family farm, processed locally at MK Meats. Pickup only.',
        canonical: pageUrl('/down-home-beef'),
        ogImage: abs('/images/beef-steaks.jpg'),
        jsonLd: [beefSchema(), crumb('Down Home Beef', '/down-home-beef')],
      }
    case '/feed':
      return {
        title: 'A & E Feeds | ADM Feed Dealer & Custom Livestock Nutrition — Nebraska',
        description:
          'Your local ADM feed dealer in Southeast Nebraska. Custom rations and proven nutrition for cattle, swine, poultry, sheep, goats, show animals, and equine — relationships before sales.',
        canonical: pageUrl('/feed'),
        ogImage: abs('/images/feed-cattle.jpg'),
        jsonLd: [feedSchema(), crumb('A & E Feeds', '/feed')],
      }
    case '/feed-products':
      return {
        title: 'Feed Products | A & E Feeds — ADM Cattle, Swine, Poultry & More',
        description:
          'Browse our ADM feed product catalog — beef cattle, swine, poultry, sheep & goats, show animals, and equine — plus custom rations built around your herd.',
        canonical: pageUrl('/feed-products'),
        ogImage: abs('/images/feed-materials.jpg'),
        jsonLd: [feedSchema(), crumb('Feed Products', '/feed-products')],
      }
    case '/faq':
      return {
        title: 'FAQ | Down Home Beef & A & E Feeds — Fass Farms',
        description:
          'Answers to common questions about reserving a beef share, pickup at MK Meats, freezer space, feed pricing, delivery, and our family farm.',
        canonical: pageUrl('/faq'),
        ogImage,
        jsonLd: [farmSchema(), crumb('FAQ', '/faq')],
      }
    case '/contact':
      return {
        title: 'Contact Fass Farms | Order Beef or Request Feed Pricing',
        description: `Get in touch with Fass Farms in Syracuse, NE. Order Down Home Beef, request A & E Feeds pricing, or ask a question. Email ${company.email}.`,
        canonical: pageUrl('/contact'),
        ogImage,
        jsonLd: [
          farmSchema(),
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            url: pageUrl('/contact'),
            about: { '@id': `${SITE_URL}/#business` },
          },
          crumb('Contact', '/contact'),
        ],
      }
    case '/privacy':
      return {
        title: 'Privacy Policy | Fass Farms LLC',
        description: 'How Fass Farms LLC collects, uses, and protects your information.',
        canonical: pageUrl('/privacy'),
        ogImage,
        jsonLd: [crumb('Privacy Policy', '/privacy')],
      }
    case '/terms':
      return {
        title: 'Terms of Use | Fass Farms LLC',
        description: 'The terms that govern your use of the Fass Farms LLC website.',
        canonical: pageUrl('/terms'),
        ogImage,
        jsonLd: [crumb('Terms of Use', '/terms')],
      }
    case '/accessibility':
      return {
        title: 'Accessibility Statement | Fass Farms LLC',
        description:
          'Fass Farms is committed to WCAG 2.1 AA accessibility. Learn what we do and how to share feedback.',
        canonical: pageUrl('/accessibility'),
        ogImage,
        jsonLd: [crumb('Accessibility', '/accessibility')],
      }
    default:
      return {
        title: 'Page Not Found | Fass Farms LLC',
        description:
          "Sorry, we couldn't find that page. Fass Farms is home to Down Home Beef and A & E Feeds in Syracuse, Nebraska.",
        canonical: pageUrl(path),
        ogImage,
        jsonLd: [farmSchema()],
      }
  }
}

export const ALL_ROUTES: string[] = [
  '/',
  '/our-story',
  '/down-home-beef',
  '/feed',
  '/feed-products',
  '/faq',
  '/contact',
  '/privacy',
  '/terms',
  '/accessibility',
]
