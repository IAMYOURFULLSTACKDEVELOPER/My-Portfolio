'use client'
import { useState, useEffect } from 'react'
import { PERSONAL } from '@/lib/data'

const links = ['About', 'Projects', 'Services', 'Achievements', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <nav
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          background: scrolled ? 'rgba(10,10,11,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(212,168,71,0.12)' : '1px solid transparent',
          padding: '0 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: '64px',
          transition: 'all 0.4s ease',
        }}
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: '1.4rem', fontWeight: 900,
            color: 'var(--gold)', background: 'none', border: 'none',
            cursor: 'pointer', letterSpacing: '0.02em',
          }}
        >
          SMA.
        </button>

        {/* Desktop links */}
        <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none' }} className="nav-desktop">
          {links.map(link => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link)}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.72rem', letterSpacing: '0.12em',
                  textTransform: 'uppercase', color: 'var(--text2)',
                  background: 'none', border: 'none', cursor: 'pointer',
                  transition: 'color 0.2s',
                  padding: '4px 0',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text2)')}
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <button
            onClick={() => scrollTo('Contact')}
            style={{
              background: 'var(--gold)', color: 'var(--dark)',
              border: 'none', padding: '9px 22px',
              borderRadius: '4px', fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.78rem', fontWeight: 700,
              letterSpacing: '0.08em', textTransform: 'uppercase',
              cursor: 'pointer', transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--gold-light)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            Hire Me
          </button>

          {/* Mobile hamburger */}
          <button
            className="nav-hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'none', border: '1px solid rgba(255,255,255,0.15)',
              color: 'var(--text)', width: '36px', height: '36px',
              borderRadius: '6px', cursor: 'pointer', fontSize: '1rem',
              display: 'none',
            }}
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          style={{
            position: 'fixed', top: '64px', left: 0, right: 0,
            background: 'rgba(10,10,11,0.97)',
            backdropFilter: 'blur(16px)',
            borderBottom: '1px solid var(--border2)',
            zIndex: 99,
            padding: '1.5rem 2rem',
            display: 'flex', flexDirection: 'column', gap: '1.5rem',
          }}
        >
          {links.map(link => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              style={{
                background: 'none', border: 'none', color: 'var(--text)',
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.3rem', fontWeight: 700,
                cursor: 'pointer', textAlign: 'left',
                padding: '0.25rem 0',
              }}
            >
              {link}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: flex !important; align-items: center; justify-content: center; }
        }
      `}</style>
    </>
  )
}
