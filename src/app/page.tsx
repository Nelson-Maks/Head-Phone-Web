'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import dynamic from 'next/dynamic'
import NavBar from './components/NavBar'
import FeaturesSection from './components/FeaturesSection'

// Dynamically import CanvasScroll to avoid SSR issues with browser APIs
const CanvasScroll = dynamic(() => import('./components/CanvasScroll'), {
  ssr: false,
})

// Number of scroll heights that drive the canvas animation
const SCROLL_MULTIPLIER = 5

export default function Home() {
  // The scroll container for the sticky canvas section
  const heroRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  })

  // Text animations driven by overall scroll progress
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0])
  const heroTextY = useTransform(scrollYProgress, [0, 0.12], [0, -60])
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0])

  // Midpoint reveal text (appears around frame 20/40)
  const midTextOpacity = useTransform(scrollYProgress, [0.3, 0.42, 0.58, 0.7], [0, 1, 1, 0])
  const midTextY = useTransform(scrollYProgress, [0.3, 0.42], [40, 0])

  // End text (final reveal)
  const endTextOpacity = useTransform(scrollYProgress, [0.78, 0.9], [0, 1])
  const endTextY = useTransform(scrollYProgress, [0.78, 0.9], [40, 0])

  return (
    <main style={{ background: '#080808', minHeight: '100vh' }}>
      <NavBar />

      {/* ─── STICKY CANVAS HERO SECTION ─── */}
      {/* This outer div is tall enough to drive the scroll */}
      <div
        ref={heroRef}
        style={{
          height: `${SCROLL_MULTIPLIER * 100}vh`,
          position: 'relative',
        }}
      >
        {/* The sticky inner panel stays fixed in viewport */}
        <div
          style={{
            position: 'sticky',
            top: 0,
            height: '100vh',
            width: '100%',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Canvas fills the entire sticky panel */}
          <div style={{ position: 'absolute', inset: 0 }}>
            <CanvasScroll scrollProgress={scrollYProgress} />
          </div>

          {/* Dark gradient overlays for text legibility */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to right, rgba(8,8,8,0.65) 0%, rgba(8,8,8,0.1) 50%, rgba(8,8,8,0.05) 100%)',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '30%',
              background:
                'linear-gradient(to top, rgba(8,8,8,0.9) 0%, transparent 100%)',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '15%',
              background:
                'linear-gradient(to bottom, rgba(8,8,8,0.6) 0%, transparent 100%)',
              pointerEvents: 'none',
            }}
          />

          {/* ── INTRO TEXT (visible at start) ── */}
          <motion.div
            className="hero-intro-text"
            style={{
              position: 'absolute',
              left: 'clamp(24px, 6vw, 96px)',
              bottom: '18%',
              opacity: heroTextOpacity,
              y: heroTextY,
              maxWidth: '540px',
            }}
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 300,
                fontSize: '11px',
                letterSpacing: '0.4em',
                textTransform: 'uppercase',
                color: '#c9a96e',
                marginBottom: '20px',
              }}
            >
              Introducing
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 900,
                fontSize: 'clamp(48px, 8vw, 112px)',
                letterSpacing: '-0.05em',
                lineHeight: '0.95',
                color: '#f0f0f0',
                marginBottom: '24px',
              }}
            >
              Maks
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #c9a96e 0%, #e8c98c 50%, #c9a96e 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                X
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.8 }}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 300,
                fontSize: '16px',
                lineHeight: '1.65',
                color: 'rgba(255,255,255,0.5)',
                letterSpacing: '0.01em',
              }}
            >
              Hear beyond the ordinary.
              <br />
              Scroll to experience sound.
            </motion.p>
          </motion.div>

          {/* ── SCROLL INDICATOR ── */}
          <motion.div
            style={{
              position: 'absolute',
              bottom: '48px',
              left: '50%',
              translateX: '-50%',
              opacity: scrollIndicatorOpacity,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 300,
                fontSize: '9px',
                letterSpacing: '0.4em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.3)',
              }}
            >
              Scroll
            </span>
            <div
              style={{
                width: '1px',
                height: '48px',
                background:
                  'linear-gradient(to bottom, rgba(201,169,110,0.6), transparent)',
                animation: 'fadeInUp 1.5s ease infinite',
              }}
            />
          </motion.div>

          {/* ── MID-SCROLL TEXT (around the peak of rotation) ── */}
          <motion.div
            className="hero-mid-text"
            style={{
              position: 'absolute',
              right: 'clamp(24px, 6vw, 96px)',
              top: '50%',
              translateY: '-50%',
              opacity: midTextOpacity,
              y: midTextY,
              textAlign: 'right',
              maxWidth: '360px',
            }}
          >
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 300,
                fontSize: '11px',
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                color: '#c9a96e',
                marginBottom: '16px',
              }}
            >
              360° Design
            </p>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(22px, 3vw, 36px)',
                letterSpacing: '-0.03em',
                lineHeight: '1.15',
                color: '#f0f0f0',
                marginBottom: '16px',
              }}
            >
              Every angle
              <br />a masterpiece
            </p>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 300,
                fontSize: '14px',
                lineHeight: '1.7',
                color: 'rgba(255,255,255,0.4)',
              }}
            >
              Precision-machined aluminium.
              <br />
              Italian full-grain leather.
            </p>
          </motion.div>

          {/* ── END-SCROLL TEXT (final frame reveal) ── */}
          <motion.div
            className="hero-end-text"
            style={{
              position: 'absolute',
              left: 'clamp(24px, 6vw, 96px)',
              top: '50%',
              translateY: '-50%',
              opacity: endTextOpacity,
              y: endTextY,
              maxWidth: '480px',
            }}
          >
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 300,
                fontSize: '11px',
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                color: '#c9a96e',
                marginBottom: '16px',
              }}
            >
              Premium Audio
            </p>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(28px, 4vw, 52px)',
                letterSpacing: '-0.04em',
                lineHeight: '1.1',
                color: '#f0f0f0',
                marginBottom: '20px',
              }}
            >
              Sound you can
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #c9a96e, #e8c98c)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                feel
              </span>
            </p>

            <motion.a
              href="#sound"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              style={{
                display: 'inline-block',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 600,
                fontSize: '11px',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: '#080808',
                background: 'linear-gradient(135deg, #c9a96e, #e8c98c)',
                padding: '14px 36px',
                borderRadius: '2px',
                textDecoration: 'none',
                boxShadow: '0 0 30px rgba(201,169,110,0.35)',
              }}
            >
              Explore
            </motion.a>
          </motion.div>

          {/* Mobile responsive styles for hero text */}
          <style>{`
            @media (max-width: 768px) {
              .hero-intro-text {
                left: 20px !important;
                right: 20px !important;
                bottom: 12% !important;
                max-width: calc(100% - 40px) !important;
              }
              .hero-mid-text {
                right: 20px !important;
                left: 20px !important;
                top: auto !important;
                bottom: 12% !important;
                text-align: left !important;
                max-width: calc(100% - 40px) !important;
              }
              .hero-end-text {
                left: 20px !important;
                right: 20px !important;
                top: auto !important;
                bottom: 12% !important;
                max-width: calc(100% - 40px) !important;
              }
            }
          `}</style>
        </div>
      </div>

      {/* ─── FEATURES + SPECS + CTA + FOOTER ─── */}
      <FeaturesSection />
    </main>
  )
}
