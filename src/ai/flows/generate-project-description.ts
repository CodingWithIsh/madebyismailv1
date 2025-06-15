'use server';

/**
 * @fileOverview An AI agent for generating project descriptions based on uploaded images.
 *
 * - generateProjectDescription - A function that handles the project description generation process.
 * - GenerateProjectDescriptionInput - The input type for the generateProjectDescription function.
 * - GenerateProjectDescriptionOutput - The return type for the generateProjectDescription function.
 */

import { ai } from '@/ai/genkit';
import { 
  GenerateProjectDescriptionInputSchema, 
  type GenerateProjectDescriptionInput,
  GenerateProjectDescriptionOutputSchema,
  type GenerateProjectDescriptionOutput
} from '@/ai/schemas/project-description-schemas';

// Export types as per guidelines (these are now imported types)
export type { GenerateProjectDescriptionInput, GenerateProjectDescriptionOutput };

export async function generateProjectDescription(input: GenerateProjectDescriptionInput): Promise<GenerateProjectDescriptionOutput> {
  return generateProjectDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProjectDescriptionPrompt',
  input: { schema: GenerateProjectDescriptionInputSchema },
  output: { schema: GenerateProjectDescriptionOutputSchema },
  prompt: `You are a creative copywriter specializing in crafting compelling project descriptions for design portfolios.

  Based on the project image, title, type, and keywords, generate a captivating and informative project description.

  Project Title: {{{projectTitle}}}
  Project Type: {{{projectType}}}
  Keywords: {{{keywords}}}
  Image: {{media url=imageDataUri}}
  Description: `,
});

const generateProjectDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProjectDescriptionFlow',
    inputSchema: GenerateProjectDescriptionInputSchema,
    outputSchema: GenerateProjectDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
