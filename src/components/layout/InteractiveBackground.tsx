
'use client';

import React, { useEffect, useRef } from 'react';

export default function InteractiveBackground() {
    const particlesContainerRef = useRef<HTMLDivElement>(null);
    // spheresRef is used by the JSX to assign refs to sphere divs.
    // The user's JS for sphere movement uses querySelectorAll, which is fine.
    const spheresRef = useRef<HTMLDivElement[]>([]);

    useEffect(() => {
        const particlesContainer = particlesContainerRef.current;
        if (!particlesContainer) return;

        // Helper function to store and clear timeouts associated with a particle
        const timeoutsMap = new Map<HTMLDivElement, NodeJS.Timeout[]>();

        function storeTimeout(particle: HTMLDivElement, timeoutId: NodeJS.Timeout) {
            if (!timeoutsMap.has(particle)) {
                timeoutsMap.set(particle, []);
            }
            timeoutsMap.get(particle)!.push(timeoutId);
        }

        function clearParticleTimeouts(particle: HTMLDivElement) {
            if (timeoutsMap.has(particle)) {
                timeoutsMap.get(particle)!.forEach(clearTimeout);
                timeoutsMap.delete(particle);
            }
        }


        // --- User's code starts (with minor adaptations) ---
        
        // resetParticle is defined below animateParticle because animateParticle calls it first.
        // However, for JavaScript hoisting, their definition order doesn't strictly matter here.
        // For clarity, will define resetParticle first as it's a simpler utility.

        const resetParticle = (particle: HTMLDivElement) => {
            // Random position
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            
            particle.style.left = `${posX}%`;
            particle.style.top = `${posY}%`;
            particle.style.opacity = '0';
            
            return {
                x: posX,
                y: posY
            };
        };
        
        const animateParticle = (particle: HTMLDivElement) => {
            // Initial position
            const pos = resetParticle(particle);
            
            // Random animation properties
            const duration = Math.random() * 10 + 10; // seconds
            const delay = Math.random() * 5; // seconds
            
            // Animate
            const animationTimeoutId = setTimeout(() => {
                if (!document.body.contains(particle)) { // Check if particle is still in DOM
                    clearParticleTimeouts(particle); // Clear any associated timeouts if particle is gone
                    return;
                }

                particle.style.transition = `all ${duration}s linear`;
                particle.style.opacity = (Math.random() * 0.3 + 0.1).toString();
                
                const moveX = pos.x + (Math.random() * 20 - 10);
                const moveY = pos.y - Math.random() * 30; // Move upwards
                
                particle.style.left = `${moveX}%`;
                particle.style.top = `${moveY}%`;
                
                // Reset after animation completes
                const resetTimeoutId = setTimeout(() => {
                    if (document.body.contains(particle)) { // Check again
                       animateParticle(particle); // Loop the animation
                    } else {
                        clearParticleTimeouts(particle);
                    }
                }, duration * 1000);
                storeTimeout(particle, resetTimeoutId);

            }, delay * 1000);
            storeTimeout(particle, animationTimeoutId);
        };

        const createParticle = () => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random size (small)
            const size = Math.random() * 3 + 1;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            
            // Initial position
            resetParticle(particle);
            
            particlesContainer.appendChild(particle);
            
            // Animate
            animateParticle(particle);
        };

        // Create initial particles
        const particleCount = 80; // Consistent with previous setup
        for (let i = 0; i < particleCount; i++) {
            createParticle();
        }
        
        // Mouse interaction
        const handleMouseMove = (e: MouseEvent) => {
            // Use particlesContainerRef.current directly inside event handlers for fresh value
            const currentParticlesContainer = particlesContainerRef.current;
            if (!currentParticlesContainer) return;

            // Create particles at mouse position
            const mouseX = (e.clientX / window.innerWidth) * 100;
            const mouseY = (e.clientY / window.innerHeight) * 100;
            
            // Create temporary particle
            const tempParticle = document.createElement('div');
            tempParticle.className = 'particle';
            
            // Small size
            const size = Math.random() * 4 + 2;
            tempParticle.style.width = `${size}px`;
            tempParticle.style.height = `${size}px`;
            
            // Position at mouse
            tempParticle.style.left = `${mouseX}%`;
            tempParticle.style.top = `${mouseY}%`;
            tempParticle.style.opacity = '0.6';
            
            currentParticlesContainer.appendChild(tempParticle);
            
            // Animate outward
            const tempAnimId = setTimeout(() => {
                if (!document.body.contains(tempParticle)) return;
                tempParticle.style.transition = 'all 2s ease-out';
                tempParticle.style.left = `${mouseX + (Math.random() * 10 - 5)}%`;
                tempParticle.style.top = `${mouseY + (Math.random() * 10 - 5)}%`;
                tempParticle.style.opacity = '0';
                
                // Remove after animation
                const tempRemoveId = setTimeout(() => {
                    if (document.body.contains(tempParticle)) {
                       tempParticle.remove();
                    }
                }, 2000);
                storeTimeout(tempParticle, tempRemoveId); // Store this timeout too
            }, 10);
            storeTimeout(tempParticle, tempAnimId);
            
            // Subtle movement of gradient spheres
            const sphereElements = document.querySelectorAll('.gradient-sphere'); // As per user's code
            const moveSphereX = (e.clientX / window.innerWidth - 0.5) * 5;
            const moveSphereY = (e.clientY / window.innerHeight - 0.5) * 5;
            
            sphereElements.forEach(sphereNode => {
                if (sphereNode instanceof HTMLElement) {
                    // This directly sets transform, potentially overriding CSS animation transforms
                    sphereNode.style.transform = `translate(${moveSphereX}px, ${moveSphereY}px)`;
                }
            });
        };
        
        document.addEventListener('mousemove', handleMouseMove);
        // --- User's code ends ---

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            
            // Clear all timeouts and remove particles
            if (particlesContainerRef.current) {
                Array.from(particlesContainerRef.current.children).forEach(child => {
                    if (child instanceof HTMLElement) {
                        clearParticleTimeouts(child as HTMLDivElement); // Clear stored timeouts
                    }
                });
                particlesContainerRef.current.innerHTML = ''; // Remove all particles
            }
            timeoutsMap.clear(); // Clear the map itself
        };
    }, []); // Empty dependency array means this effect runs once on mount and cleanup on unmount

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
