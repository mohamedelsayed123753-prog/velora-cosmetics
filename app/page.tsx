'use client';

import { CinemaIntro } from '@/components/home/cinema-intro';

export default function EntryPage() {
  return (
    <main className="min-h-[calc(100dvh-4.5rem)] w-full bg-[#120614]">
      <CinemaIntro videoSrc="/video/pixie-intro.mp4" />
    </main>
  );
}