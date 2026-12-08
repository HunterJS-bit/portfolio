/**
 * Single source of truth for site-wide constants.
 * Used by metadata, JSON-LD, sitemap, robots, RSS, and contact links.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://markobuilds.dev').replace(
  /\/$/,
  ''
);

export const site = {
  url: SITE_URL,
  name: 'Marko Miljković',
  shortName: 'Marko',
  title: 'Marko Miljković — Software Engineer',
  description:
    'Software engineer at Datadog building tools for thought. Writing about distributed systems, cloud-native architecture, frontend engineering, and developer tooling.',
  jobTitle: 'Software Engineer',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'markomiljkovic2@gmail.com',
  location: {
    country: 'RS',
    label: 'Serbia (CET)',
  },
  company: {
    name: 'Datadog',
    url: 'https://www.datadoghq.com',
  },
  socials: {
    github: 'https://github.com/HunterJS-bit',
    linkedin:
      'https://www.linkedin.com/in/%D0%BC%D0%B0%D1%80%D0%BA%D0%BE-%D0%BC%D0%B8%D1%99%D0%BA%D0%BE%D0%B2%D0%B8%D1%9B-b34ab111a/',
  },
  ogImage: '/og-image.png',
  ogImageWidth: 640,
  ogImageHeight: 640,
} as const;

export const personId = `${site.url}/#person`;
export const websiteId = `${site.url}/#website`;

/** Absolute URL helper for metadata and JSON-LD. */
export function absoluteUrl(path = '/') {
  return new URL(path, `${site.url}/`).toString();
}
