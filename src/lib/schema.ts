/** JSON-LD builders. Never emit placeholder images or unconfirmed facts. */
import { business } from '../data/business';
import { areas } from '../data/areas';
import { reviews, AGGREGATE_MIN } from '../data/reviews';
import type { Faq } from '../data/faqs';
import { SITE_URL, GBP_URL, absUrl } from './config';

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const stripHtml = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

export function areaServed() {
  return areas.map((a) => ({
    '@type': 'City',
    name: `${a.name}, NC`,
    containedInPlace: { '@type': 'AdministrativeArea', name: `${a.county} County, NC` },
  }));
}

export function businessSchema(opts: { logoUrl?: string; imageUrl?: string } = {}) {
  const node: Record<string, unknown> = {
    '@type': ['HomeAndConstructionBusiness', 'GeneralContractor'],
    '@id': BUSINESS_ID,
    name: business.name,
    legalName: business.legalName,
    url: `${SITE_URL}/`,
    telephone: business.phoneE164,
    email: business.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: business.locality,
      addressRegion: business.region,
      postalCode: business.postalCode,
      addressCountry: business.country,
    },
    areaServed: areaServed(),
    sameAs: [business.facebook, business.instagram, ...(GBP_URL ? [GBP_URL] : [])],
    knowsAbout: ['Custom home building', 'Home additions', 'Home renovations', 'Garage conversions', 'Deck and porch construction'],
  };
  if (opts.logoUrl) node.logo = opts.logoUrl;
  if (opts.imageUrl) node.image = opts.imageUrl;
  if (business.hours) {
    node.openingHoursSpecification = {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: business.hours.days,
      opens: business.hours.opens,
      closes: business.hours.closes,
    };
  }
  if (reviews.length >= AGGREGATE_MIN) {
    const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
    node.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: avg.toFixed(1),
      reviewCount: reviews.length,
      bestRating: 5,
      worstRating: 1,
    };
  }
  if (reviews.length) {
    node.review = reviews.map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.name },
      datePublished: r.date,
      reviewBody: r.text,
      reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5, worstRating: 1 },
    }));
  }
  return node;
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: business.name,
    publisher: { '@id': BUSINESS_ID },
    inLanguage: 'en-US',
  };
}

export interface Crumb {
  name: string;
  href: string;
}

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absUrl(c.href),
    })),
  };
}

export function faqSchema(items: Faq[]) {
  if (!items.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: stripHtml(f.q),
      acceptedAnswer: { '@type': 'Answer', text: stripHtml(f.a.join(' ')) },
    })),
  };
}

export function serviceSchema(s: { name: string; description: string; path: string; areaNames?: string[] }) {
  return {
    '@type': 'Service',
    name: s.name,
    serviceType: s.name,
    description: s.description,
    url: absUrl(s.path),
    provider: { '@id': BUSINESS_ID },
    areaServed: s.areaNames
      ? s.areaNames.map((n) => ({ '@type': 'City', name: `${n}, NC` }))
      : areaServed(),
  };
}

export function graph(nodes: (Record<string, unknown> | null | undefined)[]) {
  return { '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) };
}
