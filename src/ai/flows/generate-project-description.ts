'use server';

/**
 * @fileOverview An AI agent for generating project descriptions based on uploaded images.
 *
 * - generateProjectDescription - A function that handles the project description generation process.
 * - GenerateProjectDescriptionInput - The input type for the generateProjectDescription function.
 * - GenerateProjectDescriptionOutput - The return type for the generateProjectDescription function.
 * - GenerateProjectDescriptionInputSchema - The Zod schema for the input.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const GenerateProjectDescriptionInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A project image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  projectTitle: z.string().describe('The title of the project.'),
  projectType: z.string().describe('The type of the project (e.g., website, branding).'),
  keywords: z.string().describe('Keywords related to the project, comma separated.'),
});
export type GenerateProjectDescriptionInput = z.infer<typeof GenerateProjectDescriptionInputSchema>;

const GenerateProjectDescriptionOutputSchema = z.object({
  description: z.string().describe('The AI-generated project description.'),
});
export type GenerateProjectDescriptionOutput = z.infer<typeof GenerateProjectDescriptionOutputSchema>;

export async function generateProjectDescription(input: GenerateProjectDescriptionInput): Promise<GenerateProjectDescriptionOutput> {
  return generateProjectDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProjectDescriptionPrompt',
  input: {schema: GenerateProjectDescriptionInputSchema},
  output: {schema: GenerateProjectDescriptionOutputSchema},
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
