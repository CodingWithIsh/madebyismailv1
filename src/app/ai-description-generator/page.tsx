import AiDescriptionGeneratorForm from '@/components/sections/AiDescriptionGeneratorForm';

export default function AiDescriptionGeneratorPage() {
  return (
    <div className="py-8 space-y-12">
      <header className="text-center">
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4 text-primary">AI Project Description Tool</h1>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto">
          Stuck on writing project descriptions? Let our AI assistant help you craft compelling narratives based on your project visuals and keywords.
        </p>
      </header>
      <AiDescriptionGeneratorForm />
    </div>
  );
}
