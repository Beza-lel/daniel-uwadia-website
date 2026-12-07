import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { Pagination } from '@/components/ui/Pagination';
import { BlogCategoryFilter } from '@/components/editorial/BlogCategoryFilter';
import { getPaginatedPosts, getAllPosts, getAllCategories } from '@/lib/content/posts';

interface BlogPaginatedPageProps {
  params: Promise<{ page: string }>;
}

const POSTS_PER_PAGE = 9;

export function generateStaticParams() {
  const totalPosts = getAllPosts().length;
  const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE);
  return Array.from({ length: totalPages - 1 }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: BlogPaginatedPageProps): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Blog — Page ${page}`,
    description: `Page ${page} of articles and updates from Daniel Uwadia.`,
  };
}

export default async function BlogPaginatedPage({ params }: BlogPaginatedPageProps) {
  const { page } = await params;
  const pageNum = parseInt(page, 10);

  if (isNaN(pageNum) || pageNum < 1) redirect('/blog');
  if (pageNum === 1) redirect('/blog');

  const { posts, totalPages, currentPage } = getPaginatedPosts(pageNum, POSTS_PER_PAGE);
  const categories = getAllCategories();

  if (currentPage > totalPages) redirect('/blog');

  return (
    <div className="pt-24 lg:pt-28">
      <section className="py-12 lg:py-20 bg-white dark:bg-bg-primary">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <Breadcrumbs items={[{ label: 'Blog', href: '/blog' }, { label: `Page ${pageNum}` }]} />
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

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <ArticleCard key={post.slug} post={post} />
            ))}
          </div>

          <Pagination currentPage={currentPage} totalPages={totalPages} basePath="/blog" />
        </div>
      </section>
    </div>
  );
}
