
'use client';

import React, { useRef } from 'react';
import Image from 'next/image';

const carouselImages = [
  { src: '/Firststep/1.jpg', alt: 'First Step Digital - Project image 1', hint: 'therapy website homepage' },
  { src: '/Firststep/2.jpg', alt: 'First Step Digital - Project image 2', hint: 'secure contact form' },
  { src: '/Firststep/3.jpg', alt: 'First Step Digital - Project image 3', hint: 'mobile responsive' },
  { src: '/Firststep/4.jpg', alt: 'First Step Digital - Project image 4', hint: 'design detail' },
  { src: '/Firststep/5.jpg', alt: 'First Step Digital - Project image 5', hint: 'user interface' },
];

export default function ProjectImageCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollPrev = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: -carouselRef.current.offsetWidth,
        behavior: 'smooth',
      });
    }
  };

  const scrollNext = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: carouselRef.current.offsetWidth,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative mb-12 overflow-hidden"> {/* Main container for carousel + buttons */}
      <div
        ref={carouselRef}
        className="carousel flex overflow-x-auto scroll-smooth snap-x snap-mandatory" // overflow-x-auto for native scroll if JS fails
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {carouselImages.map((image, index) => (
          <div
            key={index}
            className="carousel-item w-full flex-shrink-0 snap-center aspect-[4/3] relative" // Added aspect-ratio and relative, snap-center
            style={{ scrollSnapAlign: 'center' }} // Snap to center for better alignment
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill // Use fill to cover parent
              className="object-cover" // Image covers the container
              data-ai-hint={image.hint}
              priority={index === 0} // Prioritize loading the first image
              sizes="(max-width: 768px) 100vw, 800px" // Provide sizes for responsive optimization
            />
          </div>
        ))}
      </div>

      <div className="absolute inset-y-0 left-0 flex items-center justify-start pl-4 z-10">
        <button
          onClick={scrollPrev}
          className="carousel-control-prev bg-gray-800 hover:bg-gray-700 text-white rounded-full p-2 focus:outline-none opacity-75 hover:opacity-100 transition-opacity"
          aria-label="Previous image"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
          </svg>
        </button>
      </div>
      <div className="absolute inset-y-0 right-0 flex items-center justify-end pr-4 z-10">
        <button
          onClick={scrollNext}
          className="carousel-control-next bg-gray-800 hover:bg-gray-700 text-white rounded-full p-2 focus:outline-none opacity-75 hover:opacity-100 transition-opacity"
          aria-label="Next image"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
          </svg>
        </button>
      </div>
    </div>
  );
}
