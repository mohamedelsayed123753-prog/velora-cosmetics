'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * هالة إضاءة استوديو ناعمة تتبع الماوس في الخلفية (ديسكتوب فقط)
 */
export function LuxuryCursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const smoothX = useSpring(mouseX, { damping: 28, stiffness: 180, mass: 0.4 });
  const smoothY = useSpring(mouseY, { damping: 28, stiffness: 180, mass: 0.4 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 180);
      mouseY.set(e.clientY - 180);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: smoothX, y: smoothY }}
      className="pointer-events-none fixed top-0 left-0 z-30 h-[360px] w-[360px] rounded-full bg-radial from-pink-400/18 via-rose-300/8 to-transparent dark:from-pink-500/15 dark:via-purple-500/8 blur-2xl"
    />
  );
}

/**
 * دخول ناعم للعنصر:
 * - immediate = true: يبدأ فوراً عند فتح الصفحة بدون انتظار سكرول
 * - immediate = false: يظهر بمجرد لمس أي جزء منه للشاشة (amount: "some")
 */
export function FadeInUp({
  children,
  delay = 0,
  immediate = false,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay, ease: LUXURY_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * حاوية الدخول المتتابع لكروت المنتجات
 */
export function StaggerGrid({
  children,
  className = '',
  keyId,
}: {
  children: ReactNode;
  className?: string;
  keyId?: string | number;
}) {
  return (
    <motion.div
      key={keyId}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.03,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * كارت فردي يدخل بسلاسة فورية بدون تعليق انتظار السكرول
 */
export function StaggerCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12, scale: 0.98 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.4, ease: LUXURY_EASE },
        },
      }}
      whileHover={{ y: -5, transition: { duration: 0.22, ease: LUXURY_EASE } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}