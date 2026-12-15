import type { SeoDocumentDescriptor } from './seo';

function upsertMetaTag(
  attrName: 'name' | 'property',
  attrValue: string,
  content: string | undefined
): void {
  const existing = document.head.querySelector<HTMLMetaElement>(
    `meta[${attrName}="${attrValue}"]`
  );
  if (!content) {
    if (existing) existing.remove();
    return;
  }
  if (existing) {
    existing.setAttribute('content', content);
    return;
  }
  const meta = document.createElement('meta');
  meta.setAttribute(attrName, attrValue);
  meta.setAttribute('content', content);
  document.head.appendChild(meta);
}

function upsertLinkTag(rel: string, href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyDocumentSeo(descriptor: SeoDocumentDescriptor): void {
  if (typeof document === 'undefined') return;

  document.documentElement.lang = 'en';
  document.title = descriptor.title;

  upsertMetaTag('name', 'description', descriptor.description);
  upsertMetaTag('name', 'robots', descriptor.robots);
  upsertLinkTag('canonical', descriptor.canonicalUrl);

  upsertMetaTag('property', 'og:site_name', 'FIZAH.KNITS');
  upsertMetaTag('property', 'og:locale', 'en_US');
  upsertMetaTag('property', 'og:type', descriptor.ogType);
  upsertMetaTag('property', 'og:title', descriptor.ogTitle);
  upsertMetaTag('property', 'og:description', descriptor.ogDescription);
  upsertMetaTag('property', 'og:url', descriptor.ogUrl);
  upsertMetaTag('property', 'og:image', descriptor.ogImage);

  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', descriptor.ogTitle);
  upsertMetaTag('name', 'twitter:description', descriptor.ogDescription);
  upsertMetaTag('name', 'twitter:image', descriptor.ogImage);

  upsertMetaTag(
    'property',
    'product:price:amount',
    descriptor.ogType === 'product' ? descriptor.priceAmount : undefined
  );
  upsertMetaTag(
    'property',
    'product:price:currency',
    descriptor.ogType === 'product' ? descriptor.priceCurrency : undefined
  );
  upsertMetaTag(
    'property',
    'product:availability',
    descriptor.ogType === 'product' ? descriptor.availability : undefined
  );

  // Replace managed JSON-LD scripts cleanly
  document.head
    .querySelectorAll('script[data-fizah-seo="jsonld"]')
    .forEach((node) => node.remove());

  for (const schema of descriptor.jsonLd) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-fizah-seo', 'jsonld');
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }
}
