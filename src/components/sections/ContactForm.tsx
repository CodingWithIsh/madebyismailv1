
'use client'; // This directive is crucial. It marks this as a Client Component.

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Paperclip, X } from 'lucide-react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [attachment, setAttachment] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    if (file && file.size > 10 * 1024 * 1024) { // 10MB limit
      toast({
        title: 'File too large',
        description: 'Please select a file smaller than 10MB.',
        variant: 'destructive',
      });
      setAttachment(null);
      event.target.value = ''; // Clear the input
    } else {
      setAttachment(file);
    }
  };

  const removeAttachment = () => {
    setAttachment(null);
    const fileInput = document.getElementById('attachment') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);

    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('message', message);
    if (attachment) {
      formData.append('attachment', attachment);
    }

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        body: formData, // No 'Content-Type' header needed, browser sets it
      });

      if (response.ok) {
        const result = await response.json();
        toast({
          title: 'Success!',
          description: result.message || 'Your message has been sent successfully.',
          variant: 'default',
        });
        // Reset form fields
        setName('');
        setEmail('');
        setMessage('');
        removeAttachment();
      } else {
        let errorMessage = 'Failed to send message. Server returned an error.';
        try {
          const errorResult = await response.json();
          errorMessage = errorResult.error || errorMessage;
        } catch (jsonError) {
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
        <CardTitle className="text-3xl font-headline text-primary">Get in Touch</CardTitle>
        <CardDescription className="text-foreground pt-2">
          I'd love to hear from you! Whether you have a project idea, a question about your website, or just want to connect and get some free advice, feel free to reach out and inquire about how we can help.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-primary">Full Name</Label>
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
            <Label htmlFor="email" className="text-primary">Email Address</Label>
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
            <Label htmlFor="message" className="text-primary">Message</Label>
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
          <div className="space-y-2">
            <Label htmlFor="attachment" className="text-primary">Attach a File (Optional, max 10MB)</Label>
            <Input 
              id="attachment" 
              name="attachment" 
              type="file" 
              className="bg-input text-input-foreground placeholder:text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
              onChange={handleFileChange}
              disabled={isLoading}
            />
            {attachment && (
              <div className="mt-2 flex items-center justify-between p-2 bg-input rounded-md border border-border">
                <div className="flex items-center gap-2 truncate">
                  <Paperclip className="h-4 w-4 shrink-0" />
                  <span className="text-sm truncate">{attachment.name}</span>
                </div>
                <Button type="button" variant="ghost" size="icon" onClick={removeAttachment} disabled={isLoading} className="h-6 w-6 shrink-0">
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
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
