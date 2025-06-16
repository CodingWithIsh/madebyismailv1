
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
      const duration = Math.random() * 10 + 10; // seconds
      const delay = Math.random() * 5; // seconds

      const timeout1 = setTimeout(() => {
        particle.style.transition = `all ${duration}s linear`;
        particle.style.opacity = (Math.random() * 0.3 + 0.1).toString();
        const moveX = pos.x + (Math.random() * 20 - 10);
        const moveY = pos.y - Math.random() * 30; // Move upwards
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
      activeParticles.push(particle);
      animateParticle(particle);
    }

    for (let i = 0; i < particleCount; i++) {
      createParticle();
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!particlesContainerRef.current) return;

      const mouseX = (e.clientX / window.innerWidth) * 100;
      const mouseY = (e.clientY / window.innerHeight) * 100;

      const tempParticle = document.createElement('div');
      tempParticle.className = 'particle';
      const size = Math.random() * 4 + 2;
      tempParticle.style.width = `${size}px`;
      tempParticle.style.height = `${size}px`;
      tempParticle.style.left = `${mouseX}%`;
      tempParticle.style.top = `${mouseY}%`;
      tempParticle.style.opacity = '0.6';
      particlesContainerRef.current.appendChild(tempParticle);

      const timeout1 = setTimeout(() => {
        tempParticle.style.transition = 'all 2s ease-out';
        tempParticle.style.left = `${mouseX + (Math.random() * 10 - 5)}%`;
        tempParticle.style.top = `${mouseY + (Math.random() * 10 - 5)}%`;
        tempParticle.style.opacity = '0';

        const timeout2 = setTimeout(() => {
          tempParticle.remove();
        }, 2000);
        mouseMoveParticleTimeoutsRef.current.push(timeout2);
      }, 10);
      mouseMoveParticleTimeoutsRef.current.push(timeout1);

      // const spheres = document.querySelectorAll<HTMLElement>('.gradient-sphere');
      // const moveFactorX = (e.clientX / window.innerWidth - 0.5) * 5;
      // const moveFactorY = (e.clientY / window.innerHeight - 0.5) * 5;
      // spheres.forEach(sphere => {
      //   sphere.style.transform = `translate(${moveFactorX}px, ${moveFactorY}px)`;
      // });
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      
      particleTimeoutsRef.current.forEach(clearTimeout);
      particleTimeoutsRef.current = [];
      mouseMoveParticleTimeoutsRef.current.forEach(clearTimeout);
      mouseMoveParticleTimeoutsRef.current = [];
      
      activeParticles.forEach(p => p.remove());
      activeParticles.length = 0;
      if (particlesContainerRef.current) {
        particlesContainerRef.current.innerHTML = '';
      }
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
    };
  }, []);

  return (
    <React.Fragment>
      <div className="gradient-background">
        <div className="gradient-sphere sphere-1"></div>
        <div className="gradient-sphere sphere-2"></div>
        <div className="gradient-sphere sphere-3"></div>
      </div>
      <div className="glow"></div>
      <div className="grid-overlay"></div>
      <div className="noise-overlay"></div>
      <div className="particles-container" ref={particlesContainerRef}></div>
    </React.Fragment>
  );
}
