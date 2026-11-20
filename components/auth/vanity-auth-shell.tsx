'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function VanityAuthShell({
  badge,
  title,
  subtitle,
  children,
  footer,
}: {
  badge: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <main className="relative min-h-[calc(100dvh-4.5rem)] w-full overflow-hidden bg-[#120929] text-white flex items-center justify-center px-4 py-8 sm:px-6 lg:justify-start lg:px-14">
      {/* الصورة الموحدة النظيفة لصفحتي Sign In و Sign Up */}
      <img
        src="/diseny.jpg"
        alt="Pixie Glow enchanted night room"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center z-0 opacity-100"
      />

      {/* تدرج خفيف جداً يبرز المشهد والنجوم ويحافظ على وضوح الكارت */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-1 bg-linear-to-r from-[#120826]/45 via-[#180a30]/20 to-transparent"
      />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: LUXURY_EASE }}
        className="relative z-10 w-full max-w-md rounded-3xl bg-[#1a0c33]/75 border border-pink-300/35 p-6 sm:p-7 shadow-2xl shadow-black/60 backdrop-blur-md space-y-5"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 border border-pink-300/30 text-[11px] font-bold uppercase tracking-wider text-pink-100">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{badge}</span>
          </span>

          <Link
            href="/home"
            className="inline-flex items-center gap-1 text-xs font-bold text-pink-200 hover:text-white transition"
          >
            <span>Home</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="space-y-1">
          <h1 className="text-3xl sm:text-4xl font-serif font-black tracking-tight">
            {title}
          </h1>
          <p className="text-xs sm:text-sm text-pink-100/85">{subtitle}</p>
        </div>

        {children}

        <div className="pt-2 border-t border-pink-200/20 flex flex-wrap items-center justify-between gap-2 text-xs text-pink-100/85">
          {footer}
        </div>
      </motion.div>
    </main>
  );
}