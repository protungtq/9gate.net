import { getCollection } from 'astro:content';
import { updateTopics } from '../lib/updateTopics';

export async function GET() {
  const { topics } = updateTopics(await getCollection('posts'));
  return Response.json(Object.fromEntries(
    topics.filter(({ legacySlug, slug }) => legacySlug !== slug)
      .map(({ legacySlug, slug }) => [legacySlug, slug]),
  ));
}
