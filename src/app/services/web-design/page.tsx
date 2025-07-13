
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from '@/components/ui/carousel';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, LayoutTemplate, Store, Briefcase, Search, Rocket, Lightbulb, Users, BarChart, HeartHandshake, ExternalLink } from 'lucide-react';

const serviceTypes = [
  { icon: <Briefcase className="w-8 h-8 text-accent" />, title: 'Business Websites', description: 'Professional, lead-generating websites for small and large businesses.' },
  { icon: <Store className="w-8 h-8 text-accent" />, title: 'E-commerce Stores', description: 'Powerful and scalable online stores to sell your products globally.' },
  { icon: <LayoutTemplate className="w-8 h-8 text-accent" />, title: 'Portfolio Websites', description: 'Stunning, visual-first websites for creatives and professionals to showcase their work.' },
  { icon: <HeartHandshake className="w-8 h-8 text-accent" />, title: 'Therapist & Counselling Websites', description: 'Creating serene, professional, and confidential online spaces for therapists.' },
];

const processSteps = [
  { icon: <Lightbulb className="w-10 h-10 text-accent" />, step: '01', title: 'Strategy & Planning', description: 'We define your project goals, target audience, and create a roadmap for success.' },
  { icon: <Users className="w-10 h-10 text-accent" />, step: '02', title: 'UI/UX Design', description: 'We design an intuitive, user-friendly interface that provides an exceptional user experience.' },
  { icon: <HeartHandshake className="w-10 h-10 text-accent" />, step: '03', title: 'Development', description: 'Our developers bring the designs to life with clean, efficient, and scalable code.' },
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
  { quote: "Working with Ismail was a fantastic experience. He took my vision for Glide Kanban and translated it into a logo that's both modern and playful. The collaborative process was seamless, and his attention to detail ensured the final design was exactly what we needed to stand out.", name: 'Michael Willer', company: 'Founder of Glide Kanban' },
  { quote: "I was blown away by Ismail's creativity and his ability to bring our abstract concept of 'calm' to life. He was incredibly attentive to detail throughout the entire process, and the final brand identity has received so much positive feedback. I highly recommend him.", name: '', company: 'Founder of Calm London' },
];

const faqs = [
  { q: 'How much does a new website cost?', a: "Each project is different. The range is £300 - £1000+ depending on time, but please contact us for a detailed quote tailored to your specific needs." },
  { q: 'How long will it take to build my website?', a: "The timeline for a website build can range from one to eight weeks. The exact duration depends on the project's complexity, features, and the content required." },
  { q: 'Can you help with content and SEO?', a: 'Yes, we build all our websites with an SEO-friendly foundation. We also offer content strategy and ongoing SEO services as an additional package to help you rank higher.' },
];

const tranquilSitesImages = [
    { src: '/Tranquil/1.png', alt: 'Tranquil Sites homepage hero section', hint: 'therapy website homepage' },
    { src: '/Tranquil/2.png', alt: 'Tranquil Sites services overview', hint: 'therapy services' },
    { src: '/Tranquil/3.png', alt: 'Tranquil Sites detailed about page', hint: 'therapist profile' },
    { src: '/Tranquil/4.png', alt: 'Tranquil Sites resource page mockup', hint: 'blog articles' },
    { src: '/Tranquil/5.png', alt: 'Tranquil Sites secure contact form', hint: 'secure contact form' },
];

const individualTherapistImages = [
    { src: 'https://placehold.co/1200x800.png', alt: 'Individual therapist website homepage', hint: 'professional therapist website' },
    { src: 'https://placehold.co/1200x800.png', alt: 'Specialisms section on therapist website', hint: 'therapy specialism icons' },
    { src: 'https://placehold.co/1200x800.png', alt: 'About the therapist section', hint: 'therapist personal photo' },
    { src: 'https://placehold.co/1200x800.png', alt: 'Mobile responsive view of the website', hint: 'responsive design' },
    { src: 'https://placehold.co/1200x800.png', alt: 'Booking appointment call to action', hint: 'online booking' },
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

      {/* Featured Work Section */}
      <section>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Featured Work</h2>
        <Tabs defaultValue="tranquil-sites" className="w-full max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-4 h-auto">
            <TabsTrigger value="tranquil-sites">Tranquil Sites</TabsTrigger>
            <TabsTrigger value="project-2">Individual Therapist</TabsTrigger>
            <TabsTrigger value="project-3">Project Three (Coming Soon)</TabsTrigger>
            <TabsTrigger value="project-4">Project Four (Coming Soon)</TabsTrigger>
          </TabsList>

          <TabsContent value="tranquil-sites" className="mt-8">
            <Card className="border-border bg-card overflow-hidden">
              <CardContent className="p-6">
                <Carousel className="w-full rounded-lg mb-6 border border-border">
                  <CarouselContent>
                    {tranquilSitesImages.map((image, index) => (
                      <CarouselItem key={index}>
                        <div className="aspect-video relative">
                          <Image src={image.src} fill alt={image.alt} className="object-cover" data-ai-hint={image.hint} />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="left-4" />
                  <CarouselNext className="right-4" />
                </Carousel>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  The goal for Tranquil Sites was to create a calming, professional, and user-friendly digital space. The design focuses on building trust with a serene color palette and providing clear, accessible information about services and fees, ensuring potential clients feel safe and supported from their very first click.
                </p>
                <a href="https://studio--tranquil-sites.us-central1.hosted.app/" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                    View Live Demo <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="project-2" className="mt-8">
            <Card className="border-border bg-card overflow-hidden">
              <CardContent className="p-6">
                <Carousel className="w-full rounded-lg mb-6 border border-border">
                  <CarouselContent>
                    {individualTherapistImages.map((image, index) => (
                      <CarouselItem key={index}>
                        <div className="aspect-video relative">
                          <Image src={image.src} fill alt={image.alt} className="object-cover" data-ai-hint={image.hint} />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="left-4" />
                  <CarouselNext className="right-4" />
                </Carousel>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  This website for an individual practitioner focuses on creating a personal and welcoming online presence. The design highlights the therapist's unique approach and specialisms, making it easy for potential clients to connect and book a session.
                </p>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                    View Live Demo <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </CardContent>
            </Card>
          </TabsContent>
          
          {['project-3', 'project-4'].map(tab => (
            <TabsContent key={tab} value={tab} className="mt-8">
              <Card className="border-border bg-card">
                <CardContent className="p-16 flex flex-col items-center justify-center text-center min-h-[400px]">
                  <h3 className="text-2xl font-bold text-primary mb-2">New Case Study In Progress</h3>
                  <p className="text-muted-foreground max-w-md">
                    We are currently documenting another exciting web design project. Please check back soon for a detailed look into our process and the final result.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </section>
      
      {/* My Web Design Services */}
      <section>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Types of Websites We Build</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {serviceTypes.map(item => (
                  <Card key={item.title} className="bg-card border-border text-center p-6 flex flex-col items-center">
                      {item.icon}
                      <h3 className="text-xl font-semibold mt-4 mb-2 text-primary">{item.title}</h3>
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
                <h3 className="text-lg font-bold text-primary">{step.step}. {step.title}</h3>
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
            <Card key={t.company} className="bg-card border-border">
              <CardContent className="p-8">
                <p className="text-lg italic text-foreground mb-6">"{t.quote}"</p>
                {t.name && <p className="font-bold text-primary">{t.name}</p>}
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
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Have a Project in Mind?</h2>
        <p className="text-lg text-muted-foreground mb-8">Let's discuss how we can bring your vision to life with a stunning new website.</p>
        <Link href="/contact">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">Book Your Free Call</Button>
        </Link>
      </section>
    </div>
  );
}
