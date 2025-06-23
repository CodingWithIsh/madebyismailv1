
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const colorPalette = [
  { name: 'Forest Green', hex: '#344E41', bgColor: 'bg-[#344E41]' },
  { name: 'Moss Green', hex: '#588157', bgColor: 'bg-[#588157]' },
  { name: 'Sage', hex: '#A3B18A', bgColor: 'bg-[#A3B18A]' },
  { name: 'Sand', hex: '#DAD7CD', bgColor: 'bg-[#DAD7CD]' },
];

export default function AuraShowcasePage() {
  return (
    <div className="space-y-20 md:space-y-32 py-12">
      {/* Hero Section */}
      <header className="w-full flex flex-col justify-center items-center p-6 text-center">
        <Image 
          src="https://placehold.co/180x180/344e41/ffffff?text=AURA" 
          alt="Final Aura Logo" 
          width={180} 
          height={180}
          className="mx-auto mb-8 shadow-2xl rounded-full border-4 border-card"
          data-ai-hint="modern wellness logo"
        />
        <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground">Aura</h1>
        <p className="mt-4 text-xl md:text-2xl text-muted-foreground max-w-2xl">A clean, scalable, and meaningful identity representing wellness and growth.</p>
      </header>

      <main className="container mx-auto px-6 space-y-20 md:space-y-32">

        {/* Logo Construction Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text-aura">Precision & Harmony</h2>
            <p className="text-lg text-muted-foreground">The final mark is constructed from geometric principles, combining perfect circles to create an organic, balanced form. This represents the intersection of technology and nature, a core tenet of the Aura brand.</p>
          </div>
          <div className="aspect-video relative rounded-lg shadow-xl w-full">
            <Image src="https://placehold.co/800x600/e0e1dd/4a4e69?text=Logo+Grid+Construction" alt="Logo construction grid" fill className="object-cover rounded-lg" data-ai-hint="logo grid" />
          </div>
        </section>

        {/* Color Palette Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground">Brand Colors</h2>
            <p className="mt-3 text-lg text-muted-foreground max-w-3xl mx-auto">A palette inspired by nature to evoke feelings of calm, trust, and vitality.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {colorPalette.map(color => (
              <div key={color.name} className="text-center">
                <div className={`h-32 w-full rounded-lg shadow-md ${color.bgColor}`}></div>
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
            <p className="mt-3 text-lg text-muted-foreground max-w-3xl mx-auto">The Aura logo is designed for versatility, looking just as strong on digital screens as it does on physical products.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-8 flex items-center justify-center bg-card">
              <Image src="https://placehold.co/600x450/dad7cd/344e41?text=App+Icon+Mockup" alt="App Icon on a phone screen" width={600} height={450} className="rounded-lg" data-ai-hint="app icon mockup" />
            </Card>
            <Card className="p-8 flex items-center justify-center bg-card">
              <Image src="https://placehold.co/600x450/588157/ffffff?text=Business+Card+Mockup" alt="Business card with the Aura logo" width={600} height={450} className="rounded-lg" data-ai-hint="business card" />
            </Card>
            <Card className="p-8 flex items-center justify-center md:col-span-2 bg-card">
              <Image src="https://placehold.co/1200x600/ffffff/344e41?text=Website+Header+Mockup" alt="Website header with the Aura logo" width={1200} height={600} className="rounded-lg border" data-ai-hint="website header" />
            </Card>
          </div>
        </section>

      </main>
      
      {/* Footer CTA */}
      <section className="bg-card border border-border rounded-lg p-8 md:p-16 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Have a project in mind?</h2>
        <p className="text-lg text-muted-foreground mb-8">Let's create something beautiful and effective together.</p>
        <Link href="/contact">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">Get in Touch</Button>
        </Link>
      </section>
    </div>
  );
}
