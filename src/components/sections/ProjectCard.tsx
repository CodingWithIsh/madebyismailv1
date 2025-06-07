
import Link from 'next/link';
import Image from 'next/image';
import type { Project } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ExternalLink as ExternalLinkIcon } from 'lucide-react';
import { Button } from '../ui/button';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const linkHref = project.externalUrl || `/projects/${project.id}`;
  const isExternal = !!project.externalUrl;

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-colors duration-300 ease-in-out bg-card border border-border hover:border-accent shadow-sm">
      <CardHeader className="p-0">
        <Link href={`/projects/${project.id}`} className="block"> {/* Image always links to internal case study */}
          <div className="aspect-[3/2] relative w-full">
            <Image
              src={project.imageUrl}
              alt={project.imageAlt}
              fill
              className="object-cover"
              data-ai-hint={project.aiHint || project.type.toLowerCase()}
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <Link href={`/projects/${project.id}`}> {/* Title also links to internal case study */}
            <CardTitle className="text-xl font-headline mb-2 text-primary-foreground hover:text-accent transition-colors">{project.title}</CardTitle>
        </Link>
        <Badge variant="secondary" className="mb-2 bg-primary/10 text-primary border border-primary/30">{project.type}</Badge>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{project.shortDescription}</p>
        <div className="flex flex-wrap gap-2 mb-2">
          {project.keywords.slice(0, 3).map(keyword => (
            <Badge key={keyword} variant="outline" className="text-xs border-accent/50 text-accent/90">{keyword}</Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        {isExternal ? (
          <a href={linkHref} target="_blank" rel="noopener noreferrer" className="w-full">
            <Button variant="default" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              <span>Visit Website <ExternalLinkIcon size={16} className="ml-1" /></span>
            </Button>
          </a>
        ) : (
          <Link href={linkHref} className="w-full">
            <Button variant="default" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" asChild>
              <span>Visit Website <ArrowRight size={16} className="ml-2" /></span>
            </Button>
          </Link>
        )}
      </CardFooter>
    </Card>
  );
}
