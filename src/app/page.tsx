import ProjectGrid from '@/components/sections/ProjectGrid';
import { projects } from '@/lib/projects';

export default function HomePage() {
  return (
    <div className="space-y-16">
      <section className="text-center py-12 md:py-16">
        <h1 className="text-5xl md:text-7xl font-headline font-bold mb-6 text-primary">Ismail Yusuf</h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
          Artist / Designer. I create engaging and beautiful digital experiences, blending creativity with purpose.
        </p>
      </section>
      <section>
        <h2 className="text-4xl font-headline font-semibold mb-10 text-center text-primary-foreground">Selected Work</h2>
        <ProjectGrid projects={projects} />
      </section>
    </div>
  );
}
