// ============================================================
// JSON-LD schema builders for Italia Clean Cleaning
//
// Compose any combination of these into the `schema` prop on
// <SEOHead>, which now accepts a single object or an array.
//
// All builders share SITE_INFO so brand details stay consistent.
// Phone is intentionally omitted everywhere — public phone is
// hidden site-wide.
// ============================================================

export const SITE_INFO = {
  name: 'Italia Clean Cleaning',
  legalName: 'Italia Clean Cleaning',
  url: 'https://www.freshpluscleaning.com.au',
  logo: 'https://www.freshpluscleaning.com.au/logo.png',
  email: 'italiacleann@gmail.com',
  // No phone — hidden site-wide on purpose.
  founded: '2012',
  description:
    'Professional residential, commercial, end-of-lease, deep, carpet, ' +
    'tile & grout, pressure-washing, solar-panel and window cleaning ' +
    'across Italy. Eco-friendly, fully insured, 4.9★ rated.',
  // Public-facing brand colours
  brand: {
    primary: '#1F7A63',
    accent: '#FFC857',
  },
  address: {
    addressLocality: 'Italy',
    addressRegion: 'Italy',
    addressCountry: 'IT',
  },
  // Social handles — extend as needed
  sameAs: [
    'https://www.freshpluscleaning.com.au',
  ],
  rating: {
    ratingValue: '4.9',
    reviewCount: '1500',
    bestRating: '5',
  },
} as const;

// -- Helpers --------------------------------------------------

const abs = (path: string) =>
  path.startsWith('http') ? path : `${SITE_INFO.url}${path.startsWith('/') ? path : `/${path}`}`;

// -- Organization ---------------------------------------------

export const organization = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_INFO.url}#organization`,
  name: SITE_INFO.name,
  legalName: SITE_INFO.legalName,
  url: SITE_INFO.url,
  logo: {
    '@type': 'ImageObject',
    url: SITE_INFO.logo,
  },
  email: SITE_INFO.email,
  foundingDate: SITE_INFO.founded,
  description: SITE_INFO.description,
  areaServed: {
    '@type': 'Country',
    name: 'Italy',
  },
  sameAs: SITE_INFO.sameAs,
});

// -- WebSite (with optional sitelinks search box) -------------

export const website = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_INFO.url}#website`,
  name: SITE_INFO.name,
  url: SITE_INFO.url,
  publisher: { '@id': `${SITE_INFO.url}#organization` },
  inLanguage: 'en-AU',
  potentialAction: {
    '@type': 'SearchAction',
    target: `${SITE_INFO.url}/blog?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
});

// -- LocalBusiness --------------------------------------------

export const localBusiness = (overrides: Record<string, unknown> = {}) => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_INFO.url}#business`,
  name: SITE_INFO.name,
  url: SITE_INFO.url,
  email: SITE_INFO.email,
  description: SITE_INFO.description,
  image: SITE_INFO.logo,
  logo: SITE_INFO.logo,
  foundingDate: SITE_INFO.founded,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    addressLocality: SITE_INFO.address.addressLocality,
    addressRegion: SITE_INFO.address.addressRegion,
    addressCountry: SITE_INFO.address.addressCountry,
  },
  areaServed: {
    '@type': 'Country',
    name: 'Italy',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: SITE_INFO.rating.ratingValue,
    reviewCount: SITE_INFO.rating.reviewCount,
    bestRating: SITE_INFO.rating.bestRating,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '07:00',
      closes: '19:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '08:00',
      closes: '17:00',
    },
  ],
  sameAs: SITE_INFO.sameAs,
  ...overrides,
});

// -- WebPage --------------------------------------------------

interface WebPageOpts {
  name: string;
  url: string; // path or full URL
  description?: string;
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'FAQPage';
  breadcrumbs?: BreadcrumbItem[];
  image?: string;
}

export const webPage = ({ name, url, description, type = 'WebPage', breadcrumbs, image }: WebPageOpts) => ({
  '@context': 'https://schema.org',
  '@type': type,
  '@id': `${abs(url)}#webpage`,
  url: abs(url),
  name,
  ...(description ? { description } : {}),
  ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: abs(image) } } : {}),
  isPartOf: { '@id': `${SITE_INFO.url}#website` },
  about: { '@id': `${SITE_INFO.url}#organization` },
  inLanguage: 'en-AU',
  ...(breadcrumbs ? { breadcrumb: breadcrumbList(breadcrumbs) } : {}),
});

export const aboutPage = (opts: Omit<WebPageOpts, 'type'>) =>
  webPage({ ...opts, type: 'AboutPage' });

export const contactPage = (opts: Omit<WebPageOpts, 'type'>) =>
  webPage({ ...opts, type: 'ContactPage' });

export const collectionPage = (opts: Omit<WebPageOpts, 'type'>) =>
  webPage({ ...opts, type: 'CollectionPage' });

// -- BreadcrumbList -------------------------------------------

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export const breadcrumbList = (items: BreadcrumbItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: abs(it.url),
  })),
});

// -- Service --------------------------------------------------

interface ServiceOpts {
  name: string;
  description: string;
  url: string;
  serviceType?: string;
  image?: string;
  offers?: { price?: string; priceCurrency?: string; description?: string };
  areaServed?: string | string[];
}

export const service = ({
  name,
  description,
  url,
  serviceType,
  image,
  offers,
  areaServed = 'Italy',
}: ServiceOpts) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${abs(url)}#service`,
  name,
  serviceType: serviceType || name,
  description,
  url: abs(url),
  ...(image ? { image: abs(image) } : {}),
  provider: { '@id': `${SITE_INFO.url}#organization` },
  areaServed: Array.isArray(areaServed)
    ? areaServed.map((a) => ({ '@type': 'Place', name: a }))
    : { '@type': 'Country', name: areaServed },
  ...(offers
    ? {
        offers: {
          '@type': 'Offer',
          priceCurrency: offers.priceCurrency || 'AUD',
          ...(offers.price ? { price: offers.price } : {}),
          ...(offers.description ? { description: offers.description } : {}),
          availability: 'https://schema.org/InStock',
        },
      }
    : {}),
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: SITE_INFO.rating.ratingValue,
    reviewCount: SITE_INFO.rating.reviewCount,
    bestRating: SITE_INFO.rating.bestRating,
  },
});

// -- FAQPage --------------------------------------------------

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqPage = (items: FaqItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((q) => ({
    '@type': 'Question',
    name: q.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: q.answer,
    },
  })),
});

// -- AggregateRating (standalone) -----------------------------

export const aggregateRating = (
  ratingValue: string | number = SITE_INFO.rating.ratingValue,
  reviewCount: string | number = SITE_INFO.rating.reviewCount,
) => ({
  '@context': 'https://schema.org',
  '@type': 'AggregateRating',
  ratingValue: String(ratingValue),
  reviewCount: String(reviewCount),
  bestRating: SITE_INFO.rating.bestRating,
});

// -- Review (single) ------------------------------------------

interface ReviewOpts {
  author: string;
  reviewBody: string;
  ratingValue?: number;
  itemName: string;
  itemUrl: string;
  datePublished?: string;
}

export const review = ({
  author,
  reviewBody,
  ratingValue = 5,
  itemName,
  itemUrl,
  datePublished,
}: ReviewOpts) => ({
  '@context': 'https://schema.org',
  '@type': 'Review',
  reviewBody,
  author: { '@type': 'Person', name: author },
  ...(datePublished ? { datePublished } : {}),
  reviewRating: {
    '@type': 'Rating',
    ratingValue: String(ratingValue),
    bestRating: '5',
  },
  itemReviewed: {
    '@type': 'Service',
    name: itemName,
    url: abs(itemUrl),
  },
});

// -- Article / BlogPosting ------------------------------------

interface ArticleOpts {
  headline: string;
  description?: string;
  url: string;
  image?: string | string[];
  datePublished: string;
  dateModified?: string;
  authorName?: string;
  body?: string;
  type?: 'Article' | 'BlogPosting' | 'NewsArticle';
}

export const article = ({
  headline,
  description,
  url,
  image,
  datePublished,
  dateModified,
  authorName = SITE_INFO.name,
  body,
  type = 'Article',
}: ArticleOpts) => ({
  '@context': 'https://schema.org',
  '@type': type,
  '@id': `${abs(url)}#article`,
  headline,
  ...(description ? { description } : {}),
  url: abs(url),
  ...(image
    ? {
        image: Array.isArray(image) ? image.map(abs) : abs(image),
      }
    : {}),
  datePublished,
  dateModified: dateModified || datePublished,
  author: {
    '@type': 'Person',
    name: authorName,
    url: SITE_INFO.url,
  },
  publisher: {
    '@id': `${SITE_INFO.url}#organization`,
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': abs(url),
  },
  ...(body ? { articleBody: body } : {}),
  inLanguage: 'en-AU',
});

export const blogPosting = (opts: Omit<ArticleOpts, 'type'>) =>
  article({ ...opts, type: 'BlogPosting' });

// -- Person ---------------------------------------------------

interface PersonOpts {
  name: string;
  jobTitle?: string;
  description?: string;
  image?: string;
  sameAs?: string[];
}

export const person = ({ name, jobTitle, description, image, sameAs }: PersonOpts) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name,
  ...(jobTitle ? { jobTitle } : {}),
  ...(description ? { description } : {}),
  ...(image ? { image: abs(image) } : {}),
  worksFor: { '@id': `${SITE_INFO.url}#organization` },
  ...(sameAs ? { sameAs } : {}),
});

// -- ImageObject ----------------------------------------------

interface ImageObjectOpts {
  url: string;
  caption?: string;
  width?: number;
  height?: number;
}

export const imageObject = ({ url, caption, width, height }: ImageObjectOpts) => ({
  '@context': 'https://schema.org',
  '@type': 'ImageObject',
  url: abs(url),
  ...(caption ? { caption } : {}),
  ...(width ? { width } : {}),
  ...(height ? { height } : {}),
});

// -- ItemList (e.g. service catalog page) ---------------------

interface ItemListOpts {
  name: string;
  url: string;
  items: Array<{ name: string; url: string; description?: string }>;
}

export const itemList = ({ name, url, items }: ItemListOpts) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name,
  url: abs(url),
  numberOfItems: items.length,
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    url: abs(it.url),
    name: it.name,
    ...(it.description ? { description: it.description } : {}),
  })),
});

// -- Convenience: a service-page bundle -----------------------
//
// Returns the array Google expects on a service detail page:
// Service + FAQPage (if provided) + LocalBusiness + BreadcrumbList + WebPage.

interface ServicePageBundleOpts extends ServiceOpts {
  faqs?: FaqItem[];
  breadcrumbs: BreadcrumbItem[];
}

export const servicePageBundle = (opts: ServicePageBundleOpts) => {
  const out: object[] = [
    webPage({
      name: opts.name,
      url: opts.url,
      description: opts.description,
      breadcrumbs: opts.breadcrumbs,
      image: opts.image,
    }),
    service(opts),
    localBusiness(),
  ];
  if (opts.faqs && opts.faqs.length > 0) out.push(faqPage(opts.faqs));
  return out;
};
