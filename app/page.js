'use client';

import { Suspense, lazy } from 'react';
import Hero from '@/components/Hero';

const Programs = lazy(() => import('@/components/Programs'));
const InternshipExperience = lazy(() =>
  import('@/components/InternshipExperience')
);
const StartupHub = lazy(() => import('@/components/StartupHub'));
const Contact = lazy(() => import('@/components/Contact'));

const SectionLoader = () => (
  <div className="flex items-center justify-center py-32">
    <div
      className="w-8 h-8 rounded-full animate-spin"
      style={{
        border: '2px solid var(--border)',
        borderTopColor: 'var(--accent)',
      }}
    />
  </div>
);

export default function Home() {
  return (
    <>
      <Hero />
      <Suspense fallback={<SectionLoader />}>
        <Programs />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <InternshipExperience />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <StartupHub />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Contact />
      </Suspense>
    </>
  );
}
