'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()

  return (
    <main className="w-full min-h-screen flex flex-col md:flex-row bg-surface-container-lowest text-on-surface antialiased" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Left: Form */}
      <section className="w-full md:w-1/2 flex flex-col justify-center px-4 md:px-10 py-12">
        <div className="max-w-[420px] w-full mx-auto">
          {/* Brand */}
          <div className="mb-8 flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-on-primary">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="white">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <span className="text-headline-md font-semibold text-on-surface">Fortress 3D</span>
          </div>

          <h1 className="text-headline-lg-mobile md:text-headline-lg font-semibold text-on-surface mb-2">Welcome Back</h1>
          <p className="text-body-lg text-on-surface-variant mb-8">Manage your 3D models and embed codes.</p>

          {/* Tab */}
          <div className="flex p-base bg-surface-container-low rounded-lg mb-8 w-full">
            <button className="flex-1 py-2 px-4 rounded-md bg-surface-container-lowest shadow-sm text-label-md font-semibold text-on-surface text-center">Sign In</button>
            <Link href="/signup" className="flex-1 py-2 px-4 rounded-md text-label-md font-semibold text-on-surface-variant hover:text-on-surface text-center transition-all">Sign Up</Link>
          </div>

          {/* Google */}
          <button className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded border border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low transition-colors mb-6 text-label-md font-semibold text-on-surface">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-outline-variant"></div>
            <span className="text-label-sm text-outline uppercase tracking-wider">OR</span>
            <div className="flex-1 h-px bg-outline-variant"></div>
          </div>

          {/* Form */}
          <form onSubmit={e => { e.preventDefault(); router.push('/dashboard') }} className="space-y-4">
            <div className="space-y-1">
              <label className="text-label-sm font-medium text-on-surface block" htmlFor="email">Email Address</label>
              <div className="relative input-focus-ring rounded bg-surface-container-lowest border border-surface-variant transition-all">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-outline">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <input className="block w-full pl-10 pr-3 py-3 bg-transparent border-none text-on-surface text-body-md focus:ring-0 placeholder:text-outline outline-none" id="email" placeholder="name@company.com" required type="email"/>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-label-sm font-medium text-on-surface block" htmlFor="password">Password</label>
                <a className="text-label-sm text-primary hover:underline transition-colors" href="#">Forgot Password?</a>
              </div>
              <div className="relative input-focus-ring rounded bg-surface-container-lowest border border-surface-variant transition-all">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-outline">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </div>
                <input className="block w-full pl-10 pr-10 py-3 bg-transparent border-none text-on-surface text-body-md focus:ring-0 placeholder:text-outline outline-none" id="password" placeholder="••••••••" required type={showPassword ? 'text' : 'password'}/>
                <button type="button" onClick={() => setShowPassword(v => !v)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-outline hover:text-on-surface transition-colors">
                  {showPassword ? (
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  )}
                </button>
              </div>
            </div>

            <button className="w-full py-3 px-4 mt-4 bg-primary hover:bg-[#3f38b8] text-on-primary text-label-md font-semibold rounded transition-colors shadow-sm flex justify-center items-center gap-2" type="submit">
              Sign In
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>
            </button>
          </form>
        </div>

        <div className="mt-auto pt-8 text-center">
          <p className="text-body-sm text-on-surface-variant">© 2024 Fortress Secure. All rights reserved.</p>
        </div>
      </section>

      {/* Right: Visual */}
      <section className="hidden md:flex md:w-1/2 relative overflow-hidden items-center justify-center p-8" style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #4b4dd8 50%, #1a164d 100%)' }}>
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-primary rounded-full blur-3xl opacity-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-secondary-fixed rounded-full blur-3xl opacity-10 pointer-events-none"></div>
        <div className="glass-panel rounded-xl p-8 max-w-md w-full shadow-2xl relative z-10 flex flex-col items-center text-center">
          <div className="flex justify-center items-center mb-6 relative">
            <div className="w-20 h-20 rounded-full flex items-center justify-center absolute -left-10 opacity-70 z-0" style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.2)' }}>
              <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="#c3c0ff" strokeWidth="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
            </div>
            <div className="w-24 h-24 rounded-full flex items-center justify-center z-10 shadow-xl" style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.3)' }}>
              <svg viewBox="0 0 24 24" width="40" height="40" fill="white"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            </div>
            <div className="w-16 h-16 rounded-full flex items-center justify-center absolute -right-6 top-8 opacity-60 z-0" style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.2)' }}>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#dae2fd" strokeWidth="1.5"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
            </div>
          </div>
          <h2 className="text-[32px] leading-10 font-bold text-white mb-4 tracking-tight">Empowering E-commerce with 3D</h2>
          <p className="text-body-lg text-primary-fixed-dim">Deploy interactive spatial models across your storefronts with zero-friction embedding and enterprise-grade security.</p>
          <div className="flex gap-4 mt-8 pt-6 border-t w-full justify-center" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
            <div className="flex items-center gap-2 text-label-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#e2dfff" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              SOC2 Certified
            </div>
            <div className="flex items-center gap-2 text-label-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#e2dfff" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              Global CDN
            </div>
          </div>
        </div>
        <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      </section>
    </main>
  )
}
