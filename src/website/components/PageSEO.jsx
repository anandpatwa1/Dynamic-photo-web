import { useEffect } from 'react';

const BASE_URL = 'https://dynamic.photography';

/**
 * Injects and synchronizes client-side document head metadata (title, description,
 * canonical, OpenGraph, Twitter, and JSON-LD structured data) for SPA routes.
 */
export const PageSEO = ({
  title,
  description,
  path = '',
  image = '',
  type = 'website',
  schema = null,
}) => {
  useEffect(() => {
    // 1. Title
    const prevTitle = document.title;
    if (title) {
      document.title = title;
    }

    // 2. Helper to set or create meta tags
    const setMeta = (attr, key, content) => {
      if (!content) return;
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // 3. Helper to set or create link tags
    const setLink = (rel, href) => {
      if (!href) return;
      let el = document.head.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    const canonicalUrl = `${BASE_URL}${path.startsWith('/') ? path : `/${path}`}`.replace(/\/$/, path ? '' : '/');

    setMeta('name', 'description', description);
    setLink('canonical', canonicalUrl);

    // OpenGraph
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:type', type);
    if (image) {
      setMeta('property', 'og:image', image);
    }

    // Twitter
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    if (image) {
      setMeta('name', 'twitter:image', image);
      setMeta('name', 'twitter:card', 'summary_large_image');
    }

    // JSON-LD Structured Data with BreadcrumbList
    let scriptEl = null;
    const breadcrumbSchema = path && path !== '/' ? {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${BASE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: title ? title.split(/[|–—]/)[0].trim() : path.replace(/^\//, ''),
          item: canonicalUrl,
        },
      ],
    } : null;

    let finalJsonLd = null;
    if (schema && breadcrumbSchema) {
      const graphItems = schema['@graph'] ? schema['@graph'] : [schema];
      finalJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [...graphItems, breadcrumbSchema],
      };
    } else if (schema) {
      finalJsonLd = schema;
    } else if (breadcrumbSchema) {
      finalJsonLd = {
        '@context': 'https://schema.org',
        ...breadcrumbSchema,
      };
    }

    if (finalJsonLd) {
      scriptEl = document.createElement('script');
      scriptEl.type = 'application/ld+json';
      scriptEl.setAttribute('data-dynamic-seo', 'true');
      scriptEl.textContent = JSON.stringify(finalJsonLd);
      document.head.appendChild(scriptEl);
    }

    return () => {
      document.title = prevTitle;
      if (scriptEl && scriptEl.parentNode) {
        scriptEl.parentNode.removeChild(scriptEl);
      }
    };
  }, [title, description, path, image, type, schema]);

  return null;
};

