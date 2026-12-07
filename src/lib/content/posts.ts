import type { Post } from '@/types';
import allPostsData from '@/content/posts/all-posts.json';

const allPosts: Post[] = allPostsData as Post[];

export function getAllPosts(): Post[] {
  return allPosts;
}

export function getPostBySlug(slug: string): Post | undefined {
  return allPosts.find((p) => p.slug === slug);
}

export function getPostsByCategory(categorySlug: string): Post[] {
  return allPosts.filter((p) => p.categorySlugs.includes(categorySlug));
}

export function getLatestPosts(count: number = 3): Post[] {
  return allPosts.slice(0, count);
}

export function getAllCategories(): { name: string; slug: string; count: number }[] {
  const categoryCount: Record<string, { name: string; slug: string; count: number }> = {};
  for (const post of allPosts) {
    post.categories.forEach((name, i) => {
      const slug = post.categorySlugs[i];
      if (!categoryCount[slug]) {
        categoryCount[slug] = { name, slug, count: 0 };
      }
      categoryCount[slug].count++;
    });
  }
  return Object.values(categoryCount).sort((a, b) => b.count - a.count);
}

export function getRelatedPosts(currentSlug: string, count: number = 3): Post[] {
  const current = getPostBySlug(currentSlug);
  if (!current) return getLatestPosts(count);

  const related = allPosts
    .filter((p) => p.slug !== currentSlug)
    .map((p) => {
      const sharedCategories = p.categorySlugs.filter((c) =>
        current.categorySlugs.includes(c)
      ).length;
      const sharedTags = p.tags.filter((t) => current.tags.includes(t)).length;
      return { post: p, score: sharedCategories * 2 + sharedTags };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((r) => r.post);

  if (related.length < count) {
    const existing = new Set([currentSlug, ...related.map((r) => r.slug)]);
    const filler = allPosts.filter((p) => !existing.has(p.slug)).slice(0, count - related.length);
    return [...related, ...filler];
  }

  return related;
}

export function getPaginatedPosts(page: number, perPage: number = 6) {
  const start = (page - 1) * perPage;
  const posts = allPosts.slice(start, start + perPage);
  const totalPages = Math.ceil(allPosts.length / perPage);
  return { posts, totalPages, currentPage: page, totalPosts: allPosts.length };
}
