import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/content/posts';
import { formatDate, getReadingTime } from '@/lib/utils';
import { Clock, ArrowLeft } from 'lucide-react';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: 'Post Not Found' };

  return {
    title: post.title,
    description: post.excerpt || `Read ${post.title} by Daniel Uwadia.`,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: ['Daniel Uwadia'],
      ...(post.featuredImage && { images: [{ url: post.featuredImage.url }] }),
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const readingTime = getReadingTime(post.content);
  const relatedPosts = getRelatedPosts(slug, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.date,
    dateModified: post.modified || post.date,
    author: { '@type': 'Person', name: siteConfig.author.fullName, url: siteConfig.url },
    publisher: { '@type': 'Person', name: siteConfig.author.fullName },
    ...(post.featuredImage && { image: post.featuredImage.url }),
    url: `${siteConfig.url}/blog/${slug}`,
    description: post.excerpt,
  };

  return (
    <div className="pt-24 lg:pt-28">
      <JsonLd data={jsonLd} />
      <article className="py-12 lg:py-20 bg-white dark:bg-bg-primary">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <Breadcrumbs
            items={[
              { label: 'Blog', href: '/blog' },
              { label: post.title },
            ]}
          />

          <div className="max-w-[800px] mx-auto">
            {post.categories[0] && (
              <Link
                href={`/blog/category/${post.categorySlugs[0]}`}
                className="text-xs font-bold tracking-wider uppercase text-brand-blue hover:underline mb-4 inline-block"
              >
                {post.categories[0]}
              </Link>
            )}

            <h1 className="text-[clamp(1.75rem,3.5vw,3rem)] font-black leading-tight mb-6">
              {post.title}
            </h1>

            <div className="flex items-center gap-4 text-sm text-text-secondary mb-10">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span className="w-1 h-1 rounded-full bg-text-secondary" />
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {readingTime} min read
              </span>
            </div>

            {post.featuredImage && (
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-bg-secondary mb-10">
                <Image
                  src={post.featuredImage.url}
                  alt={post.featuredImage.alt || post.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 800px) 100vw, 800px"
                />
              </div>
            )}

            <div
              className="article-content text-base lg:text-lg leading-relaxed"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-10 pt-8 border-t border-border-subtle">
                {post.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-bg-secondary text-text-secondary text-xs font-bold rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-10">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-blue hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>
            </div>
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="py-20 lg:py-24 bg-bg-secondary">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
            <h2 className="text-2xl font-black mb-10">Related Articles</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.map((p) => (
                <ArticleCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
