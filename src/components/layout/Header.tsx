import Link from 'next/link';
import { Briefcase, Home, User, Mail, Wand2 } from 'lucide-react';

const navItems = [
  { href: '/', label: 'Home', icon: <Home size={18} /> },
  { href: '/about', label: 'About', icon: <User size={18} /> },
  { href: '/contact', label: 'Contact', icon: <Mail size={18} /> },
  { href: '/ai-description-generator', label: 'AI Tool', icon: <Wand2 size={18} /> },
];

export default function Header() {
  return (
    <header className="bg-background border-b border-border sticky top-0 z-50 shadow-md">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-headline font-bold text-primary hover:text-accent transition-colors">
          Crafted Showcase
        </Link>
        <ul className="flex space-x-6 items-center">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex items-center space-x-2 text-foreground hover:text-accent transition-colors duration-300 ease-in-out group"
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
