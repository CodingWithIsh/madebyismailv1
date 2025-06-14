
'use client';

import React, { useRef } from 'react';
import Image from 'next/image';

// Updated to use local images from /public/Firststep/
const carouselImages = [
  { src: '/Firststep/1.jpg', alt: 'Project image 1', hint: 'project detail' },
  { src: '/Firststep/2.jpg', alt: 'Project image 2', hint: 'project feature' },
  { src: '/Firststep/3.jpg', alt: 'Project image 3', hint: 'project mockup' },
  { src: '/Firststep/4.jpg', alt: 'Project image 4', hint: 'project design' },
  { src: '/Firststep/5.jpg', alt: 'Project image 5', hint: 'project interface' },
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
    <div className="relative mb-12 rounded-md overflow-hidden shadow-sm border border-border">
      <div 
        ref={carouselRef} 
        className="carousel flex overflow-x-hidden scroll-smooth snap-x snap-mandatory"
        style={{ scrollSnapType: 'x mandatory' }} // Ensure scroll snapping behavior
      >
        {carouselImages.map((image, index) => (
          <div 
            key={index} 
            className="carousel-item w-full flex-shrink-0 snap-start"
            style={{ scrollSnapAlign: 'start' }} // Ensure each item snaps correctly
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={800} 
              height={600} 
              className="w-full h-96 object-cover" //  h-96 maintains aspect ratio with width 800
              data-ai-hint={image.hint}
              priority={index === 0}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Example sizes, adjust as needed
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
