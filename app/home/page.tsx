'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Truck,
  Layers,
  UserCheck,
} from 'lucide-react';
import { INITIAL_REAL_PRODUCTS } from '@/lib/products';

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

const HIGHLIGHTS = [
  {
    icon: Layers,
    title: `${INITIAL_REAL_PRODUCTS.length}+ Curated Items`,
    desc: 'Authentic luxury cosmetics, fragrances & skin care.',
  },
  {
    icon: ShieldCheck,
    title: '100% Authentic Shades',
    desc: 'Studio-grade visuals & real catalog details.',
  },
  {
    icon: Truck,
    title: 'Complimentary Shipping',
    desc: 'Fast express delivery on qualifying orders.',
  },
];

export default function HomePage() {
  const featuredSamples = INITIAL_REAL_PRODUCTS.slice(0, 3);

  return (
    <main className="relative min-h-[calc(100dvh-4.5rem)] bg-[#fff0f4] dark:bg-[#080a2c] text-[#5b1737] dark:text-[#ffd0e6] overflow-hidden transition-colors duration-300 flex flex-col justify-between">
      {/* هالات إضاءة خلفية سينمائية */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full bg-pink-300/35 dark:bg-pink-600/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-20 w-80 h-80 sm:w-[480px] sm:h-[480px] rounded-full bg-rose-200/45 dark:bg-purple-700/20 blur-3xl"
      />

      {/* المحتوى الرئيسي لصفحة Home */}
      <section className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center my-auto">
        {/* العمود الأيسر: العنوان والرسالة والأزرار */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: LUXURY_EASE }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 dark:bg-purple-950/60 border border-pink-200/80 dark:border-purple-800/60 text-xs font-bold uppercase tracking-widest shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Autumn / Winter Luxury Edit</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: LUXURY_EASE }}
            className="text-4xl sm:text-5xl xl:text-6xl font-serif font-black tracking-tight leading-[1.08]"
          >
            Radiance Crafted for{' '}
            <span className="bg-linear-to-r from-[#bd3c70] via-[#d94682] to-[#9d2456] dark:from-[#ff8ec2] dark:via-[#ffc2de] dark:to-[#f472b6] bg-clip-text text-transparent">
              Everyday Elegance
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: LUXURY_EASE }}
            className="text-sm sm:text-base lg:text-lg opacity-80 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
          >
            Step into Pixie Glow — a curated beauty destination bringing
            together signature fragrances, velvety lip and cheek formulas, and
            barrier-loving skin care in a clean studio experience.
          </motion.p>

          {/* أزرار الدخول المباشر للمتجر والحساب */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: LUXURY_EASE }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-1"
          >
            <Link
              href="/products"
              className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-linear-to-r from-[#bd3c70] to-[#b63369] text-white font-bold text-sm sm:text-base shadow-xl shadow-pink-900/20 hover:opacity-95 active:scale-[0.98] transition"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/sign-in"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/85 dark:bg-purple-950/60 border border-pink-200 dark:border-purple-800 text-[#5b1737] dark:text-[#ffd0e6] font-bold text-sm sm:text-base hover:border-[#bd3c70] transition"
            >
              <UserCheck className="w-4 h-4 text-[#bd3c70]" />
              <span>Member Access</span>
            </Link>
          </motion.div>

          {/* شريط المزايا السريعة */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: LUXURY_EASE }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 text-left"
          >
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-3.5 rounded-2xl bg-white/75 dark:bg-purple-950/35 border border-pink-100 dark:border-purple-900/50 backdrop-blur-md"
                >
                  <Icon className="w-4 h-4 text-[#bd3c70] mb-1.5" />
                  <p className="text-xs sm:text-sm font-bold">{item.title}</p>
                  <p className="text-[11px] opacity-70 mt-0.5 leading-snug">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* العمود الأيمن: بطاقة الاستعراض السينمائية للمنتجات */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: LUXURY_EASE }}
          className="lg:col-span-5"
        >
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative rounded-3xl bg-white/90 dark:bg-purple-950/45 border border-pink-200/80 dark:border-purple-800/60 p-5 sm:p-6 shadow-2xl shadow-pink-950/10 backdrop-blur-xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-pink-100 dark:border-purple-900/50 pb-3.5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-pink-600 dark:text-pink-400">
                  Featured Highlights
                </p>
                <h2 className="text-lg sm:text-xl font-serif font-bold">
                  Studio Selection
                </h2>
              </div>
              <Link
                href="/products"
                className="text-xs font-bold text-[#bd3c70] dark:text-pink-300 hover:underline"
              >
                View All →
              </Link>
            </div>

            <div className="space-y-3">
              {featuredSamples.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.id}`}
                  className="flex items-center gap-3.5 p-2.5 rounded-2xl bg-[#fff7f9] dark:bg-[#0d103b]/70 border border-pink-100/80 dark:border-purple-900/40 hover:border-[#bd3c70]/60 transition group"
                >
                  <div className="w-14 h-14 rounded-xl bg-white p-1.5 border border-pink-100 shrink-0 flex items-center justify-center overflow-hidden">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
                      {item.brand}
                    </p>
                    <p className="text-sm font-bold truncate group-hover:text-[#bd3c70] transition">
                      {item.title}
                    </p>
                  </div>
                  <span className="text-sm font-black shrink-0">
                    ${item.price.toFixed(2)}
                  </span>
                </Link>
              ))}
            </div>

            <Link
              href="/products"
              className="w-full py-3 rounded-2xl bg-[#5b1737] dark:bg-pink-600 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 hover:opacity-95 transition"
            >
              <span>Browse Full Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}