'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const models = [
  {
    name: 'classic_sneaker.glb',
    size: '12.4 MB',
    date: 'Today, 10:42 AM',
    status: 'Processed',
    ext: '.glb',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkdaFqo_t5-352cFORzY_dOiBXBFYfAJk7PywH_DClnW8uDeXKMiap0fX42n_TV57P3uTo6qwW2uB29ctLm6hCtc2Oo8xLGMEetvZmnPlGOzj89Al2Ws7JRqbg1cttIJ5HcohbCmBA3ct6PZ-YIPCQxRSPjrzvABUJkPPW9olVe4bQ2o3ASo7_8G7Z_Pow5mTcISiTmbKq_ZkGi-8VMSw0iz_7Sihx2sHzzsOeFyfNBW6g8YkDA9XjOjylzjRrvrJP1MQ4nNre0AQN',
    processing: false,
  },
  {
    name: 'mech_keyboard_v2.gltf',
    size: '8.1 MB',
    date: 'Yesterday',
    status: 'Processed',
    ext: '.gltf',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKavRErmqtfm9oeb3HRSfDuqEel9i_sO4_X0mXgj_lAsBJjCKHhi2bPWfwr1XLCgbZZ3J5uN-qspJZq0MKadI4EH6yIxJskOf9FrnOM4h7S9GsDdbmG9PFqB7zNby4o7DTsR_4K1K21qhK4Hc9BI8ctJ9ZiW0cAxRJkuSPdqUYpH17eK_x7OG387JXXDIAcV2CPEbuKVdX5TPfzdYErmwCielLkKY1R_WO98QbAJxd0BNm9jwk-LyaVI56XCQsAYLWJTEaCZsPiCUY',
    processing: false,
  },
  {
    name: 'office_chair_ergo...',
    size: '24.8 MB',
    date: 'Just now',
    status: 'Processing',
    ext: '.obj',
    img: null,
    processing: true,
  },
]

const navItems = [
  { label: 'Overview', icon: <GridIcon />, active: true },
  { label: 'My 3D Models', icon: <BoxIcon />, active: false },
  { label: 'Analytics', icon: <ChartIcon />, active: false },
  { label: 'Settings', icon: <SettingsIcon />, active: false },
]

function GridIcon() {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
}
function BoxIcon() {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
}
function ChartIcon() {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
}
function SettingsIcon() {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
}

export default function DashboardPage() {
  const [uploadState, setUploadState] = useState<'idle' | 'uploading' | 'done'>('idle')
  const [uploadFile, setUploadFile] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return
    const file = files[0]
    setUploadFile(file.name)
    setUploadState('uploading')
    setTimeout(() => setUploadState('done'), 2500)
  }

  return (
    <div className="bg-background text-on-surface h-screen overflow-hidden flex" style={{ fontFamily: 'Inter, sans-serif' }}>

      {/* Sidebar */}
      <nav className="hidden md:flex h-screen w-64 fixed left-0 top-0 border-r border-outline-variant/20 flex-col p-4 z-50" style={{ background: '#131b2e', backdropFilter: 'blur(20px)', color: '#c3c0ff' }}>
        <div className="mb-8">
          <h1 className="text-headline-md font-bold" style={{ color: '#ffffff' }}>3D Studio Pro</h1>
          <p className="text-label-sm mt-1" style={{ color: 'rgba(195,192,255,0.7)' }}>Enterprise Tier</p>
        </div>
        <div className="flex-1 space-y-2">
          {navItems.map(item => (
            <a key={item.label} href="#" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-label-md font-semibold ${item.active ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'}`} style={{ color: item.active ? '#fff' : 'rgba(195,192,255,0.7)' }}>
              {item.icon}
              {item.label}
            </a>
          ))}
        </div>
        <div className="mt-auto pt-4 border-t border-white/10">
          <Link href="/signin" className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-label-md font-semibold hover:bg-white/5 hover:text-white" style={{ color: 'rgba(195,192,255,0.7)' }}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            Profile
          </Link>
        </div>
      </nav>

      {/* Main */}
      <main className="flex-1 ml-0 md:ml-64 h-screen overflow-y-auto bg-surface-container-lowest">
        {/* Top bar */}
        <header className="bg-surface/80 fixed top-0 right-0 w-full md:w-[calc(100%-16rem)] h-16 border-b border-outline-variant/30 z-40 flex items-center justify-between px-8" style={{ backdropFilter: 'blur(12px)' }}>
          <h2 className="text-headline-md font-bold text-on-surface">Model Management</h2>
          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input className="pl-10 pr-4 py-2 bg-surface-container-low border border-outline-variant/50 rounded-full text-body-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all w-64 text-on-surface" placeholder="Search models..." type="text"/>
            </div>
            <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container-highest">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
            </button>
            <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container-highest">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            </button>
          </div>
        </header>

        {/* Page content */}
        <div className="pt-24 px-4 md:px-10 pb-12 max-w-[1280px] mx-auto">
          <div className="mb-8">
            <h1 className="text-headline-lg font-semibold text-on-surface">Upload 3D Model</h1>
            <p className="text-body-md text-on-surface-variant mt-2">Upload your product models to generate embed codes and view them in AR.</p>
          </div>

          {/* Upload Zone */}
          <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={e => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={e => { e.preventDefault(); setDragOver(false); handleFiles(e.dataTransfer.files) }}
            className={`border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center text-center transition-all duration-200 cursor-pointer mb-12 relative ${dragOver ? 'border-primary bg-primary/10' : 'border-primary/30 bg-primary/5 hover:bg-primary/10 hover:border-primary/50'}`}
          >
            <input ref={fileInputRef} type="file" accept=".glb,.gltf,.obj" className="hidden" onChange={e => handleFiles(e.target.files)} />
            <div className="w-16 h-16 bg-surface-container-lowest rounded-full flex items-center justify-center mb-4 shadow-sm">
              {uploadState === 'uploading' ? (
                <svg className="animate-spin text-primary" viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
              ) : uploadState === 'done' ? (
                <svg className="text-teal-600" viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#1D9E75" strokeWidth="2"><polyline points="20,6 9,17 4,12"/></svg>
              ) : (
                <svg className="text-primary" viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#3525cd" strokeWidth="2"><polyline points="16,16 12,12 8,16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>
              )}
            </div>
            <h3 className="text-headline-md font-semibold text-on-surface mb-1">
              {uploadState === 'idle' ? 'Click or drag and drop your 3D file here' : uploadState === 'uploading' ? `Uploading ${uploadFile}…` : `Upload Complete — ${uploadFile}`}
            </h3>
            <p className="text-body-sm text-on-surface-variant">
              {uploadState === 'idle' ? 'Supported formats: .glb, .gltf, .obj. Maximum file size: 50MB.' : uploadState === 'uploading' ? 'Please wait…' : 'File uploaded successfully!'}
            </p>
            {uploadState === 'idle' && (
              <button className="mt-4 px-6 py-2 bg-primary-container text-white rounded-lg text-label-md font-semibold hover:bg-primary transition-colors" onClick={e => { e.stopPropagation(); fileInputRef.current?.click() }}>
                Browse Files
              </button>
            )}
          </div>

          {/* Recent Models */}
          <div>
            <div className="flex items-center justify-between mb-6 border-b border-outline-variant/30 pb-2">
              <h2 className="text-headline-md font-semibold text-on-surface">Recent Models</h2>
              <a className="text-label-md font-semibold text-primary hover:text-primary-container transition-colors" href="#">View All</a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {models.map(model => (
                <div key={model.name} className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl overflow-hidden ambient-shadow ambient-shadow-hover transition-all duration-300 group cursor-pointer">
                  <div className="aspect-square bg-surface-container relative">
                    {model.processing ? (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                        <svg className="text-primary/50 animate-pulse" viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#3525cd" strokeWidth="1.5" strokeOpacity="0.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                        <span className="text-label-sm text-primary/70 font-medium">Processing...</span>
                      </div>
                    ) : (
                      <>
                        <Image src={model.img!} alt={model.name} fill className="object-cover" sizes="300px" crossOrigin="anonymous" />
                        <div className="absolute top-2 right-2 bg-surface-container-lowest/80 backdrop-blur-sm rounded-md px-2 py-1 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                          <span className="text-label-sm text-on-surface">Preview</span>
                        </div>
                      </>
                    )}
                  </div>
                  <div className="p-4 border-t border-outline-variant/20">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-label-md font-semibold text-on-surface truncate pr-2" title={model.name}>{model.name}</h4>
                        <p className="text-body-sm text-on-surface-variant mt-1">{model.size} • {model.date}</p>
                      </div>
                      <button className={`text-on-surface-variant hover:text-primary transition-colors p-1 rounded-md hover:bg-surface-container ${model.processing ? 'opacity-50 cursor-not-allowed' : ''}`} disabled={model.processing}>
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/></svg>
                      </button>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <span className={`px-2 py-1 rounded text-[10px] uppercase tracking-wider font-medium ${model.processing ? 'bg-secondary-container text-secondary animate-pulse' : 'bg-tertiary-fixed/30 text-tertiary'}`}>{model.status}</span>
                      <span className="px-2 py-1 bg-surface-container text-on-surface-variant rounded text-[10px] uppercase tracking-wider font-medium">{model.ext}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
