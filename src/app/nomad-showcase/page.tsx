
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const colorPalette = [
  { name: 'Rich Coffee', hex: '#6f4e37', bgColor: 'bg-[#6f4e37]' },
  { name: 'Warm Clay', hex: '#c9a66b', bgColor: 'bg-[#c9a66b]' },
  { name: 'Cream', hex: '#f3e9d2', bgColor: 'bg-[#f3e9d2]' },
  { name: 'Charcoal', hex: '#1a1a1a', bgColor: 'bg-[#1a1a1a]' },
];

export default function NomadShowcasePage() {
  return (
    <div className="space-y-20 md:space-y-32 py-12">
      {/* Hero Section */}
      <header className="w-full flex flex-col justify-center items-center p-6 text-center">
        <Image 
          src="https://placehold.co/180x180/6f4e37/ffffff?text=Nomad" 
          alt="Final Nomad Logo" 
          width={180} 
          height={180}
          className="mx-auto mb-8 shadow-2xl rounded-full border-4 border-card"
          data-ai-hint="artisanal coffee logo"
        />
        <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground">Nomad Coffee</h1>
        <p className="mt-4 text-xl md:text-2xl text-muted-foreground max-w-2xl">A handcrafted identity for the adventurous spirit, brewed with passion.</p>
      </header>

      <main className="container mx-auto px-6 space-y-20 md:space-y-32">

        {/* Logo Construction Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text-nomad">Authentic Craft</h2>
            <p className="text-lg text-muted-foreground">The Nomad logo features hand-drawn elements, giving it a personal, rustic feel. The circular badge is reminiscent of a passport stamp, invoking a sense of journey and exploration with every cup.</p>
          </div>
          <div className="aspect-video relative rounded-lg shadow-xl w-full">
            <Image src="https://placehold.co/800x600/f3e9d2/6f4e37?text=Logo+Elements" alt="Logo elements breakdown" fill className="object-cover rounded-lg" data-ai-hint="logo elements" />
          </div>
        </section>

        {/* Color Palette Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground">Brand Colors</h2>
            <p className="mt-3 text-lg text-muted-foreground max-w-3xl mx-auto">An earthy and warm palette that feels welcoming, authentic, and artisanal.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {colorPalette.map(color => (
              <div key={color.name} className="text-center">
                <div className={`h-32 w-full rounded-lg shadow-md ${color.bgColor} ${color.name === 'Cream' ? 'border border-border' : ''}`}></div>
                <h3 className="mt-4 font-bold text-lg text-foreground">{color.name}</h3>
                <p className="text-muted-foreground">{color.hex}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Mockup Showcase Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground">Real-World Application</h2>
            <p className="mt-3 text-lg text-muted-foreground max-w-3xl mx-auto">The Nomad identity is designed to feel at home on packaging, merchandise, and in a cozy café setting.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-8 flex items-center justify-center bg-card">
              <Image src="https://placehold.co/600x450/c9a66b/1a1a1a?text=Coffee+Bag+Mockup" alt="Coffee bag mockup" width={600} height={450} className="rounded-lg" data-ai-hint="coffee packaging" />
            </Card>
            <Card className="p-8 flex items-center justify-center bg-card">
              <Image src="https://placehold.co/600x450/1a1a1a/ffffff?text=Shop+Sign+Mockup" alt="Coffee shop sign mockup" width={600} height={450} className="rounded-lg" data-ai-hint="shop sign" />
            </Card>
            <Card className="p-8 flex items-center justify-center md:col-span-2 bg-card">
              <Image src="https://placehold.co/1200x600/f3e9d2/6f4e37?text=Instagram+Post+Mockup" alt="Instagram post mockup for Nomad Coffee" width={1200} height={600} className="rounded-lg border" data-ai-hint="social media post" />
            </Card>
          </div>
        </section>

      </main>
      
      {/* Footer CTA */}
      <section className="bg-card border border-border rounded-lg p-8 md:p-16 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Have a project in mind?</h2>
        <p className="text-lg text-muted-foreground mb-8">Let's create something authentic and effective together.</p>
        <Link href="/contact">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">Get in Touch</Button>
        </Link>
      </section>
    </div>
  );
}
