
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Youtube, Twitter, Instagram, Linkedin, Facebook, Menu, X } from 'lucide-react';
import { Sheet, SheetContent, SheetClose, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import * as React from 'react';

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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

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

        {/* Centered Navigation Links (Desktop) */}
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

        {/* Social Media Icons (Desktop) */}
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

        {/* Mobile Menu Button and Sheet */}
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu" className="text-foreground focus:outline-none">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[320px] bg-background p-0">
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-center p-4 border-b border-border">
                  <Link href="/" className="hover:opacity-80 transition-opacity" onClick={() => setIsMobileMenuOpen(false)}>
                    <Image
                      src="/mbinav2.png"
                      alt="Ismail Yusuf Logo"
                      width={120}
                      height={38}
                      className="bg-transparent"
                      data-ai-hint="logo signature"
                    />
                  </Link>
                  <SheetClose asChild>
                    <Button variant="ghost" size="icon" aria-label="Close menu">
                      <X className="w-5 h-5" />
                    </Button>
                  </SheetClose>
                </div>
                
                <nav className="flex-grow p-4 space-y-3">
                  {navItems.map((item) => (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        className="block py-3 px-3 rounded-md text-base font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  ))}
                </nav>

                <div className="p-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-3 text-center">Connect with me</p>
                  <div className="flex justify-center space-x-4">
                    {socialLinks.map((social) => (
                       <SheetClose asChild key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className="text-muted-foreground hover:text-accent transition-colors p-2"
                           onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {social.icon}
                        </a>
                       </SheetClose>
                    ))}
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
