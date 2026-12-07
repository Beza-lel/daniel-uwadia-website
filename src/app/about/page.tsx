import type { Metadata } from 'next';
import Image from 'next/image';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Button } from '@/components/ui/Button';
import { Download } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about Daniel Uwadia — Nigerian policy advisor, global development advocate, and sustainability strategist.',
};

const speakingEngagements = [
  { year: '2026', title: 'Member, Advisory Board Committee', event: '80th RILEM Week & 3rd RILEM Conference on Advances in Climate-Friendly Construction Technology in Africa (ACCTA)', location: 'Nairobi, Kenya' },
  { year: '2025', title: 'Participant', event: '(De)Tabooing Science and Research Symposia, Volkswagen Foundation', location: 'Hannover, Germany' },
  { year: '2024', title: 'Guest Lecturer', event: 'Noon Center for Equality and Diversity, University of East London', location: 'London, UK' },
  { year: '2024', title: 'Speaker', event: '12th UN-Habitat World Urban Forum (WUF12)', location: 'Cairo, Egypt' },
  { year: '2024', title: 'Speaker', event: 'UN-Habitat World Habitat Day', location: 'Querétaro, Mexico' },
  { year: '2024', title: 'Speaker', event: 'World Policy Forum, Global Solutions Initiative', location: 'Berlin, Germany' },
  { year: '2023', title: 'Presenter', event: '11th Annual International Conference on Sustainable Development (ICSD)', location: 'New York, USA' },
  { year: '2023', title: 'Panelist', event: 'International Youth Day Edo State', location: 'Nigeria' },
  { year: '2023', title: 'Participant', event: 'United Nations Habitat Assembly', location: 'Nairobi, Kenya' },
  { year: '2022', title: 'Speaker', event: 'Africa-Asia Youth Forum (AAYF)', location: 'Addis Ababa, Ethiopia' },
  { year: '2022', title: 'Speaker', event: 'UN-Habitat 11th World Urban Forum (WUF11)', location: 'Katowice, Poland' },
  { year: '2021', title: 'Initiator', event: 'Edo State Youth Parliament', location: 'Nigeria' },
  { year: '2020', title: 'Panelist', event: 'Alaghodaro 2020 Edo Youth Summit', location: 'Benin, Nigeria' },
  { year: '2020', title: 'Convener', event: 'National Youth Dialogue', location: 'Benin, Nigeria' },
  { year: '2020', title: 'Team Lead', event: 'UN-Habitat 10th World Urban Forum (WUF10)', location: 'Abu Dhabi, UAE' },
  { year: '2019', title: 'Presenter', event: 'Youth Connekt Africa Summit', location: 'Kigali, Rwanda' },
];

const workExperience = [
  { period: '2026 — Present', title: 'Director, Development Financial Institution (DFI) Relations', org: 'KTNN National Homeownership & Housing Development Campaign', location: 'Nigeria' },
  { period: '2024 — Present', title: 'African Engagement Advisor, Young Global Changers Program', org: 'Global Solutions Initiative', location: 'Germany' },
  { period: '2024 — 2026', title: 'Stakeholder Adviser to the Executive Director', org: 'United Nations Habitat', location: 'Kenya' },
  { period: '2023', title: 'African Engagement Advisor', org: 'Global Solutions Summit, Berlin 2023, Global Solutions Initiative', location: 'Berlin, Germany' },
  { period: '2023', title: 'Program Coordinator, Office of the Ambassador', org: 'African Union Agenda 2063 Envoy', location: '' },
  { period: '2022 — 2024', title: 'Senior Special Assistant on SDGs to the Governor', org: 'Edo State Government', location: 'Nigeria' },
  { period: '2019 — 2022', title: 'Minority Leader', org: 'Nigerian Youth Parliament', location: 'Nigeria' },
  { period: '2017 — 2019', title: 'Special Assistant on Youth Affairs', org: 'Ministry of Youth and Special Duties, Edo State Government', location: 'Nigeria' },
  { period: '2012 — 2016', title: 'Founder', org: 'Koko PR / Talent Management Firm, University of Benin', location: 'Nigeria' },
];

const courses = [
  '"From Extraction to Intersecting" — International Winter School, O.P Jindal Global University, India, 2022',
  'Youth Leadership in The Circular Economy, Udemy, 2022',
  '6th International Youth Conference, Generation Next, UNDGC and UN Habitat, New York, USA, 2022',
  'Workshop on Sustainability in Business Governance and Education, Plymouth Business School, University of Plymouth, London, UK, 2022',
  'General Outsourcing Skills Human Development, Training Heights, 2021',
  'Effective Leadership and Good Governance, Centre for Citizenship and Training, Lagos, Nigeria, 2018',
];

const affiliations = [
  'Global Solutions Initiative',
  'African Union ECOSOCC',
  'UN Habitat',
  'Know This Nigeria Network (KTNN)',
  'Nigerian Society of Red Cross',
  'Nigerian Youth Parliament',
  'International Association for the Exchange of Students for Technical Experience',
  'National Youth Council of Nigeria',
  'National Association of Nigerian Students',
  'All African Students Unions',
  'American Society of Nephrology',
];

export default function AboutPage() {
  return (
    <div className="pt-24 lg:pt-28">
      {/* Hero */}
      <section className="py-12 lg:py-20 bg-white dark:bg-bg-primary">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <Breadcrumbs items={[{ label: 'About' }]} />
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-3 order-2 lg:order-1">
              <SectionLabel className="mb-4">Profile</SectionLabel>
              <h1 className="text-[clamp(2rem,4vw,4rem)] font-black leading-tight mb-8">
                Daniel Osayimwense Uwadia
              </h1>
              <div className="space-y-5 text-lg text-text-secondary leading-relaxed">
                <p>
                  Osayimwense Daniel Uwadia is a Nigerian policy advisor, global development advocate, and sustainability strategist working at the intersection of urban development, climate resilience, and international partnerships. His work spans public policy research, stakeholder engagement, development finance, and strategic relationship management.
                </p>
                <p>
                  He served on the Stakeholder Advisory Group Enterprise (SAGE) of UN-Habitat, contributing to efforts around stakeholder collaboration, resource mobilization, and inclusive urban development. His focus areas include sustainable infrastructure, circular economy systems, and climate-friendly solutions across Africa.
                </p>
                <p>
                  Daniel is a passionate advocate for youth leadership, skills development, mentorship, job creation, and youth empowerment. He champions grassroots participation and meaningful engagement of young people in governance and development processes.
                </p>
                <p>
                  Through participation in global policy forums and strategic partnerships, he works to link global expertise and investment opportunities with Africa&apos;s development priorities.
                </p>
                <p>
                  He remains committed to bridging local innovation with global best practices and strengthening institutional capacity for sustainable development.
                </p>
              </div>
              <div className="mt-8">
                <Button
                  href="https://danieluwadia.com/wp-content/uploads/2026/03/OSAYIMWENSE-DANIEL-UWADIA-CV.pdf"
                  external
                  variant="outline"
                >
                  <Download className="w-4 h-4" />
                  Download CV
                </Button>
              </div>
            </div>
            <div className="lg:col-span-2 order-1 lg:order-2">
              <div className="relative">
                <div className="absolute inset-0 bg-bg-blue rounded-3xl rotate-3 scale-105" />
                <div className="relative rounded-3xl overflow-hidden aspect-[3/4]">
                  <Image
                    src="https://danieluwadia.com/wp-content/uploads/2022/03/AML1239-removebg2.png"
                    alt="Daniel Osayimwense Uwadia"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Speaking Engagements */}
      <section className="py-20 lg:py-32 bg-bg-secondary">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <div className="max-w-4xl mx-auto">
            <SectionLabel className="mb-4">Professional Info</SectionLabel>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-black leading-tight mb-12">
              Speaking & Conference Engagements
            </h2>
            <div className="space-y-0">
              {speakingEngagements.map((item, i) => (
                <div key={i} className="flex gap-6 py-5 border-b border-border-subtle last:border-0">
                  <span className="text-sm font-bold text-brand-blue w-12 flex-shrink-0 pt-0.5">{item.year}</span>
                  <div>
                    <p className="font-bold text-text-primary">{item.title}</p>
                    <p className="text-text-secondary text-sm mt-0.5">{item.event}</p>
                    {item.location && <p className="text-text-secondary text-sm">{item.location}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Work Experience */}
      <section className="py-20 lg:py-32 bg-white dark:bg-bg-primary">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <div className="max-w-4xl mx-auto">
            <SectionLabel className="mb-4">Career</SectionLabel>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-black leading-tight mb-12">
              Work Experience
            </h2>
            <div className="relative">
              <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-border-subtle" />
              <div className="space-y-10">
                {workExperience.map((item, i) => (
                  <div key={i} className="relative pl-10">
                    <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-brand-blue border-4 border-white shadow-sm" />
                    <span className="text-xs font-bold tracking-wider uppercase text-brand-blue">{item.period}</span>
                    <h3 className="text-lg font-bold mt-1">{item.title}</h3>
                    <p className="text-text-secondary text-sm">{item.org}</p>
                    {item.location && <p className="text-text-secondary text-sm">{item.location}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education, Courses, Affiliations */}
      <section className="py-20 lg:py-32 bg-bg-alt">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16">
            <div>
              <SectionLabel className="mb-4">Education</SectionLabel>
              <h2 className="text-xl font-black mb-6">Education</h2>
              <div className="bg-white dark:bg-bg-secondary p-6 rounded-2xl border border-border-subtle">
                <p className="font-bold">B.Sc. Physiology</p>
                <p className="text-text-secondary text-sm mt-1">University of Benin, Benin City, 2014</p>
              </div>

              <h2 className="text-xl font-black mb-6 mt-12">Professional Courses</h2>
              <div className="space-y-4">
                {courses.map((course, i) => (
                  <div key={i} className="bg-white dark:bg-bg-secondary p-5 rounded-2xl border border-border-subtle">
                    <p className="text-sm text-text-secondary leading-relaxed">{course}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionLabel className="mb-4">Affiliations</SectionLabel>
              <h2 className="text-xl font-black mb-6">Professional Affiliations</h2>
              <div className="space-y-3">
                {affiliations.map((aff, i) => (
                  <div key={i} className="flex items-start gap-3 bg-white dark:bg-bg-secondary p-4 rounded-xl border border-border-subtle">
                    <div className="w-2 h-2 rounded-full bg-brand-blue mt-1.5 flex-shrink-0" />
                    <p className="text-sm">{aff}</p>
                  </div>
                ))}
              </div>

              <h2 className="text-xl font-black mb-6 mt-12">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {['Policy Making', 'Youth Engagement', 'Human Resource Management', 'Project Management', 'Public Relations', 'Mobilization & Campaign Management', 'Team Leadership'].map((skill) => (
                  <span key={skill} className="px-3 py-1.5 bg-bg-blue text-brand-blue text-xs font-bold rounded-full">
                    {skill}
                  </span>
                ))}
              </div>

              <h2 className="text-xl font-black mb-6 mt-12">Interests</h2>
              <div className="flex flex-wrap gap-2">
                {['Politics', 'Research', 'Problem Solving', 'Cooking', 'Traveling', 'Networking'].map((interest) => (
                  <span key={interest} className="px-3 py-1.5 bg-bg-gold text-text-primary text-xs font-bold rounded-full">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
