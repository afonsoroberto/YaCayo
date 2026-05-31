'use client'
import Link from 'next/link'
import { useState } from 'react'
import { Mail, Wa, Ig, ArrR } from '@/components/ui/Icons'

const VOLUMES = ['< 50', '50 – 200', '200 – 500', '500 – 1k', '> 1k']

const RUBROS = [
  'Ferretería', 'Farmacia', 'Bodegón / Licorería', 'Restaurante / Food',
  'Tienda de ropa', 'Supermercado', 'E-commerce', 'Clínica / Salud',
  'Educación', 'Otro',
]

export default function Contacto() {
  const [volume, setVolume] = useState<string>('50 – 200')
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSending(true)
    setError(false)
    const form = e.target as HTMLFormElement
    const data = new FormData(form)
    try {
      const res = await fetch('https://formspree.io/f/mjgzqvzo', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) setSent(true)
      else setError(true)
    } catch {
      setError(true)
    } finally {
      setSending(false)
    }
  }

  return (
    <main>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden" style={{ padding: 'clamp(48px,8vw,80px) 20px 40px', zIndex: 1 }}>
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute rounded-full" style={{ width: '400px', height: '400px', left: '-100px', top: '-100px', background: 'radial-gradient(circle,#F4B731,transparent 70%)', filter: 'blur(60px)', opacity: 0.40 }} />
          <div className="absolute rounded-full" style={{ width: '300px', height: '300px', right: '-60px', top: '60px', background: 'radial-gradient(circle,#E97A1F,transparent 70%)', filter: 'blur(60px)', opacity: 0.28 }} />
        </div>

        <div className="relative mx-auto" style={{ maxWidth: '1280px', zIndex: 2 }}>
          <div className="fade-up-1 inline-flex items-center gap-2 font-mono text-[11px] uppercase" style={{ letterSpacing: '0.08em', color: '#6A6357' }}>
            <Link href="/" style={{ color: '#6A6357', textDecoration: 'none' }}>Inicio</Link>
            <span style={{ color: '#9A9285' }}>/</span>
            <span>Contacto</span>
          </div>

          <h1 className="fade-up-2 font-medium mt-[18px] mb-0" style={{ fontSize: 'clamp(34px,5.6vw,84px)', letterSpacing: '-0.032em', lineHeight: 0.98 }}>
            Hecho para <span className="text-serif-italic">cómo paga</span>{' '}
            <span className="text-ember-grad font-semibold">tu empresa.</span>
          </h1>

          <p className="fade-up-3 mt-[20px] mb-0 leading-[1.6]" style={{ maxWidth: '54ch', fontSize: 'clamp(15px,1.15vw,17px)', color: '#2A241E' }}>
            Cuéntanos qué vendes y cuántos pagos validas al día. Te respondemos en{' '}
            <b>menos de 24 horas</b> con una propuesta personalizada para tu empresa.
          </p>
        </div>
      </section>

      {/* ── Contact grid — 1 col mobile, 2 col desktop ── */}
      <section style={{ padding: '0 20px clamp(60px,10vw,120px)' }}>
        <div
          className="mx-auto"
          style={{
            maxWidth: '1280px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 'clamp(32px,5vw,64px)',
            alignItems: 'start',
          }}
        >

          {/* Left: channels */}
          <div className="fade-up-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase mb-4" style={{ letterSpacing: '0.14em', color: '#6A6357' }}>
              <span className="inline-block" style={{ width: '24px', height: '1px', background: '#18140F' }} />
              Escríbenos directo
            </div>

            <h2 className="m-0 font-medium mb-2" style={{ fontSize: 'clamp(24px,3vw,40px)', letterSpacing: '-0.022em', lineHeight: 1.1 }}>
              Tres formas de llegar al <span className="text-serif-italic">equipo.</span>
            </h2>
            <p className="mt-4 mb-0 text-[15px] leading-[1.6]" style={{ color: '#2A241E' }}>
              Elige la que más te acomode. Todas llegan a las mismas personas, gente de carne y hueso, con horario venezolano.
            </p>

            <div className="flex flex-col gap-[10px] mt-6">
              {[
                { href: 'mailto:yacayove@gmail.com', icon: <Mail />, title: 'Correo directo', sub: 'yacayove@gmail.com' },
                { href: 'https://wa.me/34657268458', icon: <Wa />, title: 'WhatsApp comercial', sub: '+34 657 268 458' },
                { href: 'https://instagram.com/yacayove', icon: <Ig />, title: 'Instagram', sub: '@yacayove' },
              ].map(l => (
                <a
                  key={l.href}
                  href={l.href}
                  target={l.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-[14px] no-underline rounded-[16px]"
                  style={{ padding: '14px 16px', background: '#FBF7EE', border: '1px solid rgba(24,20,15,0.09)', color: '#18140F', transition: 'background 150ms' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#fff'}
                  onMouseLeave={e => e.currentTarget.style.background = '#FBF7EE'}
                >
                  <div className="flex items-center justify-center flex-none rounded-[10px]" style={{ width: '40px', height: '40px', background: '#ECE5D6', color: '#D9402A' }}>
                    {l.icon}
                  </div>
                  <div className="flex flex-col flex-1" style={{ lineHeight: 1.3 }}>
                    <b className="text-[13.5px] font-medium">{l.title}</b>
                    <span className="font-mono text-[11.5px] mt-[2px]" style={{ color: '#6A6357' }}>{l.sub}</span>
                  </div>
                  <span style={{ color: '#9A9285' }}>↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div
            className="fade-up-5 relative overflow-hidden rounded-[22px]"
            style={{ padding: 'clamp(20px,4vw,32px)', background: '#FBF7EE', border: '1px solid rgba(24,20,15,0.09)', boxShadow: 'var(--shadow)' }}
          >
            <div className="absolute rounded-full pointer-events-none" style={{ right: '-80px', top: '-80px', width: '240px', height: '240px', background: 'linear-gradient(135deg,rgba(217,64,42,0.12),rgba(244,183,49,0.10))', filter: 'blur(20px)' }} />

            {sent ? (
              <div className="flex flex-col items-center justify-center py-16 gap-4 relative">
                <div className="flex items-center justify-center text-white rounded-full" style={{ width: '52px', height: '52px', background: 'linear-gradient(135deg,#D9402A,#E97A1F)', fontSize: '22px', boxShadow: '0 8px 24px -8px rgba(217,64,42,0.55)' }}>✓</div>
                <div className="text-center">
                  <div style={{ fontSize: '20px', fontWeight: 600 }}>¡YaCayó!</div>
                  <div className="text-[14px] mt-1" style={{ color: '#6A6357' }}>Te respondemos en menos de 24 horas.</div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-[12px] relative">

                {/* Header */}
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <b style={{ fontSize: '15px', fontWeight: 600 }}>Solicitar demo</b>
                  <span className="inline-flex items-center gap-[7px] font-mono text-[10.5px]" style={{ color: '#4F9D6B', background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(24,20,15,0.09)', padding: '4px 9px', borderRadius: '999px' }}>
                    <span className="rounded-full" style={{ width: '6px', height: '6px', background: '#4F9D6B', display: 'inline-block' }} />
                    Respondemos &lt; 24 h
                  </span>
                </div>

                {/* Nombre + Empresa — 2 cols on wide, 1 col on narrow */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '10px' }}>
                  <Field label="Nombre" name="nombre" type="text" placeholder="Tu nombre" required />
                  <Field label="Empresa" name="empresa" type="text" placeholder="Tu empresa" required />
                </div>

                {/* Correo + Teléfono */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '10px' }}>
                  <Field label="Correo" name="correo" type="email" placeholder="tu@empresa.com" required />
                  <Field label="Teléfono" name="telefono" type="tel" placeholder="+58 412 000 0000" />
                </div>

                {/* Rubro */}
                <div className="flex flex-col gap-[5px]">
                  <label className="font-mono text-[10.5px] uppercase" style={{ letterSpacing: '0.06em', color: '#6A6357' }}>Rubro</label>
                  <div className="relative">
                    <select
                      name="rubro"
                      className="w-full text-[14px] rounded-[10px] outline-none appearance-none cursor-pointer"
                      style={{ padding: '11px 36px 11px 13px', border: '1px solid rgba(24,20,15,0.09)', background: '#fff', color: '#18140F', fontFamily: 'var(--font-geist)' }}
                      onFocus={e => { e.target.style.borderColor = 'rgba(217,64,42,0.40)'; e.target.style.boxShadow = '0 0 0 4px rgba(217,64,42,0.10)' }}
                      onBlur={e => { e.target.style.borderColor = 'rgba(24,20,15,0.09)'; e.target.style.boxShadow = 'none' }}
                    >
                      {RUBROS.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                    <svg className="absolute pointer-events-none" style={{ right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#6A6357' }} width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>

                {/* Volumen */}
                <input type="hidden" name="volumen" value={volume} />
                <div className="flex flex-col gap-[5px]">
                  <label className="font-mono text-[10.5px] uppercase" style={{ letterSpacing: '0.06em', color: '#6A6357' }}>Volumen de pagos al día</label>
                  <div className="flex flex-wrap gap-[6px] mt-[2px]">
                    {VOLUMES.map(v => (
                      <button key={v} type="button" onClick={() => setVolume(v)}
                        className="font-mono text-[11px] rounded-lg transition-all"
                        style={{ padding: '6px 10px', border: '1px solid rgba(24,20,15,0.09)', background: volume === v ? '#18140F' : '#fff', color: volume === v ? '#F4EEDF' : '#18140F', cursor: 'pointer' }}
                      >{v}</button>
                    ))}
                  </div>
                </div>

                {/* Textarea */}
                <div className="flex flex-col gap-[5px]">
                  <label className="font-mono text-[10.5px] uppercase" style={{ letterSpacing: '0.06em', color: '#6A6357' }}>Cuéntanos un poco más</label>
                  <textarea name="mensaje" rows={3}
                    placeholder="¿Qué problema quieres resolver primero? ¿Qué herramientas usas hoy?"
                    className="text-[14px] rounded-[10px] outline-none resize-y"
                    style={{ padding: '11px 13px', border: '1px solid rgba(24,20,15,0.09)', background: '#fff', color: '#18140F', lineHeight: 1.5, fontFamily: 'var(--font-geist)', minHeight: '88px', transition: 'border-color 150ms, box-shadow 150ms' }}
                    onFocus={e => { e.target.style.borderColor = 'rgba(217,64,42,0.40)'; e.target.style.boxShadow = '0 0 0 4px rgba(217,64,42,0.10)' }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(24,20,15,0.09)'; e.target.style.boxShadow = 'none' }}
                  />
                </div>

                {error && (
                  <p className="m-0 text-[12.5px]" style={{ color: '#D9402A' }}>
                    Algo falló. Intenta de nuevo o escríbenos a yacayove@gmail.com.
                  </p>
                )}

                {/* Submit — stacks on very narrow */}
                <div className="flex flex-wrap items-center gap-3 mt-1">
                  <p className="m-0 flex-1 text-[11.5px] leading-[1.5]" style={{ color: '#6A6357', minWidth: '160px' }}>
                    ✉ Tus datos llegan directo a <b style={{ color: '#18140F' }}>yacayove@gmail.com</b>.<br />
                    Sin formularios externos, sin newsletters molestos.
                  </p>
                  <button type="submit" disabled={sending}
                    className="bg-ember inline-flex items-center gap-[10px] text-white text-[14px] font-medium flex-none"
                    style={{ height: '48px', padding: '0 22px', borderRadius: '12px', border: 'none', cursor: sending ? 'not-allowed' : 'pointer', opacity: sending ? 0.7 : 1, boxShadow: '0 1px 0 rgba(255,255,255,0.25) inset, 0 10px 22px -8px rgba(217,64,42,0.55)', transition: 'opacity 150ms' }}
                  >
                    {sending ? 'Enviando…' : <>Enviar <ArrR /></>}
                  </button>
                </div>

              </form>
            )}
          </div>
        </div>
      </section>

    </main>
  )
}

function Field({ label, name, type, placeholder, required }: {
  label: string; name: string; type: string; placeholder: string; required?: boolean
}) {
  return (
    <div className="flex flex-col gap-[5px]">
      <label className="font-mono text-[10.5px] uppercase" style={{ letterSpacing: '0.06em', color: '#6A6357' }}>{label}</label>
      <input type={type} name={name} placeholder={placeholder} required={required}
        className="text-[14px] rounded-[10px] outline-none"
        style={{ padding: '11px 13px', border: '1px solid rgba(24,20,15,0.09)', background: '#fff', color: '#18140F', fontFamily: 'var(--font-geist)', transition: 'border-color 150ms, box-shadow 150ms' }}
        onFocus={e => { e.target.style.borderColor = 'rgba(217,64,42,0.40)'; e.target.style.boxShadow = '0 0 0 4px rgba(217,64,42,0.10)' }}
        onBlur={e => { e.target.style.borderColor = 'rgba(24,20,15,0.09)'; e.target.style.boxShadow = 'none' }}
      />
    </div>
  )
}