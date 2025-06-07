
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

// --- Configuration ---
// Set to true if your animation is an MP4 video, false if it's a GIF
const IS_VIDEO_DEFAULT = false; 
// Path to your GIF animation in the `public` folder
const ANIMATION_SRC_GIF = '/animations/canva-loader.gif'; 
// Path to your MP4 video animation in the `public` folder
const ANIMATION_SRC_MP4 = '/animations/canva-loader.mp4'; 
// Dimensions for your animation (adjust to your animation's aspect ratio)
const ANIMATION_WIDTH = 300;
const ANIMATION_HEIGHT = 300;
// --- End Configuration ---


interface LoadingScreenProps {
  duration?: number; // Duration in milliseconds before fade-out starts
}

export default function LoadingScreen({ duration = 2000 }: LoadingScreenProps) {
  const [showLoader, setShowLoader] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFadingOut(true);
      // Wait for fade-out animation to complete before hiding
      setTimeout(() => {
        setShowLoader(false);
      }, 500); // This should match the CSS fade-out duration
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  if (!showLoader) {
    return null;
  }

  const animationSrc = IS_VIDEO_DEFAULT ? ANIMATION_SRC_MP4 : ANIMATION_SRC_GIF;

  return (
    <div 
      id="loading-screen" 
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-background transition-opacity duration-500 ease-in-out ${isFadingOut ? 'opacity-0' : 'opacity-100'}`}
      aria-hidden={!showLoader}
      role="status"
      aria-live="polite"
    >
      <div className="animation-container">
        {IS_VIDEO_DEFAULT ? (
          <video
            src={animationSrc}
            width={ANIMATION_WIDTH}
            height={ANIMATION_HEIGHT}
            autoPlay
            loop
            muted
            playsInline
            aria-label="Loading animation"
          >
            Your browser does not support the video tag.
          </video>
        ) : (
          <Image
            src={animationSrc}
            alt="Loading animation"
            width={ANIMATION_WIDTH}
            height={ANIMATION_HEIGHT}
            unoptimized={true} // GIFs are often better unoptimized
            priority
          />
        )}
      </div>
    </div>
  );
}
