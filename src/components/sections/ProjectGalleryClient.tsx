
'use client';

import { useState } from 'react';
import Image from 'next/image';
import ImageLightbox from '@/components/ui/ImageLightbox';
import type { Project } from '@/lib/types';

// Assuming project.caseStudy.images is an array of objects like this:
type CaseStudyImage = {
  url: string;
  alt: string;
  hint?: string;
};

interface ProjectGalleryClientProps {
  images: CaseStudyImage[];
}

export default function ProjectGalleryClient({ images }: ProjectGalleryClientProps) {
  const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(null);
  const [selectedImageAlt, setSelectedImageAlt] = useState<string>('');

  const openLightbox = (url: string, alt: string) => {
    setSelectedImageUrl(url);
    setSelectedImageAlt(alt);
  };

  const closeLightbox = () => {
    setSelectedImageUrl(null);
    setSelectedImageAlt('');
  };

  if (!images || images.length === 0) {
    return null;
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {images.map((img, index) => (
          <div
            key={index}
            className="aspect-video relative rounded-md overflow-hidden shadow-sm border border-border cursor-pointer group"
            onClick={() => openLightbox(img.url, img.alt)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') openLightbox(img.url, img.alt);}}
            aria-label={`View image ${index + 1}: ${img.alt}`}
          >
            <Image
              src={img.url}
              alt={img.alt}
              fill
              className="object-cover group-hover:opacity-80 transition-opacity duration-300"
              data-ai-hint={img.hint || 'design detail'}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white lucide lucide-expand"><path d="m21 21-6-6m6 6v-4.8m0 4.8h-4.8"/><path d="M3 16.2V21m0-4.8h4.8M3 3l6 6M3 3v4.8M3 3h4.8"/><path d="M21 7.8V3m0 4.8h-4.8"/></svg>
            </div>
          </div>
        ))}
      </div>
      {selectedImageUrl && (
        <ImageLightbox
          src={selectedImageUrl}
          alt={selectedImageAlt}
          onClose={closeLightbox}
        />
      )}
    </>
  );
}
