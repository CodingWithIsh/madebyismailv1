
'use client';

import React, { useEffect, useRef } from 'react';

export default function InteractiveBackground() {
  const particlesContainerRef = useRef<HTMLDivElement>(null);
  const animationFrameIdRef = useRef<number | null>(null);
  const particleTimeoutsRef = useRef<NodeJS.Timeout[]>([]);
  const mouseMoveParticleTimeoutsRef = useRef<NodeJS.Timeout[]>([]);

  useEffect(() => {
    const particlesContainer = particlesContainerRef.current;
    if (!particlesContainer) return;

    const particleCount = 80;
    const activeParticles: HTMLDivElement[] = [];

    function resetParticle(particle: HTMLDivElement) {
      const posX = Math.random() * 100;
      const posY = Math.random() * 100;
      particle.style.left = `${posX}%`;
      particle.style.top = `${posY}%`;
      particle.style.opacity = '0';
      return { x: posX, y: posY };
    }

    function animateParticle(particle: HTMLDivElement) {
      const pos = resetParticle(particle);
      const duration = Math.random() * 10 + 10;
      const delay = Math.random() * 5;

      const timeout1 = setTimeout(() => {
        particle.style.transition = `all ${duration}s linear`;
        particle.style.opacity = (Math.random() * 0.3 + 0.1).toString();
        const moveX = pos.x + (Math.random() * 20 - 10);
        const moveY = pos.y - Math.random() * 30;
        particle.style.left = `${moveX}%`;
        particle.style.top = `${moveY}%`;

        const timeout2 = setTimeout(() => {
          if (activeParticles.includes(particle)) { // Check if particle is still active
            animateParticle(particle);
          }
        }, duration * 1000);
        particleTimeoutsRef.current.push(timeout2);

      }, delay * 1000);
      particleTimeoutsRef.current.push(timeout1);
    }

    function createParticle() {
      const particle = document.createElement('div');
      particle.className = 'particle';
      const size = Math.random() * 3 + 1;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      resetParticle(particle);
      particlesContainer!.appendChild(particle);
      activeParticles.push(particle); // Keep track of active particles
      animateParticle(particle);
    }

    for (let i = 0; i < particleCount; i++) {
      createParticle();
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!particlesContainerRef.current) return; // Ensure container exists

      const mouseX = (e.clientX / window.innerWidth) * 100;
      const mouseY = (e.clientY / window.innerHeight) * 100;

      const particle = document.createElement('div');
      particle.className = 'particle';
      const size = Math.random() * 4 + 2;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${mouseX}%`;
      particle.style.top = `${mouseY}%`;
      particle.style.opacity = '0.6';
      particlesContainerRef.current.appendChild(particle);

      const timeout1 = setTimeout(() => {
        particle.style.transition = 'all 2s ease-out';
        particle.style.left = `${mouseX + (Math.random() * 10 - 5)}%`;
        particle.style.top = `${mouseY + (Math.random() * 10 - 5)}%`;
        particle.style.opacity = '0';

        const timeout2 = setTimeout(() => {
          particle.remove();
        }, 2000);
        mouseMoveParticleTimeoutsRef.current.push(timeout2);
      }, 10);
      mouseMoveParticleTimeoutsRef.current.push(timeout1);

      const spheres = document.querySelectorAll<HTMLElement>('.gradient-sphere');
      const moveFactorX = (e.clientX / window.innerWidth - 0.5) * 5; // Reduced factor for subtlety
      const moveFactorY = (e.clientY / window.innerHeight - 0.5) * 5; // Reduced factor for subtlety

      spheres.forEach(sphere => {
        // This part directly sets transform, which might override CSS animations.
        // If CSS animations for spheres are desired, this needs careful integration
        // or to be combined with the animation's existing transform.
        sphere.style.transform = `translate(${moveFactorX}px, ${moveFactorY}px)`;
      });
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      
      // Clear all timeouts
      particleTimeoutsRef.current.forEach(clearTimeout);
      particleTimeoutsRef.current = [];
      mouseMoveParticleTimeoutsRef.current.forEach(clearTimeout);
      mouseMoveParticleTimeoutsRef.current = [];

      // Remove particles
      activeParticles.forEach(p => p.remove());
      activeParticles.length = 0; // Clear the array
      if (particlesContainerRef.current) {
        particlesContainerRef.current.innerHTML = ''; // Clear any remaining mouse-move particles
      }
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
    };
  }, []);

  return (
    <div className="gradient-background">
      <div className="gradient-sphere sphere-1"></div>
      <div className="gradient-sphere sphere-2"></div>
      <div className="gradient-sphere sphere-3"></div>
      <div className="glow"></div>
      <div className="grid-overlay"></div>
      <div className="noise-overlay"></div>
      <div className="particles-container" ref={particlesContainerRef}></div>
    </div>
  );
}
