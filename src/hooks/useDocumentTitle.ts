import { useEffect } from 'react';
import { SITE_URL, toAbsoluteUrl } from '@/src/lib/siteConfig';

export const DOCUMENT_TITLE_UPDATED_EVENT = 'astro-aaradhya:document-title-updated';

function upsertMeta(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
): void {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function removeCanonical(): void {
  document.querySelectorAll('link[rel="canonical"]').forEach((el) => el.remove());
}

export interface HreflangAlternate {
  hreflang: string;
  path: string;
}

export interface SeoOptions {
  lang?: 'en' | 'hi';
  ogImage?: string;
  ogType?: 'website' | 'article';
  hreflangs?: HreflangAlternate[];
  canonicalPath?: string;
  /** Defaults to 'index, follow' so normal routes reset after visiting 404. */
  robots?: string;
  /** Set false on 404 pages so invalid URLs are not self-canonicalized. */
  includeCanonical?: boolean;
}

/**
 * Dynamically synchronizes page <title>, meta description, robots directive,
 * canonical URL, valid hreflang alternate tags, OpenGraph/Twitter social cards,
 * and <html lang> for SPA routes using the centralized production SITE_URL.
 */
export function useDocumentTitle(
  title: string,
  description?: string,
  options?: SeoOptions
): void {
  const hreflangsKey = options?.hreflangs
    ? options.hreflangs.map((h) => `${h.hreflang}:${h.path}`).join('|')
    : '';
  const robots = options?.robots ?? 'index, follow';
  const includeCanonical = options?.includeCanonical ?? true;

  useEffect(() => {
    document.title = title;
    window.dispatchEvent(
      new CustomEvent<{ title: string }>(DOCUMENT_TITLE_UPDATED_EVENT, {
        detail: { title },
      })
    );

    const pathname =
      options?.canonicalPath ??
      (typeof window !== 'undefined' ? window.location.pathname : '/');
    const canonicalUrl = toAbsoluteUrl(pathname);

    const isHindi = options?.lang === 'hi' || /[\u0900-\u097F]/.test(title);
    document.documentElement.lang = isHindi ? 'hi' : 'en';

    // Always synchronize robots directive so non-404 routes reset back to index, follow
    upsertMeta('meta[name="robots"]', 'name', 'robots', robots);

    upsertMeta(
      'meta[property="og:type"]',
      'property',
      'og:type',
      options?.ogType ?? 'website'
    );
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta(
      'meta[property="og:locale"]',
      'property',
      'og:locale',
      isHindi ? 'hi_IN' : 'en_IN'
    );

    if (description) {
      upsertMeta('meta[name="description"]', 'name', 'description', description);
      upsertMeta(
        'meta[property="og:description"]',
        'property',
        'og:description',
        description
      );
      upsertMeta(
        'meta[name="twitter:description"]',
        'name',
        'twitter:description',
        description
      );
    }

    if (includeCanonical) {
      upsertCanonical(canonicalUrl);
      upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    } else {
      removeCanonical();
      upsertMeta('meta[property="og:url"]', 'property', 'og:url', `${SITE_URL}/`);
    }

    if (options?.ogImage) {
      const absoluteImg = toAbsoluteUrl(options.ogImage);
      upsertMeta('meta[property="og:image"]', 'property', 'og:image', absoluteImg);
      upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteImg);
    }

    // Remove previous hreflang links and only emit valid distinct-URL alternates
    document
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((el) => el.remove());

    if (options?.hreflangs && options.hreflangs.length > 0) {
      const seenHreflangs = new Set<string>();
      options.hreflangs.forEach((alt) => {
        if (seenHreflangs.has(alt.hreflang)) return;
        seenHreflangs.add(alt.hreflang);
        const link = document.createElement('link');
        link.setAttribute('rel', 'alternate');
        link.setAttribute('hreflang', alt.hreflang);
        link.setAttribute('href', toAbsoluteUrl(alt.path));
        link.setAttribute('data-seo-hreflang', 'true');
        document.head.appendChild(link);
      });
    }
  }, [
    title,
    description,
    options?.lang,
    options?.ogImage,
    options?.ogType,
    options?.canonicalPath,
    robots,
    includeCanonical,
    hreflangsKey,
  ]);
}
