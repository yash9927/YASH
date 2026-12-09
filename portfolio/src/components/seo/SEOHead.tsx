import { useEffect } from 'react';
import { SITE_CONFIG, getCanonicalUrl } from '../../config/site';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface SEOHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article' | 'profile';
  ogImage?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function SEOHead({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  ogImage = SITE_CONFIG.ogImage,
  breadcrumbs,
}: SEOHeadProps) {
  useEffect(() => {
    // 1. Update document title
    document.title = title;

    // 2. Helper to set or create meta tags
    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // 3. Update meta description & canonical
    setMeta('name', 'description', description);

    const canonicalUrl = getCanonicalUrl(canonicalPath);
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // 4. Update Open Graph tags
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:image', ogImage.startsWith('http') ? ogImage : `${SITE_CONFIG.domain}${ogImage}`);

    // 5. Update Twitter/X tags
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', ogImage.startsWith('http') ? ogImage : `${SITE_CONFIG.domain}${ogImage}`);

    // 6. Dynamic BreadcrumbList Schema
    const breadcrumbScriptId = 'page-breadcrumb-jsonld';
    let scriptEl = document.getElementById(breadcrumbScriptId) as HTMLScriptElement | null;

    if (breadcrumbs && breadcrumbs.length > 0) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = breadcrumbScriptId;
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }

      const breadcrumbData = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: getCanonicalUrl(crumb.path),
        })),
      };

      scriptEl.textContent = JSON.stringify(breadcrumbData);
    } else if (scriptEl) {
      scriptEl.remove();
    }

    return () => {
      // Cleanup breadcrumbs on unmount if navigating to home
      const existingScript = document.getElementById(breadcrumbScriptId);
      if (existingScript && canonicalPath !== '/') {
        existingScript.remove();
      }
    };
  }, [title, description, canonicalPath, ogType, ogImage, breadcrumbs]);

  return null;
}
