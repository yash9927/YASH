import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function SEO({
  title,
  description,
  canonical,
  ogType = 'website',
  schema
}) {
  const defaultTitle = 'Safe PSO and Bouncer Security Services | New Delhi';
  const defaultDesc =
    'Looking for security in New Delhi? Safe PSO and Bouncer Security Services offers licensed armed PSOs, ex-servicemen, bodyguards and event bouncers across Delhi NCR.';
  const siteUrl = 'https://www.safepso.co.in';

  const fullTitle = title ? `${title} | Safe PSO Security` : defaultTitle;
  const metaDescription = description || defaultDesc;
  const currentUrl = canonical ? `${siteUrl}${canonical}` : siteUrl;

  const defaultSecuritySchema = {
    '@context': 'https://schema.org',
    '@type': 'SecurityService',
    name: 'Safe PSO Bouncer Services',
    alternateName: 'Safe Security Services Delhi NCR',
    url: siteUrl,
    logo: `${siteUrl}/images/logo.png`,
    image: `${siteUrl}/images/logo.png`,
    telephone: '+919990266712',
    email: 'safeservices.delhi@gmail.com',
    priceRange: '₹1500 - ₹5000',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'New Delhi',
      addressRegion: 'Delhi NCR',
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '28.6036846',
      longitude: '77.304644'
    },
    areaServed: [
      'Delhi',
      'Gurgaon',
      'Noida',
      'Greater Noida',
      'Ghaziabad',
      'Faridabad',
      'Punjab',
      'Haryana',
      'Rajasthan'
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '951',
      bestRating: '5',
      worstRating: '1'
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday'
      ],
      opens: '00:00',
      closes: '23:59'
    }
  };

  const finalSchema = schema || defaultSecuritySchema;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={currentUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={`${siteUrl}/images/logo.png`} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={currentUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={`${siteUrl}/images/logo.png`} />

      {/* Structured Data JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(finalSchema)}
      </script>
    </Helmet>
  );
}
