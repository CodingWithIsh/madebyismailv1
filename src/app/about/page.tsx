import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PenTool, Palette, Code, Layers, Lightbulb, CheckCircle } from 'lucide-react';

const skills = [
  { name: 'Visual Design', icon: <Palette className="text-accent" size={28} />, description: "Crafting visually stunning and cohesive designs that tell a story and captivate audiences." },
  { name: 'Illustration', icon: <PenTool className="text-accent" size={28} />, description: "Creating unique illustrations and artwork that bring concepts to life with personality." },
  { name: 'UI/UX Principles', icon: <Layers className="text-accent" size={28} />, description: "Applying user-centered design thinking to create intuitive and accessible digital interfaces." },
  { name: 'Creative Strategy', icon: <Lightbulb className="text-accent" size={28} />, description: "Developing innovative design strategies that align with artistic vision and project goals." },
  { name: 'Prototyping', icon: <Code className="text-accent" size={28} />, description: "Building interactive prototypes to explore ideas and refine user experiences for web and digital art." },
  { name: 'Quality & Detail', icon: <CheckCircle className="text-accent" size={28} />, description: "Ensuring meticulous attention to detail and high standards of quality in all artistic and design work." },
];

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto py-8 space-y-12">
      <header className="text-center">
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-6 text-primary">About Me</h1>
      </header>

      <Card className="bg-card overflow-hidden md:flex shadow-sm">
        <div className="md:w-1/3 relative min-h-[300px] md:min-h-0">
          <Image
            src="https://placehold.co/400x500.png"
            alt="Ismail Yusuf - Artist / Designer"
            fill
            className="object-cover"
            data-ai-hint="artist designer portrait"
          />
        </div>
        <div className="md:w-2/3">
          <CardHeader>
            <CardTitle className="text-3xl font-headline text-primary-foreground">Hello, I'm Ismail Yusuf</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am a passionate artist and designer dedicated to creating visually compelling and meaningful experiences. My work blends artistic expression with design thinking to produce unique and impactful results.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I believe that great art and design have the power to inspire, communicate, and solve problems. I approach each project with curiosity, creativity, and a commitment to excellence.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              When I'm not immersed in creative projects, I enjoy exploring new art forms, visiting galleries, and finding inspiration in the world around me. I'm always eager to learn, grow, and push creative boundaries.
            </p>
          </CardContent>
        </div>
      </Card>

      <section>
        <h2 className="text-3xl font-headline font-semibold mb-8 text-center text-primary-foreground">My Skills & Approach</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <Card key={skill.name} className="bg-card hover:border-accent transition-colors duration-300 shadow-sm">
              <CardHeader className="flex flex-row items-center space-x-4 pb-3">
                {skill.icon}
                <CardTitle className="text-xl font-headline text-primary-foreground">{skill.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{skill.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
