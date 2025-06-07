
import Image from 'next/image';
import ProjectShowcaseItem from '@/components/sections/ProjectShowcaseItem';
import { projects } from '@/lib/projects';

export default function HomePage() {
  return (
    <div className="space-y-16 md:space-y-24">
      <section className="text-center py-12 md:py-20">
        <div className="mb-8 flex justify-center">
          <Image
            src="/Ismail3.svg"
            alt="Ismail Yusuf Logo SVG"
            width={400}
            height={128}
            priority
            data-ai-hint="logo signature"
            className="bg-transparent"
          />
        </div>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
          <span className="text-foreground">Artist / Designer.</span> I create <span className="text-primary">engaging</span> and <span className="text-chart-2">beautiful</span> digital experiences, blending <span className="text-primary">creativity</span> with <span className="text-chart-2">purpose</span>.
        </p>
      </section>
      
      <div className="space-y-16 md:space-y-24">
        {projects.map((project, index) => (
          <ProjectShowcaseItem key={project.id} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}
