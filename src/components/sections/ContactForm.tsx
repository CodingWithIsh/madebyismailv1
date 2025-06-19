
'use client'; // This directive is crucial. It marks this as a Client Component.

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (response.ok) {
        const result = await response.json(); // Safe to call .json() if response.ok
        toast({
          title: 'Success!',
          description: result.message || 'Your message has been sent successfully.',
          variant: 'default',
        });
        // Reset form fields
        setName('');
        setEmail('');
        setMessage('');
      } else {
        // Try to get more specific error message
        let errorMessage = 'Failed to send message. Server returned an error.';
        try {
          const errorResult = await response.json(); // Try to parse as JSON first
          errorMessage = errorResult.error || errorMessage;
        } catch (jsonError) {
          // If it's not JSON, it might be HTML.
          const errorText = await response.text();
          console.error('Server response was not JSON:', errorText);
          errorMessage = `Server error: ${response.status} ${response.statusText}. Check console for details.`;
        }
        throw new Error(errorMessage);
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: (error as Error).message,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-lg mx-auto shadow-sm bg-card border border-border">
      <CardHeader>
        <CardTitle className="text-3xl font-headline text-primary-foreground">Get in Touch</CardTitle>
        <CardDescription className="text-foreground pt-2">
          I'd love to hear from you! Whether you have a project idea, a question about your website, or just want to connect and get some free advice, feel free to reach out and inquire about how we can help.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-primary-foreground">Full Name</Label>
            <Input 
              id="name" 
              name="name" 
              placeholder="Your Name" 
              required 
              className="bg-input text-input-foreground placeholder:text-muted-foreground"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-primary-foreground">Email Address</Label>
            <Input 
              id="email" 
              name="email" 
              type="email" 
              placeholder="your@email.com" 
              required 
              className="bg-input text-input-foreground placeholder:text-muted-foreground"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message" className="text-primary-foreground">Message</Label>
            <Textarea 
              id="message" 
              name="message" 
              placeholder="Your message..." 
              rows={5} 
              required 
              className="bg-input text-input-foreground placeholder:text-muted-foreground"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={isLoading}
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={isLoading}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Send Message
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
