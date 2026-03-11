'use client';

import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/image1.jpg"
            alt="About TechPulse"
            fill
            className="object-cover opacity-35"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/85 to-slate-950" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <p className="text-xs uppercase tracking-[0.45em] text-primary mb-5">
            About TechPulse
          </p>
          <h1 className="text-4xl sm:text-6xl font-black leading-tight mb-6">
            Technology explained through understanding, not just updates.
          </h1>
          <p className="text-lg sm:text-xl text-slate-200 max-w-3xl leading-relaxed">
            TechPulse is a technology platform created and edited by Prarthana PN. It explores
            complex topics through clear, research-based articles that focus on meaning, not noise.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-16">
        <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 sm:p-10">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">About TechPulse</h2>
          <p className="text-slate-300 leading-relaxed">
            TechPulse is a technology platform where complex topics are explored and explained
            through clear, research-based articles. Instead of simply reposting updates, TechPulse
            focuses on understanding technology and sharing that understanding with readers.
          </p>
        </div>

        <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 sm:p-10">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Founder Story</h2>
          <p className="text-slate-300 leading-relaxed mb-4">
            TechPulse began as a personal initiative by Prarthana PN, driven by curiosity about
            technology and a desire to make complex topics easier to understand. While exploring
            developments in AI, startups, gadgets, and software development, I realized many people
            see updates but rarely get a clear explanation of what they actually mean.
          </p>
          <p className="text-slate-300 leading-relaxed">
            As a woman building and managing this platform independently, I write articles based
            on research, technical resources, and industry updates, then explain those ideas in a
            simpler and more practical way for readers.
          </p>
        </div>

        <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 sm:p-10">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">My Mission</h2>
          <p className="text-slate-300 leading-relaxed mb-6">
            My mission with TechPulse is to make technology more understandable, accessible, and
            meaningful. Technology moves fast, and many people want to keep up without reading
            complex reports or dense technical documents.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-300">
            {[
              'Simplify complex tech developments',
              'Explain important innovations clearly',
              'Help readers stay informed without information overload',
              'Encourage curiosity and learning about technology',
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-slate-800 bg-slate-900/80 px-5 py-4"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 sm:p-10">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            How TechPulse Approaches Content
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-300">
            {[
              {
                title: 'Understanding over updates',
                body: 'We explain what a development means, not just that it happened.',
              },
              {
                title: 'Simplifying complexity',
                body: 'Technical ideas are translated into clear, readable language.',
              },
              {
                title: 'Research-based writing',
                body: 'Content is grounded in official sources, documentation, and credible references.',
              },
              {
                title: 'Learning with readers',
                body: 'TechPulse is built around sharing knowledge and growing together.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/80 px-5 py-4"
              >
                <p className="text-white font-semibold">{item.title}</p>
                <p className="text-sm text-slate-300 mt-2">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 sm:p-10">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">What TechPulse Covers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: 'AI', desc: 'Models, tools, breakthroughs, and real-world applications.' },
              { title: 'Startups', desc: 'Launches, funding updates, strategies, and ecosystem insights.' },
              { title: 'Gadgets', desc: 'New devices, announcements, comparisons, and usability.' },
              { title: 'Development', desc: 'Frameworks, tools, workflows, and best practices.' },
              { title: 'Cybersecurity', desc: 'Threats, privacy developments, and staying safe online.' },
            ].map((cat) => (
              <div
                key={cat.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6"
              >
                <h3 className="text-xl font-semibold mb-2">{cat.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-950 border border-slate-800 rounded-3xl p-8 sm:p-10">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Why Readers Choose TechPulse
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-200">
            {[
              'Articles that explain technology instead of repeating updates',
              'Clear language designed for real understanding',
              'Coverage across AI, startups, gadgets, and development',
              'Research-backed insights from credible sources',
              'A clean reading experience for students and professionals',
              'A growing community of curious tech readers',
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 px-5 py-4"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6">
          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 sm:p-10">
            <h2 className="text-3xl font-bold mb-4">About the Founder</h2>
            <p className="text-slate-300 leading-relaxed">
              Prarthana PN is the creator and editor of TechPulse. She writes technology articles
              focused on explaining complex ideas in a simple and accessible way. Through
              TechPulse, she shares insights from research and learning across AI, startups,
              gadgets, development, and cybersecurity to help readers better understand the
              fast-changing world of technology.
            </p>
          </div>

          <div className="bg-gradient-to-b from-primary/15 to-slate-950 border border-primary/30 rounded-3xl p-8 sm:p-10">
            <h2 className="text-2xl font-bold mb-4">Stay Connected</h2>
            <p className="text-slate-300 mb-6">
              Join the TechPulse WhatsApp community to receive updates on newly published
              articles, curated insights, and useful resources.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://chat.whatsapp.com/HAqvbMkqeEz4hflPzi5Gbp"
                className="px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:opacity-90 transition-opacity text-center"
              >
                Join WhatsApp Community
              </a>
              <a
                href="/"
                className="px-6 py-3 border border-primary text-primary rounded-xl font-semibold hover:bg-primary/10 transition-colors text-center"
              >
                Back to Home
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
