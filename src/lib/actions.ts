
'use server';

import { z } from 'zod';
import nodemailer from 'nodemailer';
import { generateProjectDescription } from '@/ai/flows/generate-project-description';
import type { GenerateProjectDescriptionInput } from '@/ai/schemas/project-description-schemas';

// Schema for contact form
const ContactFormSchema = z.object({
  name: z.string().min(1, { message: 'Name is required.' }),
  email: z.string().email({ message: 'Invalid email address.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters long.' }),
});

export interface ContactFormState {
  message: string;
  success: boolean;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
}

export async function submitContactForm(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const validatedFields = ContactFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Form submission failed. Please check the errors.',
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, email, message } = validatedFields.data;
  const recipientEmail = 'ismailxyusuf@gmail.com'; // User's email address

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = process.env.SMTP_PORT;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpHost || !smtpPort || !smtpUser || !smtpPass) {
    console.error('SMTP configuration is missing. Please check your environment variables: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS');
    return {
      message: 'Server configuration error: Email service is not configured. Please contact support.',
      success: false,
    };
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: Number(smtpPort),
    secure: Number(smtpPort) === 465, // true for 465, false for other ports
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const mailOptions = {
    from: `"Crafted Showcase Contact" <${smtpUser}>`, 
    replyTo: email, 
    to: recipientEmail, 
    subject: `New Contact Form Submission from ${name}`, 
    text: `You have a new message from ${name} (${email}):\n\n${message}`, 
    html: `<p>You have a new message from <strong>${name}</strong> (${email}):</p><p>${message.replace(/\n/g, '<br>')}</p>`, 
  };

  try {
    await transporter.sendMail(mailOptions);
    return {
      message: 'Thank you for your message! It has been sent successfully.',
      success: true,
    };
  } catch (error) {
    console.error('Failed to send email:', error);
    return {
      message: 'Failed to send your message. Please try again later or contact support directly.',
      success: false,
    };
  }
}


export interface AiGeneratorState {
  message: string;
  success: boolean;
  description?: string | null;
  errors?: any; 
}

export async function handleGenerateDescriptionAction(
  input: GenerateProjectDescriptionInput
): Promise<AiGeneratorState> {
  try {
    const result = await generateProjectDescription(input);
    if (result.description) {
      return {
        message: 'Description generated successfully!',
        success: true,
        description: result.description,
      };
    } else {
      return {
        message: 'Failed to generate description. The AI returned an empty result.',
        success: false,
      };
    }
  } catch (error) {
    console.error('Error generating project description:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return {
      message: `An error occurred while generating the description: ${errorMessage}`,
      success: false,
    };
  }
}
