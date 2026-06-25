'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function SignUpPage() {
  const router = useRouter()

  return (
    <main className="flex w-full min-h-screen flex-col md:flex-row bg-surface text-on-surface antialiased" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Left: Form */}
      <section className="flex-1 flex flex-col justify-center items-center bg-surface-container-lowest py-12 px-4 md:px-10 order-2 md:order-1 relative z-10 shadow-xl">
        <div className="w-full max-w-md flex flex-col gap-8">
          <div className="text-center md:text-left flex flex-col gap-2">
            <h1 className="text-headline-lg-mobile md:text-headline-lg font-semibold text-on-surface">Create your Account</h1>
            <p className="text-body-md text-on-surface-variant">Manage your 3D models and embed codes.</p>
          </div>

          {/* Tab */}
          <div className="flex p-base bg-surface-container-low rounded-lg w-full">
            <Link href="/signin" className="flex-1 py-2 px-4 rounded-md text-label-md font-semibold text-on-surface-variant hover:text-on-surface text-center transition-all">Sign In</Link>
            <button className="flex-1 py-2 px-4 rounded-md bg-surface-container-lowest shadow-sm text-label-md font-semibold text-on-surface text-center cursor-default">Sign Up</button>
          </div>

          {/* Google */}
          <button className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-surface-container-lowest border border-outline-variant rounded-lg hover:bg-surface-container-low transition-colors text-on-surface text-label-md font-semibold group">
            <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.16v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.16C1.43 8.55 1 10.22 1 12s.43 3.45 1.16 4.93l3.68-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.16 7.07l3.68 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          {/* Divider */}
          <div className="flex items-center w-full gap-4">
            <hr className="flex-1 border-outline-variant"/>
            <span className="text-label-sm text-on-surface-variant uppercase tracking-widest">or</span>
            <hr className="flex-1 border-outline-variant"/>
          </div>

          {/* Form */}
          <form onSubmit={e => { e.preventDefault(); router.push('/dashboard') }} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-label-md font-semibold text-on-surface" htmlFor="company">Company/Store Name</label>
              <div className="relative group">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors pointer-events-none">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>
                </span>
                <input className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest border border-surface-variant rounded-lg text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none" id="company" name="company" placeholder="e.g. Acme Corp" required type="text"/>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-label-md font-semibold text-on-surface" htmlFor="email">Email Address</label>
              <div className="relative group">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors pointer-events-none">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </span>
                <input className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest border border-surface-variant rounded-lg text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none" id="email" name="email" placeholder="you@example.com" required type="email"/>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-label-md font-semibold text-on-surface" htmlFor="password">Password</label>
              <div className="relative group">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors pointer-events-none">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </span>
                <input className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest border border-surface-variant rounded-lg text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none" id="password" name="password" placeholder="••••••••" required type="password"/>
              </div>
            </div>

            <button className="w-full py-2 bg-primary-container text-on-primary rounded-lg text-label-md font-semibold hover:bg-primary transition-colors flex items-center justify-center gap-2 active:scale-[0.98]" type="submit">
              Create Account
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>
            </button>

            <p className="text-body-sm text-on-surface-variant text-center">
              By creating an account, you agree to our{' '}
              <a className="text-primary hover:underline" href="#">Terms of Service</a>
              {' '}and{' '}
              <a className="text-primary hover:underline" href="#">Privacy Policy</a>.
            </p>
          </form>
        </div>
      </section>

      {/* Right: Visual */}
      <section className="flex-1 relative order-1 md:order-2 hidden md:flex items-center justify-center overflow-hidden" style={{ background: '#2d3133' }}>
        <div className="absolute inset-0 opacity-80" style={{ background: 'linear-gradient(135deg, #4b4dd8, #2d3133, #4f46e5)', mixBlendMode: 'multiply' }}></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl animate-pulse" style={{ background: 'rgba(79,70,229,0.2)', mixBlendMode: 'screen', animationDuration: '4s' }}></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full blur-3xl animate-pulse" style={{ background: 'rgba(75,77,216,0.3)', mixBlendMode: 'screen', animationDuration: '6s', animationDelay: '1s' }}></div>
        <div className="relative z-10 max-w-sm text-center flex flex-col items-center gap-4 p-8 rounded-xl shadow-2xl" style={{ backdropFilter: 'blur(20px)', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', transition: 'transform .5s' }}>
          <div className="w-16 h-16 rounded-full flex items-center justify-center mb-2" style={{ background: 'rgba(79,70,229,0.2)', border: '1px solid rgba(79,70,229,0.3)' }}>
            <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="#e2dfff" strokeWidth="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
          </div>
          <h2 className="text-[32px] leading-10 font-bold text-on-primary tracking-tight">Empowering E-commerce with 3D</h2>
          <p className="text-body-md text-primary-fixed-dim">Deliver immersive product experiences directly to your customers with our secure, high-performance rendering engine.</p>
        </div>
        <div className="absolute bottom-10 right-10 flex items-center gap-2 opacity-50">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#e2dfff" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          <span className="text-label-sm text-primary-fixed tracking-widest uppercase">Fortress Secure</span>
        </div>
        <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      </section>
    </main>
  )
}
