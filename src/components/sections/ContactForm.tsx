
'use client';

import { useActionState, useEffect } from 'react'; // Changed from 'react-dom' and added useActionState
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { submitContactForm, type ContactFormState } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Send Message
    </Button>
  );
}

export default function ContactForm() {
  const initialState: ContactFormState = { message: '', success: false };
  const [state, formAction] = useActionState(submitContactForm, initialState); // Changed from useFormState
  const { toast } = useToast();

  useEffect(() => {
    if (state?.message) {
      toast({
        title: state.success ? 'Success!' : 'Error',
        description: state.message,
        variant: state.success ? 'default' : 'destructive',
      });
      if (state.success) {
        // Optionally reset the form or redirect
        // For now, messages are cleared by useActionState if re-rendered
      }
    }
  }, [state, toast]);

  return (
    <Card className="w-full max-w-lg mx-auto shadow-sm bg-card border border-border">
      <CardHeader>
        <CardTitle className="text-3xl font-headline text-primary-foreground">Get in Touch</CardTitle>
        <CardDescription className="text-foreground pt-2"> {/* Added pt-2 for a little spacing */}
          I'd love to hear from you! Whether you have a project idea, a question about your website, or just want to connect and get some free advice, feel free to reach out and inquire about how we can help.
        </CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-primary-foreground">Full Name</Label>
            <Input id="name" name="name" placeholder="Your Name" required className="bg-input text-input-foreground placeholder:text-muted-foreground" />
            {state?.errors?.name && <p className="text-sm text-destructive">{state.errors.name.join(', ')}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-primary-foreground">Email Address</Label>
            <Input id="email" name="email" type="email" placeholder="your@email.com" required className="bg-input text-input-foreground placeholder:text-muted-foreground" />
            {state?.errors?.email && <p className="text-sm text-destructive">{state.errors.email.join(', ')}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="message" className="text-primary-foreground">Message</Label>
            <Textarea id="message" name="message" placeholder="Your message..." rows={5} required className="bg-input text-input-foreground placeholder:text-muted-foreground" />
            {state?.errors?.message && <p className="text-sm text-destructive">{state.errors.message.join(', ')}</p>}
          </div>
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
