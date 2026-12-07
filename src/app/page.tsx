import Image from 'next/image';
import Link from 'next/link';
import { Leaf, Globe, Recycle, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { getLatestPosts } from '@/lib/content/posts';
import { focusAreas } from '@/config/site';

const iconMap: Record<string, React.ReactNode> = {
  leaf: <Leaf className="w-6 h-6" />,
  globe: <Globe className="w-6 h-6" />,
  recycle: <Recycle className="w-6 h-6" />,
  users: <Users className="w-6 h-6" />,
};

const galleryImages = [
  { src: 'https://danieluwadia.com/wp-content/uploads/2022/03/44BD60DF-AD63-4412-AFA6-FF18649ADA0D_1_201_a-scaled.jpeg', caption: 'Daniel Uwadia with Governor Godwin Obaseki and Hon. Najib Waziri' },
  { src: 'https://danieluwadia.com/wp-content/uploads/2022/02/D5D922BC-926A-4756-B796-C7903EB82DDE.jpeg', caption: 'Daniel with the Ambassador of Tanzania' },
  { src: 'https://danieluwadia.com/wp-content/uploads/2022/02/6466F7C1-A4DF-4C5E-B110-D0037F480C6D.jpeg', caption: 'Rt. Hon. Mubarak Minjinyawa, Speaker Nigeria Youth Parliament 4th Session, Hon. Luke Ennofiong, House of Reps' },
  { src: 'https://danieluwadia.com/wp-content/uploads/2022/02/IMG_5154-scaled.jpg', caption: 'Daniel with the Nigerian Ambassador to UAE, H.E Amb. Mohammed Rimi' },
  { src: 'https://danieluwadia.com/wp-content/uploads/2022/02/IMG-20210701-WA0022.jpg', caption: 'Daniel and the Nigerian Ambassador to Namibia, H.E Amb. Prine Tarzoor' },
];

export default function HomePage() {
  const latestPosts = getLatestPosts(3);

  return (
    <>
      {/* Hero Section */}
      <section className="pt-24 lg:pt-32 pb-16 lg:pb-24 bg-white dark:bg-bg-primary">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <SectionLabel className="mb-4">Global Advocate</SectionLabel>
              <h1 className="text-[clamp(2.375rem,5vw,5.5rem)] font-black leading-[1.05] tracking-tight mb-6">
                Daniel Uwadia
              </h1>
              <p className="text-lg lg:text-xl text-text-secondary leading-relaxed mb-4 max-w-xl">
                Global policy advocate and development strategist working at the intersection of sustainable development, circular economy, and international investment partnerships.
              </p>
              <h2 className="text-base lg:text-lg font-bold text-text-primary mb-8 max-w-xl leading-relaxed">
                Advancing Sustainable Development, Global Partnerships, and Investment for Africa
              </h2>
              <div className="flex flex-wrap gap-4">
                <Button href="/about" withArrow>Learn More</Button>
                <Button href="/contact" variant="outline">Get in Touch</Button>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="absolute inset-0 bg-bg-blue rounded-3xl -rotate-3 scale-105" />
                <div className="relative rounded-3xl overflow-hidden aspect-[3/4] lg:aspect-[4/5]">
                  <Image
                    src="https://danieluwadia.com/wp-content/uploads/2022/03/AML1485.jpg"
                    alt="Daniel Osayimwense Uwadia"
                    fill
                    className="object-cover object-top"
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 lg:py-32 bg-bg-secondary">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <div className="max-w-3xl mx-auto text-center">
            <SectionLabel className="mb-4">About</SectionLabel>
            <h2 className="text-[clamp(1.75rem,3.5vw,3.5rem)] font-black leading-tight mb-8">
              Daniel Uwadia
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed mb-6">
              Osayimwense Daniel Uwadia is a Nigerian policy advisor, global development advocate, and sustainability strategist working at the intersection of urban development, climate resilience, and international partnerships. His work spans public policy research, stakeholder engagement, development finance, and strategic relationship management.
            </p>
            <p className="text-lg text-text-secondary leading-relaxed mb-10">
              He served on the Stakeholder Advisory Group Enterprise (SAGE) of UN-Habitat, contributing to efforts around stakeholder collaboration, resource mobilization, and inclusive urban development.
            </p>
            <Button href="/about" withArrow>Learn More</Button>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-20 lg:py-32 bg-white dark:bg-bg-primary">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-bg-secondary">
              <Image
                src="https://danieluwadia.com/wp-content/uploads/2022/03/44BD60DF-AD63-4412-AFA6-FF18649ADA0D_1_201_a-scaled.jpeg"
                alt="National Youth Dialogue event"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <SectionLabel className="mb-4">Events</SectionLabel>
              <h2 className="text-[clamp(1.75rem,3.5vw,3.5rem)] font-black leading-tight mb-6">
                National Youth Dialogue 2.0
              </h2>
              <p className="text-lg text-text-secondary leading-relaxed mb-8">
                The just concluded event in conjunction with the office of the speaker, Edo state youth parliament.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button href="/gallery" variant="secondary">View Gallery</Button>
                <Button href="/projects" variant="ghost" withArrow>Upcoming Events</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-20 lg:py-32 bg-bg-alt">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <div className="text-center mb-16">
            <SectionLabel className="mb-4">Focus Areas</SectionLabel>
            <h2 className="text-[clamp(1.75rem,3.5vw,3.5rem)] font-black leading-tight">
              Key Focus Areas
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {focusAreas.map((area) => (
              <div
                key={area.title}
                className="bg-white dark:bg-bg-secondary p-8 rounded-2xl border border-border-subtle hover:border-brand-blue/20 hover:shadow-md transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-bg-blue flex items-center justify-center text-brand-blue mb-5">
                  {iconMap[area.icon]}
                </div>
                <h3 className="text-lg font-bold mb-3">{area.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Updates */}
      <section className="py-20 lg:py-32 bg-white dark:bg-bg-primary">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <div className="flex items-end justify-between mb-12">
            <div>
              <SectionLabel className="mb-4">Updates</SectionLabel>
              <h2 className="text-[clamp(1.75rem,3.5vw,3.5rem)] font-black leading-tight">
                Latest Updates
              </h2>
            </div>
            <Button href="/blog" variant="ghost" withArrow className="hidden sm:inline-flex">
              View All
            </Button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestPosts.map((post) => (
              <ArticleCard key={post.slug} post={post} />
            ))}
          </div>
          <div className="mt-10 text-center sm:hidden">
            <Button href="/blog" withArrow>View All Updates</Button>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 lg:py-32 bg-bg-secondary">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <div className="flex items-end justify-between mb-12">
            <div>
              <SectionLabel className="mb-4">Gallery</SectionLabel>
              <h2 className="text-[clamp(1.75rem,3.5vw,3.5rem)] font-black leading-tight">
                Photo Gallery
              </h2>
            </div>
            <Button href="/gallery" variant="ghost" withArrow className="hidden sm:inline-flex">
              View Gallery
            </Button>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.slice(0, 3).map((img, i) => (
              <Link
                key={i}
                href="/gallery"
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-bg-alt"
              >
                <Image
                  src={img.src}
                  alt={img.caption}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <p className="absolute bottom-0 left-0 right-0 p-4 text-white text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-2">
                  {img.caption}
                </p>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center sm:hidden">
            <Button href="/gallery" withArrow>View Gallery</Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-brand-blue text-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24 text-center">
          <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] font-black leading-tight mb-6">
            Let&apos;s Work Together
          </h2>
          <p className="text-lg text-white/80 max-w-xl mx-auto mb-10 leading-relaxed">
            Interested in collaboration, partnerships, or speaking engagements? Get in touch.
          </p>
          <Button href="/contact" variant="white" withArrow>
            Contact Daniel
          </Button>
        </div>
      </section>
    </>
  );
}
