import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { BlogCategoryFilter } from '@/components/editorial/BlogCategoryFilter';
import { getPostsByCategory, getAllCategories } from '@/lib/content/posts';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllCategories().map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const categories = getAllCategories();
  const category = categories.find((c) => c.slug === slug);
  return {
    title: category ? `${category.name} — Blog` : 'Category',
    description: category ? `Articles in the ${category.name} category.` : '',
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const posts = getPostsByCategory(slug);
  const categories = getAllCategories();
  const category = categories.find((c) => c.slug === slug);

  if (!category || posts.length === 0) notFound();

  return (
    <div className="pt-24 lg:pt-28">
      <section className="py-12 lg:py-20 bg-white dark:bg-bg-primary">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <Breadcrumbs
            items={[
              { label: 'Blog', href: '/blog' },
              { label: category.name },
            ]}
          />
          <div className="max-w-3xl mb-12">
            <SectionLabel className="mb-4">{category.name}</SectionLabel>
            <h1 className="text-[clamp(2rem,4vw,3rem)] font-black leading-tight mb-4">
              {category.name}
            </h1>
            <p className="text-lg text-text-secondary">
              {posts.length} article{posts.length !== 1 ? 's' : ''} in this category.
            </p>
          </div>

          <BlogCategoryFilter categories={categories} activeSlug={slug} />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <ArticleCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
