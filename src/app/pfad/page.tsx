
import type { Metadata } from 'next';
import ProjectGalleryClient from '@/components/sections/ProjectGalleryClient';
import { Separator } from '@/components/ui/separator';

export const metadata: Metadata = {
  title: 'Pre-Foundation in Art & Design - Ismail Yusuf',
  description: 'A showcase of work and projects completed during the VA650 course at City Lit, documenting a year of foundational learning, experimentation, and conceptual development.',
};

// Data for the image galleries
const foundationalSkillsImages = [
  { url: '/PFAD/foundations1.jpg', alt: 'Observational drawing of a plant' },
  { url: '/PFAD/foundations2.jpg', alt: 'Experimental mark-making with ink' },
  { url: '/PFAD/foundations3.jpg', alt: 'Color theory study with swatches' },
];

const sketchbookImages = [
  { url: '/PFAD/sketchbook1.jpg', alt: 'Sketchbook page with juxtaposition concepts' },
  { url: '/PFAD/sketchbook2.jpg', alt: 'Research and development in sketchbook' },
  { url: '/PFAD/sketchbook3.jpg', alt: 'Idea generation in sketchbook for a project' },
];

const collageImages = [
  { url: '/PFAD/collage1.jpg', alt: 'Mixed-media collage with textured paper' },
  { url: '/PFAD/collage2.jpg', alt: 'Narrative collage combining photos and drawings' },
  { url: '/PFAD/collage3.jpg', alt: 'Abstract collage focusing on composition' },
  { url: '/PFAD/collage4.jpg', alt: 'Layered multimedia artwork' },
];

const sculptureImages = [
  { url: '/PFAD/sculpture1.jpg', alt: 'Early 3D experiment with wire' },
  { url: '/PFAD/sculpture2.jpg', alt: 'Clay form exploration' },
  { url: '/PFAD/sculpture3.jpg', alt: 'Small-scale assemblage sculpture' },
  { url: '/PFAD/sculpture4.jpg', alt: 'Abstract sculpture in plaster' },
];

const plinthDioramaImages = [
  { url: '/PFAD/plinth1.jpg', alt: 'Conceptual sculpture on a plinth' },
  { url: '/PFAD/plinth2.jpg', alt: 'Close-up of the plinth project' },
  { url: '/PFAD/diorama1.jpg', alt: 'Detailed diorama project in a box' },
  { url: '/PFAD/diorama2.jpg', alt: 'Another view of the narrative diorama' },
];

const museumImages = [
  { url: '/PFAD/museum1.jpg', alt: 'Sketching at the Tate Modern' },
  { url: '/PFAD/museum2.jpg', alt: 'Observational drawing at the British Museum' },
  { url: '/PFAD/museum3.jpg', alt: 'Critical studies notebook entry' },
];

const qghlImages = [
  { url: '/PFAD/qghl1.jpg', alt: 'Creative exercise from the Queer Global Heritage Lab' },
  { url: '/PFAD/qghl2.jpg', alt: 'Still scene tableau created during the workshop' },
  { url: '/PFAD/qghl3.jpg', alt: 'Silk painting final project' },
];


export default function PfadPage() {
  return (
    <div className="max-w-4xl mx-auto py-8 space-y-16">
      
      {/* Hero Section */}
      <header className="text-center">
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4 text-primary">Pre-Foundation in Art & Design: Building the Creative Toolkit</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          This page documents a year of foundational learning, experimentation, and conceptual development undertaken during the VA650 Pre-Foundation course at City Lit.
        </p>
      </header>
      
      <Separator />

      {/* Section 1: Foundational Skills */}
      <section>
        <h2 className="text-3xl font-headline font-semibold mb-4 text-primary">The Formal Elements: Line, Tone, and Texture</h2>
        <p className="text-lg text-muted-foreground mb-8">
          The course began with a focus on core principles. Through a series of structured exercises, we honed our skills in observational drawing, explored experimental mark-making to develop a personal visual language, and studied colour theory to understand its emotional and compositional impact.
        </p>
        <ProjectGalleryClient images={foundationalSkillsImages} />
      </section>

      <Separator />

      {/* Section 2: Conceptual Development */}
      <section>
        <h2 className="text-3xl font-headline font-semibold mb-4 text-primary">The Sketchbook as a Laboratory: Juxtaposition & Ideas</h2>
        <p className="text-lg text-muted-foreground mb-8">
          A key focus of the course was using the sketchbook not just as a visual diary, but as a laboratory for research and development. Projects like "Juxtaposition" challenged us to bring disparate ideas together, fostering a process of critical thinking and creative problem-solving that became central to our practice.
        </p>
        <ProjectGalleryClient images={sketchbookImages} />
      </section>

      <Separator />

      {/* Section 3: Collaging and Multimedia */}
      <section>
        <h2 className="text-3xl font-headline font-semibold mb-4 text-primary">Exploring Layers: Collaging and Multimedia</h2>
        <p className="text-lg text-muted-foreground mb-8">
          We delved into mixed-media techniques, exploring how to combine different materials, textures, and found imagery. This practice of collaging allowed for the creation of layered compositions with complex narratives, moving beyond a single medium to tell richer stories.
        </p>
        <ProjectGalleryClient images={collageImages} />
      </section>

      <Separator />

      {/* Section 4: Exploring 3D Form */}
      <section>
        <h2 className="text-3xl font-headline font-semibold mb-12 text-center text-primary">Thinking in Three Dimensions</h2>
        
        <div className="space-y-12">
          <div>
            <h3 className="text-2xl font-headline font-semibold mb-4 text-primary">Early Sculptural Explorations</h3>
            <p className="text-lg text-muted-foreground mb-8">
              This section details the progression of our 3D work, starting from initial, intuitive experiments with form and material, and gradually moving toward more complex, themed projects that engaged with space and structure.
            </p>
            <ProjectGalleryClient images={sculptureImages} />
          </div>

          <div>
            <h3 className="text-2xl font-headline font-semibold mb-4 text-primary">The Plinth & Diorama Projects</h3>
            <p className="text-lg text-muted-foreground mb-8">
              Later assignments introduced conceptual challenges that required us to think critically about presentation and context. The "Plinth" project questioned the nature of the art object, while the "Diorama" assignment focused on creating self-contained narrative worlds, pushing our understanding of space and storytelling.
            </p>
            <ProjectGalleryClient images={plinthDioramaImages} />
          </div>
        </div>
      </section>

      <Separator />
      
      {/* Section 5: Research & Context */}
      <section>
        <h2 className="text-3xl font-headline font-semibold mb-4 text-primary">Learning from the Masters: Museum & Critical Studies</h2>
        <p className="text-lg text-muted-foreground mb-8">
          Our museum studies tasked us with a unique challenge: to sketch various pieces and then fuse different elements together into new compositions. This practice was essential for developing our skills in observation, reinterpretation, and creative synthesis.
        </p>
        <ProjectGalleryClient images={museumImages} />
      </section>
      
      <Separator />

      {/* Section 6: Extracurricular Project */}
      <section>
        <h2 className="text-3xl font-headline font-semibold mb-4 text-primary">Extracurricular Project: Queer Global Heritage Lab Workshops</h2>
        <p className="text-lg text-muted-foreground mb-8">
          I had the privilege of participating in a series of LGBTQ+ expressive arts workshops led by artist Mahenderpal Sorya. The sessions involved a range of creative exercises, from developing still scenes (tableaux) with polaroid photography to learning the technical craft of operating a 16mm film camera. The experience culminated in a final project focused on silk painting, which provided a powerful medium to express personal stories of identity and belonging. This project was made possible by The National Lottery Heritage Fund.
        </p>
        <div className="space-y-8">
            <ProjectGalleryClient images={qghlImages} />
            <div className="aspect-video relative rounded-md overflow-hidden shadow-sm border border-border">
                <video
                    className="w-full h-full object-cover"
                    controls
                    src="/PFAD/qghl-video.mp4"
                    aria-label="Queer Global Heritage Lab workshop video"
                >
                    Your browser does not support the video tag.
                </video>
            </div>
        </div>
      </section>

    </div>
  );
}
