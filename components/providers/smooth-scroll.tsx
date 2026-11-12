"use client";

import { ReactNode, useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    // 1. إعدادات Lenis للنعومة الفائقة
    const lenis = new Lenis({
      duration: 1.2, // زيادة مدة التمرير لسلاسة أكتر
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // معادلة حركة ناعمة جداً وطبيعية
      lerp: 0.1, // تقليل القيمة قليلاً لتخفيف أي سرعة مفاجئة تسبب تهنيجة
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    // 2. ربط Lenis بدورة تحديث الإطارات في المتصفح (RequestAnimationFrame)
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // 3. تنظيف الذاكرة لما الكومبوننت يقفل
    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
