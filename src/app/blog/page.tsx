import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { Pagination } from '@/components/ui/Pagination';
import { BlogCategoryFilter } from '@/components/editorial/BlogCategoryFilter';
import { getPaginatedPosts, getAllCategories } from '@/lib/content/posts';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Read the latest articles and updates from Daniel Uwadia on sustainable development, global partnerships, and leadership.',
};

export default function BlogPage() {
  const { posts, totalPages, currentPage } = getPaginatedPosts(1, 9);
  const categories = getAllCategories();

  return (
    <div className="pt-24 lg:pt-28">
      <section className="py-12 lg:py-20 bg-white dark:bg-bg-primary">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <Breadcrumbs items={[{ label: 'Blog' }]} />
          <div className="max-w-3xl mb-12">
            <SectionLabel className="mb-4">Updates</SectionLabel>
            <h1 className="text-[clamp(2rem,4vw,4rem)] font-black leading-tight mb-4">
              Blog
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              Articles, reflections, and updates from events and engagements around the world.
            </p>
          </div>

          <BlogCategoryFilter categories={categories} />

          {posts.length > 0 && (
            <>
              <div className="mb-12">
                <ArticleCard post={posts[0]} featured />
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.slice(1).map((post) => (
                  <ArticleCard key={post.slug} post={post} />
                ))}
              </div>
            </>
          )}

          <Pagination currentPage={currentPage} totalPages={totalPages} basePath="/blog" />
        </div>
      </section>
    </div>
  );
}
