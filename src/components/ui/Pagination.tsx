import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
}

export function Pagination({ currentPage, totalPages, basePath }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages: (number | '...')[] = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }

  const getHref = (page: number) => (page === 1 ? basePath : `${basePath}/page/${page}`);

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2 mt-12">
      {currentPage > 1 && (
        <Link
          href={getHref(currentPage - 1)}
          className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-bg-secondary transition-colors"
          aria-label="Previous page"
        >
          <ChevronLeft className="w-5 h-5" />
        </Link>
      )}
      {pages.map((page, i) =>
        page === '...' ? (
          <span key={`dots-${i}`} className="w-10 h-10 flex items-center justify-center text-text-secondary">
            ...
          </span>
        ) : (
          <Link
            key={page}
            href={getHref(page)}
            className={cn(
              'w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold transition-colors',
              page === currentPage
                ? 'bg-brand-blue text-white'
                : 'hover:bg-bg-secondary'
            )}
            aria-current={page === currentPage ? 'page' : undefined}
          >
            {page}
          </Link>
        )
      )}
      {currentPage < totalPages && (
        <Link
          href={getHref(currentPage + 1)}
          className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-bg-secondary transition-colors"
          aria-label="Next page"
        >
          <ChevronRight className="w-5 h-5" />
        </Link>
      )}
    </nav>
  );
}
