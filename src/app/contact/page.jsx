import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Contact | TechPulse',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-4 py-12 md:py-16">
        <div className="card-glow p-6 md:p-8 mb-8">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-12 h-12 rounded-xl border border-border bg-card flex items-center justify-center overflow-hidden">
              <Image src="/logo_black.png" alt="TechPulse logo" width={40} height={40} className="object-contain" />
            </div>
            <div>
              <p className="section-label">Support</p>
              <h1 className="text-3xl md:text-4xl text-foreground mt-2">Contact TechPulse</h1>
            </div>
          </div>
          <p className="text-muted-foreground max-w-2xl">
            For support, feedback, partnerships, or content concerns, reach the team through the channels below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <section className="surface-card p-6">
            <h2 className="text-lg font-semibold text-foreground mb-3">General Support</h2>
            <a className="text-primary hover:underline text-sm" href="mailto:techpulse528@gmail.com">
              techpulse528@gmail.com
            </a>
            <p className="text-xs text-muted-foreground mt-3">
              Best for account, profile, and bug reports.
            </p>
          </section>

          <section className="surface-card p-6">
            <h2 className="text-lg font-semibold text-foreground mb-3">Community</h2>
            <a
              className="text-primary hover:underline text-sm"
              href="https://chat.whatsapp.com/HAqvbMkqeEz4hflPzi5Gbp"
              target="_blank"
              rel="noopener noreferrer"
            >
              Join WhatsApp Group
            </a>
            <p className="text-xs text-muted-foreground mt-3">
              Discuss trending stories with other readers.
            </p>
          </section>

          <section className="surface-card p-6">
            <h2 className="text-lg font-semibold text-foreground mb-3">Platform Links</h2>
            <div className="flex flex-col gap-2 text-sm">
              <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
              <Link href="/terms" className="hover:underline">Terms of Service</Link>
              <Link href="/about" className="hover:underline">About TechPulse</Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
