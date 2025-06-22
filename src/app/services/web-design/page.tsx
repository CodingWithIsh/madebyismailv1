
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, LayoutTemplate, Store, Briefcase, Code, Search, Rocket, Lightbulb, Users, BarChart } from 'lucide-react';

const serviceTypes = [
  { icon: <Briefcase className="w-8 h-8 text-accent" />, title: 'Business Websites', description: 'Professional, lead-generating websites for small and large businesses.' },
  { icon: <Store className="w-8 h-8 text-accent" />, title: 'E-commerce Stores', description: 'Powerful and scalable online stores to sell your products globally.' },
  { icon: <LayoutTemplate className="w-8 h-8 text-accent" />, title: 'Portfolio Websites', description: 'Stunning, visual-first websites for creatives and professionals to showcase their work.' },
  { icon: <Code className="w-8 h-8 text-accent" />, title: 'Custom Web Apps', description: 'Tailored web applications to meet your unique business requirements.' },
];

const processSteps = [
  { icon: <Lightbulb className="w-10 h-10 text-accent" />, step: '01', title: 'Strategy & Planning', description: 'We define your project goals, target audience, and create a roadmap for success.' },
  { icon: <Users className="w-10 h-10 text-accent" />, step: '02', title: 'UI/UX Design', description: 'We design an intuitive, user-friendly interface that provides an exceptional user experience.' },
  { icon: <Code className="w-10 h-10 text-accent" />, step: '03', title: 'Development', description: 'Our developers bring the designs to life with clean, efficient, and scalable code.' },
  { icon: <Search className="w-10 h-10 text-accent" />, step: '04', title: 'Testing & QA', description: 'We rigorously test your website across all devices to ensure a flawless launch.' },
  { icon: <Rocket className="w-10 h-10 text-accent" />, step: '05', title: 'Launch & Support', description: 'We handle the deployment and provide ongoing support to ensure your site runs smoothly.' },
];

const includedFeatures = [
    'Custom UI/UX Design',
    'Responsive on All Devices',
    'SEO-Friendly Foundation',
    'Content Management System (CMS)',
    'Robust Security Measures',
    'Post-Launch Training & Support',
];

const testimonials = [
  { quote: 'Our new website has been a game-changer for our business. The design is beautiful and the user experience is seamless.', name: 'Jane Doe', company: 'Director of Operations, TechSolutions' },
  { quote: 'They took our vision and turned it into a reality that exceeded all expectations. The team was professional, responsive, and incredibly talented.', name: 'John Smith', company: 'Owner of The Corner Cafe' },
];

const faqs = [
  { q: 'How much does a new website cost?', a: 'The cost of a website depends on its complexity, features, and size. We provide custom quotes after an initial discovery call. Our typical projects start around $5,000.' },
  { q: 'How long will it take to build my website?', a: 'A standard business website usually takes 6-8 weeks from start to launch. E-commerce or custom web apps can take longer, depending on the requirements.' },
  { q: 'Can you help with content and SEO?', a: 'Yes, we build all our websites with an SEO-friendly foundation. We also offer content strategy and ongoing SEO services as an additional package to help you rank higher.' },
  { q: 'Will I be able to update the website myself?', a: 'Absolutely! We build most of our websites on user-friendly Content Management Systems (CMS) and provide you with training so you can easily update content, images, and blog posts.' },
];

export default function WebDesignPage() {
  return (
    <div className="space-y-20 md:space-y-32 py-12">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4">Custom Web Design to Elevate Your Online Presence</h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8">We build high-performance, user-focused websites that not only look stunning but also drive results and grow your business.</p>
        <Link href="/contact">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">Get a Free Consultation</Button>
        </Link>
      </section>

      {/* Portfolio Showcase */}
      <section>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Web Design Portfolio</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="overflow-hidden border-border hover:border-accent transition-colors">
              <CardHeader className="p-0">
                <Image src={`https://placehold.co/800x600.png`} alt={`Web project ${i}`} width={800} height={600} className="object-cover" data-ai-hint="website design" />
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="text-xl mb-2">E-commerce Platform {i}</CardTitle>
                <CardDescription>A full-featured online store for a fashion brand.</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      
      {/* My Web Design Services */}
      <section>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Types of Websites We Build</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {serviceTypes.map(item => (
                  <Card key={item.title} className="bg-card border-border text-center p-6 flex flex-col items-center">
                      {item.icon}
                      <h3 className="text-xl font-semibold mt-4 mb-2 text-primary-foreground">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.description}</p>
                  </Card>
              ))}
          </div>
      </section>

      {/* My Web Design Process */}
      <section>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Web Design Process</h2>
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

      {/* What's Included */}
      <section>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What's Included in Every Website Project</h2>
        <div className="max-w-3xl mx-auto grid grid-cols-2 gap-x-8 gap-y-4">
            {includedFeatures.map(feature => (
                <div key={feature} className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-accent mr-3" />
                    <span className="text-lg text-foreground">{feature}</span>
                </div>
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
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Have a Project in Mind?</h2>
        <p className="text-lg text-muted-foreground mb-8">Let's discuss how we can bring your vision to life with a stunning new website.</p>
        <Link href="/contact">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">Book Your Free Call</Button>
        </Link>
      </section>
    </div>
  );
}
