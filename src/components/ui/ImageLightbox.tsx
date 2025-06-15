
'use client';

import React from 'react'; // Added React import
import Image from 'next/image';
import type { ComponentProps } from 'react';
import { Button } from './button';
import { X } from 'lucide-react';

interface ImageLightboxProps {
  src: string | null;
  alt: string;
  onClose: () => void;
}

export default function ImageLightbox({ src, alt, onClose }: ImageLightboxProps) {
  if (!src) return null;

  // Handle escape key to close lightbox
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black/80 z-[999] flex items-center justify-center p-4 sm:p-8"
      onClick={onClose} // Close on overlay click
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-image"
    >
      <div
        className="relative bg-transparent" // Modal content container
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on the image/modal content itself
      >
        <Image
          id="lightbox-image"
          src={src}
          alt={alt}
          width={1600} // Provide a large base width for good quality and aspect ratio
          height={1200} // Provide a large base height
          className="object-contain rounded-md max-w-[calc(100vw-4rem)] max-h-[calc(100vh-4rem)] sm:max-w-[calc(100vw-8rem)] sm:max-h-[calc(100vh-8rem)] w-auto h-auto"
          sizes="90vw" // Responsive sizing hint
        />
        <Button
          variant="ghost"
          size="icon"
          className="absolute -top-3 -right-3 md:top-1 md:right-1 text-white bg-black/60 hover:bg-black/80 rounded-full h-8 w-8 md:h-10 md:w-10 z-[1000]"
          onClick={onClose}
          aria-label="Close lightbox"
        >
          <X size={18} />
        </Button>
      </div>
    </div>
  );
}
