import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'Ismail Yusuf - Artist / Designer',
  description: 'Ismail Yusuf is an artist and designer creating engaging and beautiful digital experiences.',
};

// Data for particle animation (first 20 particles)
// First particle is simplified for debugging
const particleData = [
  { id: 1, sizeClass: 'circle-container-1', moveAnimClass: 'animate-move-particle-1', circleDelay: '0s' }, // Debug: 0s delay, simplified animation
  { id: 2, sizeClass: 'circle-container-2', moveAnimClass: 'animate-move-particle-2', circleDelay: '2.286s' },
  { id: 3, sizeClass: 'circle-container-3', moveAnimClass: 'animate-move-particle-3', circleDelay: '3.373s' },
  { id: 4, sizeClass: 'circle-container-4', moveAnimClass: 'animate-move-particle-4', circleDelay: '1.477s' },
  { id: 5, sizeClass: 'circle-container-5', moveAnimClass: 'animate-move-particle-5', circleDelay: '2.133s' },
  { id: 6, sizeClass: 'circle-container-6', moveAnimClass: 'animate-move-particle-6', circleDelay: '2.706s' },
  { id: 7, sizeClass: 'circle-container-7', moveAnimClass: 'animate-move-particle-7', circleDelay: '1.756s' },
  { id: 8, sizeClass: 'circle-container-8', moveAnimClass: 'animate-move-particle-8', circleDelay: '1.645s' },
  { id: 9, sizeClass: 'circle-container-9', moveAnimClass: 'animate-move-particle-9', circleDelay: '0.509s' },
  { id: 10, sizeClass: 'circle-container-10', moveAnimClass: 'animate-move-particle-10', circleDelay: '1.462s' },
  { id: 11, sizeClass: 'circle-container-11', moveAnimClass: 'animate-move-particle-11', circleDelay: '3.377s' },
  { id: 12, sizeClass: 'circle-container-12', moveAnimClass: 'animate-move-particle-12', circleDelay: '1.898s' },
  { id: 13, sizeClass: 'circle-container-13', moveAnimClass: 'animate-move-particle-13', circleDelay: '1.085s' },
  { id: 14, sizeClass: 'circle-container-14', moveAnimClass: 'animate-move-particle-14', circleDelay: '3.743s' },
  { id: 15, sizeClass: 'circle-container-15', moveAnimClass: 'animate-move-particle-15', circleDelay: '1.310s' },
  { id: 16, sizeClass: 'circle-container-16', moveAnimClass: 'animate-move-particle-16', circleDelay: '1.783s' },
  { id: 17, sizeClass: 'circle-container-17', moveAnimClass: 'animate-move-particle-17', circleDelay: '2.773s' },
  { id: 18, sizeClass: 'circle-container-18', moveAnimClass: 'animate-move-particle-18', circleDelay: '2.502s' },
  { id: 19, sizeClass: 'circle-container-19', moveAnimClass: 'animate-move-particle-19', circleDelay: '3.437s' },
  { id: 20, sizeClass: 'circle-container-20', moveAnimClass: 'animate-move-particle-20', circleDelay: '0.678s' },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen bg-background text-foreground">
        <div className="particle-animation-container" aria-hidden="true">
          {particleData.map(particle => (
            <div key={particle.id} className={`circle-container ${particle.sizeClass} ${particle.moveAnimClass}`}>
              <div 
                className="circle animate-particle-fade-scale" 
                style={{ animationDelay: `${particle.circleDelay}, ${particle.circleDelay}` }}
              ></div>
            </div>
          ))}
        </div>
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8 relative z-10">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
