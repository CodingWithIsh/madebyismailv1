import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'Ismail Yusuf - Artist / Designer',
  description: 'Ismail Yusuf is an artist and designer creating engaging and beautiful digital experiences.',
};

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
        <div className="area" aria-hidden="true">
          <ul className="circles">
            <li className="absolute block bg-accent rounded-md animate-float cube-glow" 
                style={{left: '10%', top: '20%', width: '80px', height: '80px', animationDelay: '0s', animationDuration: '18s'}}>
            </li>
            <li className="absolute block bg-accent rounded-md animate-float cube-glow" 
                style={{left: '65%', top: '10%', width: '100px', height: '100px', animationDelay: '2s', animationDuration: '22s'}}>
            </li>
            <li className="absolute block bg-accent rounded-md animate-float cube-glow" 
                style={{left: '35%', top: '50%', width: '50px', height: '50px', animationDelay: '4s', animationDuration: '16s'}}>
            </li>
            <li className="absolute block bg-accent rounded-md animate-float cube-glow" 
                style={{left: '80%', top: '75%', width: '120px', height: '120px', animationDelay: '1s', animationDuration: '25s'}}>
            </li>
            <li className="absolute block bg-accent rounded-md animate-float cube-glow" 
                style={{left: '5%', top: '80%', width: '40px', height: '40px', animationDelay: '5s', animationDuration: '14s'}}>
            </li>
            <li className="absolute block bg-accent rounded-md animate-float cube-glow" 
                style={{left: '90%', top: '40%', width: '60px', height: '60px', animationDelay: '3s', animationDuration: '20s'}}>
            </li>
            <li className="absolute block bg-accent rounded-md animate-float cube-glow" 
                style={{left: '25%', top: '5%', width: '25px', height: '25px', animationDelay: '6s', animationDuration: '12s'}}>
            </li>
            <li className="absolute block bg-accent rounded-md animate-float cube-glow" 
                style={{left: '50%', top: '85%', width: '70px', height: '70px', animationDelay: '0.5s', animationDuration: '19s'}}>
            </li>
          </ul>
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
