'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Sparkles } from 'lucide-react';
import { VanityAuthShell } from '@/components/auth/vanity-auth-shell';

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [agreeTerms, setAgreeTerms] = useState(true);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push('/home');
  };

  return (
    <VanityAuthShell
      badge="Welcome Back"
      title="Sign In"
      subtitle="Welcome back to the club! Step right into Pixie Glow Home."
      footer={
        <>
          <p>
            Don&apos;t have an account?{' '}
            <Link
              href="/sign-up"
              className="font-bold text-pink-300 hover:text-white underline underline-offset-4"
            >
              Sign Up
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
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="signin-email"
            className="block text-xs sm:text-sm font-semibold text-pink-100"
          >
            Email Address
          </label>
          <input
            id="signin-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="yourname@example.com"
            className="w-full rounded-xl bg-white/10 border border-pink-200/30 px-4 py-2.5 text-sm text-white placeholder:text-pink-200/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="signin-password"
            className="block text-xs sm:text-sm font-semibold text-pink-100"
          >
            Password
          </label>
          <input
            id="signin-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-xl bg-white/10 border border-pink-200/30 px-4 py-2.5 text-sm text-white placeholder:text-pink-200/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        <div className="space-y-2 pt-0.5 text-xs text-pink-100/90">
          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="rounded border-pink-300/40 accent-[#bd3c70]"
            />
            <span>Remember me</span>
          </label>

          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              className="rounded border-pink-300/40 accent-[#bd3c70]"
            />
            <span>I agree to the Terms &amp; Privacy Policy</span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-linear-to-r from-[#bd3c70] to-[#d94682] hover:opacity-95 active:scale-[0.99] text-white font-bold text-sm sm:text-base shadow-lg shadow-pink-950/50 flex items-center justify-center gap-2 transition cursor-pointer"
        >
          <span>Sign In &amp; Enter Home</span>
          <Sparkles className="w-4 h-4 text-amber-200" />
        </button>
      </form>
    </VanityAuthShell>
  );
}