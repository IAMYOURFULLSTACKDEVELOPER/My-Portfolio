'use client'
import { useState, useRef, FormEvent } from 'react'
import { PERSONAL } from '@/lib/data'

type FormState = 'idle' | 'sending' | 'success' | 'error'

export default function Contact() {
  const [formState, setFormState] = useState<FormState>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (formState === 'sending') return

    const form = formRef.current
    if (!form) return

    const name = (form.elements.namedItem('user_name') as HTMLInputElement).value.trim()
    const email = (form.elements.namedItem('user_email') as HTMLInputElement).value.trim()
    const subject = (form.elements.namedItem('subject') as HTMLInputElement).value.trim()
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value.trim()

    if (!name || !email || !subject || !message) {
      setErrorMsg('Please fill in all fields.')
      return
    }

    setFormState('sending')
    setErrorMsg('')

    try {
      // Dynamically import emailjs to avoid SSR issues
      const emailjs = await import('@emailjs/browser')

      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        form,
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY! }
      )

      setFormState('success')
      form.reset()
      setTimeout(() => setFormState('idle'), 5000)
    } catch (err) {
      console.error('EmailJS error:', err)
      setFormState('error')
      setErrorMsg('Something went wrong. Please try emailing me directly.')
      setTimeout(() => setFormState('idle'), 5000)
    }
  }

  const socials = [
    { label: 'GH', href: PERSONAL.social.github, title: 'GitHub' },
    { label: 'in', href: PERSONAL.social.linkedin, title: 'LinkedIn' },
    { label: 'TT', href: PERSONAL.social.tiktok, title: 'TikTok' },
    { label: 'IG', href: PERSONAL.social.instagram, title: 'Instagram' },
  ]

  return (
    <section id="contact" style={{ padding: '6rem 2rem', borderTop: '1px solid var(--border2)', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        005 — Contact
        <span style={{ display: 'block', width: '40px', height: '1px', background: 'var(--gold)', opacity: 0.4 }} />
      </div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, lineHeight: 1.15, marginBottom: '1.5rem' }}>
        Let&apos;s Build<br />Something Great
      </h2>
      <div style={{ width: '60px', height: '3px', background: 'linear-gradient(90deg, var(--gold), transparent)', marginBottom: '3rem', borderRadius: '2px' }} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '4rem', alignItems: 'start' }} className="contact-grid">

        {/* Left — info */}
        <div>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', marginBottom: '1rem' }}>Get In Touch</h3>
          <p style={{ color: 'var(--text2)', fontSize: '0.9rem', marginBottom: '2rem', lineHeight: 1.85 }}>
            Have a project in mind? Looking for a collaborator or just want to say hello? My inbox is always open — I respond within 24 hours.
          </p>

          {[
            { icon: '✉', text: PERSONAL.email },
            { icon: '📍', text: PERSONAL.location },
            { icon: '⏱', text: 'Response within 24 hours' },
          ].map(item => (
            <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.9rem', fontSize: '0.88rem', color: 'var(--text2)' }}>
              <span style={{ fontSize: '1rem', width: '20px', textAlign: 'center', flexShrink: 0 }}>{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}

          {/* Socials */}
          <div style={{ display: 'flex', gap: '0.7rem', marginTop: '2rem', flexWrap: 'wrap' }}>
            {socials.map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                title={s.title}
                style={{
                  width: '42px', height: '42px',
                  borderRadius: '8px',
                  border: '1px solid var(--border2)',
                  background: 'var(--surface)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.72rem', fontWeight: 700,
                  fontFamily: "'JetBrains Mono', monospace",
                  color: 'var(--text2)',
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = 'var(--gold)'
                  el.style.color = 'var(--gold)'
                  el.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = 'var(--border2)'
                  el.style.color = 'var(--text2)'
                  el.style.transform = 'translateY(0)'
                }}
              >
                {s.label}
              </a>
            ))}
          </div>

          {/* WhatsApp CTA */}
          <a
            href={`https://wa.me/${PERSONAL.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              marginTop: '1.75rem',
              background: 'rgba(37,211,102,0.1)',
              border: '1px solid rgba(37,211,102,0.25)',
              color: '#25D366', borderRadius: '8px',
              padding: '11px 20px', fontSize: '0.83rem', fontWeight: 600,
              fontFamily: "'DM Sans', sans-serif",
              textDecoration: 'none', transition: 'all 0.2s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(37,211,102,0.18)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(37,211,102,0.1)' }}
          >
            💬 Chat on WhatsApp
          </a>
        </div>

        {/* Right — form */}
        <form ref={formRef} onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="form-row">
            <FormField label="Name" name="user_name" type="text" placeholder="Your name" />
            <FormField label="Email" name="user_email" type="email" placeholder="you@email.com" />
          </div>
          <FormField label="Subject" name="subject" type="text" placeholder="What's this about?" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text3)' }}>
              Message
            </label>
            <textarea
              name="message"
              placeholder="Tell me about your project..."
              rows={5}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border2)',
                borderRadius: '6px', padding: '12px 14px',
                color: 'var(--text)', fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.9rem', outline: 'none',
                resize: 'vertical', minHeight: '130px',
                transition: 'border-color 0.2s',
              }}
              onFocus={e => (e.currentTarget.style.borderColor = 'var(--gold)')}
              onBlur={e => (e.currentTarget.style.borderColor = 'var(--border2)')}
            />
          </div>

          {/* Status messages */}
          {errorMsg && (
            <div style={{ fontSize: '0.82rem', color: '#E8694A', padding: '10px 14px', background: 'rgba(232,105,74,0.1)', borderRadius: '6px', border: '1px solid rgba(232,105,74,0.2)' }}>
              {errorMsg}
            </div>
          )}
          {formState === 'success' && (
            <div style={{ fontSize: '0.82rem', color: 'var(--teal)', padding: '10px 14px', background: 'rgba(62,207,178,0.1)', borderRadius: '6px', border: '1px solid rgba(62,207,178,0.2)' }}>
              ✓ Message sent! I&apos;ll be in touch soon.
            </div>
          )}

          <button
            type="submit"
            disabled={formState === 'sending'}
            style={{
              background: formState === 'sending' ? 'var(--gold-dim)' : 'var(--gold)',
              color: 'var(--dark)', border: 'none',
              padding: '14px 32px', borderRadius: '4px',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.85rem', fontWeight: 700,
              letterSpacing: '0.08em', textTransform: 'uppercase',
              cursor: formState === 'sending' ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s', alignSelf: 'flex-start',
            }}
            onMouseEnter={e => { if (formState !== 'sending') (e.currentTarget as HTMLElement).style.background = 'var(--gold-light)' }}
            onMouseLeave={e => { if (formState !== 'sending') (e.currentTarget as HTMLElement).style.background = 'var(--gold)' }}
          >
            {formState === 'sending' ? 'Sending...' : 'Send Message →'}
          </button>
        </form>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function FormField({ label, name, type, placeholder }: { label: string; name: string; type: string; placeholder: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text3)' }}>
        {label}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border2)',
          borderRadius: '6px', padding: '12px 14px',
          color: 'var(--text)', fontFamily: "'DM Sans', sans-serif",
          fontSize: '0.9rem', outline: 'none',
          transition: 'border-color 0.2s',
        }}
        onFocus={e => (e.currentTarget.style.borderColor = 'var(--gold)')}
        onBlur={e => (e.currentTarget.style.borderColor = 'var(--border2)')}
      />
    </div>
  )
}
