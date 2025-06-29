
import ProjectGalleryClient from '@/components/sections/ProjectGalleryClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PFAD Gallery - Ismail Yusuf',
  description: 'A showcase gallery of 30 images.',
};

const pfadImages = [
  { url: '/PFAD/1.png', alt: 'PFAD Image 1' },
  { url: '/PFAD/2.png', alt: 'PFAD Image 2' },
  { url: '/PFAD/3.png', alt: 'PFAD Image 3' },
  { url: '/PFAD/4.png', alt: 'PFAD Image 4' },
  { url: '/PFAD/5.png', alt: 'PFAD Image 5' },
  { url: '/PFAD/6.png', alt: 'PFAD Image 6' },
  { url: '/PFAD/7.png', alt: 'PFAD Image 7' },
  { url: '/PFAD/8.png', alt: 'PFAD Image 8' },
  { url: '/PFAD/9.png', alt: 'PFAD Image 9' },
  { url: '/PFAD/10.png', alt: 'PFAD Image 10' },
  { url: '/PFAD/11.png', alt: 'PFAD Image 11' },
  { url: '/PFAD/12.png', alt: 'PFAD Image 12' },
  { url: '/PFAD/13.png', alt: 'PFAD Image 13' },
  { url: '/PFAD/14.png', alt: 'PFAD Image 14' },
  { url: '/PFAD/15.png', alt: 'PFAD Image 15' },
  { url: '/PFAD/16.png', alt: 'PFAD Image 16' },
  { url: '/PFAD/17.png', alt: 'PFAD Image 17' },
  { url: '/PFAD/18.png', alt: 'PFAD Image 18' },
  { url: '/PFAD/19.png', alt: 'PFAD Image 19' },
  { url: '/PFAD/20.png', alt: 'PFAD Image 20' },
  { url: '/PFAD/21.png', alt: 'PFAD Image 21' },
  { url: '/PFAD/22.png', alt: 'PFAD Image 22' },
  { url: '/PFAD/23.png', alt: 'PFAD Image 23' },
  { url: '/PFAD/24.png', alt: 'PFAD Image 24' },
  { url: '/PFAD/25.png', alt: 'PFAD Image 25' },
  { url: '/PFAD/26.png', alt: 'PFAD Image 26' },
  { url: '/PFAD/27.png', alt: 'PFAD Image 27' },
  { url: '/PFAD/28.png', alt: 'PFAD Image 28' },
  { url: '/PFAD/29.png', alt: 'PFAD Image 29' },
  { url: '/PFAD/30.png', alt: 'PFAD Image 30' },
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
