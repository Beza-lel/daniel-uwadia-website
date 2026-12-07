import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/utils';
import type { Post } from '@/types';

interface ArticleCardProps {
  post: Post;
  featured?: boolean;
}

export function ArticleCard({ post, featured }: ArticleCardProps) {
  if (featured) {
    return (
      <Link href={`/blog/${post.slug}`} className="group block">
        <article className="grid md:grid-cols-2 gap-8 items-center">
          {post.featuredImage && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-bg-secondary">
              <Image
                src={post.featuredImage.url}
                alt={post.featuredImage.alt || post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          )}
          <div>
            {post.categories[0] && (
              <span className="text-xs font-bold tracking-wider uppercase text-brand-blue mb-3 block">
                {post.categories[0]}
              </span>
            )}
            <h3 className="text-2xl lg:text-3xl font-black leading-tight mb-3 group-hover:text-brand-blue transition-colors">
              {post.title}
            </h3>
            <time className="text-sm text-text-secondary" dateTime={post.date}>
              {formatDate(post.date)}
            </time>
            {post.excerpt && (
              <p className="text-text-secondary mt-3 line-clamp-2">{post.excerpt}</p>
            )}
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <article>
        {post.featuredImage && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-bg-secondary mb-4">
            <Image
              src={post.featuredImage.url}
              alt={post.featuredImage.alt || post.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>
        )}
        {post.categories[0] && (
          <span className="text-xs font-bold tracking-wider uppercase text-brand-blue mb-2 block">
            {post.categories[0]}
          </span>
        )}
        <h3 className="text-lg font-bold leading-snug mb-2 group-hover:text-brand-blue transition-colors line-clamp-2">
          {post.title}
        </h3>
        <time className="text-sm text-text-secondary" dateTime={post.date}>
          {formatDate(post.date)}
        </time>
      </article>
    </Link>
  );
}
