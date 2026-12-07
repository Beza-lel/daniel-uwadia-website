import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items, variant = 'default' }: { items: BreadcrumbItem[]; variant?: 'default' | 'light' }) {
  const allItems = [{ label: 'Home', href: '/' }, ...items];
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: allItems.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      ...(item.href && { item: `${siteConfig.url}${item.href}` }),
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className={cn(
          'flex items-center gap-1.5 text-sm flex-wrap',
          variant === 'light' ? 'text-white/70' : 'text-text-secondary'
        )}>
          <li>
            <Link href="/" className={variant === 'light' ? 'hover:text-white transition-colors' : 'hover:text-brand-blue transition-colors'}>Home</Link>
          </li>
          {items.map((item, i) => (
            <li key={i} className="flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5" />
              {item.href ? (
                <Link href={item.href} className={variant === 'light' ? 'hover:text-white transition-colors' : 'hover:text-brand-blue transition-colors'}>
                  {item.label}
                </Link>
              ) : (
                <span className={cn('font-bold', variant === 'light' ? 'text-white' : 'text-text-primary')}>{item.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
