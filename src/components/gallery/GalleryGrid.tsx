'use client';

import { useState, useCallback } from 'react';
import Image from 'next/image';
import { Lightbox } from './Lightbox';
import type { GalleryImage } from '@/types';

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const isOpen = lightboxIndex >= 0;

  const onClose = useCallback(() => setLightboxIndex(-1), []);
  const onPrev = useCallback(() => setLightboxIndex((i) => Math.max(0, i - 1)), []);
  const onNext = useCallback(() => setLightboxIndex((i) => Math.min(images.length - 1, i + 1)), [images.length]);

  return (
    <>
      <div className="gallery-grid">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setLightboxIndex(i)}
            className="group relative w-full overflow-hidden rounded-2xl bg-bg-secondary cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            aria-label={`View: ${img.caption || img.alt}`}
          >
            <Image
              src={img.src}
              alt={img.alt || img.caption || 'Gallery image'}
              width={600}
              height={400}
              className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            {img.caption && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white text-sm font-bold line-clamp-2">{img.caption}</p>
              </div>
            )}
          </button>
        ))}
      </div>

      <Lightbox
        images={images}
        currentIndex={lightboxIndex}
        isOpen={isOpen}
        onClose={onClose}
        onPrev={onPrev}
        onNext={onNext}
      />
    </>
  );
}
