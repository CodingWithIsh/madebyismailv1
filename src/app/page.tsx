import ProjectGrid from '@/components/sections/ProjectGrid';
import { projects } from '@/lib/projects';

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section className="text-center py-8">
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4 text-primary">Welcome to Crafted Showcase</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover a curated selection of website design and branding projects. Each project is a testament to creative problem-solving and impactful design.
        </p>
      </section>
      <section>
        <h2 className="text-3xl font-headline font-semibold mb-8 text-center text-primary-foreground">Featured Projects</h2>
        <ProjectGrid projects={projects} />
      </section>
    </div>
  );
}
