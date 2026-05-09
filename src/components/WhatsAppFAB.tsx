'use client'
import { PERSONAL } from '@/lib/data'

export default function WhatsAppFAB() {
  return (
    <a
      href={`https://wa.me/${PERSONAL.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      title="Chat on WhatsApp"
      aria-label="Chat on WhatsApp"
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        width: '52px',
        height: '52px',
        borderRadius: '50%',
        background: '#25D366',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.5rem',
        zIndex: 90,
        boxShadow: '0 4px 24px rgba(37,211,102,0.4)',
        transition: 'transform 0.2s, box-shadow 0.2s',
        textDecoration: 'none',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement
        el.style.transform = 'scale(1.12)'
        el.style.boxShadow = '0 6px 30px rgba(37,211,102,0.55)'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement
        el.style.transform = 'scale(1)'
        el.style.boxShadow = '0 4px 24px rgba(37,211,102,0.4)'
      }}
    >
      💬
    </a>
  )
}
