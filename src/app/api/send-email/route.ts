
import { NextResponse } from 'next/server';
import sgMail from '@sendgrid/mail';
import busboy from 'busboy';
import type { Readable } from 'stream';

// Helper to convert a Web Stream to a Node.js Readable stream
async function* streamIterator(stream: ReadableStream<Uint8Array>) {
  const reader = stream.getReader();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return;
      yield value;
    }
  } finally {
    reader.releaseLock();
  }
}

// Helper function to process the multipart form data
async function parseFormData(request: Request): Promise<{ fields: { [key: string]: string }, file?: { content: Buffer, filename: string, contentType: string } }> {
  return new Promise((resolve, reject) => {
    const contentType = request.headers.get('content-type');
    if (!contentType) {
      return reject(new Error('Missing content-type header'));
    }

    const bb = busboy({ headers: { 'content-type': contentType } });
    const fields: { [key: string]: string } = {};
    let fileData: { content: Buffer, filename: string, contentType: string } | undefined;

    bb.on('field', (name, val) => {
      fields[name] = val;
    });

    bb.on('file', (name, file, info) => {
      const { filename, mimeType } = info;
      const chunks: Buffer[] = [];
      file.on('data', (chunk) => {
        chunks.push(chunk);
      });
      file.on('end', () => {
        fileData = {
          content: Buffer.concat(chunks),
          filename,
          contentType: mimeType,
        };
      });
    });

    bb.on('finish', () => {
      resolve({ fields, file: fileData });
    });

    bb.on('error', reject);
    
    // Correctly pipe the request body stream to busboy
    if (request.body) {
      const readable = Readable.from(streamIterator(request.body));
      readable.pipe(bb);
    } else {
      reject(new Error('Request body is null'));
    }
  });
}

export async function POST(request: Request) {
  // Check if the API key is available in environment variables
  if (!process.env.SENDGRID_API_KEY) {
    console.error('SENDGRID_API_KEY is not set in your .env file.');
    return NextResponse.json({ error: 'Server configuration error: SendGrid API Key is missing.' }, { status: 500 });
  }

  // Set the SendGrid API key for this request
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);

  // Check if the recipient email is set
  if (!process.env.EMAIL_TO) {
    console.error('EMAIL_TO is not set in environment variables.');
    return NextResponse.json({ error: 'Server configuration error: Recipient email (EMAIL_TO) not set.' }, { status: 500 });
  }

  try {
    const { fields, file } = await parseFormData(request);
    const { name, email, message } = fields;

    // Basic validation to make sure all fields are present
    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Bad Request: Missing required form fields.' }, { status: 400 });
    }

    // Create the email message object
    const msg: sgMail.MailDataRequired = {
      to: process.env.EMAIL_TO,
      from: {
        name: "Crafted Showcase Contact Form",
        email: process.env.EMAIL_FROM_ADDRESS || "contact@example.com",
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
      attachments: [],
    };

    // Add attachment if it exists
    if (file && msg.attachments) {
      msg.attachments.push({
        content: file.content.toString('base64'),
        filename: file.filename,
        type: file.contentType,
        disposition: 'attachment',
      });
    }

    // Use SendGrid to send the email
    await sgMail.send(msg);
    return NextResponse.json({ message: 'Your message has been sent successfully!' }, { status: 200 });

  } catch (error: any) {
    console.error("Error sending email:", error);
    if (error.response && error.response.body && error.response.body.errors) {
        const sendGridErrors = error.response.body.errors.map((e: any) => e.message).join(', ');
        return NextResponse.json({ error: `Failed to send email via SendGrid: ${sendGridErrors}` }, { status: 500 });
    }
    return NextResponse.json({ error: `Failed to send email. ${error.message || 'An unexpected error occurred.'}` }, { status: 500 });
  }
}
