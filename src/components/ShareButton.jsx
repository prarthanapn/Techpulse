'use client';

import { useState } from 'react';

const WhatsAppIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12.04 2.002c-5.49 0-9.96 4.47-9.96 9.96 0 1.76.46 3.47 1.34 4.98L2 22l5.2-1.36a9.9 9.9 0 0 0 4.84 1.24h.01c5.49 0 9.96-4.47 9.96-9.96 0-2.66-1.04-5.17-2.92-7.05a9.89 9.89 0 0 0-7.05-2.91Zm0 1.5c2.26 0 4.39.88 5.98 2.48a8.4 8.4 0 0 1 2.47 5.98c0 4.67-3.8 8.46-8.46 8.46h-.01a8.43 8.43 0 0 1-4.31-1.18l-.31-.18-3.08.8.82-3.02-.2-.32a8.42 8.42 0 0 1-1.27-4.56c0-4.67 3.8-8.46 8.46-8.46Zm4.78 5.9c-.26-.13-1.54-.76-1.78-.85-.24-.09-.42-.13-.59.13-.17.26-.68.85-.83 1.02-.15.17-.31.2-.57.07-.26-.13-1.1-.41-2.1-1.32-.78-.69-1.3-1.55-1.46-1.81-.15-.26-.02-.4.12-.53.12-.12.26-.31.39-.47.13-.16.17-.26.26-.43.09-.17.04-.32-.02-.45-.06-.13-.59-1.42-.81-1.95-.21-.5-.43-.43-.59-.44h-.5c-.17 0-.46.06-.7.32-.24.26-.92.9-.92 2.19 0 1.29.94 2.53 1.07 2.7.13.17 1.85 2.83 4.48 3.97.62.27 1.1.43 1.48.55.63.2 1.2.17 1.65.1.5-.08 1.55-.64 1.77-1.25.22-.61.22-1.13.15-1.24-.06-.11-.24-.17-.5-.3z"/>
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
  const telegramLink = `https://t.me/share/url?url=${shareUrl}&text=${shareTitle}`;

  return (
    <div className="flex items-center gap-2">
      {/* WhatsApp */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-lg border border-border hover:bg-secondary transition-colors"
        title="Share on WhatsApp"
      >
        <WhatsAppIcon />
      </a>

      {/* Telegram */}
      <a
        href={telegramLink}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-lg border border-border hover:bg-secondary transition-colors"
        title="Share on Telegram"
      >
        <span className="material-symbols-outlined text-4xl leading-none scale-75">
          send
        </span>
      </a>

      {/* Copy Link */}
      <button
        onClick={handleCopyLink}
        className="p-2 rounded-lg border border-border hover:bg-secondary transition-colors relative group"
        title="Copy link"
      >
        <span className="material-symbols-outlined text-4xl leading-none scale-75">
          {copied ? 'check' : 'link'}
        </span>
        {copied && (
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-foreground text-background text-xs rounded whitespace-nowrap pointer-events-none">
            Copied!
          </div>
        )}
      </button>
    </div>
  );
}

