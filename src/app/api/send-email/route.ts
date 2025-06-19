
import { NextResponse } from 'next/server';
import sgMail from '@sendgrid/mail';

// Set the SendGrid API key from your environment variables
// This line reads the key from your .env.local file
if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
} else {
  console.error('SENDGRID_API_KEY is not set in your .env.local file.');
}

export async function POST(request: Request) {
  // Check if the API key was loaded correctly
  if (!process.env.SENDGRID_API_KEY) {
    return NextResponse.json({ error: 'Server configuration error: SendGrid API Key is missing.' }, { status: 500 });
  }

  if (!process.env.EMAIL_TO) {
    console.error('EMAIL_TO is not set in environment variables.');
    return NextResponse.json({ error: 'Server configuration error: Recipient email (EMAIL_TO) not set.' }, { status: 500 });
  }

  try {
    // Get the form data from the incoming request
    const { name, email, message } = await request.json();

    // Basic validation to make sure all fields are present
    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Bad Request: Missing form fields.' }, { status: 400 });
    }

    // Create the email message object
    const msg = {
      to: process.env.EMAIL_TO, // Checked above
      from: {
        name: "Crafted Showcase Contact Form", // Updated sender name
        email: process.env.EMAIL_FROM_ADDRESS || "contact@example.com", // Ensure you have EMAIL_FROM_ADDRESS in .env.local
      },
      replyTo: email,
      subject: `New Contact Form Submission from ${name}`,
      html: `
          <p>You have received a new message from your website contact form.</p>
          <h3>Contact Details</h3>
          <ul>
              <li><strong>Name:</strong> ${name}</li>
              <li><strong>Email:</strong> ${email}</li>
          </ul>
          <h3>Message</h3>
          <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    };

    // Use SendGrid to send the email
    await sgMail.send(msg);
    return NextResponse.json({ message: 'Your message has been sent successfully!' }, { status: 200 });

  } catch (error: any) { // Catch any error
    console.error("Error sending email:", error);
    // Check if the error object has response and data properties (common with API client errors like SendGrid's)
    if (error.response && error.response.body && error.response.body.errors) {
        const sendGridErrors = error.response.body.errors.map((e: any) => e.message).join(', ');
        return NextResponse.json({ error: `Failed to send email via SendGrid: ${sendGridErrors}` }, { status: 500 });
    }
    return NextResponse.json({ error: 'Failed to send email. An unexpected error occurred.' }, { status: 500 });
  }
}
