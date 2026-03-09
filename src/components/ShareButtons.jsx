'use client';

import { useState } from 'react';

const WhatsappIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12.04 2.002c-5.49 0-9.96 4.47-9.96 9.96 0 1.76.46 3.47 1.34 4.98L2 22l5.2-1.36a9.9 9.9 0 0 0 4.84 1.24h.01c5.49 0 9.96-4.47 9.96-9.96 0-2.66-1.04-5.17-2.92-7.05a9.89 9.89 0 0 0-7.05-2.91Zm0 1.5c2.26 0 4.39.88 5.98 2.48a8.4 8.4 0 0 1 2.47 5.98c0 4.67-3.8 8.46-8.46 8.46h-.01a8.43 8.43 0 0 1-4.31-1.18l-.31-.18-3.08.8.82-3.02-.2-.32a8.42 8.42 0 0 1-1.27-4.56c0-4.67 3.8-8.46 8.46-8.46Zm4.78 5.9c-.26-.13-1.54-.76-1.78-.85-.24-.09-.42-.13-.59.13-.17.26-.68.85-.83 1.02-.15.17-.31.2-.57.07-.26-.13-1.1-.41-2.1-1.32-.78-.69-1.3-1.55-1.46-1.81-.15-.26-.02-.4.12-.53.12-.12.26-.31.39-.47.13-.16.17-.26.26-.43.09-.17.04-.32-.02-.45-.06-.13-.59-1.42-.81-1.95-.21-.5-.43-.43-.59-.44h-.5c-.17 0-.46.06-.7.32-.24.26-.92.9-.92 2.19 0 1.29.94 2.53 1.07 2.7.13.17 1.85 2.83 4.48 3.97.62.27 1.1.43 1.48.55.63.2 1.2.17 1.65.1.5-.08 1.55-.64 1.77-1.25.22-.61.22-1.13.15-1.24-.06-.11-.24-.17-.5-.3z"/>
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.953 4.57a10 10 0 002.856-3.915 9.957 9.957 0 01-2.821.856 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417a9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
  </svg>
);

const LinkIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.658 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export default function ShareButtons({ title, url, excerpt }) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareUrl = encodeURIComponent(url);
  const shareTitle = encodeURIComponent(title);

  const whatsappLink = `https://wa.me/?text=${shareTitle}%20${shareUrl}`;
  const twitterLink = `https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`;

  return (
    <div className="flex items-center gap-2">
      {/* WhatsApp */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-11 h-11 items-center justify-center rounded-lg border border-border/50 hover:border-green-500/50 hover:bg-green-50 dark:hover:bg-green-950/20 text-muted-foreground hover:text-green-600 transition-all duration-200 hover:shadow-sm"
        title="Share on WhatsApp"
      >
        <WhatsappIcon />
      </a>

      {/* Twitter */}
      <a
        href={twitterLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-11 h-11 items-center justify-center rounded-lg border border-border/50 hover:border-blue-400/50 hover:bg-blue-50 dark:hover:bg-blue-950/20 text-muted-foreground hover:text-blue-500 transition-all duration-200 hover:shadow-sm"
        title="Share on Twitter"
      >
        <TwitterIcon />
      </a>

      {/* Copy Link */}
      <button
        onClick={handleCopyLink}
        className="inline-flex w-11 h-11 items-center justify-center rounded-lg border border-border/50 hover:border-primary/50 hover:bg-primary/5 text-muted-foreground hover:text-primary transition-all duration-200 hover:shadow-sm relative group"
        title="Copy link"
      >
        {copied ? <CheckIcon /> : <LinkIcon />}
        {copied && (
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 px-3 py-1.5 bg-foreground text-background text-xs font-semibold rounded-lg whitespace-nowrap pointer-events-none shadow-lg">
            Copied!
          </div>
        )}
      </button>
    </div>
  );
}


