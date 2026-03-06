'use client';

import Image from 'next/image';
import { Lightbulb, Gauge, Users, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <section className="relative h-96 sm:h-[500px] overflow-hidden">
        <Image
          src="/image1.jpg"
          alt="About TechPulse"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-5xl sm:text-6xl font-black text-primary drop-shadow-lg">
            About Us
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Our Mission
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            TechPulse helps people understand technology without the noise. We publish timely,
            practical, and well-structured coverage of the products, companies, and ideas shaping
            the digital world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {[
            {
              icon: Lightbulb,
              title: 'Signal Over Noise',
              desc: 'We focus on stories with real relevance instead of chasing headlines that add little value.',
            },
            {
              icon: Gauge,
              title: 'Fast, But Verified',
              desc: 'Speed matters, but trust matters more. We prioritize context, clarity, and source quality.',
            },
            {
              icon: Users,
              title: 'Reader First',
              desc: 'From students to professionals, we explain complex topics in language people can actually use.',
            },
            {
              icon: ShieldCheck,
              title: 'Responsible Coverage',
              desc: 'Our editorial approach values balanced reporting, credible references, and transparent updates.',
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-slate-800 border border-slate-700 rounded-xl p-8 hover:border-primary transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
            What We Cover
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { title: 'AI', desc: 'Models, tools, policy updates, and practical use cases' },
              { title: 'Startups', desc: 'Funding, launches, growth strategies, and product pivots' },
              { title: 'Gadgets', desc: 'Devices, launches, comparisons, and real-world utility' },
              { title: 'Development', desc: 'Frameworks, engineering workflows, and technical best practices' },
              { title: 'Security', desc: 'Threat intelligence, privacy shifts, and defense guidance' },
            ].map((cat) => (
              <div
                key={cat.title}
                className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all text-center"
              >
                <h3 className="font-bold text-primary mb-2 text-lg">{cat.title}</h3>
                <p className="text-sm text-gray-400">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
            Why Choose TechPulse
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'Meaningful news summaries with context, not just headlines',
              'Balanced coverage across AI, startups, products, and engineering',
              'Fresh updates on what is trending right now',
              'Search-friendly structure to find relevant stories quickly',
              'Clean reading experience on desktop and mobile',
              'A growing community of serious and curious tech readers',
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-4 bg-slate-800/50 p-6 rounded-lg border border-slate-700">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                  <span className="text-sm">OK</span>
                </div>
                <span className="text-lg text-white">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary/10 to-primary/20 border border-primary/30 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Stay Connected
          </h2>
          <p className="text-gray-300 mb-8 text-lg">
            Join our WhatsApp community for real-time updates, important stories, and curated links
            from across the tech ecosystem.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://chat.whatsapp.com/HAqvbMkqeEz4hflPzi5Gbp"
              className="px-8 py-4 bg-primary text-white rounded-lg font-bold hover:opacity-90 transition-opacity"
            >
              Join WhatsApp Community
            </a>
            <a
              href="/"
              className="px-8 py-4 border-2 border-primary text-primary rounded-lg font-bold hover:bg-primary/10 transition-colors"
            >
              Back to Home
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

