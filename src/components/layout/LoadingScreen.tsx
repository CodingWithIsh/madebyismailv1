'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

// INSTRUCTIONS FOR USER:
// 1. Create a folder named 'animations' inside your 'public' folder.
// 2. Place your Canva animation file (e.g., 'canva-loader.gif' or 'canva-loader.mp4') in 'public/animations/'.
// 3. If using MP4:
//    a. Set IS_VIDEO to true.
//    b. Update ANIMATION_SRC to point to your .mp4 file.
//    c. Comment out the GIF-related ANIMATION_SRC and IS_VIDEO lines.
// 4. Adjust width and height for the Image/video component below to match your animation's aspect ratio and desired display size.

const ANIMATION_SRC_GIF = '/animations/canva-loader.gif';
const IS_VIDEO_DEFAULT = false;

// Example for MP4 (uncomment and adjust if you use a video)
// const ANIMATION_SRC_MP4 = '/animations/canva-loader.mp4';
// const IS_VIDEO_DEFAULT = true;
// const ANIMATION_SRC_TO_USE = IS_VIDEO_DEFAULT ? ANIMATION_SRC_MP4 : ANIMATION_SRC_GIF;


interface LoadingScreenProps {
  duration?: number; // How long to show the loader in milliseconds before fade-out starts
}

export default function LoadingScreen({ duration = 2000 }: LoadingScreenProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  const ANIMATION_SRC = ANIMATION_SRC_GIF; // Change this if using MP4 as primary
  const IS_VIDEO = IS_VIDEO_DEFAULT; // Change this if using MP4 as primary


  useEffect(() => {
    setIsMounted(true);
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  // Prevents flash of unstyled content or hydration mismatch by not rendering until mounted on client
  if (!isMounted) {
    return null;
  }

  return (
    <div 
      id="loading-screen" 
      className={`${isMounted && isVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
    >
      <div className="animation-container">
        {IS_VIDEO ? (
          <video
            src={ANIMATION_SRC}
            autoPlay
            loop
            muted
            playsInline
            width={300} // Adjust to your animation's aspect ratio & desired size
            height={300} // Adjust to your animation's aspect ratio & desired size
            data-ai-hint="loading video animation"
          >
            Your browser does not support the video tag.
          </video>
        ) : (
          <Image
            src={ANIMATION_SRC}
            alt="Loading animation..."
            width={300} // Adjust to your animation's aspect ratio & desired size
            height={300} // Adjust to your animation's aspect ratio & desired size
            priority // Good for LCP as this is shown first
            unoptimized // GIFs are often better unoptimized by next/image
            data-ai-hint="loading gif animation"
          />
        )}
      </div>
    </div>
  );
}
