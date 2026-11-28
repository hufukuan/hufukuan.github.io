import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Navigation from '@/components/navigation';
import EducationTabs from '@/components/education-tabs';
import ResearchSection from '@/components/research-section';
import PublicationsSection from '@/components/publications-section';
import ConferencesSection from '@/components/conferences-section';
import AwardsSection from '@/components/awards-section';
import ServiceSection from '@/components/service-section';
import SkillsSection from '@/components/skills-section';
import PhotosGallery from '@/components/photos-gallery';
import { profile } from '@/data';

export const metadata: Metadata = {
  title: `${profile.name} | Academic Homepage`,
  description: `Academic homepage of ${profile.name}. Research in 3D radiative transfer, physics-driven AI, LiDAR and vegetation trait retrieval.`,
};

function SectionTitle({ children, bar }: { children: ReactNode; bar: string }) {
  return (
    <h2 className="mb-6 flex items-center gap-3 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
      <span className={`h-7 w-1.5 rounded-full ${bar}`} />
      {children}
    </h2>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50/80 transition-colors duration-300 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Navigation />

      <main className="mx-auto max-w-5xl px-6 pb-8 pt-16">
        {/* 个人信息 */}
        <header className="relative mb-24 text-center">
          <div className="pointer-events-none absolute inset-x-0 -top-16 h-64 rounded-full bg-gradient-to-b from-emerald-100/70 via-sky-50/40 to-transparent blur-3xl dark:from-emerald-900/20 dark:via-sky-900/10" />
          <div className="relative">
            <div className="mb-6 flex justify-center">
              <div className="relative">
                <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-emerald-400 to-sky-400 opacity-70 blur-sm" />
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="relative h-32 w-32 rounded-full border-4 border-white object-cover shadow-xl dark:border-slate-800"
                />
              </div>
            </div>

            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-400">
              Academic Homepage
            </p>
            <h1 className="mb-3 text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              {profile.name}
            </h1>
            <p className="mb-2 text-base text-slate-600 dark:text-slate-400">
              M.S. in Forest Science · Beijing Forestry University
            </p>
            <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
              {profile.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-emerald-100 bg-emerald-50/80 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-900/20 dark:text-emerald-400"
                >
                  {interest}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
              <a
                href={`tel:${profile.phone.replace(/[^\d+]/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-slate-600 shadow-sm transition hover:border-emerald-300 hover:text-emerald-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {profile.phone}
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-slate-600 shadow-sm transition hover:border-emerald-300 hover:text-emerald-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {profile.email}
              </a>
            </div>
          </div>
        </header>

        <div className="space-y-20">
          <section id="education" className="scroll-mt-24">
            <SectionTitle bar="bg-blue-600 dark:bg-blue-500">Education</SectionTitle>
            <EducationTabs />
          </section>

          <section id="research" className="scroll-mt-24">
            <SectionTitle bar="bg-emerald-600 dark:bg-emerald-500">Research Experiences</SectionTitle>
            <ResearchSection />
          </section>

          <section id="publications" className="scroll-mt-24">
            <SectionTitle bar="bg-purple-600 dark:bg-purple-500">Publications</SectionTitle>
            <PublicationsSection />
          </section>

          <section id="conferences" className="scroll-mt-24">
            <SectionTitle bar="bg-indigo-600 dark:bg-indigo-500">Academic Conferences</SectionTitle>
            <ConferencesSection />
          </section>

          <section id="awards" className="scroll-mt-24">
            <SectionTitle bar="bg-amber-600 dark:bg-amber-500">Awards and Honors</SectionTitle>
            <AwardsSection />
          </section>

          <section id="service" className="scroll-mt-24">
            <SectionTitle bar="bg-rose-600 dark:bg-rose-500">Service</SectionTitle>
            <ServiceSection />
          </section>

          <section id="skills" className="scroll-mt-24">
            <SectionTitle bar="bg-cyan-600 dark:bg-cyan-500">Skills</SectionTitle>
            <SkillsSection />
          </section>

          <section id="photos" className="scroll-mt-24">
            <SectionTitle bar="bg-orange-600 dark:bg-orange-500">Photos</SectionTitle>
            <PhotosGallery />
          </section>
        </div>

        <footer className="mt-20 border-t border-slate-200 pt-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <p>© 2026 {profile.name}. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}
