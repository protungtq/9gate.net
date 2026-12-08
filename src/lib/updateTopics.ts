import type { CollectionEntry } from 'astro:content';
import { mapPost, sortPosts, tagSlug, type TagPost } from './tags';

export function updateTopics(entries: CollectionEntry<'posts'>[]) {
  const posts = sortPosts(entries.map(({ id, data }) => mapPost(id, data)));
  const groups = new Map<string, { label: string; posts: TagPost[] }>();

  for (const post of posts) {
    for (const label of post.tags) {
      const key = label.toLowerCase().normalize();
      const group = groups.get(key) ?? { label, posts: [] };
      if (group.posts.at(-1) !== post) group.posts.push(post);
      groups.set(key, group);
    }
  }

  function uniqueSlug(base: string, used: Set<string>) {
    let slug = base;
    for (let suffix = 2; used.has(slug); suffix++) slug = `${base}-${suffix}`;
    used.add(slug);
    return slug;
  }

  const legacySlugs = new Set<string>();
  const topics = [...groups].map(([key, group]) => {
    // Keep the original format to map existing URLs, including collision suffixes.
    const base = key.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'chu-de';
    const legacySlug = uniqueSlug(base, legacySlugs);
    return { ...group, legacySlug, slug: legacySlug };
  });

  // Reserve current ASCII URLs before assigning slugs to accented topics.
  const used = new Set(topics.map(({ legacySlug }) => legacySlug).filter(slug => /^[a-z0-9-]+$/.test(slug)));
  for (const topic of topics) {
    if (!used.has(topic.legacySlug)) {
      topic.slug = uniqueSlug(tagSlug(topic.label) || 'chu-de', used);
    }
  }

  return { posts, topics };
}
