import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | TechPulse',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-4 py-12 md:py-16">
        <div className="surface-card p-6 md:p-8 mb-8">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-12 h-12 rounded-xl border border-border bg-card flex items-center justify-center overflow-hidden">
              <Image src="/logo_black.png" alt="TechPulse logo" width={40} height={40} className="object-contain" />
            </div>
            <div>
              <p className="section-label">Legal</p>
              <h1 className="text-3xl md:text-4xl text-foreground mt-2">Privacy Policy</h1>
            </div>
          </div>
          <p className="text-muted-foreground max-w-2xl">
            How TechPulse collects, uses, and protects your information while you use the platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <section className="card-glow p-6">
            <h2 className="text-xl font-semibold text-foreground mb-3">Data We Collect</h2>
            <p className="text-sm text-muted-foreground">
              Account details (name, email), profile information, comments, and article interactions
              like likes and engagement metrics.
            </p>
          </section>

          <section className="card-glow p-6">
            <h2 className="text-xl font-semibold text-foreground mb-3">How We Use It</h2>
            <p className="text-sm text-muted-foreground">
              To provide login, profile settings, comment features, content personalization, moderation,
              and core service reliability.
            </p>
          </section>

          <section className="surface-card p-6">
            <h2 className="text-xl font-semibold text-foreground mb-3">Third-Party Services</h2>
            <p className="text-sm text-muted-foreground">
              TechPulse uses services like Firebase for authentication, database, and storage. Those
              providers process data required for platform operations.
            </p>
          </section>

          <section className="surface-card p-6">
            <h2 className="text-xl font-semibold text-foreground mb-3">Your Rights</h2>
            <p className="text-sm text-muted-foreground">
              You may request profile-data correction or deletion by contacting the team through our
              support channels.
            </p>
          </section>
        </div>

        <div className="mt-8 surface-card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-muted-foreground">Questions about privacy or data handling?</p>
          <Link href="/contact" className="neon-button px-5 py-2.5 text-sm font-semibold inline-flex justify-center">
            Contact TechPulse
          </Link>
        </div>
      </div>
    </div>
  );
}
