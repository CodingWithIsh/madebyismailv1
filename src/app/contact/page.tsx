import ContactForm from '@/components/sections/ContactForm';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="py-8 space-y-12">
      <header className="text-center">
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4 text-primary">Contact Us</h1>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto">
          We'd love to hear from you! Whether you have a question about features, trials, pricing, or anything else, our team is ready to answer all your questions.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <ContactForm />
        
        <div className="space-y-8 p-6 md:p-8 bg-card rounded-lg shadow-lg">
          <h2 className="text-2xl font-headline font-semibold text-primary-foreground">Contact Information</h2>
          <p className="text-muted-foreground">
            Feel free to reach out through any of the channels below. We strive to respond within 24 business hours.
          </p>
          <ul className="space-y-4">
            <li className="flex items-center space-x-3">
              <Mail className="text-accent" size={24} />
              <span className="text-muted-foreground hover:text-accent transition-colors"><a href="mailto:hello@craftedshowcase.com">hello@craftedshowcase.com</a></span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="text-accent" size={24} />
              <span className="text-muted-foreground hover:text-accent transition-colors"><a href="tel:+1234567890">+1 (234) 567-890</a></span>
            </li>
            <li className="flex items-center space-x-3">
              <MapPin className="text-accent" size={24} />
              <span className="text-muted-foreground">123 Design Street, Creativity City, USA</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
