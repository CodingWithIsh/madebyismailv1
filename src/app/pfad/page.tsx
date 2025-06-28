
import ProjectGalleryClient from '@/components/sections/ProjectGalleryClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PFAD Gallery - Ismail Yusuf',
  description: 'A showcase gallery of 30 images.',
};

const pfadImages = [
  { url: 'https://placehold.co/800x600.png', alt: 'PFAD Image 1', hint: 'abstract digital' },
  { url: 'https://placehold.co/600x800.png', alt: 'PFAD Image 2', hint: 'surreal portrait' },
  { url: 'https://placehold.co/800x800.png', alt: 'PFAD Image 3', hint: 'geometric pattern' },
  { url: 'https://placehold.co/800x600.png', alt: 'PFAD Image 4', hint: 'fantasy landscape' },
  { url: 'https://placehold.co/800x600.png', alt: 'PFAD Image 5', hint: 'sci-fi concept' },
  { url: 'https://placehold.co/600x800.png', alt: 'PFAD Image 6', hint: 'character design' },
  { url: 'https://placehold.co/800x800.png', alt: 'PFAD Image 7', hint: 'minimalist art' },
  { url: 'https://placehold.co/800x600.png', alt: 'PFAD Image 8', hint: 'cyberpunk city' },
  { url: 'https://placehold.co/800x600.png', alt: 'PFAD Image 9', hint: 'nature macro' },
  { url: 'https://placehold.co/600x800.png', alt: 'PFAD Image 10', hint: 'stylized figure' },
  { url: 'https://placehold.co/800x800.png', alt: 'PFAD Image 11', hint: 'mandala design' },
  { url: 'https://placehold.co/800x600.png', alt: 'PFAD Image 12', hint: 'dreamscape illustration' },
  { url: 'https://placehold.co/800x600.png', alt: 'PFAD Image 13', hint: 'vintage poster' },
  { url: 'https://placehold.co/600x800.png', alt: 'PFAD Image 14', hint: 'fashion sketch' },
  { url: 'https://placehold.co/800x800.png', alt: 'PFAD Image 15', hint: 'album art' },
  { url: 'https://placehold.co/800x600.png', alt: 'PFAD Image 16', hint: 'architectural render' },
  { url: 'https://placehold.co/800x600.png', alt: 'PFAD Image 17', hint: 'product design' },
  { url: 'https://placehold.co/600x800.png', alt: 'PFAD Image 18', hint: 'tattoo design' },
  { url: 'https://placehold.co/800x800.png', alt: 'PFAD Image 19', hint: 'logo concept' },
  { url: 'https://placehold.co/800x600.png', alt: 'PFAD Image 20', hint: 'game asset' },
  { url: 'https://placehold.co/800x600.png', alt: 'PFAD Image 21', hint: 'concept vehicle' },
  { url: 'https://placehold.co/600x800.png', alt: 'PFAD Image 22', hint: 'monster drawing' },
  { url: 'https://placehold.co/800x800.png', alt: 'PFAD Image 23', hint: 'abstract shapes' },
  { url: 'https://placehold.co/800x600.png', alt: 'PFAD Image 24', hint: 'space nebula' },
  { url: 'https://placehold.co/800x600.png', alt: 'PFAD Image 25', hint: 'underwater scene' },
  { url: 'https://placehold.co/600x800.png', alt: 'PFAD Image 26', hint: 'robot illustration' },
  { url: 'https://placehold.co/800x800.png', alt: 'PFAD Image 27', hint: 'vector art' },
  { url: 'https://placehold.co/800x600.png', alt: 'PFAD Image 28', hint: 'futuristic city' },
  { url: 'https://placehold.co/800x600.png', alt: 'PFAD Image 29', hint: 'still life' },
  { url: 'https://placehold.co/600x800.png', alt: 'PFAD Image 30', hint: 'storyboard panel' },
];

export default function PfadPage() {
  return (
    <div className="py-8 space-y-12">
      <header className="text-center">
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4 text-primary">PFAD Gallery</h1>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto">
          A collection of 30 curated images.
        </p>
      </header>
      <section>
        <ProjectGalleryClient images={pfadImages} />
      </section>
    </div>
  );
}
