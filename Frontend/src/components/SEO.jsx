import React from 'react';
import { Helmet } from 'react-helmet-async';
import { siteOrigin } from '../searchPages.js';

const SEO = ({ title, description, canonical, product, noindex, type = 'website', image, preloadImage }) => {
  const fullTitle = product?.appendBrand === false ? title : `${title} | Aarya Innovtech`;
  const url = canonical;
  const organization = {
    '@type': 'Organization',
    '@id': siteOrigin + '/#organization',
    name: 'Aarya Innovtech Pvt. Ltd.',
    url: siteOrigin + '/',
    logo: siteOrigin + '/images/aarya-innovtech-logo-640.png',
    brand: [
      { '@type': 'Brand', name: 'Smart Buddy' },
      { '@type': 'Brand', name: 'Smart Womaniya', alternateName: 'स्मार्ट वुमानिया' },
    ],
  };
  // These catalogue pages request a quote and publish no priced offer or customer rating/review.
  const entity = product ? {
    '@type': 'ItemPage',
    '@id': url + '#webpage',
    url,
    name: product.title,
    description: product.summary,
    image,
    publisher: organization,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteOrigin + '/' },
        { '@type': 'ListItem', position: 2, name: 'Products', item: siteOrigin + '/#products' },
        { '@type': 'ListItem', position: 3, name: product.title, item: url },
      ],
    },
  } : organization;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex" />}
      {(product || url === siteOrigin + '/') && (
        <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', ...entity }).replace(/</g, '\\u003c')}</script>
      )}
      
      <link rel="canonical" href={url} />
      {preloadImage && <link rel="preload" href={preloadImage} as="image" fetchpriority="high" />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
};

export default SEO;
