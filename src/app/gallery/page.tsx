import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import mediaData from '@/content/media.json';
import type { GalleryImage } from '@/types';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photo gallery showcasing Daniel Uwadia\'s engagements, events, and international partnerships.',
};

function getGalleryImages(): GalleryImage[] {
  const imageTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  const excludePatterns = ['logo', 'icon', 'retina', 'screenshot', 'fitness', 'elementor', 'cropped-', 'black-', 'white-'];

  return (mediaData as Array<{ url: string; alt: string; caption: string; title: string; mimeType: string }>)
    .filter((m) => {
      if (!imageTypes.includes(m.mimeType)) return false;
      const lowerUrl = m.url.toLowerCase();
      return !excludePatterns.some((p) => lowerUrl.includes(p));
    })
    .map((m) => ({
      src: m.url,
      alt: m.alt || m.caption || m.title || 'Gallery image',
      caption: m.caption || m.title || '',
    }));
}

export default function GalleryPage() {
  const images = getGalleryImages();

  return (
    <div className="pt-24 lg:pt-28">
      <section className="py-12 lg:py-20 bg-white dark:bg-bg-primary">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <Breadcrumbs items={[{ label: 'Gallery' }]} />
          <div className="max-w-3xl mb-12">
            <SectionLabel className="mb-4">Photography</SectionLabel>
            <h1 className="text-[clamp(2rem,4vw,4rem)] font-black leading-tight mb-4">
              Photo Gallery
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              Moments from events, partnerships, and engagements around the world.
            </p>
          </div>
          <GalleryGrid images={images} />
        </div>
      </section>
    </div>
  );
}
