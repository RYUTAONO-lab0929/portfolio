// Schema.org data built only from what the pages already show (fallback profile or Sanity).
const PORTRAIT = '/branding/ryuta-ono-profile.webp';

export function personJsonLd(profile: any, site: URL) {
  const sameAs = [profile.instagram, profile.soundcloud].filter(Boolean);
  const alumniOf = [
    { '@type': 'CollegeOrUniversity', name: '筑波大学 (University of Tsukuba)' },
    { '@type': 'CollegeOrUniversity', name: 'Karl-Franzens-Universität Graz' },
  ];
  return {
    '@type': 'Person',
    '@id': new URL('/#person', site).href,
    name: profile.name,
    ...(profile.nameJa ? { alternateName: profile.nameJa } : {}),
    url: new URL('/', site).href,
    image: new URL(PORTRAIT, site).href,
    jobTitle: profile.role,
    description: `${profile.founderBio.title}. ${profile.founderBio.practice}.`,
    homeLocation: { '@type': 'Country', name: profile.location || 'Japan' },
    alumniOf,
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function homeJsonLd(profile: any, site: URL) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': new URL('/#website', site).href,
        url: new URL('/', site).href,
        name: `${profile.name} / ${profile.nameJa}`,
        inLanguage: 'ja',
        publisher: { '@id': new URL('/#person', site).href },
      },
      personJsonLd(profile, site),
    ],
  };
}

export function profilePageJsonLd(profile: any, site: URL, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: new URL(path, site).href,
    name: `About ${profile.name} / ${profile.nameJa}`,
    inLanguage: 'ja',
    mainEntity: personJsonLd(profile, site),
  };
}
