import React from 'react';
import { Helmet } from 'react-helmet-async';
import { siteOrigin } from '../searchPages.js';

const SEO = ({ title, description, canonical, product, noindex, type = 'website', image }) => {
  const fullTitle = `${title} | Aarya Innovtech`;
  const url = canonical;
  const manufacturer = {
    '@type': 'Organization',
    '@id': siteOrigin + '/#organization',
    name: 'Aarya Innovtech Pvt. Ltd.',
    url: siteOrigin + '/',
  };
  const entity = product ? {
    '@type': 'Product',
    '@id': url + '#product',
    url,
    name: product.title,
    description: product.summary,
    image,
    manufacturer,
    ...(product.slug === 'electronic-eco-toilet' && {
      brand: { '@type': 'Brand', name: 'Smart Buddy', alternateName: 'SmartBuddy' },
      model: 'E2T',
    }),
  } : { ...manufacturer, logo: siteOrigin + '/images/aarya-innovtech-logo-640.png' };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex" />}
      {(product || url === siteOrigin + '/') && (
        <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', ...entity }).replace(/</g, '\\u003c')}</script>
      )}
      
      <link rel="canonical" href={url} />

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
