'use client'
import Link from 'next/link'
import { ArrR, ArrTr } from '@/components/ui/Icons'
import { useReveal } from '@/hooks/useReveal'

function RevealDiv({ children, style, className }: {
  children: React.ReactNode
  style?: React.CSSProperties
  className?: string
}) {
  const ref = useReveal()
  return (
    <div ref={ref} className={`reveal${className ? ' ' + className : ''}`} style={style}>
      {children}
    </div>
  )
}

const STEPS = [
  {
    idx: '01',
    title: 'El cliente paga',
    desc: 'Hace su Pago Móvil desde su banco y comparte la referencia con tu cajero. Como siempre.',
    mini: (
      <div className="flex items-center gap-2 font-mono text-[11px]" style={{ color: '#6A6357' }}>
        <span className="rounded-full flex-none" style={{ width: '6px', height: '6px', background: '#4F9D6B', display: 'inline-block' }} />
        ref · 013482910374
      </div>
    ),
    accent: false,
  },
  {
    idx: '02',
    title: 'Tu equipo registra el pago',
    desc: 'El cajero coloca la referencia, monto y banco. Sin procesos raros.',
    mini: (
      <div className="flex items-center gap-2 font-mono text-[11px]" style={{ color: '#6A6357' }}>
        <span className="flex-none flex items-center justify-center font-mono font-semibold text-white" style={{ width: '22px', height: '22px', borderRadius: '6px', background: 'linear-gradient(135deg,#D9402A,#E97A1F)', fontSize: '9px', lineHeight: 1 }}>YC</span>
        Banco detectado
      </div>
    ),
    accent: true,
  },
  {
    idx: '03',
    title: 'YaCayó valida',
    desc: 'Cruzamos los datos y confirmamos si el pago cayó correctamente.',
    mini: (
      <div className="flex items-center gap-2 font-mono text-[11px]" style={{ color: '#6A6357' }}>
        <span className="rounded-full flex-none" style={{ width: '6px', height: '6px', background: '#4F9D6B', display: 'inline-block' }} />
        Coincidencia · 2.4 s
      </div>
    ),
    accent: false,
  },
  {
    idx: '04',
    title: 'Cierras caja tranquilo',
    desc: 'Al final del día tienes tus pagos organizados, validados y listos para conciliar.',
    mini: (
      <div className="flex items-center gap-2 font-mono text-[11px]" style={{ color: '#6A6357' }}>
        <span style={{ color: '#4F9D6B' }}>✓</span>
        Día cerrado · 17:00
      </div>
    ),
    accent: false,
  },
]

const PROMISES = [
  { label: 'Setup',     value: 'A la',   highlight: 'medida' },
  { label: 'Respuesta', value: '< 24',   highlight: 'horas'  },
  { label: 'Soporte',   value: 'Humano', highlight: 'VE'     },
]

export default function ComoFunciona() {
  return (
    <main>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden" style={{ padding: 'clamp(48px,8vw,80px) 20px 40px', zIndex: 1 }}>
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute rounded-full" style={{ width: '520px', height: '520px', left: '-120px', top: '-120px', background: 'radial-gradient(circle,#F4B731,transparent 70%)', filter: 'blur(60px)', opacity: 0.45 }} />
          <div className="absolute rounded-full" style={{ width: '400px', height: '400px', right: '-80px', top: '40px', background: 'radial-gradient(circle,#E97A1F,transparent 70%)', filter: 'blur(60px)', opacity: 0.28 }} />
        </div>

        <div className="relative mx-auto" style={{ maxWidth: '1280px', zIndex: 2 }}>
          <div className="fade-up-1 inline-flex items-center gap-2 font-mono text-[11px] uppercase" style={{ letterSpacing: '0.08em', color: '#6A6357' }}>
            <Link href="/" style={{ color: '#6A6357', textDecoration: 'none' }}>Inicio</Link>
            <span style={{ color: '#9A9285' }}>/</span>
            <span>Cómo funciona</span>
          </div>

          <h1 className="fade-up-2 font-medium mt-[18px] mb-0" style={{ fontSize: 'clamp(34px,5.6vw,84px)', letterSpacing: '-0.032em', lineHeight: 0.98 }}>
            Así funciona <span className="text-ember-grad font-semibold">YaCayó</span>{' '}
            <span className="text-serif-italic">en tu empresa</span>
          </h1>

          <p className="fade-up-3 mt-[22px] mb-0 leading-[1.55]" style={{ maxWidth: '54ch', fontSize: 'clamp(15px,1.15vw,17px)', color: '#2A241E' }}>
            De referencia recibida a caja cuadrada, en cuatro pasos. Tu equipo solo hace uno; el resto pasa solo, en segundos.
          </p>
        </div>
      </section>

      {/* ── Steps — flex row desktop, 2x2 grid mobile ── */}
      <section style={{ padding: '40px 20px 0' }}>
        <div className="mx-auto" style={{ maxWidth: '1280px' }}>

          {/* Desktop: flex row with arrows */}
          <div className="hidden nav:flex items-stretch" style={{ gap: '0' }}>
            {STEPS.map((s, i) => (
              <div key={s.idx} className="flex items-center flex-1">
                <div className="relative rounded-[22px] flex flex-col flex-1"
                  style={{ padding: '24px 22px', background: '#FBF7EE', border: '1px solid rgba(24,20,15,0.09)', animation: `fade-up 0.65s ${0.1 + i * 0.08}s cubic-bezier(0.2,0.8,0.2,1) both`, height: '100%' }}>
                  <div className="flex items-center justify-center font-mono text-[12px] font-semibold flex-none"
                    style={{ width: '38px', height: '38px', borderRadius: '50%', marginBottom: '14px', background: s.accent ? 'linear-gradient(135deg,#D9402A,#E97A1F)' : '#fff', border: s.accent ? 'none' : '1px solid rgba(24,20,15,0.09)', color: s.accent ? '#fff' : '#18140F' }}>
                    {s.idx}
                  </div>
                  <h3 className="m-0 mb-2 font-semibold flex-none" style={{ fontSize: '18px', letterSpacing: '-0.005em' }}>{s.title}</h3>
                  <p className="m-0 text-[13.5px] leading-[1.55] flex-1" style={{ color: '#6A6357' }}>{s.desc}</p>
                  <div className="flex items-center rounded-xl flex-none" style={{ height: '52px', background: '#ECE5D6', border: '1px solid rgba(24,20,15,0.05)', padding: '0 14px', marginTop: '16px' }}>
                    {s.mini}
                  </div>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="flex items-center justify-center flex-none" style={{ width: '44px', animation: `fade-up 0.65s ${0.15 + i * 0.08}s cubic-bezier(0.2,0.8,0.2,1) both` }}>
                    <div className="flex items-center justify-center" style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#FBF7EE', border: '1px solid rgba(24,20,15,0.09)', color: '#6A6357', boxShadow: '0 2px 8px rgba(24,20,15,0.06)', flexShrink: 0 }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile: 2x2 grid with down arrows */}
          <div className="nav:hidden grid grid-cols-2 gap-3">
            {STEPS.map((s, i) => (
              <div key={s.idx} className="relative rounded-[20px] flex flex-col"
                style={{ padding: '18px 16px', background: '#FBF7EE', border: '1px solid rgba(24,20,15,0.09)', animation: `fade-up 0.65s ${0.1 + i * 0.08}s cubic-bezier(0.2,0.8,0.2,1) both` }}>
                <div className="flex items-center justify-center font-mono text-[11px] font-semibold flex-none"
                  style={{ width: '32px', height: '32px', borderRadius: '50%', marginBottom: '10px', background: s.accent ? 'linear-gradient(135deg,#D9402A,#E97A1F)' : '#fff', border: s.accent ? 'none' : '1px solid rgba(24,20,15,0.09)', color: s.accent ? '#fff' : '#18140F' }}>
                  {s.idx}
                </div>
                <h3 className="m-0 mb-1 font-semibold" style={{ fontSize: '15px', letterSpacing: '-0.005em' }}>{s.title}</h3>
                <p className="m-0 text-[12.5px] leading-[1.5] flex-1" style={{ color: '#6A6357' }}>{s.desc}</p>
                <div className="flex items-center rounded-xl flex-none" style={{ height: '44px', background: '#ECE5D6', border: '1px solid rgba(24,20,15,0.05)', padding: '0 12px', marginTop: '12px', fontSize: '10px' }}>
                  {s.mini}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Promises banner ── */}
      <section style={{ padding: '60px 20px 0' }}>
        <div className="mx-auto" style={{ maxWidth: '1280px' }}>
          <RevealDiv>
            <div
              className="relative rounded-[22px] overflow-hidden"
              style={{
                padding: 'clamp(24px,4vw,40px) clamp(20px,5vw,56px)',
                background: 'linear-gradient(160deg,#1C1814,#15120F)',
                color: '#F4EEDF',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
                gap: 'clamp(16px,3vw,32px)',
                alignItems: 'center',
              }}
            >
              <div className="absolute rounded-full pointer-events-none" style={{ right: '-80px', top: '-80px', width: '340px', height: '340px', background: 'radial-gradient(circle,rgba(244,183,49,0.28),transparent 60%)', filter: 'blur(30px)' }} />
              <div className="relative">
                <div style={{ fontSize: 'clamp(16px,1.8vw,24px)', fontWeight: 500, letterSpacing: '-0.018em', lineHeight: 1.15 }}>
                  Lo que sí <span className="text-serif-italic">prometemos.</span>
                </div>
              </div>
              {PROMISES.map(p => (
                <div key={p.label} className="relative">
                  <div className="font-mono text-[10px] uppercase mb-1" style={{ letterSpacing: '0.10em', color: '#B6AE9F' }}>{p.label}</div>
                  <div style={{ fontSize: 'clamp(18px,2vw,30px)', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1, fontFamily: 'var(--font-geist-mono)' }}>
                    {p.value}{' '}<span className="text-ember-grad">{p.highlight}</span>
                  </div>
                </div>
              ))}
            </div>
          </RevealDiv>
        </div>
      </section>

      {/* ── FAQ cards — 2 col desktop, 1 col mobile ── */}
      <section style={{ padding: '60px 20px 0' }}>
        <div className="mx-auto" style={{ maxWidth: '1280px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '16px' }}>

          <RevealDiv>
            <div className="rounded-[22px] h-full" style={{ padding: 'clamp(20px,3vw,32px)', background: '#FBF7EE', border: '1px solid rgba(24,20,15,0.09)' }}>
              <div className="font-mono text-[10.5px] uppercase mb-3" style={{ letterSpacing: '0.10em', color: '#6A6357' }}>¿Cuánto tarda activar YaCayó en mi negocio?</div>
              <p className="m-0 leading-[1.6]" style={{ fontSize: '16px', color: '#2A241E' }}>
                Entre <b>24 y 48 horas</b> después de conocer tus bancos, volumen de pagos y flujo de trabajo.
              </p>
            </div>
          </RevealDiv>

          <RevealDiv>
            <div className="rounded-[22px] h-full" style={{ padding: 'clamp(20px,3vw,32px)', background: '#FBF7EE', border: '1px solid rgba(24,20,15,0.09)' }}>
              <div className="font-mono text-[10.5px] uppercase mb-3" style={{ letterSpacing: '0.10em', color: '#6A6357' }}>¿Con qué bancos funciona?</div>
              <p className="m-0 leading-[1.6]" style={{ fontSize: '16px', color: '#2A241E' }}>
                Trabajamos con los principales bancos del país. Si tu banco no está integrado, lo revisamos contigo y lo sumamos al setup.
              </p>
            </div>
          </RevealDiv>

          <RevealDiv>
            <div className="rounded-[22px] h-full" style={{ padding: 'clamp(20px,3vw,32px)', background: '#FBF7EE', border: '1px solid rgba(24,20,15,0.09)' }}>
              <div className="font-mono text-[10.5px] uppercase mb-3" style={{ letterSpacing: '0.10em', color: '#6A6357' }}>¿Tengo que instalar algo?</div>
              <p className="m-0 leading-[1.6]" style={{ fontSize: '16px', color: '#2A241E' }}>
                No. YaCayó funciona desde el navegador. Para empresas con sistemas propios, también podemos crear integraciones por API.
              </p>
            </div>
          </RevealDiv>

          <RevealDiv>
            <div className="rounded-[22px] h-full" style={{ padding: 'clamp(20px,3vw,32px)', background: '#FBF7EE', border: '1px solid rgba(24,20,15,0.09)' }}>
              <div className="font-mono text-[10.5px] uppercase mb-3" style={{ letterSpacing: '0.10em', color: '#6A6357' }}>¿Cuánto cuesta?</div>
              <p className="m-0 leading-[1.6]" style={{ fontSize: '16px', color: '#2A241E' }}>
                Depende del volumen de pagos y del nivel de configuración que necesite tu empresa. Hablamos contigo, entendemos tu operación y te damos una propuesta clara.
              </p>
            </div>
          </RevealDiv>

        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '60px 20px clamp(60px,10vw,120px)' }}>
        <div className="mx-auto" style={{ maxWidth: '1280px' }}>
          <RevealDiv>
            <div
              className="relative rounded-[22px] overflow-hidden"
              style={{ padding: 'clamp(28px,5vw,56px)', background: 'linear-gradient(160deg,#1C1814,#15120F)', color: '#F4EEDF' }}
            >
              <div className="absolute rounded-full pointer-events-none" style={{ right: '-80px', top: '-80px', width: '340px', height: '340px', background: 'radial-gradient(circle,rgba(244,183,49,0.24),transparent 60%)', filter: 'blur(30px)' }} />
              <div className="relative">
                <h3 className="m-0 font-medium" style={{ fontSize: 'clamp(22px,3vw,40px)', letterSpacing: '-0.022em', lineHeight: 1.1 }}>
                  ¿Listo para que <span className="text-serif-italic">tu caja</span>{' '}
                  <span className="text-ember-grad font-semibold">cuadre sola</span>?
                </h3>
                <p className="mt-[10px] mb-0 text-[14px] leading-[1.55]" style={{ color: '#B6AE9F' }}>
                  Cuéntanos qué vendes y cuántos pagos validas al día. Te respondemos en menos de 24 horas con una propuesta personalizada para tu empresa.
                </p>
              </div>
              <div className="relative flex flex-wrap gap-[10px] mt-6">
                <Link href="/contacto" className="bg-ember inline-flex items-center gap-[10px] h-12 px-5 rounded-xl text-white text-[13.5px] font-medium no-underline" style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.25) inset, 0 10px 22px -8px rgba(217,64,42,0.55)' }}>
                  Contactar <ArrR />
                </Link>
                <Link href="/nosotros" className="inline-flex items-center gap-[10px] h-12 px-5 rounded-xl text-[13.5px] font-medium no-underline border" style={{ background: '#25201B', color: '#F4EEDF', borderColor: '#25201B' }}>
                  Sobre nosotros <ArrTr />
                </Link>
              </div>
            </div>
          </RevealDiv>
        </div>
      </section>

    </main>
  )
}