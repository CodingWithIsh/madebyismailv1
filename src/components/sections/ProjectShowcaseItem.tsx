
import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ExternalLink as ExternalLinkIcon } from 'lucide-react';

interface ProjectShowcaseItemProps {
  project: Project;
  index: number;
}

export default function ProjectShowcaseItem({ project, index }: ProjectShowcaseItemProps) {
  const isReversed = index % 2 !== 0;

  // Determine link properties based on project ID or default behavior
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
  } else if (project.id === 'calm-london') {
    linkText = "Visit Website";
    LinkIconComponent = ExternalLinkIcon;
    actualHref = project.externalUrl || `/projects/${project.id}`; // Fallback if externalUrl is somehow missing
    isExternalLink = !!project.externalUrl;
    ActualLinkComponent = project.externalUrl ? 'a' : Link;
  } else {
    // Default behavior for other projects
    isExternalLink = !!project.externalUrl;
    actualHref = project.externalUrl || `/projects/${project.id}`;
    ActualLinkComponent = isExternalLink ? 'a' : Link;
    if (isExternalLink) {
      linkText = "Visit Website";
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
          {project.id === 'calm-london' ? (
            <div className={imageContainerClasses}>
              {projectImageElement}
            </div>
          ) : (
            <Link href={`/projects/${project.id}`} className={imageContainerClasses}>
              {projectImageElement}
            </Link>
          )}
        </div>
        <div className="md:w-1/2 w-full md:px-4">
          <h3 className="text-3xl lg:text-4xl font-headline text-foreground mb-2">{project.title}</h3>
          <p className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">{project.type}</p>
          <p className="text-muted-foreground mb-6 leading-relaxed text-base">{project.shortDescription}</p>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.keywords.slice(0, 4).map(keyword => (
              <Badge key={keyword} variant="outline" className="border-accent/50 text-accent/90 bg-transparent text-xs">
                {keyword}
              </Badge>
            ))}
          </div>
          <ActualLinkComponent
            href={actualHref}
            target={isExternalLink ? '_blank' : undefined}
            rel={isExternalLink ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center text-accent hover:text-accent/80 font-semibold group text-sm"
          >
            {linkText}
            <LinkIconComponent size={18} className={`ml-2 transform transition-transform duration-300 ${isExternalLink ? 'group-hover:scale-110' : 'group-hover:translate-x-1'}`} />
          </ActualLinkComponent>
        </div>
      </div>
    </article>
  );
}
