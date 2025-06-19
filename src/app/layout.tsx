
import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Toaster } from "@/components/ui/toaster";
import InteractiveBackground from '@/components/layout/InteractiveBackground';
import LoadingScreen from '@/components/layout/LoadingScreen'; // Import LoadingScreen

export const metadata: Metadata = {
  title: 'Ismail Yusuf - Artist / Designer',
  description: 'Ismail Yusuf is an artist and designer creating engaging and beautiful digital experiences.',
  icons: {
    icon: '/favicon.ico', // Assumes favicon.ico is in the public folder
    // You can also add other icon types here if needed:
    // apple: '/apple-touch-icon.png', 
    // shortcut: '/favicon-16x16.png',
  },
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
        <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen bg-background text-foreground">
        
        <LoadingScreen duration={2000} /> {/* Add LoadingScreen here, adjust duration as needed */}
        <InteractiveBackground />
        <Header />
        <main className="flex-grow container mx-auto px-4 pb-8 relative z-10">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
