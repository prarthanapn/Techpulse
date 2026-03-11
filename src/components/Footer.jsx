'use client';

import Link from 'next/link';
import Image from 'next/image';

const GitHubIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
  </svg>
);

const WhatsAppIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12.04 2.002c-5.49 0-9.96 4.47-9.96 9.96 0 1.76.46 3.47 1.34 4.98L2 22l5.2-1.36a9.9 9.9 0 0 0 4.84 1.24h.01c5.49 0 9.96-4.47 9.96-9.96 0-2.66-1.04-5.17-2.92-7.05a9.89 9.89 0 0 0-7.05-2.91Zm0 1.5c2.26 0 4.39.88 5.98 2.48a8.4 8.4 0 0 1 2.47 5.98c0 4.67-3.8 8.46-8.46 8.46h-.01a8.43 8.43 0 0 1-4.31-1.18l-.31-.18-3.08.8.82-3.02-.2-.32a8.42 8.42 0 0 1-1.27-4.56c0-4.67 3.8-8.46 8.46-8.46Zm4.78 5.9c-.26-.13-1.54-.76-1.78-.85-.24-.09-.42-.13-.59.13-.17.26-.68.85-.83 1.02-.15.17-.31.2-.57.07-.26-.13-1.1-.41-2.1-1.32-.78-.69-1.3-1.55-1.46-1.81-.15-.26-.02-.4.12-.53.12-.12.26-.31.39-.47.13-.16.17-.26.26-.43.09-.17.04-.32-.02-.45-.06-.13-.59-1.42-.81-1.95-.21-.5-.43-.43-.59-.44h-.5c-.17 0-.46.06-.7.32-.24.26-.92.9-.92 2.19 0 1.29.94 2.53 1.07 2.7.13.17 1.85 2.83 4.48 3.97.62.27 1.1.43 1.48.55.63.2 1.2.17 1.65.1.5-.08 1.55-.64 1.77-1.25.22-.61.22-1.13.15-1.24-.06-.11-.24-.17-.5-.3z"/>
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-0 md:mt-20 py-16 pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:pb-16 border-t border-border/30 bg-card/60 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Image src="/logo_black.png" alt="TechPulse" width={40} height={40} className="w-10 h-10 object-contain rounded-lg" />
              <span className="font-bold text-xl tracking-tight">TechPulse</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Tech-related articles edited by Prarthana PN across AI, startups, gadgets, and software.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-xs uppercase tracking-[0.35em] mb-5 text-foreground">Explore</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/trending" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                  Trending
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/search" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                  Search
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-xs uppercase tracking-[0.35em] mb-5 text-foreground">Categories</h4>
            <ul className="space-y-3 text-sm">
              {['AI', 'Startups', 'Gadgets', 'Development', 'Cybersecurity'].map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/category/${cat.toLowerCase()}`}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-xs uppercase tracking-[0.35em] mb-5 text-foreground">Follow Us</h4>
            <div className="flex gap-3">
              <a
                href="https://github.com/prarthanapn"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg border border-primary/30 text-primary hover:text-foreground hover:border-primary/60 transition-all duration-200 flex items-center justify-center group shadow-[0_0_12px_rgba(0,245,225,0.2)]"
                title="GitHub"
              >
                <GitHubIcon />
              </a>
              <a
                href="https://chat.whatsapp.com/HAqvbMkqeEz4hflPzi5Gbp"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg border border-primary/30 text-primary hover:text-foreground hover:border-primary/60 transition-all duration-200 flex items-center justify-center group shadow-[0_0_12px_rgba(0,245,225,0.2)]"
                title="WhatsApp Group"
              >
                <WhatsAppIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/prarthana-pn-34a473329/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg border border-primary/30 text-primary hover:text-foreground hover:border-primary/60 transition-all duration-200 flex items-center justify-center group shadow-[0_0_12px_rgba(0,245,225,0.2)]"
                title="LinkedIn"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border/20 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between text-xs text-muted-foreground">
            <p>&copy; {currentYear} TechPulse. All rights reserved. Built with passion for tech enthusiasts.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="/privacy" className="hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">
                Terms of Service
              </Link>
              <Link href="/contact" className="hover:text-foreground transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
