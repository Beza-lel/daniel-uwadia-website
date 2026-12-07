import Link from 'next/link';
import { Phone, Mail } from 'lucide-react';
import { FacebookIcon, TwitterIcon, LinkedinIcon, InstagramIcon } from '@/components/ui/SocialIcons';
import { siteConfig, navigation } from '@/config/site';

export function Footer() {
  const { author } = siteConfig;
  const currentYear = 2026;

  return (
    <footer className="bg-brand-dark text-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/brand/logo-main.svg"
              alt="Daniel Uwadia"
              className="h-10 w-auto brightness-0 invert mb-6"
            />
            <p className="text-white/70 text-base leading-relaxed max-w-md mb-6">
              {author.bio}
            </p>
            <div className="flex gap-3">
              <SocialLink href={author.social.facebook} label="Facebook"><FacebookIcon /></SocialLink>
              <SocialLink href={author.social.twitter} label="Twitter"><TwitterIcon /></SocialLink>
              <SocialLink href={author.social.linkedin} label="LinkedIn"><LinkedinIcon /></SocialLink>
              <SocialLink href={author.social.instagram} label="Instagram"><InstagramIcon /></SocialLink>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-white/50 mb-6">Navigate</h3>
            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-white/50 mb-6">Contact</h3>
            <ul className="space-y-4">
              {author.phone.map((phone) => (
                <li key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-3 text-white/70 hover:text-white transition-colors text-sm"
                  >
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    {phone}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${author.email}`}
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-colors text-sm"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  {author.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            &copy; {currentYear} {author.fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
    >
      {children}
    </a>
  );
}
