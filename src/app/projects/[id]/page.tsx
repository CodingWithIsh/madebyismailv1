
'use client';

import { getProjectById, projects as staticProjectsList } from '@/lib/projects';
import type { Project } from '@/lib/types';
import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ExternalLink, MessageCircle, DraftingCompass, Rocket, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import ProjectGalleryClient from '@/components/sections/ProjectGalleryClient';
import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const liveDemos = [
  {
    title: 'Live Project Demo: Tranquil Sites',
    description: 'Take a look at a live website built for a therapy practice. This demo showcases a clean, calming design focused on user trust, clear navigation, and a professional aesthetic.',
    imageUrl: '/Tranquil/1.png',
    imageAlt: 'Tranquil Sites live demo preview',
    imageHint: 'calm website design',
    liveUrl: 'https://studio--tranquil-sites.us-central1.hosted.app/fees',
  },
  {
    title: 'Live Project Demo: Individual Therapist',
    description: 'This website for an individual practitioner establishes a warm, professional, and trustworthy digital presence, making it easy to book a consultation.',
    imageUrl: '/Ben/1.png',
    imageAlt: 'Individual therapist website live demo preview',
    imageHint: 'professional therapist website',
    liveUrl: 'https://template.madebyismail.com',
  },
];


const ProjectPageClient = ({ project }: { project: Project | undefined }) => {
  const [currentDemoIndex, setCurrentDemoIndex] = useState(0);

  const nextDemo = () => {
    setCurrentDemoIndex((prevIndex) => (prevIndex + 1) % liveDemos.length);
  };

  const prevDemo = () => {
    setCurrentDemoIndex((prevIndex) => (prevIndex - 1 + liveDemos.length) % liveDemos.length);
  };
  
  if (!project) {
    return (
      <div className="text-center py-10">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <p className="text-muted-foreground mb-6">Sorry, we couldn't find the project you're looking for.</p>
        <Link href="/">
          <Button variant="default">
            <ArrowLeft size={16} className="mr-2" /> Back to Home
          </Button>
        </Link>
      </div>
    );
  }

  // Special layout for the First Step Digital project
  if (project.id === 'first-step-digital') {
    const processSteps = [
      {
        icon: <MessageCircle className="w-10 h-10 text-accent" />,
        title: '01. Discover & Plan',
        description: "It all begins with a simple, relaxed conversation. We listen to your unique vision and needs, and then craft a clear, strategic plan for your website.",
      },
      {
        icon: <DraftingCompass className="w-10 h-10 text-accent" />,
        title: '02. Design & Build',
        description: "This is where we do the work. Our team meticulously designs and builds your website from the ground up, blending professional design with a secure structure.",
      },
      {
        icon: <Rocket className="w-10 h-10 text-accent" />,
        title: '03. Launch & Support',
        description: "The final step is a seamless launch. We handle all the technical details, delivering a picture-perfect final product and offering ongoing support to keep it running smoothly.",
      }
    ];

    return (
      <div className="max-w-5xl mx-auto">
        <Link href="/">
          <Button variant="outline" className="mb-8 group">
            <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform duration-300" /> Back to Projects
          </Button>
        </Link>

        <div className="space-y-20 md:space-y-24 py-8">
          <section>
            <header className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4 text-primary">The First Step Session</h1>
              <p className="text-xl text-muted-foreground">Co-create your brand blueprint and get a free demo site.</p>
            </header>
            <div className="mt-12">
              <Image
                src="/Firststep/firststep1.png"
                alt="First Step Digital homepage showcase"
                width={1200}
                height={800}
                className="rounded-lg shadow-xl mx-auto border border-border"
                priority
                data-ai-hint="website homepage"
              />
            </div>
          </section>

          <section className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-headline font-semibold mb-4 text-primary">A New Way to Build Your Online Presence</h2>
            <p className="text-muted-foreground leading-relaxed">
              We've transformed the traditional web design process into an interactive, co-creative experience. Our "First Step Session" is a guided journey where you'll use our Brand Clarity AI to define your unique brand identity—from colors and fonts to your core message. Once you've created your brand kit, we'll use it to build you a free, no-obligation demo homepage. It's the perfect way to see your vision come to life before committing.
            </p>
            <div className="mt-8">
              <a href="https://brandkit.madebyismail.com" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Sparkles className="mr-2" />
                  Start Your Free Demo Session
                </Button>
              </a>
            </div>
          </section>

          <section className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-headline font-semibold mb-4 text-primary">Our Approach: Empathy-Led Design & Secure Foundations</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our philosophy is that a therapist's website is more than just code and images; it's a seamless extension of their practice. We specialise in translating the core values of a therapeutic approach—empathy, safety, confidentiality—into a digital experience. Every design choice is made with the end-client in mind, ensuring the final website is not only beautiful and professional but also fundamentally reassuring. We build on modern, secure frameworks and prioritise features like encrypted contact forms to protect client privacy from the very first interaction.
            </p>
          </section>

          <section className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-headline font-semibold mb-4 text-center text-primary">A Simple, Three-Step Journey</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              We've refined our process to be as clear and stress-free as possible for busy practitioners.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {processSteps.map((step) => (
                <Card key={step.title} className="bg-card border-border text-center p-6 flex flex-col items-center">
                  <div className="bg-card border-2 border-accent rounded-full w-20 h-20 flex items-center justify-center mb-4 z-10">{step.icon}</div>
                  <CardTitle className="text-xl font-bold text-primary mb-2">{step.title}</CardTitle>
                  <CardDescription className="text-muted-foreground text-sm">{step.description}</CardDescription>
                </Card>
              ))}
            </div>
          </section>

          <section className="bg-card border border-border rounded-lg p-8 md:p-12 text-center max-w-3xl mx-auto">
             <h2 className="text-3xl font-headline font-semibold mb-4 text-primary">Our No-Risk Guarantee: Pay Only If You Love It</h2>
             <p className="text-muted-foreground leading-relaxed">
              Trust is the foundation of any good therapeutic relationship, and we believe it should be the foundation of our partnership, too. We are so confident in our ability to create a website that you will be proud of that we build the initial draft with no upfront cost. You only decide to move forward with the project after you have seen the result and are 100% satisfied. It's a risk-free first step.
             </p>
          </section>

          {/* Live Project Demo Section */}
          <section className="bg-card border border-border rounded-lg p-8 md:p-12 relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentDemoIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-2 gap-8 md:gap-12 items-center"
              >
                <div className="relative aspect-video rounded-md overflow-hidden shadow-lg">
                  <Image
                    src={liveDemos[currentDemoIndex].imageUrl}
                    alt={liveDemos[currentDemoIndex].imageAlt}
                    fill
                    className="object-cover"
                    data-ai-hint={liveDemos[currentDemoIndex].imageHint}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <h2 className="text-3xl font-headline font-semibold mb-4 text-primary">{liveDemos[currentDemoIndex].title}</h2>
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    {liveDemos[currentDemoIndex].description}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a href={liveDemos[currentDemoIndex].liveUrl} target="_blank" rel="noopener noreferrer">
                       <Button size="lg" className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
                         View Live Demo
                         <ExternalLink className="ml-2" />
                       </Button>
                    </a>
                    <Link href="/services/web-design">
                      <Button size="lg" variant="outline" className="w-full sm:w-auto">See Web Design Services</Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            
            <div className="absolute inset-y-0 left-2 md:left-4 flex items-center z-10">
              <Button variant="ghost" size="icon" onClick={prevDemo} className="rounded-full bg-black/30 hover:bg-black/50 text-white">
                <ChevronLeft />
              </Button>
            </div>
            <div className="absolute inset-y-0 right-2 md:right-4 flex items-center z-10">
              <Button variant="ghost" size="icon" onClick={nextDemo} className="rounded-full bg-black/30 hover:bg-black/50 text-white">
                <ChevronRight />
              </Button>
            </div>
          </section>

          {project.caseStudy.images && project.caseStudy.images.length > 0 && (
            <section>
              <h2 className="text-3xl font-headline font-semibold mb-8 text-center text-primary">Examples of Our Work</h2>
              <ProjectGalleryClient images={project.caseStudy.images} />
            </section>
          )}

          <section className="bg-card border border-border rounded-lg p-8 md:p-16 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Ready to Create Your Digital Front Door?</h2>
            <p className="text-lg text-muted-foreground mb-8">If you're ready to create a professional online presence that truly reflects the quality of your practice, I'd love to hear from you.</p>
            <Link href="/contact">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">Book a Free Discovery Call</Button>
            </Link>
          </section>
        </div>
      </div>
    );
  }

  // Default layout for all other projects
  return (
    <div className="max-w-4xl mx-auto py-8 space-y-12">
      <Link href="/">
         <Button variant="outline" className="mb-8 group">
            <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform duration-300" /> Back to Projects
          </Button>
      </Link>

      <article>
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-headline font-bold mb-3 text-primary">{project.title}</h1>
          <Badge variant="secondary" className="text-lg bg-primary/10 text-primary border border-primary/30">{project.type}</Badge>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.keywords.map(keyword => (
              <Badge key={keyword} variant="outline" className="border-accent/50 text-accent/90">{keyword}</Badge>
            ))}
          </div>
        </header>

        {project.caseStudy.images && project.caseStudy.images.length > 0 && (
          <div className="mb-12 rounded-lg overflow-hidden border border-border">
             <ProjectGalleryClient images={[project.caseStudy.images[0]]} />
          </div>
        )}
        
        <Card className="mb-12 bg-card shadow-sm">
          <CardHeader>
            <CardTitle className="text-2xl font-headline text-primary">Project Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-foreground leading-relaxed">{project.shortDescription}</p>
          </CardContent>
        </Card>

        <Separator className="my-12" />

        <section className="space-y-8">
          <div>
            <h2 className="text-3xl font-headline font-semibold mb-4 text-primary">The Challenge</h2>
            <p className="text-foreground leading-relaxed">{project.caseStudy.problem}</p>
          </div>

          <div>
            <h2 className="text-3xl font-headline font-semibold mb-4 text-primary">Our Solution</h2>
            <p className="text-foreground leading-relaxed">{project.caseStudy.solution}</p>
          </div>

          <div>
            <h2 className="text-3xl font-headline font-semibold mb-4 text-primary">The Process</h2>
            <ul className="list-disc list-outside ml-5 space-y-2 text-foreground">
              {project.caseStudy.process.map((step, index) => (
                <li key={index} className="leading-relaxed">{step}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-3xl font-headline font-semibold mb-4 text-primary">The Impact</h2>
            <p className="text-foreground leading-relaxed">{project.caseStudy.impact}</p>
          </div>
        </section>

        {project.caseStudy.images && project.caseStudy.images.length > 1 && (
          <>
            <Separator className="my-12" />
            <section>
              <h2 className="text-3xl font-headline font-semibold mb-8 text-center text-primary">Project Gallery</h2>
              <ProjectGalleryClient images={project.caseStudy.images.slice(1)} />
            </section>
          </>
        )}
         {project.externalUrl && (
          <>
            <Separator className="my-12" />
            <div className="text-center">
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="default" size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  Visit Live Website <ExternalLink size={18} className="ml-2" />
                </Button>
              </a>
            </div>
          </>
        )}
      </article>
    </div>
  );
}

// New Main Component to handle data fetching
interface ProjectPageParams {
  id: string;
}

export default function ProjectPage({ params }: { params: ProjectPageParams }) {
  const [project, setProject] = useState<Project | undefined>(undefined);

  useEffect(() => {
    const fetchProject = async () => {
      const foundProject = await getProjectById(params.id);
      setProject(foundProject);
    };
    fetchProject();
  }, [params.id]);

  return <ProjectPageClient project={project} />;
}


// This function should remain for static generation if you use it.
export async function generateStaticParams() {
  return staticProjectsList.map((project) => ({
    id: project.id,
  }));
}
