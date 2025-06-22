
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border py-6 relative z-[1]">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center text-center gap-4">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Ismail Yusuf. All rights reserved.
        </p>
        <Link href="/privacy-policy" className="text-sm text-muted-foreground hover:text-accent transition-colors">
            Privacy Policy
        </Link>
      </div>
    </footer>
  );
}
