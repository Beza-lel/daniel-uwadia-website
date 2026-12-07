import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ContactForm } from '@/components/forms/ContactForm';
import { siteConfig } from '@/config/site';
import { Mail, Phone } from 'lucide-react';
import { FacebookIcon, TwitterIcon, LinkedinIcon, InstagramIcon } from '@/components/ui/SocialIcons';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Daniel Uwadia for collaboration, partnerships, or speaking engagements.',
};

export default function ContactPage() {
  const { author } = siteConfig;

  return (
    <div className="pt-24 lg:pt-28">
      <section className="py-12 lg:py-20 bg-white dark:bg-bg-primary">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <Breadcrumbs items={[{ label: 'Contact' }]} />
          <div className="max-w-3xl mb-16">
            <SectionLabel className="mb-4">Get in Touch</SectionLabel>
            <h1 className="text-[clamp(2rem,4vw,4rem)] font-black leading-tight mb-4">
              Contact
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              Interested in collaboration, partnerships, or speaking engagements? Reach out using the form below or through any of the contact channels.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-16">
            <div className="lg:col-span-3">
              <ContactForm source="contact" />
            </div>
            <div className="lg:col-span-2">
              <div className="bg-bg-alt p-8 rounded-2xl border border-border-subtle space-y-8">
                <div>
                  <h3 className="text-sm font-bold tracking-wider uppercase text-text-secondary mb-4">Email</h3>
                  <a href={`mailto:${author.email}`} className="text-brand-blue font-bold hover:underline flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {author.email}
                  </a>
                </div>
                <div>
                  <h3 className="text-sm font-bold tracking-wider uppercase text-text-secondary mb-4">Phone</h3>
                  <div className="space-y-2">
                    {author.phone.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s/g, '')}`}
                        className="flex items-center gap-2 text-text-primary hover:text-brand-blue transition-colors"
                      >
                        <Phone className="w-4 h-4 text-brand-blue" />
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-bold tracking-wider uppercase text-text-secondary mb-4">Social</h3>
                  <div className="flex gap-3">
                    <SocialIcon href={author.social.facebook} label="Facebook"><FacebookIcon /></SocialIcon>
                    <SocialIcon href={author.social.twitter} label="Twitter"><TwitterIcon /></SocialIcon>
                    <SocialIcon href={author.social.linkedin} label="LinkedIn"><LinkedinIcon /></SocialIcon>
                    <SocialIcon href={author.social.instagram} label="Instagram"><InstagramIcon /></SocialIcon>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-10 h-10 rounded-full bg-bg-blue flex items-center justify-center text-brand-blue hover:bg-brand-blue hover:text-white transition-colors"
    >
      {children}
    </a>
  );
}
