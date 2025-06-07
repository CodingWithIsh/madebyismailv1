
'use client';

import { useState, useEffect } from 'react';

// INSTRUCTIONS FOR USER:
// The component now attempts to embed the Canva animation directly via an iframe.
// If this doesn't look right (e.g., too much Canva UI),
// try to get a specific "Embed" URL from Canva's share options for your animation.

const CANVA_EMBED_URL = "https://www.canva.com/design/DAGpswrhUTw/VJDIaeeAIhLAZ4uSHvLH2Q/watch?embed"; // Added ?embed, which sometimes helps

interface LoadingScreenProps {
  duration?: number; // How long to show the loader in milliseconds before fade-out starts
}

export default function LoadingScreen({ duration = 3000 }: LoadingScreenProps) { // Increased default duration slightly for iframe loading
  const [isVisible, setIsVisible] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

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
      <div className="animation-container w-full h-full flex items-center justify-center">
        <iframe
          src={CANVA_EMBED_URL}
          className="w-full h-full border-0" // Adjust width/height as needed, or use aspect ratio classes
          allowFullScreen
          allow="autoplay"
          title="Loading Animation"
          data-ai-hint="loading canva animation"
        ></iframe>
      </div>
    </div>
  );
}
