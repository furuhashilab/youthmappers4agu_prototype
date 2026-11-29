// Shared queries so every page sorts and filters content the same way.
import { getCollection } from 'astro:content';

export async function getNews() {
  return (await getCollection('news', (n) => !n.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
}
export async function getActivities() {
  return (await getCollection('activities')).sort((a, b) => a.data.order - b.data.order);
}
