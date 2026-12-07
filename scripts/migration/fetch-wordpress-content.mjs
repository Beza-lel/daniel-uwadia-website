#!/usr/bin/env node
/**
 * WordPress Content Migration Script
 * Fetches all public content from danieluwadia.com WordPress REST API
 * and saves it as structured JSON files for the Next.js site.
 */

import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const BASE_URL = 'https://danieluwadia.com';
const API_BASE = `${BASE_URL}/wp-json/wp/v2`;
const CONTENT_DIR = join(__dirname, '../../src/content');

async function fetchAll(endpoint, params = {}) {
  const items = [];
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    const searchParams = new URLSearchParams({ ...params, per_page: '100', page: String(page) });
    const url = `${API_BASE}/${endpoint}?${searchParams}`;
    console.log(`Fetching: ${url}`);

    const res = await fetch(url);
    if (!res.ok) {
      if (res.status === 400) break;
      throw new Error(`HTTP ${res.status} for ${url}`);
    }

    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) break;

    items.push(...data);
    const totalPages = parseInt(res.headers.get('x-wp-totalpages') || '1');
    hasMore = page < totalPages;
    page++;
  }

  return items;
}

async function fetchMediaUrl(mediaId) {
  if (!mediaId || mediaId === 0) return null;
  try {
    const res = await fetch(`${API_BASE}/media/${mediaId}`);
    if (!res.ok) return null;
    const data = await res.json();
    return {
      url: data.source_url,
      alt: data.alt_text || '',
      caption: data.caption?.rendered?.replace(/<[^>]*>/g, '').trim() || '',
      width: data.media_details?.width,
      height: data.media_details?.height,
    };
  } catch {
    return null;
  }
}

function stripHtml(html) {
  return html?.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&#8217;/g, "'").replace(/&#8220;/g, '"').replace(/&#8221;/g, '"').replace(/&#8211;/g, '–').replace(/&#8212;/g, '—').replace(/&amp;/g, '&').trim() || '';
}

function saveJson(filepath, data) {
  mkdirSync(dirname(filepath), { recursive: true });
  writeFileSync(filepath, JSON.stringify(data, null, 2));
  console.log(`Saved: ${filepath}`);
}

async function main() {
  console.log('=== WordPress Content Migration ===\n');

  // Fetch categories and tags
  console.log('--- Fetching categories ---');
  const categories = await fetchAll('categories');
  const categoryMap = {};
  categories.forEach(c => { categoryMap[c.id] = { name: c.name, slug: c.slug, count: c.count }; });
  saveJson(join(CONTENT_DIR, 'categories.json'), categoryMap);

  console.log('--- Fetching tags ---');
  const tags = await fetchAll('tags');
  const tagMap = {};
  tags.forEach(t => { tagMap[t.id] = { name: t.name, slug: t.slug }; });
  saveJson(join(CONTENT_DIR, 'tags.json'), tagMap);

  // Fetch posts
  console.log('\n--- Fetching posts ---');
  const posts = await fetchAll('posts');
  console.log(`Found ${posts.length} posts`);

  const processedPosts = [];
  for (const post of posts) {
    const featuredImage = await fetchMediaUrl(post.featured_media);
    const postData = {
      id: post.id,
      date: post.date,
      modified: post.modified,
      slug: post.slug,
      title: stripHtml(post.title.rendered),
      content: post.content.rendered,
      excerpt: stripHtml(post.excerpt.rendered).replace('Read More &raquo;', '').trim(),
      featuredImage,
      categories: (post.categories || []).map(id => categoryMap[id]?.name).filter(Boolean),
      categorySlugs: (post.categories || []).map(id => categoryMap[id]?.slug).filter(Boolean),
      tags: (post.tags || []).map(id => tagMap[id]?.name).filter(Boolean),
    };
    processedPosts.push(postData);
    console.log(`  Processed: ${postData.title}`);
  }

  processedPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  saveJson(join(CONTENT_DIR, 'posts/all-posts.json'), processedPosts);

  // Save individual post files
  for (const post of processedPosts) {
    saveJson(join(CONTENT_DIR, `posts/${post.slug}.json`), post);
  }

  // Fetch pages
  console.log('\n--- Fetching pages ---');
  const pages = await fetchAll('pages');
  console.log(`Found ${pages.length} pages`);

  for (const page of pages) {
    if (page.slug === 'home-test') continue;
    const featuredImage = await fetchMediaUrl(page.featured_media);
    const pageData = {
      id: page.id,
      date: page.date,
      modified: page.modified,
      slug: page.slug,
      title: stripHtml(page.title.rendered),
      content: page.content.rendered,
      featuredImage,
    };
    saveJson(join(CONTENT_DIR, `pages/${page.slug}.json`), pageData);
    console.log(`  Processed page: ${pageData.title}`);
  }

  // Fetch all media
  console.log('\n--- Fetching media ---');
  const media = await fetchAll('media');
  console.log(`Found ${media.length} media items`);

  const mediaItems = media.map(m => ({
    id: m.id,
    title: m.title.rendered,
    url: m.source_url,
    alt: m.alt_text || '',
    caption: stripHtml(m.caption?.rendered || ''),
    width: m.media_details?.width,
    height: m.media_details?.height,
    mimeType: m.mime_type,
  }));
  saveJson(join(CONTENT_DIR, 'media.json'), mediaItems);

  // Create URL mapping
  const urlMapping = {};
  for (const post of processedPosts) {
    urlMapping[`/${post.slug}/`] = `/blog/${post.slug}`;
  }
  urlMapping['/profile/'] = '/about';
  urlMapping['/blog/'] = '/blog';
  urlMapping['/gallery/'] = '/gallery';
  urlMapping['/projects/'] = '/projects';
  urlMapping['/vision-2028/'] = '/vision-2028';
  saveJson(join(CONTENT_DIR, 'url-mapping.json'), urlMapping);

  console.log('\n=== Migration complete ===');
  console.log(`Posts: ${processedPosts.length}`);
  console.log(`Pages: ${pages.length}`);
  console.log(`Media: ${mediaItems.length}`);
  console.log(`Categories: ${Object.keys(categoryMap).length}`);
  console.log(`Tags: ${Object.keys(tagMap).length}`);
}

main().catch(err => {
  console.error('Migration failed:', err);
  process.exit(1);
});
