'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'

const features = [
  {
    id: 'sound',
    icon: '◎',
    title: 'Spatial Audio',
    subtitle: '360° Soundstage',
    description:
      'Proprietary 40mm beryllium drivers deliver a soundstage so wide, you\'ll forget you\'re wearing headphones. Every note placed with surgical precision.',
    stat: '40mm',
    statLabel: 'Beryllium Drivers',
  },
  {
    id: 'anc',
    icon: '◈',
    title: 'Adaptive ANC',
    subtitle: 'Silence on Demand',
    description:
      'Dual-microphone feed-forward and feedback noise cancellation adapts in real-time to your environment, eliminating up to 42dB of ambient noise.',
    stat: '42dB',
    statLabel: 'Noise Reduction',
  },
  {
    id: 'battery',
    icon: '◇',
    title: 'All-Day Power',
    subtitle: 'Never Stop Listening',
    description:
      '70 hours of playtime at full quality. A 10-minute quick charge delivers 8 hours of playback. Wireless charging pad included.',
    stat: '70h',
    statLabel: 'Battery Life',
  },
]

const specs = [
  { label: 'Driver Type', value: 'Beryllium Dynamic' },
  { label: 'Frequency Response', value: '5Hz – 40kHz' },
  { label: 'Impedance', value: '32 Ω' },
  { label: 'Sensitivity', value: '110 dB/mW' },
  { label: 'Bluetooth', value: '5.4 LE Audio' },
  { label: 'Codecs', value: 'aptX Lossless · LDAC · AAC' },
  { label: 'Weight', value: '298g' },
  { label: 'Warranty', value: '3 Years Limited' },
]

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[0]
  index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      style={{
        padding: '48px 40px',
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '4px',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
        transition: 'border-color 0.3s ease, background 0.3s ease',
      }}
      whileHover={{
        borderColor: 'rgba(201,169,110,0.25)',
        backgroundColor: 'rgba(201,169,110,0.03)',
      }}
    >
      {/* Accent line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '40px',
          height: '2px',
          background: 'linear-gradient(90deg, #c9a96e, transparent)',
        }}
      />

      {/* Icon */}
      <div
        style={{
          fontSize: '24px',
          color: '#c9a96e',
          marginBottom: '24px',
          opacity: 0.7,
        }}
      >
        {feature.icon}
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 700,
          fontSize: '20px',
          letterSpacing: '-0.02em',
          color: '#f0f0f0',
          marginBottom: '4px',
        }}
      >
        {feature.title}
      </h3>
      <p
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 300,
          fontSize: '11px',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: '#c9a96e',
          marginBottom: '20px',
        }}
      >
        {feature.subtitle}
      </p>

      {/* Description */}
      <p
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          fontSize: '14px',
          lineHeight: '1.75',
          color: 'rgba(255,255,255,0.45)',
          marginBottom: '32px',
        }}
      >
        {feature.description}
      </p>

      {/* Stat */}
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: '10px',
          paddingTop: '24px',
          borderTop: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 800,
            fontSize: '36px',
            letterSpacing: '-0.04em',
            background: 'linear-gradient(135deg, #c9a96e, #e8c98c)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          {feature.stat}
        </span>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 300,
            fontSize: '11px',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.35)',
          }}
        >
          {feature.statLabel}
        </span>
      </div>
    </motion.div>
  )
}

export default function FeaturesSection() {
  return (
    <>
      {/* Features Section */}
      <section
        id="sound"
        style={{
          padding: '140px 0',
          position: 'relative',
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '800px',
            height: '600px',
            background:
              'radial-gradient(ellipse at center, rgba(201,169,110,0.04) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 48px',
          }}
          className="features-inner"
        >
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ marginBottom: '80px', maxWidth: '600px' }}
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
              Engineering
            </p>
            <h2
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(36px, 5vw, 60px)',
                letterSpacing: '-0.04em',
                lineHeight: '1.05',
                color: '#f0f0f0',
                marginBottom: '24px',
              }}
            >
              Built for the
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #c9a96e, #e8c98c)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Discerning Ear
              </span>
            </h2>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
                fontSize: '16px',
                lineHeight: '1.7',
                color: 'rgba(255,255,255,0.45)',
              }}
            >
              Every component chosen with obsession. Every feature tuned by
              world-class acoustic engineers. This is what premium audio feels
              like.
            </p>
          </motion.div>

          {/* Feature cards grid */}
          <div
            id="design"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '24px',
            }}
          >
            {features.map((f, i) => (
              <FeatureCard key={f.id} feature={f} index={i} />
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .features-inner {
              padding: 0 20px !important;
            }
          }
        `}</style>
      </section>

      {/* Design Section - Alternating layout */}
      <section
        id="tech"
        style={{
          padding: '140px 0',
          borderTop: '1px solid rgba(255,255,255,0.04)',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 48px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'center',
          }}
          className="design-grid"
        >
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 300,
                fontSize: '11px',
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                color: '#c9a96e',
                marginBottom: '20px',
              }}
            >
              Materials
            </p>
            <h2
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(30px, 4vw, 52px)',
                letterSpacing: '-0.04em',
                lineHeight: '1.1',
                color: '#f0f0f0',
                marginBottom: '24px',
              }}
            >
              Forged from
              <br />
              Aerospace
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #c9a96e, #e8c98c)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Aluminium
              </span>
            </h2>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
                fontSize: '15px',
                lineHeight: '1.8',
                color: 'rgba(255,255,255,0.45)',
                marginBottom: '40px',
              }}
            >
              CNC-machined from a single billet of aerospace-grade 6061
              aluminium. The headband is wrapped in full-grain Italian leather.
              The ear cushions are memory foam encased in protein leather, for
              zero fatigue during marathon sessions.
            </p>

            <div
              style={{
                display: 'flex',
                gap: '32px',
              }}
            >
              {[
                { num: '298g', label: 'Ultra Light' },
                { num: 'IP44', label: 'Rated' },
                { num: '3Y', label: 'Warranty' },
              ].map((item) => (
                <div key={item.label}>
                  <div
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 800,
                      fontSize: '28px',
                      letterSpacing: '-0.03em',
                      background: 'linear-gradient(135deg, #c9a96e, #e8c98c)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      lineHeight: 1,
                      marginBottom: '6px',
                    }}
                  >
                    {item.num}
                  </div>
                  <div
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 300,
                      fontSize: '11px',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.3)',
                    }}
                  >
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Specs table */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '4px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  padding: '20px 28px',
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 600,
                    fontSize: '12px',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.3)',
                  }}
                >
                  Technical Specifications
                </span>
                <div
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#c9a96e',
                    boxShadow: '0 0 8px rgba(201,169,110,0.8)',
                  }}
                />
              </div>

              {specs.map((spec, i) => (
                <motion.div
                  key={spec.label}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  style={{
                    padding: '16px 28px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom:
                      i < specs.length - 1
                        ? '1px solid rgba(255,255,255,0.04)'
                        : 'none',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 400,
                      fontSize: '13px',
                      color: 'rgba(255,255,255,0.35)',
                      letterSpacing: '0.01em',
                    }}
                  >
                    {spec.label}
                  </span>
                  <span
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 500,
                      fontSize: '13px',
                      color: 'rgba(255,255,255,0.75)',
                      textAlign: 'right',
                    }}
                  >
                    {spec.value}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .design-grid {
              grid-template-columns: 1fr !important;
              gap: 40px !important;
              padding: 0 20px !important;
            }
          }
        `}</style>
      </section>

      {/* Buy CTA Section */}
      <section
        id="buy"
        style={{
          padding: '120px 48px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          borderTop: '1px solid rgba(255,255,255,0.04)',
        }}
        className="buy-section"
      >
        {/* Radial glow */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '600px',
            height: '400px',
            background:
              'radial-gradient(ellipse, rgba(201,169,110,0.08) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'relative', zIndex: 1 }}
        >
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: '11px',
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              color: '#c9a96e',
              marginBottom: '24px',
            }}
          >
            Limited Edition
          </p>
          <h2
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(40px, 6vw, 80px)',
              letterSpacing: '-0.04em',
              lineHeight: '1.05',
              color: '#f0f0f0',
              marginBottom: '24px',
              maxWidth: '700px',
              marginLeft: 'auto',
              marginRight: 'auto',
            }}
          >
            Own the Pinnacle
            <br />
            of Sound
          </h2>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '1.7',
              color: 'rgba(255,255,255,0.4)',
              maxWidth: '480px',
              margin: '0 auto 48px',
            }}
          >
            Free shipping worldwide. 30-day no-questions-asked returns. 3-year
            manufacturer warranty.
          </p>

          {/* Price */}
          <div
            style={{
              marginBottom: '48px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 300,
                fontSize: '13px',
                letterSpacing: '0.15em',
                color: 'rgba(255,255,255,0.3)',
                textTransform: 'uppercase',
              }}
            >
              Starting from
            </div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 800,
                fontSize: '56px',
                letterSpacing: '-0.04em',
                background: 'linear-gradient(135deg, #c9a96e, #e8c98c)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: 1,
              }}
            >
              $449
            </div>
          </div>

          {/* CTA Buttons */}
          <div
            style={{
              display: 'flex',
              gap: '16px',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <motion.a
              href="#"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 600,
                fontSize: '12px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#080808',
                textDecoration: 'none',
                background: 'linear-gradient(135deg, #c9a96e, #e8c98c)',
                padding: '18px 48px',
                borderRadius: '2px',
                display: 'inline-block',
                boxShadow: '0 0 40px rgba(201,169,110,0.3)',
              }}
            >
              Buy Maks X
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 500,
                fontSize: '12px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.6)',
                textDecoration: 'none',
                background: 'transparent',
                padding: '18px 48px',
                borderRadius: '2px',
                border: '1px solid rgba(255,255,255,0.12)',
                display: 'inline-block',
              }}
            >
              Compare Models
            </motion.a>
          </div>
        </motion.div>

        <style>{`
          @media (max-width: 768px) {
            .buy-section {
              padding: 80px 20px !important;
            }
          }
        `}</style>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: '48px',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}
        className="site-footer"
      >
        <div
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 800,
            fontSize: '14px',
            letterSpacing: '0.15em',
            background: 'linear-gradient(135deg, #c9a96e, #e8c98c)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Maks X
        </div>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 300,
            fontSize: '11px',
            letterSpacing: '0.15em',
            color: 'rgba(255,255,255,0.2)',
          }}
        >
          © 2026 Maks Audio. All rights reserved.
        </p>
        <div
          style={{
            display: 'flex',
            gap: '24px',
          }}
        >
          {['Privacy', 'Terms', 'Contact'].map((link) => (
            <a
              key={link}
              href="#"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
                fontSize: '11px',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.25)',
                textDecoration: 'none',
              }}
            >
              {link}
            </a>
          ))}
        </div>
      </footer>

      <style>{`
        @media (max-width: 768px) {
          .site-footer {
            padding: 32px 20px !important;
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 24px !important;
          }
        }
      `}</style>
    </>
  )
}
