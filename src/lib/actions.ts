'use server';

import { z } from 'zod';
import { generateProjectDescription, type GenerateProjectDescriptionInput } from '@/ai/flows/generate-project-description';

// Contact Form
const ContactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Invalid email address." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export type ContactFormState = {
  message: string;
  success: boolean;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
};

export async function submitContactForm(prevState: ContactFormState | undefined, formData: FormData): Promise<ContactFormState> {
  const validatedFields = ContactFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      message: "Validation failed. Please check your input.",
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, email, message } = validatedFields.data;

  // Simulate sending an email or saving to a database
  console.log("Contact Form Submission:");
  console.log("Name:", name);
  console.log("Email:", email);
  console.log("Message:", message);

  // In a real app, you would integrate with an email service or database here.
  // For this example, we'll just return a success message.
  // Simulate a delay
  await new Promise(resolve => setTimeout(resolve, 1000));


  return {
    message: "Thank you for your message! We'll get back to you soon.",
    success: true,
  };
}


// AI Project Description Generator
// Schema is already defined in generate-project-description.ts, but we can re-export or use it directly.
// For simplicity, we assume GenerateProjectDescriptionInput is correctly typed.

export type AiGeneratorState = {
  description?: string;
  message: string;
  success: boolean;
  errors?: Record<string, string[] | undefined>;
};


export async function handleGenerateDescriptionAction(
  input: GenerateProjectDescriptionInput
): Promise<AiGeneratorState> {
  try {
    // Basic validation for image data URI format
    if (!input.imageDataUri || !input.imageDataUri.startsWith('data:image/') || !input.imageDataUri.includes(';base64,')) {
      return {
        message: "Invalid image data. Please upload a valid image.",
        success: false,
      };
    }

    const result = await generateProjectDescription(input);
    if (result.description) {
      return {
        description: result.description,
        message: "Project description generated successfully!",
        success: true,
      };
    } else {
      return {
        message: "Failed to generate description. AI did not return content.",
        success: false,
      };
    }
  } catch (error) {
    console.error("AI Description Generation Error:", error);
    const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred.";
    return {
      message: `Error generating description: ${errorMessage}`,
      success: false,
    };
  }
}
