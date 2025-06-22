
import Link from 'next/link';

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto py-8 space-y-8 text-foreground">
      <header className="text-center">
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4 text-primary">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Effective Date: June 22, 2024</p>
      </header>

      <div className="prose prose-invert lg:prose-lg mx-auto space-y-6">
        <section>
          <h2 className="text-2xl font-headline font-semibold text-primary-foreground">1. Introduction</h2>
          <p>
            Welcome to madebyismail.com ("we", "us", "our"). This website serves as the online portfolio for Ismail Yusuf, a freelance web developer specializing in web and logo design services. We are committed to protecting the privacy of our website visitors and potential clients. This Privacy Policy explains how we collect, use, and protect your personal information when you visit our website and use our services.
          </p>
          <p>
            Our service is based in London, United Kingdom, and this policy is governed by the UK General Data Protection Regulation (UK GDPR).
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-headline font-semibold text-primary-foreground">2. What Data We Collect</h2>
          <p>
            We collect information in the following ways:
          </p>
          <ul className="list-disc list-outside ml-5 space-y-2">
            <li>
              <strong>Information You Provide Directly:</strong> When you use the contact form on our website, we collect the personal data you choose to provide. This typically includes: Your Full Name, Your Email Address, and the content of your message.
            </li>
            <li>
              <strong>Information Collected Automatically:</strong> Like most websites, we may collect non-personally-identifying information that web browsers and servers typically make available, such as your browser type, IP address, and the date and time of your visit. This data is used for analytics purposes to help us understand how visitors use our site so we can improve it.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-headline font-semibold text-primary-foreground">3. How We Use Your Data</h2>
          <p>
            Your personal data is used for the following specific purposes:
          </p>
          <ul className="list-disc list-outside ml-5 space-y-2">
            <li>
              <strong>To Respond to Your Inquiries:</strong> The primary reason we collect your data via the contact form is to respond to your questions, project inquiries, and other communications.
            </li>
            <li>
              <strong>To Improve Our Website:</strong> We use anonymous analytics data to understand website traffic and enhance the user experience.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-headline font-semibold text-primary-foreground">4. Our Lawful Basis for Processing</h2>
          <p>
            Under UK GDPR, our lawful basis for processing the personal data you provide through the contact form is "Legitimate Interests." It is in our legitimate business interest to be able to respond to your direct inquiries and manage our business communications.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-headline font-semibold text-primary-foreground">5. Data Sharing and Third-Party Services</h2>
          <p>
            We do not sell your personal data. To operate our website and services effectively, we rely on trusted third-party providers who have their own robust security and privacy policies.
          </p>
          <ul className="list-disc list-outside ml-5 space-y-2">
            <li>
              <strong>SendGrid:</strong> When you submit our contact form, the data is processed by our secure backend and sent as an email using the SendGrid API. This is done to securely and reliably deliver your message to our inbox. You can view <Link href="https://www.twilio.com/legal/privacy" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">SendGrid's Privacy Policy here</Link>.
            </li>
            <li>
              <strong>Google Cloud & Firebase:</strong> Our website and its backend API route are hosted on Google Cloud's secure infrastructure via Firebase. You can view the <Link href="https://cloud.google.com/terms/cloud-privacy-notice" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Google Cloud Privacy Notice here</Link>.
            </li>
          </ul>
        </section>
        
        <section>
          <h2 className="text-2xl font-headline font-semibold text-primary-foreground">6. Data Security</h2>
          <p>
            We take the security of your data seriously and have implemented the following measures:
          </p>
          <ul className="list-disc list-outside ml-5 space-y-2">
              <li>Our website is served exclusively over HTTPS, which uses SSL/TLS encryption to protect any data you send from your browser to our server.</li>
              <li>Our contact form does not send data directly from the browser. It uses a secure backend API route, and sensitive credentials (like our SendGrid API key) are stored as secure environment variables, not in publicly accessible code.</li>
          </ul>
        </section>

        <section>
            <h2 className="text-2xl font-headline font-semibold text-primary-foreground">7. Data Retention</h2>
            <p>We will only retain your personal data for as long as necessary to fulfil the purposes we collected it for, including for the purposes of satisfying any legal, accounting, or reporting requirements. If you contact us but do not become a client, we will typically delete your inquiry details within a reasonable timeframe.</p>
        </section>

        <section>
            <h2 className="text-2xl font-headline font-semibold text-primary-foreground">8. Your Data Protection Rights</h2>
            <p>Under UK GDPR, you have the right to:</p>
            <ul className="list-disc list-outside ml-5 space-y-2">
                <li>Request access to your personal data.</li>
                <li>Request correction of the personal data that we hold about you.</li>
                <li>Request erasure of your personal data.</li>
                <li>Object to processing of your personal data.</li>
                <li>Request restriction of processing of your personal data.</li>
            </ul>
            <p>To exercise any of these rights, please contact us using the details below.</p>
        </section>

        <section>
            <h2 className="text-2xl font-headline font-semibold text-primary-foreground">9. Changes to This Privacy Policy</h2>
            <p>We may update this policy from time to time. The "Effective Date" at the top of this page will always indicate when the last changes were made.</p>
        </section>

        <section>
            <h2 className="text-2xl font-headline font-semibold text-primary-foreground">10. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy or our data practices, please contact us at: <a href="mailto:contact@madebyismail.com" className="text-accent hover:underline">contact@madebyismail.com</a></p>
        </section>
      </div>
    </div>
  );
}
