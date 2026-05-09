'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { PERSONAL } from '@/lib/data'

export default function Hero() {
  const [displayed, setDisplayed] = useState('')
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const phrase = PERSONAL.taglines[phraseIdx]
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplayed(phrase.substring(0, charIdx + 1))
        setCharIdx(c => c + 1)
        if (charIdx + 1 === phrase.length) {
          setTimeout(() => setDeleting(true), 1800)
        }
      } else {
        setDisplayed(phrase.substring(0, charIdx - 1))
        setCharIdx(c => c - 1)
        if (charIdx - 1 === 0) {
          setDeleting(false)
          setPhraseIdx(i => (i + 1) % PERSONAL.taglines.length)
        }
      }
    }, deleting ? 45 : 80)
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, phraseIdx])

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex', alignItems: 'center',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Background effects */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        background: `
          radial-gradient(ellipse 80% 60% at 70% 40%, rgba(212,168,71,0.07) 0%, transparent 60%),
          radial-gradient(ellipse 50% 50% at 20% 80%, rgba(62,207,178,0.04) 0%, transparent 50%),
          #0A0A0B
        `,
      }} />
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(212,168,71,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(212,168,71,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
        maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 1,
        maxWidth: '1100px', margin: '0 auto',
        padding: '100px 2rem 4rem',
        width: '100%',
        display: 'grid',
        gridTemplateColumns: '1fr auto',
        gap: '4rem',
        alignItems: 'center',
      }} className="hero-grid">

        {/* Text */}
        <div>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.75rem', letterSpacing: '0.25em',
            textTransform: 'uppercase', color: 'var(--gold)',
            marginBottom: '1.25rem',
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            animation: 'fadeUp 0.6s ease both',
          }}>
            <span style={{ display: 'inline-block', width: '24px', height: '1px', background: 'var(--gold)' }} />
            Available for Freelance
          </div>

          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 'clamp(3rem, 7vw, 4.5rem)', // Slightly reduced size to fit longer name
            fontWeight: 900, lineHeight: 1.0,
            marginBottom: '0.5rem',
            animation: 'fadeUp 0.6s ease 0.1s both',
          }}>
            <span style={{ display: 'block' }}>Samuel</span>
            <span style={{ display: 'block', color: 'var(--gold)' }}>Mansfield Ansumana.</span>
          </h1>

          <p style={{
            fontSize: '1.05rem', color: 'var(--text2)',
            marginBottom: '1.5rem', minHeight: '1.8em',
            fontWeight: 300, letterSpacing: '0.03em',
            animation: 'fadeUp 0.6s ease 0.2s both',
          }}>
            {displayed}
            <span style={{
              display: 'inline-block', width: '2px', height: '1em',
              background: 'var(--gold)', marginLeft: '2px',
              verticalAlign: 'text-bottom',
              animation: 'blink 1s infinite',
            }} />
          </p>

          <p style={{
            fontSize: '1.05rem', color: 'var(--text2)',
            maxWidth: '520px', lineHeight: 1.85,
            marginBottom: '2.5rem',
            animation: 'fadeUp 0.6s ease 0.3s both',
          }}>
            I craft elegant digital experiences at the intersection of code and design.
            Based in Freetown, Sierra Leone — building products that matter,
            one pixel and one packet at a time.
          </p>

          <div style={{
            display: 'flex', gap: '1rem', flexWrap: 'wrap',
            animation: 'fadeUp 0.6s ease 0.4s both',
          }}>
            <button onClick={() => scrollTo('projects')} className="btn-primary">View My Work</button>
            <button onClick={() => scrollTo('contact')} className="btn-outline">Get In Touch</button>
            <a href={PERSONAL.cvUrl} download className="btn-outline" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              ⬇ Download CV
            </a>
          </div>
        </div>

        {/* Avatar with real photo */}
        <div style={{ position: 'relative', width: '300px', height: '300px', flexShrink: 0 }} className="hero-avatar">
          <div style={{
            width: '300px', height: '300px',
            borderRadius: '16px',
            border: '1px solid var(--border)',
            overflow: 'hidden',
            position: 'relative',
            animation: 'fadeUp 0.8s ease 0.3s both',
          }}>
            <Image
              src="/samuel.jpg"
              alt="Samuel Mansfield Ansumana-(SMA) — Full Stack Developer & UI/UX Designer"
              fill
              style={{ objectFit: 'cover', objectPosition: 'center' }}
              priority
              sizes="(max-width: 768px) 0px, 300px"
            />
            {/* Subtle overlay gradient at bottom */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, height: '80px',
              background: 'linear-gradient(to top, rgba(10,10,11,0.6), transparent)',
            }} />
          </div>

          {/* Decorative rings */}
          <div style={{
            position: 'absolute', top: '-14px', right: '-14px',
            width: '90px', height: '90px',
            borderRadius: '50%', border: '1px solid var(--gold)',
            opacity: 0.2, animation: 'fadeUp 0.8s ease 0.5s both',
          }} />
          <div style={{
            position: 'absolute', bottom: '-20px', left: '-20px',
            width: '120px', height: '120px',
            borderRadius: '50%', border: '1px solid var(--teal)',
            opacity: 0.15, animation: 'fadeUp 0.8s ease 0.6s both',
          }} />

          {/* Status badge */}
          <div style={{
            position: 'absolute', bottom: '28px', left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex', alignItems: 'center', gap: '8px',
            background: 'rgba(10,10,11,0.85)',
            border: '1px solid var(--border)',
            backdropFilter: 'blur(8px)',
            borderRadius: '20px', padding: '6px 16px',
            fontSize: '0.72rem', whiteSpace: 'nowrap',
            animation: 'fadeUp 0.8s ease 0.7s both',
          }}>
            <span style={{
              width: '7px', height: '7px', borderRadius: '50%',
              background: 'var(--teal)',
              animation: 'pulseDot 2s infinite',
              display: 'inline-block',
            }} />
            Open to opportunities
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '2rem', left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        animation: 'float 2.5s ease-in-out infinite',
        zIndex: 1,
      }}>
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.62rem', letterSpacing: '0.18em',
          textTransform: 'uppercase', color: 'var(--text3)',
        }}>scroll</span>
        <div style={{
          width: '1px', height: '40px',
          background: 'linear-gradient(to bottom, transparent, var(--gold))',
        }} />
      </div>

      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes pulseDot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(1.3)} }
        @keyframes float { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(-6px)} }
        .btn-primary {
          background: var(--gold); color: var(--dark);
          border: none; padding: 14px 30px;
          border-radius: 4px; font-family: 'DM Sans', sans-serif;
          font-size: 0.83rem; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase;
          cursor: pointer; transition: all 0.2s;
        }
        .btn-primary:hover { background: var(--gold-light); transform: translateY(-2px); }
        .btn-outline {
          background: transparent; color: var(--text);
          border: 1px solid rgba(255,255,255,0.2);
          padding: 14px 30px; border-radius: 4px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.83rem; font-weight: 500;
          letter-spacing: 0.08em; text-transform: uppercase;
          cursor: pointer; transition: all 0.2s;
        }
        .btn-outline:hover { border-color: var(--gold); color: var(--gold); }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-avatar { display: none !important; }
        }
      `}</style>
    </section>
  )
}
