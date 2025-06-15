import { z } from 'genkit';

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

export const GenerateProjectDescriptionOutputSchema = z.object({
  description: z.string().describe('The AI-generated project description.'),
});
export type GenerateProjectDescriptionOutput = z.infer<typeof GenerateProjectDescriptionOutputSchema>;
