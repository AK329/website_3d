'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

/* ─── 3D Engine ─── */
function project3D(x: number, y: number, z: number, rx: number, ry: number) {
  const cX = Math.cos(rx), sX = Math.sin(rx), cY = Math.cos(ry), sY = Math.sin(ry)
  const y2 = y * cX - z * sX, z2 = y * sX + z * cX
  const x3 = x * cY + z2 * sY, z3 = -x * sY + z2 * cY
  const f = 4.2, sc = f / (f + z3 + 2.5)
  return { sx: x3 * sc, sy: y2 * sc, z: z3 }
}

function drawHeadphone(canvas: HTMLCanvasElement, ry: number, scale: number, rx_ = 0.28, isLight = false) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const W = canvas.width, H = canvas.height
  ctx.clearRect(0, 0, W, H)
  const cx = W / 2, cy = H / 2, S = Math.min(W, H) * scale
  const rx = rx_
  function p(x: number, y: number, z: number) {
    const pt = project3D(x, y, z, rx, ry)
    return { x: cx + pt.sx * S, y: cy + pt.sy * S, z: pt.z }
  }
  const lc = isLight ? 'rgba(83,74,183,0.75)' : 'rgba(127,119,221,0.9)'
  const fc = isLight ? 'rgba(83,74,183,0.07)' : 'rgba(83,74,183,0.1)'
  const verts: [number, number, number][] = [[-1,-1,-0.5],[1,-1,-0.5],[1,1,-0.5],[-1,1,-0.5],[-1,-1,0.5],[1,-1,0.5],[1,1,0.5],[-1,1,0.5]]
  const faceIdx = [[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[0,3,7,4],[1,2,6,5]]
  const vp = verts.map(v => p(...v))
  const fd = faceIdx.map(fi => { const pts = fi.map(i => vp[i]); return { pts, avgZ: pts.reduce((a,b) => a+b.z, 0)/pts.length } }).sort((a,b) => a.avgZ - b.avgZ)
  fd.forEach(({ pts, avgZ }) => {
    const al = Math.max(0.25, Math.min(1, 0.45 + avgZ * 0.4))
    ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y); pts.slice(1).forEach(pt => ctx.lineTo(pt.x, pt.y)); ctx.closePath()
    ctx.fillStyle = fc; ctx.fill()
    ctx.strokeStyle = lc; ctx.lineWidth = 1.3; ctx.globalAlpha = al; ctx.stroke(); ctx.globalAlpha = 1
  })
  const lc2 = p(-1,0,0), rc2 = p(1,0,0), tref = p(-1,-0.5,-0.2)
  const r = Math.hypot(tref.x - lc2.x, tref.y - lc2.y) * 0.82
  ctx.strokeStyle = lc; ctx.lineWidth = 1.1; ctx.globalAlpha = 0.65
  ctx.beginPath(); ctx.arc(lc2.x, lc2.y, r, 0, Math.PI*2); ctx.stroke()
  ctx.beginPath(); ctx.arc(rc2.x, rc2.y, r, 0, Math.PI*2); ctx.stroke()
  ctx.globalAlpha = 1
  const ta = p(-0.88,-1,0), tb = p(0.88,-1,0), tm = p(0,-1.5,0)
  ctx.beginPath(); ctx.moveTo(ta.x, ta.y); ctx.quadraticCurveTo(tm.x, tm.y - 10*scale, tb.x, tb.y)
  ctx.strokeStyle = lc; ctx.lineWidth = 2.2; ctx.globalAlpha = 0.85; ctx.stroke(); ctx.globalAlpha = 1
}

/* ─── Hero Canvas ─── */
function HeroCanvas({ isLight }: { isLight: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const ryRef = useRef(0.6)
  const rxRef = useRef(0.28)
  const dragging = useRef(false)
  const lastX = useRef(0)
  const lastY = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return

    const resize = () => { canvas.width = wrap.clientWidth; canvas.height = wrap.clientHeight }
    resize()
    window.addEventListener('resize', resize)

    const onDown = (e: MouseEvent) => { dragging.current = true; lastX.current = e.clientX; lastY.current = e.clientY }
    const onMove = (e: MouseEvent) => { if (!dragging.current) return; ryRef.current += (e.clientX - lastX.current) * 0.013; rxRef.current += (e.clientY - lastY.current) * 0.01; lastX.current = e.clientX; lastY.current = e.clientY }
    const onUp = () => { dragging.current = false }
    const onTouchStart = (e: TouchEvent) => { dragging.current = true; lastX.current = e.touches[0].clientX; lastY.current = e.touches[0].clientY }
    const onTouchMove = (e: TouchEvent) => { if (!dragging.current) return; ryRef.current += (e.touches[0].clientX - lastX.current) * 0.013; rxRef.current += (e.touches[0].clientY - lastY.current) * 0.01; lastX.current = e.touches[0].clientX; lastY.current = e.touches[0].clientY }

    wrap.addEventListener('mousedown', onDown)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    wrap.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('touchend', onUp)

    let animId: number
    const loop = () => {
      if (!dragging.current) ryRef.current += 0.009
      resize()
      drawHeadphone(canvas, ryRef.current, 0.3, rxRef.current, isLight)
      animId = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      wrap.removeEventListener('mousedown', onDown)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      wrap.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onUp)
    }
  }, [isLight])

  return (
    <div ref={wrapRef} className="relative cursor-grab active:cursor-grabbing" style={{ height: '340px', background: 'var(--bg2)' }}>
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
      <div style={{
        position: 'absolute', bottom: '14px', left: '50%', transform: 'translateX(-50%)',
        background: 'rgba(30,27,56,0.85)', border: '1px solid var(--border2)', borderRadius: '999px',
        padding: '5px 13px', fontSize: '11px', color: 'var(--text3)',
        display: 'flex', alignItems: 'center', gap: '6px', pointerEvents: 'none', backdropFilter: 'blur(6px)'
      }}>
        ↔ Drag to rotate
      </div>
    </div>
  )
}

/* ─── Mini 3D Canvas ─── */
function MiniCanvas({ visible, isLight }: { visible: boolean; isLight: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const ry = useRef(0.3)

  useEffect(() => {
    if (!visible) return
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const resize = () => { canvas.width = wrap.clientWidth; canvas.height = wrap.clientHeight }
    resize()
    let id: number
    const loop = () => { ry.current += 0.009; resize(); drawHeadphone(canvas, ry.current, 0.28, 0.28, isLight); id = requestAnimationFrame(loop) }
    loop()
    return () => cancelAnimationFrame(id)
  }, [visible, isLight])

  return (
    <div ref={wrapRef} style={{
      background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: '14px',
      position: 'relative', overflow: 'hidden', height: '160px'
    }}>
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }} />
      <div style={{ position: 'absolute', bottom: 5, right: 5, background: 'rgba(14,12,26,0.8)', border: '1px solid var(--border)', borderRadius: 5, padding: '2px 7px', fontSize: 9, color: 'var(--text3)' }}>view3d.io</div>
    </div>
  )
}

/* ─── Build Canvas ─── */
function BuildCanvas({ visible, isLight }: { visible: boolean; isLight: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const ry = useRef(0.4)
  const dragging = useRef(false)
  const lastX = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const onDown = (e: MouseEvent) => { dragging.current = true; lastX.current = e.clientX }
    const onMove = (e: MouseEvent) => { if (!dragging.current) return; ry.current += (e.clientX - lastX.current) * 0.015; lastX.current = e.clientX }
    const onUp = () => { dragging.current = false }
    wrap.addEventListener('mousedown', onDown)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    return () => { wrap.removeEventListener('mousedown', onDown); window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp) }
  }, [])

  useEffect(() => {
    if (!visible) return
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const resize = () => { canvas.width = wrap.clientWidth; canvas.height = wrap.clientHeight }
    resize()
    let id: number
    const loop = () => { ry.current += 0.011; resize(); drawHeadphone(canvas, ry.current, 0.32, 0.28, isLight); id = requestAnimationFrame(loop) }
    loop()
    return () => cancelAnimationFrame(id)
  }, [visible, isLight])

  return (
    <div ref={wrapRef} style={{ border: '1px solid var(--border)', borderRadius: '14px', background: 'var(--bg2)', height: '180px', position: 'relative', overflow: 'hidden' }}>
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }} />
    </div>
  )
}

/* ─── Demo Stepper ─── */
function DemoStepper({ isLight }: { isLight: boolean }) {
  const [running, setRunning] = useState(false)
  const [replayed, setReplayed] = useState(false)
  const [upload, setUpload] = useState<{ phase: 'idle' | 'uploading' | 'done'; progress: number }>({ phase: 'idle', progress: 0 })
  const [steps, setSteps] = useState([false, false, false, false])
  const [build3D, setBuild3D] = useState(false)
  const [codeReady, setCodeReady] = useState(false)
  const [live, setLive] = useState(false)
  const [copied, setCopied] = useState(false)

  function sleep(ms: number) { return new Promise<void>(r => setTimeout(r, ms)) }

  async function runDemo() {
    setRunning(true); setReplayed(false)
    setUpload({ phase: 'idle', progress: 0 }); setSteps([false,false,false,false]); setBuild3D(false); setCodeReady(false); setLive(false)

    await sleep(400)
    setUpload({ phase: 'uploading', progress: 0 })
    for (let i = 0; i <= 100; i += 3) { setUpload({ phase: 'uploading', progress: i }); await sleep(35) }
    setUpload({ phase: 'done', progress: 100 })
    await sleep(500)

    const durations = [600, 750, 900, 550]
    for (let i = 0; i < 4; i++) {
      setSteps(s => s.map((v, j) => j === i ? true : v))
      await sleep(durations[i])
    }
    setBuild3D(true)
    await sleep(900)

    setCodeReady(true)
    await sleep(600)
    setCopied(true); await sleep(2000); setCopied(false)
    await sleep(500)

    setLive(true)
    setRunning(false); setReplayed(true)
  }

  return (
    <div>
      <div style={{ marginBottom: 40 }}>
        <button
          onClick={runDemo}
          disabled={running}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            background: running ? 'var(--purple-mid)' : 'var(--purple)',
            opacity: running ? 0.6 : 1,
            border: 'none', color: '#fff', borderRadius: '14px', padding: '13px 28px',
            fontSize: 15, fontWeight: 500, cursor: running ? 'default' : 'pointer',
            fontFamily: 'inherit', marginBottom: 56, transition: 'background .2s'
          }}
        >
          {running ? '⏳  Running…' : replayed ? '↺  Replay demo' : '▶  Play full demo'}
        </button>
      </div>

      {/* Step 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 48, padding: '40px 0', borderBottom: '1px solid var(--border)' }} className="demo-step-grid">
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.12em', color: 'var(--purple-mid)', textTransform: 'uppercase', marginBottom: 12 }}>Step 01</div>
          <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 22, fontWeight: 600, color: 'var(--text)', marginBottom: 12, letterSpacing: '-0.4px' }}>Upload product images or video</div>
          <div style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.7 }}>Drop your existing product photos or a short video clip. We accept JPG, PNG, MP4, and .glb files. No special equipment needed.</div>
        </div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: 20, overflow: 'hidden', minHeight: 220 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderBottom: '1px solid var(--border)', background: 'var(--surface2)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#E24B4A', display: 'inline-block' }}></span>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF9F27', display: 'inline-block' }}></span>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#639922', display: 'inline-block' }}></span>
            <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--text3)' }}>Upload your file</span>
          </div>
          <div style={{ padding: 24 }}>
            {upload.phase === 'idle' ? (
              <div style={{ border: '1.5px dashed rgba(127,119,221,0.35)', borderRadius: 14, padding: '32px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 48, height: 48, background: 'rgba(83,74,183,0.15)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>☁</div>
                <div style={{ fontSize: 14, color: 'var(--text2)', textAlign: 'center' }}>Drop here or <strong style={{ color: 'var(--accent)' }}>browse files</strong></div>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>JPG · PNG · MP4 · GLB · OBJ</div>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 14, padding: '12px 16px' }}>
                <div style={{ width: 38, height: 38, borderRadius: 8, background: 'rgba(83,74,183,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>📷</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>headphone_product.png</div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>
                    {upload.progress < 100 ? `2.4 MB · Uploading ${upload.progress}%` : '2.4 MB · Upload complete ✓'}
                  </div>
                  <div style={{ height: 3, background: 'var(--bg3)', borderRadius: 2, marginTop: 6, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${upload.progress}%`, background: 'var(--accent)', borderRadius: 2, transition: 'width 0.04s linear' }} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Step 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 48, padding: '40px 0', borderBottom: '1px solid var(--border)' }} className="demo-step-grid">
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.12em', color: 'var(--purple-mid)', textTransform: 'uppercase', marginBottom: 12 }}>Step 02</div>
          <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 22, fontWeight: 600, color: 'var(--text)', marginBottom: 12 }}>AI builds your 3D model</div>
          <div style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.7 }}>Our engine analyzes every pixel, reconstructs geometry, and applies your textures. Typically ready in under 60 seconds.</div>
        </div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: 20, overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderBottom: '1px solid var(--border)', background: 'var(--surface2)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#E24B4A', display: 'inline-block' }}></span>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF9F27', display: 'inline-block' }}></span>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#639922', display: 'inline-block' }}></span>
            <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--text3)' }}>Building your model…</span>
          </div>
          <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <BuildCanvas visible={build3D} isLight={isLight} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {['Analyzing images','Building point cloud','Generating mesh','Applying textures'].map((label, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: steps[i] ? 'var(--teal)' : 'var(--text3)' }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: steps[i] ? 'var(--teal)' : 'var(--border2)', flexShrink: 0, display: 'inline-block' }}></span>
                  {label}
                  {steps[i] && <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--teal)' }}>✓</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Step 3 */}
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 48, padding: '40px 0', borderBottom: '1px solid var(--border)' }} className="demo-step-grid">
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.12em', color: 'var(--purple-mid)', textTransform: 'uppercase', marginBottom: 12 }}>Step 03</div>
          <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 22, fontWeight: 600, color: 'var(--text)', marginBottom: 12 }}>Copy your embed code</div>
          <div style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.7 }}>One click generates a lightweight snippet. Paste it into Shopify, WordPress, or raw HTML — works everywhere.</div>
        </div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: 20, overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderBottom: '1px solid var(--border)', background: 'var(--surface2)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#E24B4A', display: 'inline-block' }}></span>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF9F27', display: 'inline-block' }}></span>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#639922', display: 'inline-block' }}></span>
            <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--text3)' }}>Your embed snippet</span>
          </div>
          <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 18px', fontFamily: 'Courier New, monospace', fontSize: 12, lineHeight: 1.8, color: 'var(--text3)', opacity: codeReady ? 1 : 0.35, transition: 'opacity .5s' }}>
              <span style={{ color: '#AFA9EC' }}>&lt;script</span> <span style={{ color: '#5DCAA5' }}>src</span>=<span style={{ color: '#F09595' }}>&quot;https://cdn.view3d.io/embed.js&quot;</span><span style={{ color: '#AFA9EC' }}>&gt;&lt;/script&gt;</span><br/>
              <span style={{ color: '#AFA9EC' }}>&lt;div</span><br/>
              {'  '}<span style={{ color: '#5DCAA5' }}>id</span>=<span style={{ color: '#F09595' }}>&quot;view3d-widget&quot;</span><br/>
              {'  '}<span style={{ color: '#5DCAA5' }}>data-model</span>=<span style={{ color: '#F09595' }}>&quot;mdl_a8f2k9p1&quot;</span><br/>
              {'  '}<span style={{ color: '#5DCAA5' }}>data-ar</span>=<span style={{ color: '#F09595' }}>&quot;true&quot;</span><span style={{ color: '#AFA9EC' }}>&gt;</span><br/>
              <span style={{ color: '#AFA9EC' }}>&lt;/div&gt;</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button
                onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 2000) }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: copied ? '#0F6E56' : 'var(--purple)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 20px', fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit', transition: 'background .2s' }}
              >
                {copied ? '✓  Copied!' : '⎘  Copy code'}
              </button>
              <span style={{ fontSize: 12, color: 'var(--text3)' }}>{copied ? 'Paste it anywhere now' : 'One snippet, any platform'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Step 4 */}
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 48, padding: '40px 0' }} className="demo-step-grid">
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.12em', color: 'var(--purple-mid)', textTransform: 'uppercase', marginBottom: 12 }}>Step 04</div>
          <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 22, fontWeight: 600, color: 'var(--text)', marginBottom: 12 }}>Paste on your site — live instantly</div>
          <div style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.7 }}>Customers spin, zoom, and explore in full 3D on your product page. No plugin. No app. Works on every device.</div>
        </div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: 20, overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderBottom: '1px solid var(--border)', background: 'var(--surface2)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#E24B4A', display: 'inline-block' }}></span>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF9F27', display: 'inline-block' }}></span>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#639922', display: 'inline-block' }}></span>
            <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--text3)' }}>myshop.com/products/headphone-pro</span>
          </div>
          <div style={{ background: 'var(--surface2)', padding: 9, display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', gap: 5 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#E24B4A' }}></div>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF9F27' }}></div>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#639922' }}></div>
            </div>
            <div style={{ flex: 1, background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 6, padding: '3px 10px', fontFamily: 'monospace', fontSize: 10, color: 'var(--text3)' }}>myshop.com/products/headphone-pro-x1</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 160px', gap: 16, padding: 16, opacity: live ? 1 : 0, transition: 'opacity .5s' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>Headphone Pro X1</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--accent)', fontFamily: 'Space Grotesk, sans-serif' }}>$129.00</div>
              <div style={{ fontSize: 11, color: 'var(--text2)', lineHeight: 1.6 }}>Premium wireless headphones. ANC. 40hr battery. Studio-quality sound.</div>
              <button style={{ background: 'var(--purple)', border: 'none', color: '#fff', borderRadius: 8, padding: 9, fontSize: 12, cursor: 'pointer', fontFamily: 'inherit', width: '100%' }}>Add to cart</button>
            </div>
            <MiniCanvas visible={live} isLight={isLight} />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Main Page ─── */
export default function Home() {
  const [isLight, setIsLight] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('v3d-theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const mode = saved || (prefersDark ? 'dark' : 'light')
    setIsLight(mode === 'light')
  }, [])

  const toggleTheme = (mode: 'dark' | 'light') => {
    setIsLight(mode === 'light')
    localStorage.setItem('v3d-theme', mode)
  }

  return (
    <div className={isLight ? 'light-theme' : ''} style={{ fontFamily: 'Inter, sans-serif', background: 'var(--bg)', color: 'var(--text)', fontSize: 16, lineHeight: 1.7, overflowX: 'hidden' }}>

      {/* NAV */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 48px', height: 64, background: 'var(--nav-bg)', backdropFilter: 'blur(20px)', borderBottom: '1px solid var(--border)' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 9, fontFamily: 'Space Grotesk, sans-serif', fontSize: 18, fontWeight: 600, color: 'var(--text)', textDecoration: 'none', letterSpacing: '-0.3px' }}>
          <div style={{ width: 30, height: 30, background: 'var(--purple)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 24 24" width="17" height="17" fill="white"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
          </div>
          View3D
        </Link>
        <ul style={{ display: 'flex', alignItems: 'center', gap: 32, listStyle: 'none' }}>
          <li><a href="#how" style={{ fontSize: 14, color: 'var(--text2)', textDecoration: 'none' }}>How it works</a></li>
          <li><a href="#features" style={{ fontSize: 14, color: 'var(--text2)', textDecoration: 'none' }}>Features</a></li>
          <li><a href="#pricing" style={{ fontSize: 14, color: 'var(--text2)', textDecoration: 'none' }}>Pricing</a></li>
          <li><a href="#testimonials" style={{ fontSize: 14, color: 'var(--text2)', textDecoration: 'none' }}>Customers</a></li>
        </ul>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', background: 'var(--surface2)', border: '1px solid var(--border2)', borderRadius: 999, padding: 3, cursor: 'pointer', gap: 0, flexShrink: 0 }}>
            {(['dark','light'] as const).map(mode => (
              <button key={mode} onClick={() => toggleTheme(mode)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 30, height: 26, borderRadius: 999, background: (isLight ? mode === 'light' : mode === 'dark') ? 'var(--surface)' : 'transparent', border: 'none', cursor: 'pointer', fontSize: 14, boxShadow: (isLight ? mode === 'light' : mode === 'dark') ? '0 1px 4px rgba(0,0,0,0.18)' : 'none' }}>
                {mode === 'dark' ? '🌙' : '☀️'}
              </button>
            ))}
          </div>
          <Link href="/signin" style={{ background: 'transparent', border: '1px solid var(--border2)', color: 'var(--text2)', borderRadius: 8, padding: '8px 18px', fontSize: 14, cursor: 'pointer', textDecoration: 'none' }}>Sign in</Link>
          <Link href="/signup" style={{ background: 'var(--purple)', border: 'none', color: '#fff', borderRadius: 8, padding: '9px 20px', fontSize: 14, fontWeight: 500, cursor: 'pointer', textDecoration: 'none' }}>Start for free</Link>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', gap: 48, minHeight: 'calc(100vh - 64px)', padding: '80px 48px 60px', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, var(--hero-glow1) 0%, transparent 70%)', top: -100, right: -100, pointerEvents: 'none' }}></div>
        <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, var(--hero-glow2c) 0%, transparent 70%)', bottom: 0, left: 100, pointerEvents: 'none' }}></div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(83,74,183,0.12)', border: '1px solid rgba(127,119,221,0.25)', color: 'var(--accent)', fontSize: 12, fontWeight: 500, padding: '5px 13px', borderRadius: 999, marginBottom: 24, letterSpacing: '.02em' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }}></span>
            AR support now live — no app required
          </div>
          <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 54, fontWeight: 700, lineHeight: 1.1, letterSpacing: '-1.5px', color: 'var(--text)', marginBottom: 22 }}>
            Give customers a <span style={{ color: 'var(--accent)' }}>real&#8209;life 3D</span>{' '}
            <span style={{ display: 'block', color: 'var(--text2)', fontWeight: 400, fontSize: 48 }}>product experience</span>
          </h1>
          <p style={{ fontSize: 17, color: 'var(--text2)', lineHeight: 1.7, maxWidth: 480, marginBottom: 36 }}>
            Upload product photos, get an interactive 3D viewer in 60 seconds. Embed it on any store with one line of code — and watch conversions climb.
          </p>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
            <button style={{ display: 'inline-flex', alignItems: 'center', gap: 9, background: 'var(--purple)', color: '#fff', border: 'none', borderRadius: 14, padding: '14px 28px', fontSize: 15, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit' }}>▶ &nbsp;Try demo — it&apos;s free</button>
            <button style={{ display: 'inline-flex', alignItems: 'center', gap: 9, background: 'transparent', color: 'var(--text2)', border: '1px solid var(--border2)', borderRadius: 14, padding: '14px 28px', fontSize: 15, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit' }}>See how it works →</button>
          </div>
          <div style={{ display: 'flex', gap: 32, marginTop: 48, paddingTop: 32, borderTop: '1px solid var(--border)' }}>
            {[['2,400+','stores using View3D'],['+34%','avg conversion lift'],['60s','to your first model']].map(([val, label]) => (
              <div key={label}>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 26, fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.5px' }}>{val}</div>
                <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: 20, overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px', borderBottom: '1px solid var(--border)', background: 'var(--surface2)' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#E24B4A', display: 'inline-block' }}></span>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF9F27', display: 'inline-block' }}></span>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#639922', display: 'inline-block' }}></span>
              <span style={{ marginLeft: 8, fontSize: 12, color: 'var(--text3)' }}>Apple Watch Nike Series — interactive 3D viewer</span>
            </div>
            <div style={{ height: 340, background: 'var(--bg2)' }}>
              <iframe
                title="Apple Watch Nike Series"
                frameBorder="0"
                allowFullScreen
                allow="autoplay; fullscreen; xr-spatial-tracking"
                src="https://sketchfab.com/models/c48a65e6285943bdb6fd257c94ccf7de/embed"
                style={{ width: '100%', height: '100%' }}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: 'var(--surface2)', borderTop: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', gap: 6 }}>
                {['3D','360°','Zoom'].map((label, i) => (
                  <button key={label} style={{ background: i === 0 ? 'var(--purple)' : 'var(--surface)', border: `1px solid ${i === 0 ? 'var(--purple)' : 'var(--border)'}`, color: i === 0 ? '#fff' : 'var(--text2)', borderRadius: 8, padding: '5px 12px', fontSize: 11, cursor: 'pointer' }}>{label}</button>
                ))}
              </div>
              <button style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(29,158,117,0.15)', border: '1px solid rgba(29,158,117,0.3)', color: '#5DCAA5', borderRadius: 8, padding: '5px 12px', fontSize: 11, cursor: 'pointer' }}>◈ &nbsp;View in AR</button>
            </div>
          </div>
        </div>
      </section>

      {/* LOGOS BAR */}
      <div style={{ padding: '28px 48px', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 12, color: 'var(--text3)', whiteSpace: 'nowrap' }}>Trusted by stores on</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 36, flexWrap: 'wrap', flex: 1 }}>
          {['Shopify','WooCommerce','BigCommerce','Wix','Squarespace'].map(name => (
            <span key={name} style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 15, fontWeight: 600, color: 'var(--text3)', letterSpacing: '-0.3px' }}>{name}</span>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section id="how" style={{ background: 'var(--bg2)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '96px 48px' }}>
          <div style={{ marginBottom: 56 }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.1em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 12 }}>How it works</p>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 38, fontWeight: 700, letterSpacing: '-1px', lineHeight: 1.15, color: 'var(--text)', marginBottom: 16 }}>From photos to live 3D<br/>in four steps</h2>
            <p style={{ fontSize: 16, color: 'var(--text2)', maxWidth: 520, lineHeight: 1.7 }}>No 3D expertise needed. No Blender. No developers. Just upload — we handle everything else.</p>
          </div>
          <DemoStepper isLight={isLight} />
        </div>
      </section>

      {/* FEATURES */}
      <section id="features">
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '96px 48px' }}>
          <div style={{ marginBottom: 56 }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.1em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 12 }}>Features</p>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 38, fontWeight: 700, letterSpacing: '-1px', lineHeight: 1.15, color: 'var(--text)', marginBottom: 16 }}>Everything you need,<br/>nothing you don&apos;t</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {[
              ['🔄','Drag-to-rotate viewer','Customers explore your product from every angle — no plugin, no app download, zero friction.'],
              ['📱','AR on any device','Tap to place the product in the customer\'s room via AR — on iPhone or Android, no special setup.'],
              ['⚡','One-line embed','A single div tag is all it takes. Works with Shopify, WordPress, Wix, or any custom HTML page.'],
              ['🎨','Auto texture from photos','Upload existing product photos. Our AI extracts colors and surface detail automatically.'],
              ['📊','Engagement analytics','See how long customers interact with each model and how it correlates with sales.'],
              ['🌐','Global CDN delivery','Models load in under 800ms anywhere in the world. Optimized streaming means no wait, no bounce.'],
            ].map(([icon, title, desc]) => (
              <div key={title as string} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 28 }}>
                <div style={{ width: 44, height: 44, background: 'rgba(83,74,183,0.15)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, marginBottom: 18 }}>{icon}</div>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 16, fontWeight: 600, color: 'var(--text)', marginBottom: 8, letterSpacing: '-0.3px' }}>{title}</div>
                <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.7 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section style={{ background: 'var(--bg2)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '96px 48px' }}>
          <div style={{ marginBottom: 56, textAlign: 'center' }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.1em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 12 }}>By the numbers</p>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 38, fontWeight: 700, letterSpacing: '-1px', lineHeight: 1.15, color: 'var(--text)', marginBottom: 16 }}>3D viewers move products</h2>
            <p style={{ fontSize: 16, color: 'var(--text2)', maxWidth: 520, lineHeight: 1.7, margin: '0 auto' }}>Based on aggregated data from 2,400+ stores using View3D over 18 months.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
            {[['+34%','average conversion rate increase'],['−22%','reduction in product returns'],['3.8×','longer time on product page'],['800ms','average model load time globally']].map(([val, label]) => (
              <div key={label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: '28px 24px', textAlign: 'center' }}>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 40, fontWeight: 700, color: 'var(--accent)', letterSpacing: '-1.5px', lineHeight: 1, marginBottom: 8 }}>{val}</div>
                <div style={{ fontSize: 13, color: 'var(--text2)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing">
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '96px 48px' }}>
          <div style={{ marginBottom: 56, textAlign: 'center' }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.1em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 12 }}>Pricing</p>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 38, fontWeight: 700, letterSpacing: '-1px', color: 'var(--text)', marginBottom: 16 }}>Start free, scale when ready</h2>
            <p style={{ fontSize: 16, color: 'var(--text2)', margin: '0 auto' }}>No credit card required to start. Cancel anytime.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {[
              { name: 'Starter', price: '$0', period: 'Free forever', features: ['Up to 3 3D models','1,000 viewer loads / month','Basic embed (no AR)','View3D watermark','Community support'], featured: false, btnLabel: 'Get started free', btnStyle: 'outline' },
              { name: 'Pro', price: '$49', period: 'Billed monthly · save 20% yearly', features: ['Unlimited 3D models','50,000 viewer loads / month','AR on all devices','No watermark','Analytics dashboard','Priority email support'], featured: true, btnLabel: 'Start Pro trial', btnStyle: 'fill' },
              { name: 'Business', price: '$199', period: 'Billed monthly', features: ['Everything in Pro','500,000 viewer loads / month','Custom domain embed','White-label viewer','Dedicated account manager','SLA guarantee'], featured: false, btnLabel: 'Contact sales', btnStyle: 'outline' },
            ].map(plan => (
              <div key={plan.name} style={{ background: plan.featured ? 'rgba(83,74,183,0.08)' : 'var(--surface)', border: `${plan.featured ? 2 : 1}px solid ${plan.featured ? 'var(--purple)' : 'var(--border)'}`, borderRadius: 20, padding: '32px 28px', display: 'flex', flexDirection: 'column', position: 'relative' }}>
                {plan.featured && <div style={{ position: 'absolute', top: -13, left: '50%', transform: 'translateX(-50%)', background: 'var(--purple)', color: '#fff', fontSize: 11, fontWeight: 600, padding: '4px 14px', borderRadius: 999, whiteSpace: 'nowrap' }}>Most popular</div>}
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 14, fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 16 }}>{plan.name}</div>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 42, fontWeight: 700, color: 'var(--text)', letterSpacing: '-1.5px', lineHeight: 1, marginBottom: 4 }}>{plan.price}<span style={{ fontSize: 18, color: 'var(--text3)', fontWeight: 400 }}>/mo</span></div>
                <div style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 24 }}>{plan.period}</div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 11, marginBottom: 28, flex: 1 }}>
                  {plan.features.map(f => (
                    <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13, color: 'var(--text2)' }}>
                      <span style={{ color: 'var(--teal)', fontSize: 14, flexShrink: 0 }}>✓</span>{f}
                    </li>
                  ))}
                </ul>
                <button style={{ display: 'block', textAlign: 'center', borderRadius: 8, padding: 12, fontSize: 14, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit', border: plan.btnStyle === 'outline' ? '1px solid var(--border2)' : 'none', background: plan.btnStyle === 'fill' ? 'var(--purple)' : 'transparent', color: plan.btnStyle === 'fill' ? '#fff' : 'var(--text2)' }}>{plan.btnLabel}</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" style={{ background: 'var(--bg2)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '96px 48px' }}>
          <div style={{ marginBottom: 56 }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.1em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 12 }}>Customers</p>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 38, fontWeight: 700, letterSpacing: '-1px', color: 'var(--text)', marginBottom: 16 }}>Stores that switched<br/>don&apos;t look back</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {[
              { quote: '"We added View3D to our shoe collection page on a Friday. By Monday our add-to-cart rate was up 41%. I thought it was a fluke — three months later it\'s still there."', name: 'Sofia Rahman', role: 'Co-founder, Stridewell Footwear', initials: 'SR', avatarBg: 'rgba(83,74,183,0.2)', avatarColor: '#AFA9EC' },
              { quote: '"The embed took literally 90 seconds. I expected a week of dev work. Our return rate on furniture dropped from 18% to 11% because customers actually know what they\'re buying."', name: 'Marcus Kim', role: 'Head of E-commerce, NordHome', initials: 'MK', avatarBg: 'rgba(29,158,117,0.2)', avatarColor: '#5DCAA5' },
              { quote: '"Our jewelry clients kept asking for a way to \'feel\' the product. View3D\'s AR feature is the closest thing to trying it on. Conversion on our top SKUs doubled."', name: 'Amara Levi', role: 'CEO, Lumine Jewelry', initials: 'AL', avatarBg: 'rgba(212,83,126,0.2)', avatarColor: '#ED93B1' },
            ].map(t => (
              <div key={t.name} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 28 }}>
                <div style={{ color: '#EF9F27', fontSize: 13, marginBottom: 14, letterSpacing: 2 }}>★★★★★</div>
                <div style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.7, marginBottom: 20 }}>{t.quote}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: t.avatarBg, color: t.avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600 }}>{t.initials}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>{t.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--bg2)', textAlign: 'center' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '96px 48px' }}>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.1em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 12 }}>Get started today</p>
          <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 44, fontWeight: 700, letterSpacing: '-1px', color: 'var(--text)', marginBottom: 16 }}>Your first 3D model is<br/>60 seconds away</h2>
          <p style={{ fontSize: 16, color: 'var(--text2)', margin: '0 auto', maxWidth: 480, lineHeight: 1.7 }}>Free plan, no credit card, no developer required. Upload your first product image right now.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap', marginTop: 36 }}>
            <Link href="/signup" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, background: 'var(--purple)', color: '#fff', border: 'none', borderRadius: 14, padding: '16px 36px', fontSize: 16, fontWeight: 500, cursor: 'pointer', textDecoration: 'none' }}>▶ &nbsp;Start for free</Link>
            <button style={{ display: 'inline-flex', alignItems: 'center', gap: 9, background: 'transparent', color: 'var(--text2)', border: '1px solid var(--border2)', borderRadius: 14, padding: '16px 36px', fontSize: 16, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit' }}>Book a demo →</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '40px 48px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20, background: 'var(--bg)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, fontFamily: 'Space Grotesk, sans-serif', fontSize: 16, fontWeight: 600, color: 'var(--text2)' }}>
          <div style={{ width: 28, height: 28, background: 'var(--purple)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="white"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
          </div>
          View3D
        </div>
        <div style={{ display: 'flex', gap: 24 }}>
          {['Features','Pricing','Docs','Blog','Privacy','Terms'].map(link => (
            <a key={link} href="#" style={{ fontSize: 13, color: 'var(--text3)', textDecoration: 'none' }}>{link}</a>
          ))}
        </div>
        <div style={{ fontSize: 12, color: 'var(--text3)' }}>© 2026 View3D Inc. All rights reserved.</div>
      </footer>

      <style>{`
        @media (max-width: 900px) {
          .demo-step-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
