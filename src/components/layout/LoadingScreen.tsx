
'use client';

import { useState, useEffect } from 'react';

// INSTRUCTIONS FOR USER:
// The component now attempts to embed the Canva animation directly via an iframe.
// The URL below is taken from your provided embed code.

const CANVA_EMBED_URL = "https://www.canva.com/design/DAGpswrhUTw/VJDIaeeAIhLAZ4uSHvLH2Q/watch?embed";

interface LoadingScreenProps {
  duration?: number; // How long to show the loader in milliseconds before fade-out starts
}

export default function LoadingScreen({ duration = 3000 }: LoadingScreenProps) {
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
          className="w-full h-full border-0" // Ensures iframe fills its container
          allowFullScreen // Equivalent to allowfullscreen="allowfullscreen"
          allow="autoplay; fullscreen" // Updated to match Canva embed capabilities + autoplay
          title="Loading Animation"
          data-ai-hint="loading canva animation"
        ></iframe>
      </div>
    </div>
  );
}
