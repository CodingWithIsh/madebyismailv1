'use client';

import { useState, useEffect, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { handleGenerateDescriptionAction, type AiGeneratorState } from '@/lib/actions';
import { GenerateProjectDescriptionInputSchema } from '@/ai/flows/generate-project-description'; // Using the schema from the flow
import type { GenerateProjectDescriptionInput } from '@/ai/flows/generate-project-description';
import { Loader2, Wand2, UploadCloud, XCircle } from 'lucide-react';

// Refine schema for form, image data is handled separately
const FormSchema = GenerateProjectDescriptionInputSchema.omit({ imageDataUri: true });
type FormValues = z.infer<typeof FormSchema>;

export default function AiDescriptionGeneratorForm() {
  const [imageDataUri, setImageDataUri] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [generatedDescription, setGeneratedDescription] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      projectTitle: '',
      projectType: '',
      keywords: '',
    },
  });

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast({
          title: "Image too large",
          description: "Please upload an image smaller than 5MB.",
          variant: "destructive",
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageDataUri(reader.result as string);
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImageDataUri(null);
    setImagePreview(null);
    const fileInput = document.getElementById('projectImage') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const onSubmit = (data: FormValues) => {
    if (!imageDataUri) {
      toast({
        title: 'Image Required',
        description: 'Please upload a project image.',
        variant: 'destructive',
      });
      return;
    }

    const input: GenerateProjectDescriptionInput = {
      ...data,
      imageDataUri,
    };

    startTransition(async () => {
      setGeneratedDescription(null); // Clear previous description
      const result: AiGeneratorState = await handleGenerateDescriptionAction(input);
      if (result.success && result.description) {
        setGeneratedDescription(result.description);
        toast({
          title: 'Success!',
          description: result.message,
        });
      } else {
        toast({
          title: 'Error',
          description: result.message,
          variant: 'destructive',
        });
      }
    });
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-sm bg-card border border-border">
      <CardHeader>
        <CardTitle className="text-3xl font-headline text-primary-foreground flex items-center">
          <Wand2 className="mr-3 text-accent" size={30}/> AI Project Description Generator
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Upload an image and provide some details to generate a project description using AI.
        </CardDescription>
      </CardHeader>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="projectImage" className="text-primary-foreground">Project Image</Label>
            <Input 
              id="projectImage" 
              name="projectImage" 
              type="file" 
              accept="image/png, image/jpeg, image/webp"
              onChange={handleImageChange}
              className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
            />
            {imagePreview && (
              <div className="mt-4 relative group w-full max-w-xs aspect-video rounded-md overflow-hidden border border-border shadow-sm">
                <Image src={imagePreview} alt="Project preview" layout="fill" objectFit="cover" />
                <Button 
                  type="button"
                  variant="destructive" 
                  size="icon"
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10 h-8 w-8"
                  onClick={removeImage}
                  aria-label="Remove image"
                >
                  <XCircle size={18} />
                </Button>
              </div>
            )}
            {!imagePreview && (
                 <div className="mt-2 flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg bg-input/50">
                    <UploadCloud className="h-10 w-10 text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">Upload an image (PNG, JPG, WEBP, max 5MB)</p>
                </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="projectTitle" className="text-primary-foreground">Project Title</Label>
            <Input 
              id="projectTitle" 
              {...form.register('projectTitle')} 
              placeholder="e.g., Modern E-commerce Redesign" 
              className="bg-input text-input-foreground placeholder:text-muted-foreground"
            />
            {form.formState.errors.projectTitle && <p className="text-sm text-destructive">{form.formState.errors.projectTitle.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="projectType" className="text-primary-foreground">Project Type</Label>
            <Input 
              id="projectType" 
              {...form.register('projectType')} 
              placeholder="e.g., Website, Branding, Mobile App" 
              className="bg-input text-input-foreground placeholder:text-muted-foreground"
            />
            {form.formState.errors.projectType && <p className="text-sm text-destructive">{form.formState.errors.projectType.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="keywords" className="text-primary-foreground">Keywords (comma-separated)</Label>
            <Input 
              id="keywords" 
              {...form.register('keywords')} 
              placeholder="e.g., minimalist, fintech, user-friendly" 
              className="bg-input text-input-foreground placeholder:text-muted-foreground"
            />
            {form.formState.errors.keywords && <p className="text-sm text-destructive">{form.formState.errors.keywords.message}</p>}
          </div>
        </CardContent>
        <CardFooter className="flex flex-col items-stretch space-y-4">
          <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={isPending}>
            {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            Generate Description
          </Button>
          {generatedDescription && (
            <div className="mt-6 p-4 border border-dashed border-accent rounded-md bg-background">
              <h3 className="text-lg font-semibold mb-2 text-accent">Generated Description:</h3>
              <Textarea value={generatedDescription} readOnly rows={8} className="bg-input text-input-foreground" />
            </div>
          )}
        </CardFooter>
      </form>
    </Card>
  );
}
