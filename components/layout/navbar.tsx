'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Heart, Sparkles, Menu, X, User } from 'lucide-react';
import { useCart } from '@/store/cart-context';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shop All', href: '/products' },
  { label: 'Account', href: '/sign-in' },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalItems, wishlist, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (pathname === '/sign-in' || pathname === '/sign-up') {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-[#fff0f4]/85 dark:bg-[#080a2c]/85 backdrop-blur-xl border-b border-pink-200/70 dark:border-purple-900/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2 sm:gap-4">
        {/* اللوجو */}
        <Link
          href="/products"
          className="flex items-center gap-2 group shrink-0 min-w-0"
        >
          <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-linear-to-r from-[#bd3c70] to-[#b63369] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform shrink-0">
            <Sparkles className="w-4 h-4" />
          </span>
          <div className="leading-tight truncate">
            <span className="block font-serif text-lg sm:text-xl font-black tracking-tight text-[#5b1737] dark:text-[#ffd0e6]">
              Pixie Glow
            </span>
            <span className="hidden min-[380px]:block text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-semibold text-pink-600/80 dark:text-pink-300/70">
              Luxury Beauty
            </span>
          </div>
        </Link>

        {/* الروابط في الشاشات المتوسطة والكبيرة */}
        <nav className="hidden md:flex items-center gap-1 bg-white/60 dark:bg-purple-950/40 px-2 py-1.5 rounded-full border border-pink-100 dark:border-purple-900/50">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-linear-to-r from-[#bd3c70] to-[#b63369] text-white shadow-sm'
                    : 'text-[#5b1737] dark:text-[#ffd0e6] hover:bg-pink-100/70 dark:hover:bg-purple-900/50'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* الأيقونات */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <Link
            href="/products"
            title={`Wishlist (${wishlist.length})`}
            className="relative p-2 sm:p-2.5 rounded-full bg-white/80 dark:bg-purple-950/60 text-[#5b1737] dark:text-pink-200 border border-pink-100 dark:border-purple-800/60 hover:border-pink-400 transition"
          >
            <Heart
              className={`w-4 h-4 sm:w-5 sm:h-5 ${
                wishlist.length > 0 ? 'fill-[#bd3c70] text-[#bd3c70]' : ''
              }`}
            />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 min-w-4 h-4 sm:min-w-5 sm:h-5 px-1 rounded-full bg-[#5b1737] dark:bg-pink-500 text-white text-[10px] font-black flex items-center justify-center shadow">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            href="/sign-in"
            title="Sign In"
            className="hidden sm:flex p-2.5 rounded-full bg-white/80 dark:bg-purple-950/60 text-[#5b1737] dark:text-pink-200 border border-pink-100 dark:border-purple-800/60 hover:border-pink-400 transition"
          >
            <User className="w-5 h-5" />
          </Link>

          <button
            type="button"
            onClick={openCart}
            className="relative flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-linear-to-r from-[#bd3c70] to-[#b63369] text-white text-xs sm:text-sm font-bold shadow-lg shadow-pink-900/15 hover:opacity-95 active:scale-95 transition cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Bag</span>
            <span className="min-w-5 h-5 px-1.5 rounded-full bg-white text-[#bd3c70] text-[11px] sm:text-xs font-black flex items-center justify-center">
              {totalItems}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-full bg-white/80 dark:bg-purple-950/60 text-[#5b1737] dark:text-pink-200 border border-pink-100 dark:border-purple-800 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* قائمة الموبايل */}
      {mobileOpen && (
        <div className="md:hidden border-t border-pink-200/60 dark:border-purple-900/50 bg-[#fff0f4] dark:bg-[#080a2c] px-4 py-3 space-y-1.5 shadow-xl">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2.5 rounded-xl font-bold text-sm transition ${
                  isActive
                    ? 'bg-linear-to-r from-[#bd3c70] to-[#b63369] text-white'
                    : 'text-[#5b1737] dark:text-[#ffd0e6] hover:bg-pink-100 dark:hover:bg-purple-950/70'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}

export default Navbar;