
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, Palette, DraftingCompass, Bot, Milestone, Briefcase, Lightbulb, Users, BarChart, FileText } from 'lucide-react';

const includedItems = [
  { icon: <Palette className="w-8 h-8 text-accent" />, title: 'Multiple Logo Concepts', description: 'We explore various directions to find the perfect visual identity for your brand.' },
  { icon: <DraftingCompass className="w-8 h-8 text-accent" />, title: 'Full Color & B/W Versions', description: 'You get versatile logo versions for use on any background or medium.' },
  { icon: <Briefcase className="w-8 h-8 text-accent" />, title: 'Brand Style Guide', description: 'A comprehensive guide on how to use your new logo, colors, and typography.' },
  { icon: <FileText className="w-8 h-8 text-accent" />, title: 'All Necessary File Formats', description: 'Receive your final logo in SVG, PNG, and JPG formats for web and print.' },
];

const processSteps = [
  { icon: <Lightbulb className="w-10 h-10 text-accent" />, step: '01', title: 'Discovery & Briefing', description: 'We start by understanding your brand, audience, and goals in a detailed briefing session.' },
  { icon: <Users className="w-10 h-10 text-accent" />, step: '02', title: 'Research & Moodboarding', description: 'Our team conducts market research and creates moodboards to define the visual direction.' },
  { icon: <Bot className="w-10 h-10 text-accent" />, step: '03', title: 'Concept Development', description: 'We design several unique logo concepts based on our research and your brief.' },
  { icon: <Milestone className="w-10 h-10 text-accent" />, step: '04', title: 'Refinement & Revisions', description: 'We refine the chosen concept based on your feedback until it\'s perfect.' },
  { icon: <BarChart className="w-10 h-10 text-accent" />, step: '05', title: 'Final Delivery', description: 'You receive all your logo files and the brand style guide, ready for launch.' },
];

const pricingTiers = [
    { title: 'Essential', price: '£100', slashedPrice: '£199', features: ['2 Logo Concepts', '3 Rounds of Revisions', 'Full Color & B/W Logos', 'Web-Ready Files (PNG)'], cta: 'Choose Essential' },
    { title: 'Professional', price: '£299', features: ['4 Logo Concepts', '5 Rounds of Revisions', 'Full Color & B/W Logos', 'Print & Web Files (SVG, PNG)', 'Basic Brand Style Guide'], cta: 'Choose Professional', popular: true },
    { title: 'Premium', price: '£500', features: ['6 Logo Concepts', 'Unlimited Revisions', 'Complete Logo Suite', 'Full Brand Style Guide', 'Social Media Kit'], cta: 'Choose Premium' },
];

const testimonials = [
  { quote: 'The logo they designed perfectly captures our brand essence. The process was smooth and collaborative. Highly recommended!', name: 'Alex Johnson', company: 'CEO of Innovate Inc.' },
  { quote: 'I was blown away by the creativity and attention to detail. Our new brand identity has received so much positive feedback.', name: 'Samantha Lee', company: 'Founder of MarketRise' },
];

const faqs = [
  { q: 'How long does the logo design process take?', a: 'Typically, a logo design project takes 2-4 weeks from our initial discovery call to final file delivery. This can vary depending on the complexity and the number of revisions.' },
  { q: 'What do I need to provide to get started?', a: 'To start, you just need to fill out our initial questionnaire. This gives us insight into your company, your target audience, your competitors, and your design preferences.' },
  { q: 'How many revisions can I make?', a: 'The number of revisions depends on the package you choose. Our Professional package is the most popular and includes 5 rounds of revisions, which is typically more than enough to perfect the design.' },
  { q: 'Will I own the copyright to my logo?', a: 'Absolutely. Upon final payment, we transfer the full copyright of the final logo design to you. You will have 100% ownership.' },
];

export default function LogoDesignPage() {
  return (
    <div className="space-y-20 md:space-y-32 py-12">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4">Strategic Logo Design for Brands That Matter</h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8">We craft unique, memorable logos that form the foundation of your brand identity and connect with your audience.</p>
        <Link href="/contact">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">Start Your Project</Button>
        </Link>
      </section>

      {/* Portfolio Showcase */}
      <section>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Logo Design Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="overflow-hidden border-border hover:border-accent transition-colors">
              <CardHeader className="p-0">
                <Image src={`https://placehold.co/600x400.png`} alt={`Logo project ${i}`} width={600} height={400} className="object-cover" data-ai-hint="modern logo" />
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="text-xl mb-2">Brand Vision {i}</CardTitle>
                <CardDescription>A minimalist and modern logo for a tech startup.</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      
      {/* What's Included */}
      <section>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What's Included in Every Logo Project</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {includedItems.map(item => (
                  <Card key={item.title} className="bg-card border-border text-center p-6 flex flex-col items-center">
                      {item.icon}
                      <h3 className="text-xl font-semibold mt-4 mb-2 text-primary-foreground">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.description}</p>
                  </Card>
              ))}
          </div>
      </section>

      {/* My Design Process */}
      <section>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Proven Design Process</h2>
        <div className="relative max-w-5xl mx-auto">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2"></div>
          <div className="relative grid grid-cols-1 md:grid-cols-5 gap-8">
            {processSteps.map(step => (
              <div key={step.step} className="text-center flex flex-col items-center">
                <div className="bg-card border-2 border-accent rounded-full w-20 h-20 flex items-center justify-center mb-4 z-10">{step.icon}</div>
                <h3 className="text-lg font-bold text-primary-foreground">{step.step}. {step.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Logo Design Packages</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingTiers.map(tier => (
            <Card key={tier.title} className={`flex flex-col ${tier.popular ? 'border-accent' : 'border-border'}`}>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{tier.title}</CardTitle>
                <CardDescription className="text-4xl font-bold text-primary my-2 flex items-baseline justify-center">
                  {tier.slashedPrice && (
                    <del className="text-2xl font-normal text-muted-foreground mr-2">
                      {tier.slashedPrice}
                    </del>
                  )}
                  <span>{tier.price}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-4">
                  {tier.features.map(feature => (
                    <li key={feature} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-accent mr-3" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className={`w-full ${tier.popular ? 'bg-accent text-accent-foreground hover:bg-accent/90' : ''}`}>{tier.cta}</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
      
      {/* Testimonials */}
      <section>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What Our Clients Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonials.map(t => (
            <Card key={t.name} className="bg-card border-border">
              <CardContent className="p-8">
                <p className="text-lg italic text-foreground mb-6">"{t.quote}"</p>
                <p className="font-bold text-primary-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.company}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      
      {/* FAQ */}
      <section>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full max-w-3xl mx-auto">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-lg text-left hover:text-accent">{faq.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Final CTA */}
      <section className="bg-card border border-border rounded-lg p-8 md:p-16 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Ready to Build Your Brand?</h2>
        <p className="text-lg text-muted-foreground mb-8">Let's create a logo that tells your story and sets you apart.</p>
        <Link href="/contact">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">Get in Touch</Button>
        </Link>
      </section>
    </div>
  );
}
