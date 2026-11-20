'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Sparkles } from 'lucide-react';
import { VanityAuthShell } from '@/components/auth/vanity-auth-shell';

export default function SignUpPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [subscribeNews, setSubscribeNews] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push('/home');
  };

  return (
    <VanityAuthShell
      badge="Pixie Glow Club"
      title="Sign Up"
      subtitle="Join the club & head straight into Pixie Glow Home."
      footer={
        <>
          <p>
            Already have an account?{' '}
            <Link
              href="/sign-in"
              className="font-bold text-pink-300 hover:text-white underline underline-offset-4"
            >
              Sign In
            </Link>
          </p>

          <Link
            href="/home"
            className="font-bold text-amber-200 hover:text-amber-100"
          >
            Continue to Home →
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="space-y-1">
          <label
            htmlFor="signup-name"
            className="block text-xs sm:text-sm font-semibold text-pink-100"
          >
            Full Name
          </label>
          <input
            id="signup-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your Name"
            className="w-full rounded-xl bg-white/10 border border-pink-200/30 px-4 py-2.5 text-sm text-white placeholder:text-pink-200/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="signup-email"
            className="block text-xs sm:text-sm font-semibold text-pink-100"
          >
            Email Address
          </label>
          <input
            id="signup-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="yourname@example.com"
            className="w-full rounded-xl bg-white/10 border border-pink-200/30 px-4 py-2.5 text-sm text-white placeholder:text-pink-200/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="signup-password"
            className="block text-xs sm:text-sm font-semibold text-pink-100"
          >
            Password
          </label>
          <input
            id="signup-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••••"
            className="w-full rounded-xl bg-white/10 border border-pink-200/30 px-4 py-2.5 text-sm text-white placeholder:text-pink-200/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        <div className="space-y-1.5 pt-0.5 text-xs text-pink-100/90">
          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              className="rounded border-pink-300/40 accent-[#bd3c70]"
            />
            <span>I agree to the Terms &amp; Privacy Policy</span>
          </label>

          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={subscribeNews}
              onChange={(e) => setSubscribeNews(e.target.checked)}
              className="rounded border-pink-300/40 accent-[#bd3c70]"
            />
            <span>Subscribe to our newsletter</span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-linear-to-r from-[#bd3c70] to-[#d94682] hover:opacity-95 active:scale-[0.99] text-white font-bold text-sm sm:text-base shadow-lg shadow-pink-950/50 flex items-center justify-center gap-2 transition cursor-pointer"
        >
          <span>Sign Up &amp; Enter Home</span>
          <Sparkles className="w-4 h-4 text-amber-200" />
        </button>
      </form>
    </VanityAuthShell>
  );
}