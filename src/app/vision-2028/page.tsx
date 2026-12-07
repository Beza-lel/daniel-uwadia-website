import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ContactForm } from '@/components/forms/ContactForm';
import { visionPillars } from '@/config/site';
import {
  Scroll, Sprout, Briefcase, HeartPulse, GraduationCap, Shield, Home,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Vision 2028',
  description: 'Vision 2028 — Building a sustainable, achievable vision for Edo State across seven thematic pillars.',
};

const pillarIcons: Record<string, React.ReactNode> = {
  'scroll': <Scroll className="w-7 h-7" />,
  'sprout': <Sprout className="w-7 h-7" />,
  'briefcase': <Briefcase className="w-7 h-7" />,
  'heart-pulse': <HeartPulse className="w-7 h-7" />,
  'graduation-cap': <GraduationCap className="w-7 h-7" />,
  'shield': <Shield className="w-7 h-7" />,
  'home': <Home className="w-7 h-7" />,
};

export default function Vision2028Page() {
  return (
    <div className="pt-24 lg:pt-28">
      {/* Hero */}
      <section className="py-16 lg:py-28 bg-brand-blue text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-brand-gold" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-white" />
        </div>
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24 relative">
          <Breadcrumbs items={[{ label: 'Vision 2028' }]} variant="light" />
          <div className="max-w-3xl">
            <p className="text-sm font-bold tracking-widest uppercase text-brand-gold mb-4">Let God Lead</p>
            <h1 className="text-[clamp(2.5rem,5vw,5rem)] font-black leading-[1.05] tracking-tight mb-8">
              Vision 2028
            </h1>
            <p className="text-lg lg:text-xl text-white/80 leading-relaxed">
              Are you an indigene of Edo and willing to work for the greater good of Edo? Join Daniel Uwadia and a group of youths to build a sustainable, achievable vision for Edo across seven thematic pillars. He looks forward to your ideas and suggestions.
            </p>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-20 lg:py-32 bg-white dark:bg-bg-primary">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <div className="text-center mb-16">
            <SectionLabel className="mb-4">Thematic Pillars</SectionLabel>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-black leading-tight">
              Seven Pillars for Edo&apos;s Future
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {visionPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-bg-alt p-8 rounded-2xl border border-border-subtle text-center hover:border-brand-blue/20 hover:shadow-md transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-bg-blue flex items-center justify-center text-brand-blue mx-auto mb-5">
                  {pillarIcons[pillar.icon]}
                </div>
                <h3 className="text-lg font-bold">{pillar.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 lg:py-32 bg-bg-secondary">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <SectionLabel className="mb-4">Get Involved</SectionLabel>
              <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-black leading-tight mb-4">
                Drop a Message
              </h2>
              <p className="text-text-secondary">
                Share your ideas and suggestions for Vision 2028.
              </p>
            </div>
            <ContactForm source="vision-2028" />
          </div>
        </div>
      </section>
    </div>
  );
}
