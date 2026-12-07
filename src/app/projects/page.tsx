import type { Metadata } from 'next';
import Image from 'next/image';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Users, BookOpen, Plane } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Explore the initiatives and programs led by Daniel Uwadia in youth development and sustainable progress.',
};

const projects = [
  {
    title: 'National Youth Dialogue',
    period: 'Since 2020',
    description: 'The National Youth Dialogue is a platform established to give young Nigerians a voice in governance and policy-making. The initiative creates a space for constructive engagement between youth leaders, policymakers, and development stakeholders. The programme has hosted multiple editions bringing together youth from across Nigeria to discuss critical national issues.',
    icon: <Users className="w-7 h-7" />,
    image: 'https://danieluwadia.com/wp-content/uploads/2022/03/44BD60DF-AD63-4412-AFA6-FF18649ADA0D_1_201_a-scaled.jpeg',
  },
  {
    title: 'Edo Development Series',
    period: 'Since 2020',
    description: 'The Edo Development Series is a virtual programme initiated during the pandemic to engage and empower young people in Edo State. Through webinars, workshops, and mentorship sessions, the series has reached over 3,000 youths, covering topics including entrepreneurship, governance, sustainable development, and leadership skills.',
    icon: <BookOpen className="w-7 h-7" />,
    image: 'https://danieluwadia.com/wp-content/uploads/2022/02/D5D922BC-926A-4756-B796-C7903EB82DDE.jpeg',
  },
  {
    title: 'International Study Visits',
    period: 'Since 2019',
    description: 'The International Study Visits programme connects young Nigerian leaders with international institutions, development organizations, and policy forums. Through structured study visits, participants gain exposure to global best practices in governance, sustainable development, and institutional capacity building.',
    icon: <Plane className="w-7 h-7" />,
    image: 'https://danieluwadia.com/wp-content/uploads/2022/02/IMG_5154-scaled.jpg',
  },
];

export default function ProjectsPage() {
  return (
    <div className="pt-24 lg:pt-28">
      <section className="py-12 lg:py-20 bg-white dark:bg-bg-primary">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <Breadcrumbs items={[{ label: 'Projects' }]} />
          <div className="max-w-3xl">
            <SectionLabel className="mb-4">Initiatives</SectionLabel>
            <h1 className="text-[clamp(2rem,4vw,4rem)] font-black leading-tight mb-6">
              Projects & Programs
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              A collection of initiatives focused on youth empowerment, sustainable development, and international engagement.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-20 bg-bg-secondary">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <div className="space-y-20">
            {projects.map((project, i) => (
              <div
                key={project.title}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${i % 2 === 1 ? 'lg:direction-rtl' : ''}`}
              >
                <div className={`relative aspect-[4/3] rounded-3xl overflow-hidden bg-bg-alt ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="w-14 h-14 rounded-2xl bg-bg-blue flex items-center justify-center text-brand-blue mb-6">
                    {project.icon}
                  </div>
                  <span className="text-xs font-bold tracking-wider uppercase text-brand-blue mb-2 block">
                    {project.period}
                  </span>
                  <h2 className="text-2xl lg:text-3xl font-black leading-tight mb-4">
                    {project.title}
                  </h2>
                  <p className="text-text-secondary leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
