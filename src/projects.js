import { getCollection } from 'astro:content';
import { site } from './site.js';

export async function getProjects() {
  const all = await getCollection('projects', ({ data }) => site.showPlaceholders || !data.placeholder);
  return all.sort((a, b) => a.data.order - b.data.order);
}
