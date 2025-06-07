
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
  const linkHref = project.externalUrl || `/projects/${project.id}`;
  const isExternal = !!project.externalUrl;

  return (
    <article>
      <div className={`flex flex-col md:flex-row gap-8 md:gap-12 items-center ${isReversed ? 'md:flex-row-reverse' : ''}`}>
        <div className="md:w-1/2 w-full">
          <Link 
            href={`/projects/${project.id}`} // Image and title always link to internal case study
            className="block rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-border focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            <Image
              src={project.imageUrl}
              alt={project.imageAlt}
              width={800}
              height={600}
              className="object-cover w-full h-auto"
              data-ai-hint={project.aiHint || project.type.toLowerCase()}
              priority={index < 2} 
            />
          </Link>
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
          {isExternal ? (
            <a 
              href={linkHref} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center text-accent hover:text-accent/80 font-semibold group text-sm"
            >
              Visit Website
              <ExternalLinkIcon size={18} className="ml-2 transform group-hover:scale-110 transition-transform duration-300" />
            </a>
          ) : (
            <Link 
              href={linkHref} 
              className="inline-flex items-center text-accent hover:text-accent/80 font-semibold group text-sm"
            >
              Visit Website 
              <ArrowRight size={18} className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
