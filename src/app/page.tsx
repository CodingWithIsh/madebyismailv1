
import Image from 'next/image';
import ProjectShowcaseItem from '@/components/sections/ProjectShowcaseItem';
import { projects } from '@/lib/projects';

export default function HomePage() {
  return (
    <div className="space-y-16 md:space-y-24">
      <section className="text-center">
        <div className="mb-8 flex justify-center">
          <div style={{ width: '800px', height: '217.6px', overflow: 'hidden', position: 'relative' }}>
            <Image
              src="/madebyish3.png"
              alt="Ismail Yusuf Logo"
              width={800}
              height={256}
              priority
              data-ai-hint="logo signature"
              style={{ position: 'absolute', top: '-38.4px', left: '0px' }}
            />
          </div>
        </div>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
          <span className="text-foreground">Artist / Designer.</span>
          <span className="text-foreground"> I create </span>
          <span className="text-pink">engaging</span>
          <span className="text-foreground"> and </span>
          <span className="text-baby-blue">beautiful</span>
          <span className="text-foreground"> digital experiences, blending </span>
          <span className="text-pink">creativity</span>
          <span className="text-foreground"> with </span>
          <span className="text-baby-blue">purpose</span>
          <span className="text-foreground">.</span>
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
