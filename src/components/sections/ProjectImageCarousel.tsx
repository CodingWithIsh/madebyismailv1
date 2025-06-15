
'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Image from 'next/image';

const carouselImages = [
  { src: '/Firststep/1.jpg', alt: 'First Step Digital - Project image 1', hint: 'therapy website homepage' },
  { src: '/Firststep/2.jpg', alt: 'First Step Digital - Project image 2', hint: 'secure contact form' },
  { src: '/Firststep/3.jpg', alt: 'First Step Digital - Project image 3', hint: 'mobile responsive' },
  { src: '/Firststep/4.jpg', alt: 'First Step Digital - Project image 4', hint: 'design detail' },
  { src: '/Firststep/5.jpg', alt: 'First Step Digital - Project image 5', hint: 'user interface' },
];

const AUTOPLAY_INTERVAL = 6000; // milliseconds

export default function ProjectImageCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const advanceSlide = useCallback((direction: 'next' | 'prev') => {
    setCurrentIndex(prevIndex => {
      if (direction === 'next') {
        return (prevIndex + 1) % carouselImages.length;
      } else {
        return (prevIndex - 1 + carouselImages.length) % carouselImages.length;
      }
    });
  }, []);

  const scrollPrev = () => {
    advanceSlide('prev');
    resetAutoplayInterval();
  };

  const scrollNext = () => {
    advanceSlide('next');
    resetAutoplayInterval();
  };

  const resetAutoplayInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      advanceSlide('next');
    }, AUTOPLAY_INTERVAL);
  }, [advanceSlide]);

  useEffect(() => {
    resetAutoplayInterval();
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [resetAutoplayInterval]);

  useEffect(() => {
    if (carouselRef.current) {
      const slideWidth = carouselRef.current.offsetWidth;
      carouselRef.current.scrollTo({
        left: currentIndex * slideWidth,
        behavior: 'smooth',
      });
    }
  }, [currentIndex]);

  return (
    <div className="relative mb-12 overflow-hidden"> {/* Main container for carousel + buttons */}
      <div
        ref={carouselRef}
        className="carousel flex overflow-x-auto scroll-smooth snap-x snap-mandatory"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {carouselImages.map((image, index) => (
          <div
            key={index}
            className="carousel-item w-full flex-shrink-0 snap-center aspect-[4/3] relative" 
            style={{ scrollSnapAlign: 'center' }} 
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill 
              className="object-contain" 
              data-ai-hint={image.hint}
              priority={index === 0} 
              sizes="(max-width: 768px) 100vw, 800px" 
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
