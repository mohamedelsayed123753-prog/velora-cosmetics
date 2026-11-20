'use client';

import { useState, useRef, useEffect } from 'react';
import {
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Sparkles,
  Play,
  Pause,
} from 'lucide-react';

export interface ProductViewer3DProps {
  category?: string;
  title?: string;
  thumbnail?: string;
  images?: string[];
  colors?: string[];
  productType?: string;
}

export function ProductViewer3D({
  title = 'Luxury Cosmetic',
  thumbnail = '',
  images = [],
  colors = [],
}: ProductViewer3DProps) {
  const gallery = Array.from(
    new Set([...(images || []), thumbnail].filter(Boolean))
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string>(colors[0] || '');
  const [zoom, setZoom] = useState<number>(1);
  const [autoShowcase, setAutoShowcase] = useState<boolean>(true);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const zoomRef = useRef<number>(zoom);
  const autoRef = useRef<boolean>(autoShowcase);

  const touchRef = useRef({
    startX: 0,
    startY: 0,
    isDragging: false,
    moved: false,
  });

  const motionRef = useRef({
    targetRotX: 0,
    targetRotY: 0,
    currentRotX: 0,
    currentRotY: 0,
    targetPanX: 0,
    targetPanY: 0,
    currentPanX: 0,
    currentPanY: 0,
    glareX: 50,
    glareY: 50,
    isInteracting: false,
  });

  useEffect(() => {
    setActiveIndex(0);
    setZoom(1);
  }, [thumbnail]);

  useEffect(() => {
    zoomRef.current = zoom;
    if (zoom <= 1) {
      motionRef.current.targetPanX = 0;
      motionRef.current.targetPanY = 0;
    }
  }, [zoom]);

  useEffect(() => {
    autoRef.current = autoShowcase;
  }, [autoShowcase]);

  // تقليب تلقائي ناعم بين زوايا المنتج عند تفعيل Auto Showcase
  useEffect(() => {
    if (!autoShowcase || gallery.length <= 1 || zoom > 1 || isLightboxOpen) {
      return;
    }
    const timer = setInterval(() => {
      if (!motionRef.current.isInteracting) {
        setActiveIndex((i) => (i + 1) % gallery.length);
      }
    }, 3400);
    return () => clearInterval(timer);
  }, [autoShowcase, gallery.length, zoom, isLightboxOpen]);

  // دعم لوحة المفاتيح
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
      if (gallery.length > 1) {
        if (e.key === 'ArrowRight') {
          setActiveIndex((i) => (i + 1) % gallery.length);
        } else if (e.key === 'ArrowLeft') {
          setActiveIndex((i) => (i - 1 + gallery.length) % gallery.length);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gallery.length]);

  // محرك حركة 60fps للكمبيوتر والموبايل
  useEffect(() => {
    let rafId = 0;
    const startTime = performance.now();

    const animate = (now: number) => {
      const m = motionRef.current;
      const z = zoomRef.current;

      // حركة إمالة استوديو تلقائية ناعمة عند عدم لمس المنتج
      if (!m.isInteracting && z === 1) {
        if (autoRef.current) {
          const t = (now - startTime) * 0.0014;
          m.targetRotY = Math.sin(t) * 7.5;
          m.targetRotX = Math.cos(t * 0.8) * 3.5;
          m.glareX = 50 + Math.sin(t) * 28;
          m.glareY = 45 + Math.cos(t * 0.8) * 18;
        } else {
          m.targetRotX = 0;
          m.targetRotY = 0;
        }
      }

      m.currentRotX += (m.targetRotX - m.currentRotX) * 0.1;
      m.currentRotY += (m.targetRotY - m.currentRotY) * 0.1;
      m.currentPanX += (m.targetPanX - m.currentPanX) * 0.14;
      m.currentPanY += (m.targetPanY - m.currentPanY) * 0.14;

      if (cardRef.current) {
        cardRef.current.style.transform = `perspective(1200px) rotateX(${m.currentRotX.toFixed(
          2
        )}deg) rotateY(${m.currentRotY.toFixed(2)}deg)`;
      }

      if (imageRef.current) {
        imageRef.current.style.transform = `scale(${z}) translate3d(${m.currentPanX.toFixed(
          1
        )}px, ${m.currentPanY.toFixed(1)}px, 0)`;
      }

      if (glareRef.current) {
        const showGlare = (m.isInteracting || autoRef.current) && z === 1;
        glareRef.current.style.opacity = showGlare ? '0.85' : '0';
        glareRef.current.style.background = `radial-gradient(circle at ${m.glareX}% ${m.glareY}%, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 60%)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const activeImage = gallery[activeIndex] || thumbnail;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    touchRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      isDragging: true,
      moved: false,
    };
    motionRef.current.isInteracting = true;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    const m = motionRef.current;

    if (touchRef.current.isDragging) {
      const dist = Math.hypot(
        e.clientX - touchRef.current.startX,
        e.clientY - touchRef.current.startY
      );
      if (dist > 10) touchRef.current.moved = true;
    }

    // على الموبايل نتفاعل أثناء السحب فقط، وعلى الديسكتوب بالـ Hover العادي
    if (e.pointerType === 'touch' && !touchRef.current.isDragging) return;

    m.isInteracting = true;
    m.glareX = ((e.clientX - rect.left) / rect.width) * 100;
    m.glareY = ((e.clientY - rect.top) / rect.height) * 100;

    if (zoomRef.current > 1) {
      m.targetRotX = 0;
      m.targetRotY = 0;
      const panRange = (zoomRef.current - 1) * 115;
      m.targetPanX = -normX * panRange;
      m.targetPanY = -normY * panRange;
    } else {
      m.targetRotY = normX * 10;
      m.targetRotX = -normY * 10;
      m.targetPanX = 0;
      m.targetPanY = 0;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const dx = e.clientX - touchRef.current.startX;
    const dy = e.clientY - touchRef.current.startY;
    const wasSwipe =
      zoomRef.current === 1 &&
      gallery.length > 1 &&
      Math.abs(dx) > 45 &&
      Math.abs(dx) > Math.abs(dy);

    if (wasSwipe) {
      setActiveIndex((i) =>
        dx < 0 ? (i + 1) % gallery.length : (i - 1 + gallery.length) % gallery.length
      );
    }

    touchRef.current.isDragging = false;
    if (e.pointerType === 'touch') {
      motionRef.current.isInteracting = false;
    }
  };

  const handlePointerLeave = () => {
    touchRef.current.isDragging = false;
    const m = motionRef.current;
    m.isInteracting = false;
    m.targetPanX = 0;
    m.targetPanY = 0;
  };

  const handleToggleZoom = () => {
    // منع تفعيل الزوم لو المستخدم كان بيعمل Swipe بين الصور
    if (touchRef.current.moved) return;
    setZoom((z) => (z > 1 ? 1 : 1.85));
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoom(1);
    setActiveIndex((i) => (i - 1 + gallery.length) % gallery.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoom(1);
    setActiveIndex((i) => (i + 1) % gallery.length);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full select-none">
      {/* شريط التحكم المتجاوب بالكامل */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-3.5 bg-white/90 dark:bg-purple-950/70 text-[#5b1737] dark:text-pink-100 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-full border border-pink-200/80 dark:border-purple-800 shadow-sm text-xs font-bold">
        <button
          type="button"
          onClick={() =>
            setZoom((z) => Math.max(1, Number((z - 0.3).toFixed(2))))
          }
          disabled={zoom <= 1}
          className="p-1.5 rounded-full hover:bg-pink-100 dark:hover:bg-purple-900 disabled:opacity-35 transition cursor-pointer"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>

        <span className="px-1 min-w-10 text-center">
          {Math.round(zoom * 100)}%
        </span>

        <button
          type="button"
          onClick={() =>
            setZoom((z) => Math.min(2.2, Number((z + 0.3).toFixed(2))))
          }
          disabled={zoom >= 2.2}
          className="p-1.5 rounded-full hover:bg-pink-100 dark:hover:bg-purple-900 disabled:opacity-35 transition cursor-pointer"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>

        <div className="h-3.5 w-px bg-pink-200 dark:bg-purple-800 mx-0.5" />

        <button
          type="button"
          onClick={() => setAutoShowcase((s) => !s)}
          className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-pink-100/90 dark:bg-purple-900/70 text-[#5b1737] dark:text-pink-100 hover:bg-pink-200 transition cursor-pointer"
        >
          {autoShowcase ? (
            <>
              <Pause className="w-3.5 h-3.5" />
              <span>Auto</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" />
              <span>Auto</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-pink-100/90 dark:bg-purple-900/70 text-[#5b1737] dark:text-pink-100 hover:bg-pink-200 transition cursor-pointer"
          title="Fullscreen Studio View"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span className="hidden min-[400px]:inline">Full</span>
        </button>
      </div>

      {/* مسرح العرض المتجاوب */}
      <div className="relative w-full max-w-[460px] aspect-square flex items-center justify-center">
        <div
          className="absolute inset-6 rounded-full blur-3xl opacity-25 pointer-events-none transition-colors duration-500"
          style={{ backgroundColor: selectedColor || '#f472b6' }}
        />

        <div
          ref={cardRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerLeave}
          onClick={handleToggleZoom}
          style={{ willChange: 'transform', transformStyle: 'preserve-3d' }}
          className={`relative w-full h-full rounded-3xl sm:rounded-[2rem] bg-white dark:bg-[#12143a] border border-pink-100/90 dark:border-purple-800/60 shadow-[0_24px_60px_-15px_rgba(91,23,55,0.16)] overflow-hidden flex items-center justify-center ${
            zoom > 1 ? 'cursor-zoom-out touch-none' : 'cursor-zoom-in touch-pan-y'
          }`}
        >
          <img
            ref={imageRef}
            src={activeImage}
            alt={title}
            draggable={false}
            style={{ willChange: 'transform' }}
            className="w-full h-full object-contain p-4 sm:p-6 select-none transition-opacity duration-300"
          />

          <div
            ref={glareRef}
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          />

          {gallery.length > 1 && (
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 px-2.5 py-1 rounded-full bg-black/60 text-white text-[11px] font-bold backdrop-blur-md pointer-events-none">
              {activeIndex + 1} / {gallery.length}
            </div>
          )}

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous angle"
                className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 dark:bg-purple-950/80 text-[#5b1737] dark:text-pink-100 border border-pink-100 dark:border-purple-800 shadow-md flex items-center justify-center hover:scale-110 active:scale-95 transition cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next angle"
                className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 dark:bg-purple-950/80 text-[#5b1737] dark:text-pink-100 border border-pink-100 dark:border-purple-800 shadow-md flex items-center justify-center hover:scale-110 active:scale-95 transition cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>

      <p className="text-center text-[11px] sm:text-xs font-semibold text-pink-900/70 dark:text-pink-200/70 mt-3 flex items-center justify-center gap-1.5 px-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
        <span>
          {zoom > 1
            ? 'Drag to inspect details • Tap to reset zoom'
            : 'Swipe or tap arrows for angles • Tap to zoom in'}
        </span>
      </p>

      {/* مصغرات الزوايا */}
      {gallery.length > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mt-3.5">
          {gallery.map((imgUrl, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setZoom(1);
              }}
              className={`w-13 h-13 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-white dark:bg-purple-950/70 p-1 border-2 overflow-hidden transition-all cursor-pointer ${
                activeIndex === idx
                  ? 'border-[#bd3c70] scale-105 shadow-md ring-2 ring-pink-300/50'
                  : 'border-pink-100 dark:border-purple-800 opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={imgUrl}
                alt={`${title} angle ${idx + 1}`}
                className="w-full h-full object-cover rounded-lg sm:rounded-xl"
              />
            </button>
          ))}
        </div>
      )}

      {colors.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2.5 mt-4 bg-white/85 dark:bg-purple-950/60 backdrop-blur-sm px-4 py-2 rounded-full border border-pink-100 dark:border-purple-800 shadow-sm">
          <span className="text-xs font-semibold text-gray-600 dark:text-pink-200 mr-1">
            Shades:
          </span>
          {colors.map((hex, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSelectedColor(hex)}
              className={`w-5 h-5 rounded-full transition-transform cursor-pointer border border-black/15 ${
                selectedColor === hex
                  ? 'scale-125 ring-2 ring-pink-600 ring-offset-2'
                  : 'hover:scale-110'
              }`}
              style={{ backgroundColor: hex }}
              title={`Shade ${hex}`}
            />
          ))}
        </div>
      )}

      {/* Lightbox */}
      {isLightboxOpen && (
        <div
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            aria-label="Close fullscreen view"
            className="absolute top-4 right-4 sm:top-5 sm:right-5 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full max-h-[85dvh] bg-white rounded-3xl p-3 sm:p-6 flex items-center justify-center shadow-2xl"
          >
            <img
              src={activeImage}
              alt={title}
              className="max-h-[75dvh] w-auto object-contain rounded-2xl"
            />

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductViewer3D;