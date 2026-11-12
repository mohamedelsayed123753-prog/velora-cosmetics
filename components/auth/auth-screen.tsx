'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Flower2, Heart, Moon, Sparkles, Sun } from 'lucide-react'
import { useTheme } from './theme-provider'

type AuthScreenProps = {
  mode: 'sign-up' | 'sign-in'
}

export function AuthScreen({ mode }: AuthScreenProps) {
  const { theme, toggleTheme } = useTheme()
  const router = useRouter()
  const [status, setStatus] = useState('')
  const isSignUp = mode === 'sign-up'

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    router.push('/products')
    // setStatus(
    //   isSignUp
    //     ? 'Your details look good. Account authentication is not connected in this phase.'
    //     : 'Your details look good. Sign-in authentication is not connected in this phase.',
    // )
  }

  return (
    <main className="auth-screen" data-auth-mode={mode} data-theme={theme}>
   

      {isSignUp && (
        <h2 className="mobile-hero-title">
          Glow &amp; Sparkle Your Way <span aria-hidden="true">✦</span>
        </h2>
      )}

      <section className="auth-card" aria-labelledby="auth-title">
        <div className="auth-card-heading">
          <h1 id="auth-title">{isSignUp ? 'Sign Up' : 'Sign In'}</h1>
          <p>{isSignUp ? 'Join the Club & get 10% off your first order!' : 'Welcome back to the club!'}</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {isSignUp && (
            <div className="form-field">
              <label htmlFor="full-name">Full Name</label>
              <input
                id="full-name"
                name="name"
                type="text"
                placeholder="Your Name"
                autoComplete="name"
                minLength={2}
               
              />
            </div>
          )}

          <div className="form-field">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="yourname@example.com"
              autoComplete="email"
             
            />
          </div>

          <div className="form-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••••"
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              minLength={8}
              
            />
          </div>

          <div className={`option-list${isSignUp ? ' signup-options' : ' signin-options'}`}>
            {!isSignUp && (
              <label className="check-option">
                <input name="remember" type="checkbox" />
                <span>Remember me</span>
              </label>
            )}
            <label className="check-option">
              <input name="terms" type="checkbox" />
              <span>I agree to the Terms &amp; Privacy Policy</span>
            </label>
            {isSignUp && (
              <label className="check-option">
                <input name="newsletter" type="checkbox" />
                <span>Subscribe to our newsletter</span>
              </label>
            )}
          </div>

          <button className="submit-button" type="submit">
            {isSignUp ? 'Sign Up' : 'Sign In'} <Sparkles className="button-sparkle" aria-hidden="true" />
          </button>

          {status && <p className="form-status" role="status">{status}</p>}
        </form>

        <p className="auth-switch">
          {isSignUp ? (
            <>Already have an account? <Link href="/sign-in">Log in</Link></>
          ) : (
            <>Don&apos;t have an account? <Link href="/sign-up">Create Account</Link></>
          )}
        </p>
      </section>

      
    </main>
  )
}
