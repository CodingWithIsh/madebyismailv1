
'use client';

import React, { useEffect, useRef } from 'react';

export default function InteractiveBackground() {
    const particlesContainerRef = useRef<HTMLDivElement>(null);
    const spheresRef = useRef<HTMLDivElement[]>([]);

    useEffect(() => {
        const particlesContainer = particlesContainerRef.current;
        if (!particlesContainer) return;

        const particleCount = 80;

        const createParticle = () => {
            const particle = document.createElement('div');
            particle.className = 'particle';

            const size = Math.random() * 3 + 1;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;

            resetParticle(particle);
            particlesContainer.appendChild(particle);
            animateParticle(particle);
        };

        const resetParticle = (particle: HTMLDivElement) => {
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;

            particle.style.left = `${posX}%`;
            particle.style.top = `${posY}%`;
            particle.style.opacity = '0';

            return { x: posX, y: posY };
        };

        const animateParticle = (particle: HTMLDivElement) => {
            const pos = resetParticle(particle);
            const duration = Math.random() * 10 + 10; // seconds
            const delay = Math.random() * 5; // seconds

            const animationTimeoutId = setTimeout(() => {
                particle.style.transition = `all ${duration}s linear`;
                particle.style.opacity = (Math.random() * 0.3 + 0.1).toString();

                const moveX = pos.x + (Math.random() * 20 - 10);
                const moveY = pos.y - Math.random() * 30;

                particle.style.left = `${moveX}%`;
                particle.style.top = `${moveY}%`;

                const resetTimeoutId = setTimeout(() => {
                    if (document.body.contains(particle)) { // Check if particle is still in DOM
                       animateParticle(particle);
                    }
                }, duration * 1000);
                
                // Store timeout ID to clear on unmount
                (particle as any)._resetTimeoutId = resetTimeoutId;

            }, delay * 1000);
             // Store timeout ID to clear on unmount
            (particle as any)._animationTimeoutId = animationTimeoutId;
        };

        // Create initial particles
        for (let i = 0; i < particleCount; i++) {
            createParticle();
        }

        const handleMouseMove = (e: MouseEvent) => {
            if (!particlesContainer) return;

            const mouseX = (e.clientX / window.innerWidth) * 100;
            const mouseY = (e.clientY / window.innerHeight) * 100;

            // Create temporary particle at mouse position
            const tempParticle = document.createElement('div');
            tempParticle.className = 'particle';
            const size = Math.random() * 4 + 2;
            tempParticle.style.width = `${size}px`;
            tempParticle.style.height = `${size}px`;
            tempParticle.style.left = `${mouseX}%`;
            tempParticle.style.top = `${mouseY}%`;
            tempParticle.style.opacity = '0.6';
            particlesContainer.appendChild(tempParticle);

            const tempParticleAnimTimeout = setTimeout(() => {
                tempParticle.style.transition = 'all 2s ease-out';
                tempParticle.style.left = `${mouseX + (Math.random() * 10 - 5)}%`;
                tempParticle.style.top = `${mouseY + (Math.random() * 10 - 5)}%`;
                tempParticle.style.opacity = '0';

                const tempParticleRemoveTimeout = setTimeout(() => {
                    tempParticle.remove();
                }, 2000);
                (tempParticle as any)._removeTimeoutId = tempParticleRemoveTimeout;
            }, 10);
            (tempParticle as any)._animTimeoutId = tempParticleAnimTimeout;


            // Subtle movement of gradient spheres - Temporarily disable JS manipulation
            // const sphereElements = spheresRef.current;
            // const moveSphereX = (e.clientX / window.innerWidth - 0.5) * 10; 
            // const moveSphereY = (e.clientY / window.innerHeight - 0.5) * 10; 
            
            // sphereElements.forEach(sphere => {
            //     if(sphere) {
            //          // Get base transform from CSS animation
            //         const baseTransform = (sphere as any)._baseTransform || { x: 0, y: 0, scale: 1 };
            //         // Apply additive transform for mouse movement
            //         sphere.style.transform = `translate(${baseTransform.x + moveSphereX}px, ${baseTransform.y + moveSphereY}px) scale(${baseTransform.scale})`;
            //     }
            // });
        };
        
        document.addEventListener('mousemove', handleMouseMove);

        // Store base transforms for spheres for smoother mouse interaction - Temporarily disable
        // spheresRef.current.forEach(sphere => {
        //     if (sphere) {
        //         const computedStyle = getComputedStyle(sphere);
        //         const matrix = new DOMMatrixReadOnly(computedStyle.transform);
        //         (sphere as any)._baseTransform = { x: matrix.m41, y: matrix.m42, scale: matrix.a };
        //     }
        // });


        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            // Clear timeouts for all particles to prevent memory leaks and errors
            if (particlesContainer) {
                Array.from(particlesContainer.children).forEach(child => {
                    const particleElement = child as HTMLDivElement;
                    if ((particleElement as any)._animationTimeoutId) clearTimeout((particleElement as any)._animationTimeoutId);
                    if ((particleElement as any)._resetTimeoutId) clearTimeout((particleElement as any)._resetTimeoutId);
                    if ((particleElement as any)._animTimeoutId) clearTimeout((particleElement as any)._animTimeoutId);
                    if ((particleElement as any)._removeTimeoutId) clearTimeout((particleElement as any)._removeTimeoutId);
                });
                // Remove all particles created by this effect
                 particlesContainer.innerHTML = '';
            }
        };
    }, []);

    return (
        <>
            <div className="gradient-background">
                <div ref={el => el && (spheresRef.current[0] = el)} className="gradient-sphere sphere-1"></div>
                <div ref={el => el && (spheresRef.current[1] = el)} className="gradient-sphere sphere-2"></div>
                <div ref={el => el && (spheresRef.current[2] = el)} className="gradient-sphere sphere-3"></div>
            </div>
            <div className="noise-overlay"></div>
            <div className="grid-overlay"></div>
            <div className="glow"></div>
            <div ref={particlesContainerRef} className="particles-container"></div>
        </>
    );
}
