
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const colorPalette = [
  { name: 'Midnight Blue', hex: '#0a2463', bgColor: 'bg-[#0a2463]' },
  { name: 'Steel Blue', hex: '#3e7cb1', bgColor: 'bg-[#3e7cb1]' },
  { name: 'Silver', hex: '#dbe4ee', bgColor: 'bg-[#dbe4ee]' },
  { name: 'Charcoal', hex: '#1e1b18', bgColor: 'bg-[#1e1b18]' },
];

export default function ApexShowcasePage() {
  return (
    <div className="space-y-20 md:space-y-32 py-12">
      {/* Hero Section */}
      <header className="w-full flex flex-col justify-center items-center p-6 text-center">
        <Image 
          src="https://placehold.co/180x180/0a2463/ffffff?text=APEX" 
          alt="Final Apex Logo" 
          width={180} 
          height={180}
          className="mx-auto mb-8 shadow-2xl rounded-md border-4 border-card"
          data-ai-hint="strong industrial logo"
        />
        <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground">Apex Industries</h1>
        <p className="mt-4 text-xl md:text-2xl text-muted-foreground max-w-2xl">An identity built on strength, precision, and forward-thinking technology.</p>
      </header>

      <main className="container mx-auto px-6 space-y-20 md:space-y-32">

        {/* Logo Construction Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-left md:order-2">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text-apex">Strength in Structure</h2>
            <p className="text-lg text-muted-foreground">The Apex mark is an abstraction of a mountain peak, symbolizing leadership and upward momentum. Its precise geometric construction reflects engineering excellence and reliability.</p>
          </div>
          <div className="aspect-video relative rounded-lg shadow-xl w-full md:order-1">
            <Image src="https://placehold.co/800x600/dbe4ee/1e1b18?text=Logo+Grid+Construction" alt="Logo construction grid" fill className="object-cover rounded-lg" data-ai-hint="geometric logo grid" />
          </div>
        </section>

        {/* Color Palette Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground">Brand Colors</h2>
            <p className="mt-3 text-lg text-muted-foreground max-w-3xl mx-auto">A corporate palette that communicates trust, stability, and innovation.</p>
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
            <p className="mt-3 text-lg text-muted-foreground max-w-3xl mx-auto">The Apex logo is crafted for impact across all corporate communications, from digital platforms to industrial hardware.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-8 flex items-center justify-center bg-card">
              <Image src="https://placehold.co/600x450/1e1b18/ffffff?text=Signage+Mockup" alt="Office signage mockup" width={600} height={450} className="rounded-lg" data-ai-hint="office signage" />
            </Card>
            <Card className="p-8 flex items-center justify-center bg-card">
              <Image src="https://placehold.co/600x450/3e7cb1/ffffff?text=App+Login+Screen" alt="Mobile application login screen" width={600} height={450} className="rounded-lg" data-ai-hint="app login screen" />
            </Card>
            <Card className="p-8 flex items-center justify-center md:col-span-2 bg-card">
              <Image src="https://placehold.co/1200x600/ffffff/0a2463?text=Corporate+Website+Mockup" alt="Website header with the Apex logo" width={1200} height={600} className="rounded-lg border" data-ai-hint="corporate website" />
            </Card>
          </div>
        </section>

      </main>
      
      {/* Footer CTA */}
      <section className="bg-card border border-border rounded-lg p-8 md:p-16 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Have a project in mind?</h2>
        <p className="text-lg text-muted-foreground mb-8">Let's create something powerful and effective together.</p>
        <Link href="/contact">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">Get in Touch</Button>
        </Link>
      </section>
    </div>
  );
}
