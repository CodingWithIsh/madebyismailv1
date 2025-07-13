
import { getProjectById, projects as staticProjectsList } from '@/lib/projects';
import type { Project } from '@/lib/types';
import ProjectPageClient from '@/components/sections/ProjectPageClient';

// This is now a Server Component. It fetches data and passes it to the Client Component.
export default async function ProjectPage({ params }: { params: { id: string } }) {
  const project = await getProjectById(params.id);
  return <ProjectPageClient project={project} />;
}

// generateStaticParams is a server function and can now live here without conflict.
export async function generateStaticParams() {
  return staticProjectsList.map((project) => ({
    id: project.id,
  }));
}
