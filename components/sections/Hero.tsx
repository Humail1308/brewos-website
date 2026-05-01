'use client'

import { useRef, useEffect, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const TOTAL_FRAMES = 48
const FRAME_PATH = (n: number) =>
  `/frames/frame_${String(n).padStart(4, '0')}.jpg`

export default function Hero() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const dashboardTextRef = useRef<HTMLDivElement>(null)
  const framesRef = useRef<HTMLImageElement[]>([])
  const [loaded, setLoaded] = useState(false)
  const [loadProgress, setLoadProgress] = useState(0)

  // Draw a specific frame index onto the canvas
  const drawFrame = (index: number) => {
    const canvas = canvasRef.current
    const frames = framesRef.current
    if (!canvas || !frames[index]) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    ctx.drawImage(frames[index], 0, 0, canvas.width, canvas.height)
  }

  // Preload all frames, track progress
  useEffect(() => {
    let loadedCount = 0
    const frames: HTMLImageElement[] = []

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image()
      img.src = FRAME_PATH(i)
      img.onload = () => {
        loadedCount++
        setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100))
        if (loadedCount === TOTAL_FRAMES) {
          framesRef.current = frames
          setLoaded(true)
          drawFrame(0)
        }
      }
      frames[i - 1] = img
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Re-draw on window resize to keep canvas dimensions correct
  useEffect(() => {
    const handleResize = () => drawFrame(0)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useGSAP(
    () => {
      if (!loaded) return

      // Frame scrub — maps scroll 0→100% to frame 0→47
      ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
        onUpdate: (self) => {
          const index = Math.min(
            Math.floor(self.progress * (TOTAL_FRAMES - 1)),
            TOTAL_FRAMES - 1
          )
          drawFrame(index)
        },
      })

      // Text layer toggle + canvas shift + clip reveal
      ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          if (!contentRef.current || !dashboardTextRef.current) return

          const lines = document.querySelectorAll<HTMLElement>(
            '.reveal-line-1, .reveal-line-2, .reveal-line-3'
          )

          if (self.progress < 0.85) {
            // Layer 1 visible
            contentRef.current.style.opacity = '1'
            contentRef.current.style.pointerEvents = 'auto'
            dashboardTextRef.current.style.opacity = '0'
            dashboardTextRef.current.style.pointerEvents = 'none'
            // Reset clip lines
            lines.forEach(el => { el.style.transform = 'translateY(100%)' })
            // Reset canvas shift
            if (canvasRef.current) {
              canvasRef.current.style.transform = 'translateX(0%)'
            }
          } else {
            // Layer 2 visible
            contentRef.current.style.opacity = '0'
            contentRef.current.style.pointerEvents = 'none'
            dashboardTextRef.current.style.opacity = '1'
            dashboardTextRef.current.style.pointerEvents = 'auto'
            // Trigger clip reveal
            lines.forEach(el => { el.style.transform = 'translateY(0%)' })
            // Shift canvas right
            if (canvasRef.current) {
              const shift = ((self.progress - 0.85) / 0.15) * 18
              canvasRef.current.style.transition = 'none'
              canvasRef.current.style.transform = `translateX(${shift}%)`
            }
          }
        },
      })
    },
    { scope: wrapperRef, dependencies: [loaded] }
  )

  return (
    <div ref={wrapperRef} style={{ height: '300vh', position: 'relative' }}>
      {/* Sticky viewport */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          background: '#0A0705',
        }}
      >
        {/* Canvas — frame sequence renders here */}
        <canvas
          ref={canvasRef}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />

        {/* Loading screen */}
        {!loaded && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#0A0705',
              zIndex: 10,
            }}
          >
            <div
              style={{
                width: 200,
                height: 2,
                background: '#2A2218',
                borderRadius: 2,
              }}
            >
              <div
                style={{
                  width: `${loadProgress}%`,
                  height: '100%',
                  background: '#C8973A',
                  transition: 'width 0.2s ease',
                  borderRadius: 2,
                }}
              />
            </div>
            <p
              style={{
                color: '#6B6355',
                fontSize: 11,
                marginTop: 12,
                letterSpacing: '0.1em',
                fontFamily: 'var(--font-body), sans-serif',
                textTransform: 'uppercase',
              }}
            >
              Loading {loadProgress}%
            </p>
          </div>
        )}

        {/* Gradient overlay — fades bottom into bg */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, transparent 50%, #0A0705 100%)',
            pointerEvents: 'none',
            zIndex: 5,
          }}
        />

        {/* LAYER 1 — Hero text */}
        <div
          ref={contentRef}
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-end',
            paddingBottom: 80,
            zIndex: 20,
            textAlign: 'center',
            opacity: 1,
            transition: 'opacity 0.4s ease',
          }}
        >
          {/* Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 16px',
              borderRadius: 100,
              marginBottom: 20,
              background: 'rgba(200,151,58,0.1)',
              border: '1px solid rgba(200,151,58,0.3)',
            }}
          >
            <span
              style={{
                fontSize: 11,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#E8B86D',
                fontFamily: 'var(--font-body), sans-serif',
              }}
            >
               THE OPERATING SYSTEM FOR PREMIUM CAFES
            </span>
          </div>

          {/* H1 */}
          <h1
            style={{
              fontSize: 'clamp(48px, 6vw, 88px)',
              lineHeight: 1.1,
              fontFamily: 'var(--font-display), serif',
              fontWeight: 400,
              margin: '0 0 8px',
            }}
          >
            <span style={{ color: '#EDE8DF' }}>Automate the Chaos.</span>
            <br />
            <span style={{ color: '#C8973A', fontStyle: 'italic' }}>
              Maximize The Profit.
            </span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              color: '#6B6355',
              fontSize: 17,
              marginBottom: 32,
              fontFamily: 'var(--font-body), sans-serif',
              maxWidth: 480,
              lineHeight: 1.6,
            }}
          >
            Inventory, staff, and viral marketing - all in one powerful dashboard.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
            <a
              href="#"
              style={{
                background: '#C8973A',
                color: '#0A0705',
                border: 'none',
                padding: '12px 32px',
                borderRadius: 100,
                fontSize: 15,
                cursor: 'pointer',
                fontFamily: 'var(--font-body), sans-serif',
                fontWeight: 500,
                textDecoration: 'none',
                display: 'inline-block',
              }}
            >
              Book Free Demo
            </a>
            <a
              href="#platform"
              style={{
                background: 'transparent',
                border: '1px solid #2A2218',
                color: '#6B6355',
                padding: '12px 24px',
                borderRadius: 100,
                fontSize: 15,
                cursor: 'pointer',
                fontFamily: 'var(--font-body), sans-serif',
                textDecoration: 'none',
                display: 'inline-block',
              }}
            >
              See Platform ↓
            </a>
          </div>
        </div>

        {/* LAYER 2 — Dashboard text with clip reveal */}
        <div
          ref={dashboardTextRef}
          style={{
            position: 'absolute',
            left: '5%',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 20,
            textAlign: 'left',
            opacity: 0,
            pointerEvents: 'none',
            transition: 'opacity 0.3s ease',
          }}
        >
          {/* Line 1 */}
          <div style={{ overflow: 'hidden', marginBottom: 8 }}>
            <div
              className="reveal-line-1"
              style={{
                transform: 'translateY(100%)',
                transition: 'transform 0.7s cubic-bezier(0.16,1,0.3,1)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display), serif',
                  fontSize: 'clamp(36px, 3.5vw, 58px)',
                  fontStyle: 'italic',
                  color: '#C8973A',
                  fontWeight: 400,
                  display: 'block',
                }}
              >
                Meet BrewOS.
              </span>
            </div>
          </div>

          {/* Line 2 */}
          <div style={{ overflow: 'hidden', marginBottom: 32 }}>
            <div
              className="reveal-line-2"
              style={{
                transform: 'translateY(100%)',
                transition: 'transform 0.7s 0.12s cubic-bezier(0.16,1,0.3,1)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-body), sans-serif',
                  fontSize: 15,
                  color: '#6B6355',
                  display: 'block',
                }}
              >
                Your cafe&apos;s operating system is ready.
              </span>
            </div>
          </div>

          {/* Button */}
          <div style={{ overflow: 'hidden' }}>
            <div
              className="reveal-line-3"
              style={{
                transform: 'translateY(100%)',
                transition: 'transform 0.7s 0.22s cubic-bezier(0.16,1,0.3,1)',
              }}
            >
              <button
                style={{
                  background: 'transparent',
                  border: '1px solid #C8973A',
                  color: '#C8973A',
                  padding: '11px 28px',
                  borderRadius: 100,
                  fontSize: 14,
                  cursor: 'pointer',
                  fontFamily: 'var(--font-body), sans-serif',
                  letterSpacing: '0.02em',
                }}
              >
                Explore the Platform →
              </button>
            </div>
          </div>
        </div>

        {/* Scroll progress indicator */}
        <div
          style={{
            position: 'absolute',
            bottom: 32,
            right: 32,
            zIndex: 30,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <div
            style={{
              width: 1,
              height: 60,
              background: '#2A2218',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              id="scroll-line"
              style={{
                width: '100%',
                height: '0%',
                background: '#C8973A',
                transition: 'height 0.1s linear',
              }}
            />
          </div>
          <span
            style={{
              fontSize: 9,
              color: 'rgba(107,99,85,0.5)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              fontFamily: 'var(--font-body), sans-serif',
            }}
          >
            scroll
          </span>
        </div>
      </div>
    </div>
  )
}