
import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ExternalLink as ExternalLinkIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ProjectShowcaseItemProps {
  project: Project;
  index: number;
}

export default function ProjectShowcaseItem({ project, index }: ProjectShowcaseItemProps) {
  const isReversed = index % 2 !== 0;
  const isComingSoon = project.title === 'Apex Industries' || project.title === 'Nomad Coffee';

  if (isComingSoon) {
    return (
      <article>
        <div className={`flex flex-col md:flex-row gap-8 md:gap-12 items-center ${isReversed ? 'md:flex-row-reverse' : ''}`}>
          <div className="md:w-1/2 w-full">
            <div className="block rounded-2xl overflow-hidden shadow-lg border border-border aspect-[4/3] bg-card flex items-center justify-center">
              <Image
                src="https://placehold.co/800x600/0f0f0f/333333?text=Coming+Soon"
                alt="Work coming soon placeholder"
                width={800}
                height={600}
                className="object-cover w-full h-auto"
                data-ai-hint="placeholder abstract"
              />
            </div>
          </div>
          <div className="md:w-1/2 w-full md:px-4">
            <h3 className="text-3xl lg:text-4xl font-headline text-foreground mb-2">Work Coming Soon...</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed text-base">This case study is being polished and will be available shortly. Check back soon!</p>
          </div>
        </div>
      </article>
    );
  }

  // Determine link properties for the text link based on project ID or default behavior
  let linkText: string;
  let LinkIconComponent: React.ElementType;
  let actualHref: string;
  let isExternalLink: boolean;
  let ActualLinkComponent: React.ElementType;

  if (project.id === 'first-step-digital') {
    linkText = "Learn more";
    LinkIconComponent = ArrowRight;
    actualHref = `/projects/${project.id}`;
    isExternalLink = false;
    ActualLinkComponent = Link;
  } else if (project.id === 'calm-london-branding') {
    linkText = "View Case Study";
    LinkIconComponent = ArrowRight;
    actualHref = `/services/logo-design`;
    isExternalLink = false;
    ActualLinkComponent = Link;
  } else {
    // Default behavior for other projects, including first-step-session
    isExternalLink = !!project.externalUrl;
    actualHref = project.externalUrl || `/projects/${project.id}`;
    ActualLinkComponent = isExternalLink ? 'a' : Link;
    if (isExternalLink) {
      linkText = "Start Session"; // Customized text for the new project
      if (project.id !== 'first-step-session') {
        linkText = "Visit Website";
      }
      LinkIconComponent = ExternalLinkIcon;
    } else {
      linkText = "Learn more";
      LinkIconComponent = ArrowRight;
    }
  }

  const imageContainerClasses = "block rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-border";

  const projectImageElement = (
    <Image
      src={project.imageUrl}
      alt={project.imageAlt}
      width={800}
      height={600}
      className="object-cover w-full h-auto"
      data-ai-hint={project.aiHint || project.type.toLowerCase()}
      priority={index < 2}
    />
  );

  return (
    <article>
      <div className={`flex flex-col md:flex-row gap-8 md:gap-12 items-center ${isReversed ? 'md:flex-row-reverse' : ''}`}>
        <div className="md:w-1/2 w-full">
          {isExternalLink ? (
             <a href={actualHref} target="_blank" rel="noopener noreferrer" className={imageContainerClasses}>
               {projectImageElement}
             </a>
          ) : (
             <Link href={actualHref} className={imageContainerClasses}>
              {projectImageElement}
            </Link>
          )}
        </div>
        <div className="md:w-1/2 w-full md:px-4">
          <h3 className="text-3xl lg:text-4xl font-headline text-foreground mb-2">{project.title}</h3>
          <p className="text-sm font-medium text-foreground mb-4 uppercase tracking-wider">{project.type}</p>
          <p className="text-foreground mb-6 leading-relaxed text-base">{project.shortDescription}</p>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.keywords.slice(0, 4).map(keyword => (
              <Badge key={keyword} variant="outline" className="border-accent/50 text-accent/90 bg-transparent text-xs">
                {keyword}
              </Badge>
            ))}
          </div>
          <Button asChild variant="default">
            <ActualLinkComponent
              href={actualHref}
              target={isExternalLink ? '_blank' : undefined}
              rel={isExternalLink ? 'noopener noreferrer' : undefined}
            >
              {linkText}
              <LinkIconComponent size={16} className="ml-2" />
            </ActualLinkComponent>
          </Button>
        </div>
      </div>
    </article>
  );
}
