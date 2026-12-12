import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import { fallbackActivities, fallbackProfile, fallbackWorks } from '../data/fallback';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';
const apiVersion = import.meta.env.PUBLIC_SANITY_API_VERSION || '2025-02-19';

export const isSanityConfigured = Boolean(projectId && projectId !== 'your-project-id');

export const client = isSanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: true })
  : null;

const builder = client ? createImageUrlBuilder(client) : null;

export function imageUrl(source: unknown, width = 1600) {
  if (typeof source === 'string') return source;
  if (!builder || !source) return '';
  return builder.image(source).width(width).auto('format').fit('max').url();
}

const worksQuery = `*[_type == "work"] | order(year desc, _createdAt desc) {
  _id, title, "slug": slug.current, year, medium, dimensions, excerpt,
  description, coverImage, gallery, videoUrl, audioUrl, featured
}`;

const profileQuery = `*[_type == "profile"][0] {
  name, role, statement, shortBio, portrait, email, location,
  instagram, soundcloud, cvFile { asset->{url} }
}`;

const activitiesQuery = `*[_type == "activity"] | order(year desc, _createdAt desc) {
  _id, title, year, type, venue, location, excerpt, url, featured
}`;

export async function getWorks() {
  if (!client) return fallbackWorks;
  try {
    const works = await client.fetch(worksQuery);
    return [
      ...fallbackWorks.filter((local) => !works.some((remote: { slug?: string }) => remote.slug === local.slug)),
      ...works,
    ];
  } catch {
    return fallbackWorks;
  }
}

export async function getActivities() {
  if (!client) return fallbackActivities;
  try {
    const activities = await client.fetch(activitiesQuery);
    return activities.length ? activities : fallbackActivities;
  } catch {
    return fallbackActivities;
  }
}

export async function getProfile() {
  if (!client) return fallbackProfile;
  try {
    const profile = await client.fetch(profileQuery);
    return profile ? { ...profile, nameJa: fallbackProfile.nameJa, role: fallbackProfile.role, founderBio: fallbackProfile.founderBio, email: fallbackProfile.email } : fallbackProfile;
  } catch {
    return fallbackProfile;
  }
}

export function portableTextToParagraphs(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((block: any) => block?._type === 'block')
    .map((block: any) => (block.children || []).map((child: any) => child.text || '').join(''))
    .filter(Boolean);
}
