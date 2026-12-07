'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';

interface CategoryItem {
  name: string;
  slug: string;
  count: number;
}

export function BlogCategoryFilter({
  categories,
  activeSlug,
}: {
  categories: CategoryItem[];
  activeSlug?: string;
}) {
  return (
    <div className="flex flex-wrap gap-2 mb-10">
      <Link
        href="/blog"
        className={cn(
          'px-4 py-2 rounded-full text-sm font-bold transition-colors',
          !activeSlug
            ? 'bg-brand-blue text-white'
            : 'bg-bg-secondary text-text-secondary hover:bg-border-subtle'
        )}
      >
        All
      </Link>
      {categories.map((cat) => (
        <Link
          key={cat.slug}
          href={`/blog/category/${cat.slug}`}
          className={cn(
            'px-4 py-2 rounded-full text-sm font-bold transition-colors',
            activeSlug === cat.slug
              ? 'bg-brand-blue text-white'
              : 'bg-bg-secondary text-text-secondary hover:bg-border-subtle'
          )}
        >
          {cat.name}
          <span className="ml-1 opacity-60">({cat.count})</span>
        </Link>
      ))}
    </div>
  );
}
