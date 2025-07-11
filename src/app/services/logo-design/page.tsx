
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, Palette, DraftingCompass, Bot, Milestone, Briefcase, Lightbulb, Users, BarChart, FileText, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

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
  { quote: "Working with Ismail was a fantastic experience. He took my vision for Glide Kanban and translated it into a logo that's both modern and playful. The collaborative process was seamless, and his attention to detail ensured the final design was exactly what we needed to stand out.", name: 'Michael Willer', company: 'Founder of Glide Kanban' },
  { quote: "I was blown away by Ismail's creativity and his ability to bring our abstract concept of 'calm' to life. He was incredibly attentive to detail throughout the entire process, and the final brand identity has received so much positive feedback. I highly recommend him.", name: '', company: 'Founder of Calm London' },
];

const faqs = [
  { q: 'How long does the logo design process take?', a: 'Typically, a logo design project takes 2-4 weeks from our initial discovery call to final file delivery. This can vary depending on the complexity and the number of revisions.' },
  { q: 'What do I need to provide to get started?', a: 'To start, you just need to fill out our initial questionnaire. This gives us insight into your company, your target audience, your competitors, and your design preferences.' },
  { q: 'How many revisions can I make?', a: 'The number of revisions depends on the package you choose. Our Professional package is the most popular and includes 5 rounds of revisions, which is typically more than enough to perfect the design.' },
  { q: 'Will I own the copyright to my logo?', a: 'Absolutely. Upon final payment, we transfer the full copyright of the final logo design to you. You will have 100% ownership.' },
];

const processProjects = [
  {
    id: 'glide-kanban',
    name: 'Glide Kanban',
    externalUrl: 'https://www.glidekanban.app/',
    stages: [
      {
        title: 'The Challenge: A Modern Identity for Mobile Productivity',
        description: "The project began with a clear brief from the client, Mikes. He needed a modern, minimalist, and playful logo for 'Glide Kanban,' a new mobile productivity app designed for professionals. The logo had to compete with established players like Notion and Trello, while visually conveying the core concept of swiping cards.",
        images: [
          { src: '/glide/1.png', alt: 'Glide Kanban Moodboard 1', hint: 'minimalist ui' },
          { src: '/glide/2.png', alt: 'Glide Kanban Moodboard 2', hint: 'productivity app' },
          { src: '/glide/3.png', alt: 'Glide Kanban Moodboard 3', hint: 'clean interface' },
          { src: '/glide/4.png', alt: 'Glide Kanban Moodboard 4', hint: 'modern design' },
        ],
        gridCols: 2,
      },
      {
        title: "Initial Concepts & The Client's Choice",
        description: "Based on the initial brief and moodboard, we developed several unique concepts. While exploring different avenues, one concept immediately resonated with the client: an abstract mark representing swiping cards. This design captured the 'glide' motion and the essence of a Kanban board, setting a clear direction for the project.",
        images: [
          { src: '/glide/5.png', alt: 'Abstract Logo Concept', hint: 'abstract logo concept' },
          { src: '/glide/6.png', alt: 'Swiping Cards Logo Concept', hint: 'swiping cards logo' },
          { src: '/glide/7.png', alt: 'Letter G Logo Concept', hint: 'letter G logo' },
        ],
        gridCols: 3,
      },
      {
        title: 'The Color Journey: Nailing the Perfect Palette',
        description: "Collaboration was key to finding the perfect color palette. The client felt the initial colors weren't vibrant enough, requesting something 'darker and more saturated' to stand out. Through an iterative process, we explored a range between 'The art of seduction' and 'Fandango,' ultimately landing somewhere between a combination of both colors. Mikes' feedback was clear: this vibrant palette would 'make people stop and look,' giving the app a memorable and energetic presence.",
        images: [
          { src: '/glide/colors1.png', alt: 'Glide Kanban initial color concepts', hint: 'logo color options' },
          { src: '/glide/colors2.png', alt: 'Glide Kanban color exploration', hint: 'logo color exploration' },
          { src: '/glide/colors4.png', alt: 'Glide Kanban Logo with color options', hint: 'logo color palette' },
        ],
        gridCols: 3,
      },
      {
        title: 'Brand Color Palette',
        description: 'The final palette combines bold, seductive pinks with classic black and white to create a modern, high-contrast look that is both playful and professional.',
        colors: [
          { name: 'The art of seduction', hex: '#D60898' },
          { name: 'Fandango', hex: '#b53389' },
          { name: 'Black', hex: '#000000' },
          { name: 'White', hex: '#ffffff' },
        ]
      },
      {
        title: 'The Final Design: Glide Kanban',
        description: "After refining the concept and color palette through close collaboration, we arrived at the final logo. The design perfectly captures the brand's essence of fluid, accessible task management, using a slight gradient in the Fandango to add depth and dynamism. It's a modern, clean, and playful mark ready to make an impact.",
        images: [
          { src: '/glide/GlideLogo.png', alt: 'Glide Kanban Final Logo', hint: 'kanban app logo pink' },
        ],
        gridCols: 1,
      },
      {
        title: 'App-Ready: Light & Dark Mode Icons',
        description: "The final step was to translate the new brand identity into practical, real-world assets. As per the client's request, we delivered production-ready app icons for both light and dark modes, ensuring a seamless and beautiful user experience on any device.",
        images: [
          { src: '/glide/Glideapplight2.png', alt: 'Glide Kanban App Icon - Light Mode', hint: 'app icon light' },
          { src: '/glide/GlideappDark2.png', alt: 'Glide Kanban App Icon - Dark Mode', hint: 'app icon dark' },
        ],
        gridCols: 2,
        imageContainerClass: 'aspect-square rounded-[2.5rem]',
      },
    ]
  },
  {
    id: 'calm-london',
    name: 'Calm London',
    stages: [
      {
        title: "The Challenge: An Abstract Identity for a Foundation",
        description: "The project began with a client who had a strong conceptual vision. The brief was to create a brand identity that represented 'calm' through an abstract logo.",
      },
      {
        title: 'Concept Exploration',
        description: "Our initial exploration was broad, testing various abstract designs. Through this process, we discovered that specific, recognizable imagery could detract from the universal feeling of 'calm.' This key insight led us to pivot towards a clean, minimalist aesthetic, which would form the foundation of the brand's identity.",
        images: [
          { src: '/calm/concept1.jpg', alt: 'Calm London Concept 1', hint: 'abstract logo concept' },
          { src: '/calm/concept2.jpg', alt: 'Calm London Concept 2', hint: 'geometric logo' },
          { src: '/calm/concept3.jpg', alt: 'Calm London Concept 3', hint: 'minimalist typography' },
          { src: '/calm/concept4.jpg', alt: 'Calm London Concept 4', hint: 'logo design idea' },
        ],
        gridCols: 2,
      },
      {
        title: 'New Direction / Color Journey',
        description: "Having committed to a minimalist approach, we introduced a clean geometric background to provide structure and visual interest without being overly descriptive. We then embarked on a color journey, experimenting with a range of blues to find a palette that evoked trust, peace, and clarity, ensuring the final choice was both serene and professional.",
        images: [
          { src: '/calm/color.jpg', alt: 'Calm London Color Palette', hint: 'blue color palette', contain: true },
          { src: '/calm/color2.jpg', alt: 'Calm London Color Palette 2', hint: 'color options', contain: true },
          { src: '/calm/color3.jpg', alt: 'Calm London Color Palette 3', hint: 'brand colors' },
        ],
        gridCols: 3,
      },
      {
        title: 'Final Brand Palette',
        description: 'The final palette uses a harmonious range of blues to create a feeling of calm and professionalism, ensuring the brand feels both welcoming and trustworthy.',
        colors: [
          { name: 'Picton Blue', hex: '#49bdef' },
          { name: 'Curious Blue', hex: '#1a7bd6' },
          { name: 'Seagull', hex: '#75bce5' },
          { name: 'White', hex: '#FFFFFF' },
        ]
      },
      {
        title: 'The Final Design: Calm London',
        description: "The final logo is a result of a truly collaborative partnership. The abstract, geometric mark, paired with clean typography, successfully meets the brief for a versatile and universally appealing brand identity.",
        images: [
          { src: '/calm/final-logo.jpg', alt: 'Calm London Final Logo', hint: 'abstract foundation logo' },
        ],
        gridCols: 1,
      },
    ],
    externalUrl: 'https://calm.london',
  },
  {
    id: 'nomad-coffee',
    name: 'Nomad Coffee',
    stages: [
      {
        title: 'Moodboard & Inspiration',
        description: 'For Nomad Coffee, a brand for adventurous spirits, the moodboard was filled with rustic textures, travel-inspired imagery, and warm, inviting colors. The aesthetic is artisanal and grounded.',
        images: [
          { src: 'https://placehold.co/600x400.png', alt: 'Nomad Coffee Moodboard 1', hint: 'coffee beans' },
          { src: 'https://placehold.co/600x400.png', alt: 'Nomad Coffee Moodboard 2', hint: 'mountain landscape' },
        ],
        gridCols: 2,
      },
      {
        title: 'Initial Sketches',
        description: 'We sketched concepts that blended elements of travel (like compasses and maps) with coffee (beans and cups). Hand-drawn lettering was a key focus to achieve a personal, crafted feel.',
        images: [
          { src: 'https://placehold.co/800x600.png', alt: 'Nomad Coffee Sketches', hint: 'hand-drawn logo' },
        ],
        gridCols: 1,
      },
      {
        title: 'Brand Color Palette',
        description: 'The Nomad palette is warm, earthy, and inviting, reflecting the artisanal nature of the brand. We chose rich coffee and clay tones to create a sense of authenticity and comfort, like a perfectly brewed cup of coffee.',
        colors: [
          { name: 'Rich Coffee', hex: '#6f4e37' },
          { name: 'Warm Clay', hex: '#c9a66b' },
          { name: 'Cream', hex: '#f3e9d2' },
          { name: 'Charcoal', hex: '#1a1a1a' },
        ]
      },
      {
        title: 'Digital Variations',
        description: 'In the digital stage, we developed several badge-style logos that would work well on packaging and merchandise. We chose typefaces with character and a hand-rendered quality.',
        images: [
          { src: 'https://placehold.co/600x400.png', alt: 'Nomad Coffee Digital Variation 1', hint: 'coffee shop logo' },
          { src: 'https://placehold.co/600x400.png', alt: 'Nomad Coffee Digital Variation 2', hint: 'vintage badge logo' },
        ],
        gridCols: 2,
      },
      {
        title: 'The Final Logo',
        description: 'The final logo is a circular badge that feels like a stamp from a well-traveled passport. It combines a simple mountain range icon with a warm, friendly script, perfect for a brand that\'s all about great coffee and adventure.',
        images: [
          { src: 'https://placehold.co/800x600/6f4e37/ffffff?text=Nomad', alt: 'Nomad Coffee Final Logo', hint: 'artisanal coffee logo' },
        ],
        gridCols: 1,
      }
    ]
  }
];


export default function LogoDesignPage() {
  return (
    <div className="space-y-20 md:space-y-32 py-12">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Strategic Logo Design for Brands That Matter</h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8">We craft unique, memorable logos that form the foundation of your brand identity and connect with your audience.</p>
        <Link href="/contact">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">Start Your Project</Button>
        </Link>
      </section>

      {/* Our Process in Action */}
      <section>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">From Concept to Creation</h2>
        <Tabs defaultValue={processProjects[0].id} className="w-full max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 h-auto mb-8">
            {processProjects.map((project) => (
              <TabsTrigger key={project.id} value={project.id} className="py-2">{project.name}</TabsTrigger>
            ))}
          </TabsList>
          
          {processProjects.map((project) => (
            <TabsContent key={project.id} value={project.id} className="space-y-16">
               {project.id === 'nomad-coffee' ? (
                <div className="text-center py-16 max-w-2xl mx-auto">
                  <h3 className="text-3xl font-headline font-semibold mb-4 text-primary">New Case Study Coming Soon...</h3>
                  <p className="text-lg text-muted-foreground">
                    I'm currently putting the finishing touches on another exciting project. Check back soon to see the full design process.
                  </p>
                </div>
              ) : (
                <>
                  {project.stages.map((stage, stageIndex) => {
                    if ((stage as any).colors) {
                      const colorStage = stage as any;
                      // Special style for the Brand Colors stage
                      return (
                        <section key={stageIndex}>
                          <div className="text-center mb-12">
                            <h3 className="text-3xl md:text-4xl font-bold text-primary">{stage.title}</h3>
                            <p className="mt-3 text-lg text-muted-foreground max-w-3xl mx-auto">{stage.description}</p>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
                            {colorStage.colors.map((color: any) => (
                              <div key={color.hex} className="text-center">
                                <div className={`h-32 w-full rounded-lg shadow-md ${color.hex === '#f3e9d2' || color.hex === '#dbe4ee' || color.hex.toLowerCase() === '#ffffff' || color.hex === '#F4F4F4' ? 'border border-border' : ''}`} style={{ backgroundColor: color.hex }}></div>
                                <h4 className="mt-4 font-bold text-lg text-foreground">{color.name}</h4>
                                <p className="text-muted-foreground font-mono">{color.hex}</p>
                              </div>
                            ))}
                          </div>
                        </section>
                      );
                    }

                    // Default style for other stages
                    return (
                      <section key={stageIndex} className="text-left space-y-8">
                        <div className="max-w-3xl">
                          <h3 className="text-3xl font-headline font-semibold mb-4 text-primary">{stage.title}</h3>
                          <p className="text-lg text-muted-foreground">{stage.description}</p>
                        </div>
                        
                        {(stage as any).images && (
                            <div className={`grid grid-cols-1 ${stage.gridCols === 3 ? 'md:grid-cols-3' : stage.gridCols === 2 ? 'md:grid-cols-2' : ''} gap-8`}>
                            {(stage as any).images.map((image: any, imgIndex: number) => (
                                <div key={imgIndex} className={cn(
                                    "relative overflow-hidden border border-border shadow-xl",
                                    image.contain ? 'bg-white' : '',
                                    (stage as any).imageContainerClass || "aspect-[4/3] rounded-lg"
                                )}>
                                <Image
                                    src={image.src}
                                    alt={image.alt}
                                    fill
                                    className={cn(
                                      image.contain ? 'object-contain p-2' : 'object-cover'
                                    )}
                                    data-ai-hint={image.hint}
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                                </div>
                            ))}
                            </div>
                        )}
                      </section>
                    );
                  })}
                  {project.externalUrl && (
                    <section className="text-center pt-8">
                      <a href={project.externalUrl} target="_blank" rel="noopener noreferrer">
                        <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                          Visit Website <ExternalLink className="ml-2" />
                        </Button>
                      </a>
                    </section>
                  )}
                </>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </section>
      
      {/* What's Included */}
      <section>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What's Included in Every Logo Project</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {includedItems.map(item => (
                  <Card key={item.title} className="bg-card border-border text-center p-6 flex flex-col items-center">
                      {item.icon}
                      <h3 className="text-xl font-semibold mt-4 mb-2 text-primary">{item.title}</h3>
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
                <h3 className="text-lg font-bold text-primary">{step.step}. {step.title}</h3>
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
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Ready to Build Your Brand?</h2>
        <p className="text-lg text-muted-foreground mb-8">Let's create a logo that tells your story and sets you apart.</p>
        <Link href="/contact">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">Get in Touch</Button>
        </Link>
      </section>
    </div>
  );
}

    