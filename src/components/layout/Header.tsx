
import Link from 'next/link';
import Image from 'next/image';
import { Youtube, Twitter, Instagram, Linkedin, Facebook } from 'lucide-react';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const socialLinks = [
  { href: 'https://youtube.com', label: 'YouTube', icon: <Youtube size={20} /> },
  { href: 'https://twitter.com', label: 'Twitter', icon: <Twitter size={20} /> },
  { href: 'https://instagram.com', label: 'Instagram', icon: <Instagram size={20} /> },
  { href: 'https://linkedin.com', label: 'LinkedIn', icon: <Linkedin size={20} /> },
  { href: 'https://facebook.com', label: 'Facebook', icon: <Facebook size={20} /> },
];

export default function Header() {
  return (
    <header className="bg-background/90 backdrop-blur-md border-b border-border sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="hover:opacity-80 transition-opacity relative">
          <Image
            src="/mbinav2.png"
            alt="Ismail Yusuf Logo"
            width={150}
            height={48}
            priority
            className="bg-transparent"
            data-ai-hint="logo signature"

          />
        </Link>

        {/* Centered Navigation Links */}
        <ul className="hidden md:flex space-x-8 items-center">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="uppercase text-sm font-medium text-foreground hover:text-accent transition-colors duration-300 ease-in-out relative"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Social Media Icons */}
        <div className="hidden md:flex space-x-4 items-center">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="text-muted-foreground hover:text-accent transition-colors duration-300 ease-in-out relative"
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button (Basic structure) */}
        <div className="md:hidden">
          {/* You would typically implement a Sheet or Dropdown for the mobile menu here */}
          <button aria-label="Open menu" className="text-foreground focus:outline-none p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
