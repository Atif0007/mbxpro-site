'use client'

import Galaxy from '@/components/Galaxy'

export default function ComingSoonPage() {
  return (
    <main
      style={{
        position: 'fixed',
        inset: 0,
        overflow: 'hidden',
        background: '#04050a',
        color: '#f5f7fb',
        fontFamily:
          'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      }}
    >
      {/* Animated starfield background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Galaxy
          mouseRepulsion
          mouseInteraction
          density={1}
          glowIntensity={0.3}
          saturation={0}
          hueShift={140}
          twinkleIntensity={0.3}
          rotationSpeed={0.1}
          repulsionStrength={2}
          autoCenterRepulsion={0}
          starSpeed={0.5}
          speed={1}
        />
      </div>

      {/* Radial vignette so the centered content stays legible over the stars */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background:
            'radial-gradient(ellipse at center, rgba(4,5,10,0) 35%, rgba(4,5,10,0.55) 75%, rgba(4,5,10,0.85) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Centered content — pointer-events:none so star repulsion reaches the canvas */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '24px',
          gap: '20px',
          pointerEvents: 'none',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.webp"
          alt="MBFX Global"
          style={{
            height: 'clamp(40px, 6vw, 60px)',
            width: 'auto',
            objectFit: 'contain',
            filter: 'drop-shadow(0 8px 28px rgba(120,140,180,0.35))',
          }}
        />

        <h1
          style={{
            margin: 0,
            fontSize: 'clamp(2.2rem, 7vw, 4.6rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            lineHeight: 1.05,
            background:
              'linear-gradient(180deg, #ffffff 0%, #c7d2fe 55%, #8aa0ff 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: 'transparent',
          }}
        >
          Coming Soon
        </h1>

        <div
          style={{
            width: 'clamp(80px, 16vw, 160px)',
            height: '2px',
            background:
              'linear-gradient(90deg, rgba(138,160,255,0) 0%, rgba(138,160,255,0.9) 50%, rgba(138,160,255,0) 100%)',
          }}
        />

        <p
          style={{
            margin: 0,
            maxWidth: '560px',
            fontSize: 'clamp(0.95rem, 2.4vw, 1.2rem)',
            lineHeight: 1.6,
            color: 'rgba(226,232,240,0.82)',
          }}
        >
          Something powerful is on its way. We&apos;re putting the finishing
          touches on a next-generation trading experience.
        </p>

        <footer
          style={{
            position: 'absolute',
            bottom: 'clamp(18px, 4vh, 32px)',
            left: 0,
            right: 0,
            fontSize: '0.8rem',
            letterSpacing: '0.04em',
            color: 'rgba(148,163,184,0.7)',
          }}
        >
          © {new Date().getFullYear()} MBFX Global. All rights reserved.
        </footer>
      </div>
    </main>
  )
}
