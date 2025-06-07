import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PenTool, Palette, Code, Layers, Lightbulb, CheckCircle } from 'lucide-react'; // Using Layers for Prototyping, Lightbulb for Strategy, CheckCircle for Quality

const skills = [
  { name: 'UI/UX Design', icon: <PenTool className="text-accent" size={28} />, description: "Crafting intuitive and engaging user experiences with a user-centered design approach." },
  { name: 'Branding & Identity', icon: <Palette className="text-accent" size={28} />, description: "Developing memorable brand identities that resonate with target audiences and tell a compelling story." },
  { name: 'Web Development', icon: <Code className="text-accent" size={28} />, description: "Building responsive and performant websites using modern web technologies." },
  { name: 'Prototyping', icon: <Layers className="text-accent" size={28} />, description: "Creating interactive prototypes to validate design concepts and gather user feedback effectively." },
  { name: 'Design Strategy', icon: <Lightbulb className="text-accent" size={28} />, description: "Aligning design solutions with business goals to deliver impactful and measurable results." },
  { name: 'Quality Assurance', icon: <CheckCircle className="text-accent" size={28} />, description: "Ensuring high standards of quality through meticulous attention to detail and thorough testing." },
];

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto py-8 space-y-12">
      <header className="text-center">
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-6 text-primary">About Me</h1>
      </header>

      <Card className="bg-card shadow-xl overflow-hidden md:flex">
        <div className="md:w-1/3 relative min-h-[300px] md:min-h-0">
          <Image
            src="https://placehold.co/400x500.png"
            alt="Professional Headshot"
            fill
            className="object-cover"
            data-ai-hint="professional person"
          />
        </div>
        <div className="md:w-2/3">
          <CardHeader>
            <CardTitle className="text-3xl font-headline text-primary-foreground">Hello, I'm Alex Designer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am a passionate and results-oriented designer with 5+ years of experience specializing in creating beautiful, functional, and user-centered digital experiences. My expertise spans across website design, branding, and UI/UX strategy.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I believe that great design is not just about aesthetics, but about solving problems and creating meaningful connections. I approach each project with a blend of creativity, strategic thinking, and meticulous attention to detail.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              When I'm not designing, you can find me exploring new coffee shops, hiking in nature, or tinkering with new creative tools. I'm always eager to learn and grow, both personally and professionally.
            </p>
          </CardContent>
        </div>
      </Card>

      <section>
        <h2 className="text-3xl font-headline font-semibold mb-8 text-center text-primary-foreground">My Skills & Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <Card key={skill.name} className="bg-card hover:shadow-lg transition-shadow duration-300">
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
