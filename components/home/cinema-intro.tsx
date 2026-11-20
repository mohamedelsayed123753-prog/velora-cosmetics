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
    <section className="relative min-h-[calc(100dvh-4.5rem)] w-full overflow-hidden bg-[#120614] text-white flex flex-col justify-between px-4 sm:px-8 py-6 sm:py-8">
      {/* خلفية الفيديو السينمائي */}
      {!videoError ? (
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          muted={isMuted}
          playsInline
          onTimeUpdate={handleTimeUpdate}
          onEnded={goToSignUp}
          onError={() => setVideoError(true)}
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
      ) : (
        <div className="absolute inset-0 z-0 bg-linear-to-br from-[#1b0926] via-[#2c0e3a] to-[#120614]" />
      )}

      {/* طبقة تظليل وتدرج خفيف للحفاظ على وضوح الأزرار */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-1 bg-linear-to-b from-black/55 via-black/20 to-black/70"
      />

      {/* الشريط العلوي: تحكم الصوت والتخطي إلى Sign Up */}
      <div className="relative z-10 max-w-6xl w-full mx-auto flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/45 border border-white/15 backdrop-blur-md text-xs font-bold tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>PIXIE GLOW</span>
        </div>

        <div className="flex items-center gap-2">
          {!videoError && (
            <>
              <button
                type="button"
                onClick={toggleSound}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/45 hover:bg-black/65 border border-white/20 backdrop-blur-md transition cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4 text-pink-200" />
                ) : (
                  <Volume2 className="w-4 h-4 text-emerald-300" />
                )}
              </button>

              <button
                type="button"
                onClick={replayVideo}
                aria-label="Replay intro"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/45 hover:bg-black/65 border border-white/20 backdrop-blur-md transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 text-pink-200" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={goToSignUp}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black/45 hover:bg-black/65 border border-white/20 backdrop-blur-md text-xs sm:text-sm font-bold transition cursor-pointer"
          >
            <span>Skip to Sign Up</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* زر الانتقال السريع في الأسفل */}
      <div className="relative z-10 max-w-6xl w-full mx-auto space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: LUXURY_EASE }}
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <p className="text-xs sm:text-sm text-pink-100/85 font-medium drop-shadow">
            {videoError
              ? 'Place your video at public/videos/pixie-intro.mp4 to play automatically.'
              : 'Automatically continues to Sign Up when the scene finishes.'}
          </p>

          <button
            type="button"
            onClick={goToSignUp}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-linear-to-r from-[#bd3c70] to-[#e0528c] text-white text-xs sm:text-sm font-bold shadow-xl shadow-black/40 hover:opacity-95 active:scale-[0.98] transition cursor-pointer"
          >
            <span>Continue to Sign Up</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        {!videoError && (
          <div className="w-full h-1 rounded-full bg-white/20 overflow-hidden">
            <div
              className="h-full bg-linear-to-r from-pink-400 via-rose-400 to-amber-300 transition-[width] duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default CinemaIntro;