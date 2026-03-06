import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Terms of Service | TechPulse',
};

const terms = [
  {
    title: 'Acceptable Use',
    text: 'Use TechPulse lawfully and respectfully. Abuse, spam, harassment, and harmful behavior are not allowed.',
  },
  {
    title: 'User Content',
    text: 'You are responsible for what you post, including comments, profile details, and shared content.',
  },
  {
    title: 'Moderation',
    text: 'TechPulse may remove content or suspend accounts that violate platform policies or legal obligations.',
  },
  {
    title: 'Service Changes',
    text: 'Features and policies may evolve over time. Continued use indicates acceptance of updated terms.',
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-4 py-12 md:py-16">
        <div className="hero-shell p-6 md:p-8 mb-8">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-12 h-12 rounded-xl border border-border bg-card flex items-center justify-center overflow-hidden">
              <Image src="/logo_black.png" alt="TechPulse logo" width={40} height={40} className="object-contain" />
            </div>
            <div>
              <p className="section-label">Legal</p>
              <h1 className="text-3xl md:text-4xl text-foreground mt-2">Terms of Service</h1>
            </div>
          </div>
          <p className="text-muted-foreground max-w-2xl">
            Ground rules for using the TechPulse platform and contributing to the community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {terms.map((item) => (
            <section key={item.title} className="surface-card p-6 hover-lift">
              <h2 className="text-xl font-semibold text-foreground mb-3">{item.title}</h2>
              <p className="text-sm text-muted-foreground">{item.text}</p>
            </section>
          ))}
        </div>

        <div className="mt-8 surface-card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-muted-foreground">Need clarification before using the platform?</p>
          <Link href="/contact" className="neon-button px-5 py-2.5 text-sm font-semibold inline-flex justify-center">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
