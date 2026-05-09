import { PERSONAL } from '@/lib/data'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{
      borderTop: '1px solid var(--border2)',
      padding: '2.5rem 2rem',
      maxWidth: '1100px',
      margin: '0 auto',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '1rem',
    }}>
      <div style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '0.75rem',
        letterSpacing: '0.05em',
        color: 'var(--text3)',
      }}>
        © {year} <span style={{ color: 'var(--gold)' }}>{PERSONAL.name}</span> — Designed &amp; Built with intention.
      </div>
      <div style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '0.72rem',
        color: 'var(--text3)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
      }}>
        <span style={{
          display: 'inline-block', width: '6px', height: '6px',
          borderRadius: '50%', background: 'var(--teal)',
          animation: 'pulseDot 2s infinite',
        }} />
        Freetown, SL.
      </div>
      <style>{`
        @keyframes pulseDot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(1.3)} }
      `}</style>
    </footer>
  )
}
