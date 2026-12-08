'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

const navLinks = [
  { href: '/about', label: 'about' },
  { href: '/work', label: 'work' },
  { href: '/blog', label: 'blog' },
  { href: '/contact', label: 'contact' },
];

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu after navigating.
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Prevent scrolling when the menu is open.
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="mx-auto max-w-4xl px-6 py-4">
        <div className="flex items-center justify-between">
          <span className="text-lg font-medium tracking-tight">
            <Link href="/" className="transition-colors hover:text-muted-foreground">
              markobuilds
            </Link>
          </span>

          <div className="flex items-center gap-4">
            {/* Desktop navigation */}
            <div className="mr-4 hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={`relative text-sm transition-colors ${
                    isActive(link.href)
                      ? 'font-medium text-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <span className="absolute -bottom-1 left-0 right-0 h-px bg-foreground" />
                  )}
                </Link>
              ))}
            </div>

            <ThemeToggle />

            {/* Mobile menu toggle */}
            <button
              className="p-2 text-muted-foreground transition-colors hover:text-foreground md:hidden"
              onClick={() => setIsOpen((open) => !open)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation overlay */}
      {isOpen && (
        <div id="mobile-menu" className="animate-fade-in fixed inset-0 top-[65px] z-40 md:hidden">
          <div
            className="absolute inset-0 h-screen bg-background/95 backdrop-blur-xl"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          <nav className="relative flex h-screen flex-col items-center justify-center gap-8 pb-32">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`text-3xl font-medium transition-colors ${
                  isActive(link.href)
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </nav>
  );
};
