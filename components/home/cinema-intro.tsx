'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Volume2, VolumeX, RotateCcw } from 'lucide-react';

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function CinemaIntro({
  videoSrc = '/videos/pixie-intro.mp4',
  onComplete,
}: {
  videoSrc?: string;
  onComplete?: () => void;
}) {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [videoError, setVideoError] = useState(false);

  const goToSignUp = () => {
    if (onComplete) {
      onComplete();
    } else {
      router.push('/sign-up');
    }
  };

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el || !el.duration) return;
    setProgress(Math.min(100, (el.currentTime / el.duration) * 100));
  };
  const handleVideoEnd = () => {
  onComplete?.();
  router.push('/sign-up');
};

  const toggleSound = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !isMuted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const replayVideo = () => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    setProgress(0);
    el.play().catch(() => {});
  };

  return (
   <section className="relative min-h-[calc(100dvh-4.5rem)] w-full overflow-hidden bg-[#120614] flex items-center justify-center">
  <video
    key={videoSrc}
    src={videoSrc}
    autoPlay
    muted
    playsInline
    preload="auto"
    onEnded={handleVideoEnd}
    onError={() => setVideoError(true)}
    className="w-full h-[calc(100dvh-4.5rem)] object-cover object-center"
  />

  {/* طبقة تدرج خفيفة أسفل الشاشة لوضوح الأزرار على الموبايل */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#120614]/85 via-transparent to-[#120614]/35"
  />
</section>
  );
}

export default CinemaIntro;