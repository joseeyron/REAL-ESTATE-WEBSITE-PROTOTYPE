import { SITE_CONFIG } from '../data/siteConfig';

export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  jsonLd?: Record<string, unknown>[];
}

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(url: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function applyRouteSeo(config: SeoConfig): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const canonicalUrl = `${window.location.origin}${config.path}`;

  document.title = config.title;
  upsertCanonical(canonicalUrl);

  upsertMeta('meta[name="description"]', 'name', 'description', config.description);
  upsertMeta('meta[property="og:type"]', 'property', 'og:type', config.ogType ?? 'website');
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', config.title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', config.description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_CONFIG.businessName);
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', config.title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', config.description);

  // Clean previous route JSON-LD scripts
  document.head.querySelectorAll('script[data-route-ld="true"]').forEach((node) => node.remove());

  const origin = window.location.origin;

  const baseAgentSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: SITE_CONFIG.businessName,
    description:
      'Licensed real estate brokerage and advisory led by Jasper M. Robles, serving Lipa City, Batangas, Laguna, Cavite, and selected areas of Metro Manila.',
    url: origin,
    telephone: SITE_CONFIG.contact.phoneDisplay,
    email: SITE_CONFIG.contact.emailDisplay,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Unit 206, Dream 8 Plaza, San Sebastian',
      addressLocality: 'Lipa City',
      addressRegion: 'Batangas',
      addressCountry: 'PH',
    },
    areaServed: [
      { '@type': 'City', name: 'Lipa City' },
      { '@type': 'AdministrativeArea', name: 'Batangas' },
      { '@type': 'AdministrativeArea', name: 'Laguna' },
      { '@type': 'AdministrativeArea', name: 'Cavite' },
      { '@type': 'City', name: 'Metro Manila' },
    ],
  };

  const websiteSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.businessName,
    url: origin,
  };

  const graphs = [baseAgentSchema, websiteSchema, ...(config.jsonLd ?? [])];
  graphs.forEach((graph) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-route-ld', 'true');
    script.textContent = JSON.stringify(graph);
    document.head.appendChild(script);
  });
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]): Record<string, unknown> {
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://www.fortisrealtycorp.com';
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${origin}${item.path}`,
    })),
  };
}
