
import { getProjectById } from '@/lib/projects';
import type { Project } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";

interface ProjectPageParams {
  id: string;
}

export async function generateStaticParams() {
  const { projects } = await import('@/lib/projects');
  return projects.map((project) => ({
    id: project.id,
  }));
}

export default function ProjectPage({ params }: { params: ProjectPageParams }) {
  const project = getProjectById(params.id);

  if (!project) {
    return (
      <div className="text-center py-10">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <p className="text-muted-foreground mb-6">Sorry, we couldn't find the project you're looking for.</p>
        <Link href="/" legacyBehavior passHref>
          <Button variant="default">
            <ArrowLeft size={16} className="mr-2" /> Back to Home
          </Button>
        </Link>
      </div>
    );
  }

  const isCalmLondon = project.id === 'calm-london-branding';
  const mainCalmLondonImage = "https://placehold.co/1200x800.png"; // Placeholder: Replace with /calm.jpg after adding to public folder

  return (
    <div className="max-w-4xl mx-auto py-8 space-y-12">
      <Link href="/" legacyBehavior passHref>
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

        {isCalmLondon ? (
          <Carousel className="w-full max-w-3xl mx-auto mb-12 shadow-lg border border-border rounded-lg overflow-hidden" opts={{loop: true}}>
            <CarouselContent>
              <CarouselItem>
                <div className="aspect-[3/2] relative">
                  <Image
                    src={mainCalmLondonImage} // IMPORTANT: Replace this with /calm.jpg once you add calm.jpg to your public folder
                    alt={`${project.title} main showcase`}
                    fill
                    className="object-cover"
                    priority
                    data-ai-hint="main brand"
                  />
                </div>
                 <p className="text-center text-sm text-muted-foreground mt-2">Main Brand Image (Replace with your calm.jpg)</p>
              </CarouselItem>
              {project.caseStudy.images?.map((img, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-[3/2] relative">
                    <Image
                      src={img.url}
                      alt={img.alt}
                      fill
                      className="object-cover"
                      data-ai-hint={img.hint || 'website snapshot'}
                    />
                  </div>
                  <p className="text-center text-sm text-muted-foreground mt-2">{img.alt}</p>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-[-50px] md:left-[-60px]" />
            <CarouselNext className="right-[-50px] md:right-[-60px]" />
          </Carousel>
        ) : (
          <div className="aspect-[16/9] relative w-full rounded-md overflow-hidden shadow-sm mb-12 border border-border">
            <Image
              src={project.imageUrl}
              alt={project.imageAlt}
              fill
              className="object-cover"
              priority
              data-ai-hint={project.aiHint || project.type.toLowerCase()}
            />
          </div>
        )}
        
        <Card className="mb-12 bg-card shadow-sm">
          <CardHeader>
            <CardTitle className="text-2xl font-headline text-primary-foreground">Project Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-muted-foreground leading-relaxed">{project.shortDescription}</p>
          </CardContent>
        </Card>

        <Separator className="my-12" />

        <section className="space-y-8">
          <div>
            <h2 className="text-3xl font-headline font-semibold mb-4 text-primary-foreground">The Challenge</h2>
            <p className="text-muted-foreground leading-relaxed">{project.caseStudy.problem}</p>
          </div>

          <div>
            <h2 className="text-3xl font-headline font-semibold mb-4 text-primary-foreground">Our Solution</h2>
            <p className="text-muted-foreground leading-relaxed">{project.caseStudy.solution}</p>
          </div>

          <div>
            <h2 className="text-3xl font-headline font-semibold mb-4 text-primary-foreground">The Process</h2>
            <ul className="list-disc list-outside ml-5 space-y-2 text-muted-foreground">
              {project.caseStudy.process.map((step, index) => (
                <li key={index} className="leading-relaxed">{step}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-3xl font-headline font-semibold mb-4 text-primary-foreground">The Impact</h2>
            <p className="text-muted-foreground leading-relaxed">{project.caseStudy.impact}</p>
          </div>
        </section>

        {/* Conditional rendering for additional gallery images if not Calm London, or if Calm London has other images besides carousel ones */}
        {(!isCalmLondon && project.caseStudy.images && project.caseStudy.images.length > 0) && (
          <>
            <Separator className="my-12" />
            <section>
              <h2 className="text-3xl font-headline font-semibold mb-8 text-center text-primary-foreground">Project Gallery</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.caseStudy.images.map((img, index) => (
                  <div key={index} className="aspect-video relative rounded-md overflow-hidden shadow-sm border border-border">
                    <Image
                      src={img.url}
                      alt={img.alt}
                      fill
                      className="object-cover"
                      data-ai-hint={img.hint || 'design detail'}
                    />
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </article>
    </div>
  );
}

