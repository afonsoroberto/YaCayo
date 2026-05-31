'use client'
import Link from 'next/link'
import { ArrR, ArrTr } from '@/components/ui/Icons'
import { useReveal } from '@/hooks/useReveal'

function RevealDiv({ children, className, style }: {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}) {
  const ref = useReveal()
  return (
    <div ref={ref} className={`reveal${className ? ' ' + className : ''}`} style={style}>
      {children}
    </div>
  )
}

export default function Nosotros() {
  return (
    <main>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden" style={{ padding: '60px 20px 40px', zIndex: 1 }}>
        <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
          <div className="absolute rounded-full" style={{ width: '400px', height: '400px', left: '-120px', top: '-80px', background: 'radial-gradient(circle,#F4B731,transparent 70%)', filter: 'blur(60px)', opacity: 0.45 }} />
          <div className="absolute rounded-full" style={{ width: '300px', height: '300px', right: '-60px', top: '40px', background: 'radial-gradient(circle,#E97A1F,transparent 70%)', filter: 'blur(60px)', opacity: 0.28 }} />
        </div>

        <div className="relative mx-auto" style={{ maxWidth: '1280px', zIndex: 2 }}>
          <div className="fade-up-1 inline-flex items-center gap-2 font-mono text-[11px] uppercase" style={{ letterSpacing: '0.08em', color: '#6A6357' }}>
            <Link href="/" style={{ color: '#6A6357', textDecoration: 'none' }}>Inicio</Link>
            <span style={{ color: '#9A9285' }}>/</span>
            <span>Nosotros</span>
          </div>

          <h1 className="fade-up-2 font-medium mt-[18px] mb-0" style={{ fontSize: 'clamp(36px,5.6vw,84px)', letterSpacing: '-0.032em', lineHeight: 0.98 }}>
            <span className="block font-semibold" style={{ color: '#18140F' }}>Sabemos lo que es</span>
            <span className="block font-semibold text-ember-grad">cerrar una caja</span>
            <span className="block">en Venezuela.</span>
          </h1>

          <p className="fade-up-3 mt-[20px] mb-0 leading-[1.6]" style={{ maxWidth: '54ch', fontSize: 'clamp(15px,1.15vw,17px)', color: '#2A241E' }}>
            No lo imaginamos desde lejos. Lo hemos vivido: capturas por WhatsApp, referencias incompletas, clientes apurados, cajeros llamando al banco y dueños tratando de cuadrar al final del día. YaCayó nace para quitarle fricción a ese proceso.
          </p>
        </div>
      </section>

      {/* ── Main content ── */}
      <section style={{ padding: '20px 20px 40px' }}>
        <div className="mx-auto" style={{ maxWidth: '1280px' }}>

          {/* Prose — full width on mobile */}
          <div className="fade-up-4">
            <p style={{ fontSize: 'clamp(18px,2vw,28px)', lineHeight: 1.4, color: '#2A241E', letterSpacing: '-0.012em', margin: 0 }}>
              Conocemos el dolor de <b>chequear capturas, llamar al banco</b> y <b>discutir con clientes</b> que juran que pagaron, porque lo hicimos por años desde el otro lado del mostrador.
            </p>
            <p style={{ fontSize: 'clamp(18px,2vw,28px)', lineHeight: 1.4, color: '#2A241E', letterSpacing: '-0.012em', margin: '28px 0 0' }}>
              Hoy construimos la{' '}
              <span style={{ background: 'linear-gradient(110deg,rgba(244,183,49,0) 0%,rgba(244,183,49,0.50) 30%,rgba(233,122,31,0.30) 100%)', padding: '0 6px', borderRadius: '4px' }}>
                infraestructura de cobranza
              </span>
              {' '}que el comercio venezolano necesita: <b>rápida, transparente y hecha a la medida de cada negocio.</b> No vendemos software de caja: vendemos paz mental al final del día.
            </p>
          </div>

          {/* Stat cards — 1 col mobile, 3 col desktop */}
          <div
            className="fade-up-5 grid mt-10"
            style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px' }}
          >
            <div className="rounded-[22px]" style={{ padding: '24px', background: '#FBF7EE', border: '1px solid rgba(24,20,15,0.09)' }}>
              <div className="font-mono text-[10.5px] uppercase" style={{ letterSpacing: '0.10em', color: '#6A6357' }}>Foco</div>
              <div className="mt-[10px]" style={{ fontSize: '22px', fontWeight: 500, letterSpacing: '-0.015em', lineHeight: 1.2 }}>
                Hecho para comercios reales
              </div>
              <p className="m-0 mt-[8px] text-[13px] leading-[1.55]" style={{ color: '#6A6357' }}>
                Ferreterías, panaderías, tiendas, repuesteras, distribuidores y negocios que cobran por Pago Móvil todos los días.
              </p>
            </div>

            <div className="rounded-[22px] relative overflow-hidden" style={{ padding: '24px', background: 'linear-gradient(160deg,#1C1814,#15120F)', border: '1px solid #25201B', color: '#F4EEDF' }}>
              <div className="absolute rounded-full pointer-events-none" style={{ right: '-40px', top: '-40px', width: '200px', height: '200px', background: 'radial-gradient(circle,rgba(244,183,49,0.22),transparent 60%)', filter: 'blur(12px)' }} />
              <div className="font-mono text-[10.5px] uppercase relative" style={{ letterSpacing: '0.10em', color: '#F4B731' }}>Lo que prometemos</div>
              <div className="mt-[10px] relative" style={{ fontSize: '22px', fontWeight: 500, letterSpacing: '-0.020em', lineHeight: 1.2 }}>
                Validación en <span className="text-ember-grad">segundos</span>
              </div>
              <p className="m-0 mt-[8px] text-[13px] leading-[1.55] relative" style={{ color: '#B6AE9F' }}>
                Sin esperar al banco, sin Excel al cierre del día, sin pedirle al cliente la captura de pantalla otra vez.
              </p>
            </div>

            <div className="rounded-[22px]" style={{ padding: '24px', background: '#FBF7EE', border: '1px solid rgba(24,20,15,0.09)' }}>
              <div className="font-mono text-[10.5px] uppercase" style={{ letterSpacing: '0.10em', color: '#6A6357' }}>Lo que nos caracteriza</div>
              <div className="flex items-center gap-2 mt-[10px]" style={{ fontSize: '20px', fontWeight: 500 }}>
                <span className="rounded-full flex-none" style={{ width: '8px', height: '8px', background: '#4F9D6B', display: 'inline-block' }} />
                Soporte humano en Venezuela
              </div>
              <p className="m-0 mt-[8px] text-[13px] leading-[1.55]" style={{ color: '#6A6357' }}>
                Te acompañamos en el setup y adaptamos el flujo a tu forma de cobrar.
              </p>
            </div>
          </div>

          {/* Manifesto */}
          <RevealDiv style={{ marginTop: '60px' }}>
            <div
              className="relative overflow-hidden rounded-[22px]"
              style={{ padding: 'clamp(32px,5vw,64px) clamp(24px,5vw,56px)', background: 'linear-gradient(160deg,#1C1814,#15120F)', color: '#F4EEDF' }}
            >
              <div className="absolute rounded-full pointer-events-none" style={{ right: '-80px', top: '-80px', width: '340px', height: '340px', background: 'radial-gradient(circle,rgba(244,183,49,0.30),transparent 60%)', filter: 'blur(40px)' }} />
              <p className="m-0 relative" style={{ fontSize: 'clamp(20px,3vw,40px)', lineHeight: 1.3, fontWeight: 400, letterSpacing: '-0.018em' }}>
                Creemos que cobrar en Venezuela{' '}
                <span className="text-ember-grad font-medium">no debería ser un acto de fe.</span>{' '}
                Cada pago merece confirmación inmediata. Cada cierre de día, <span className="text-serif-italic">paz mental.</span>
              </p>
              <div className="mt-6 font-mono text-[11px] uppercase relative" style={{ letterSpacing: '0.14em', color: '#B6AE9F' }}>
                — El equipo YaCayó · Caracas + Lechería, VE
              </div>
            </div>
          </RevealDiv>
        </div>
      </section>

      {/* ── CTA ── */}
      <RevealDiv style={{ maxWidth: '1280px', margin: '60px auto 80px', padding: '0 20px' }}>
        <div
          className="relative rounded-[22px] overflow-hidden"
          style={{ padding: 'clamp(32px,5vw,56px)', background: 'linear-gradient(160deg,#1C1814,#15120F)', color: '#F4EEDF' }}
        >
          <div className="absolute rounded-full pointer-events-none" style={{ right: '-80px', top: '-80px', width: '340px', height: '340px', background: 'radial-gradient(circle,rgba(244,183,49,0.24),transparent 60%)', filter: 'blur(30px)' }} />
          <div className="relative">
            <h3 className="m-0 font-medium" style={{ fontSize: 'clamp(22px,3vw,40px)', letterSpacing: '-0.022em', lineHeight: 1.1 }}>
              Mira <span className="text-serif-italic">qué hacemos</span> exactamente.
            </h3>
            <p className="mt-[10px] mb-0 text-[14px] leading-[1.55]" style={{ color: '#B6AE9F' }}>
              Cuatro módulos que armamos a la medida de cada empresa: validación instantánea, conciliación automática, métricas e integraciones.
            </p>
          </div>
          {/* Buttons — stacked on mobile, row on desktop */}
          <div className="relative flex flex-wrap gap-[10px] mt-6">
            <Link
              href="/servicios"
              className="bg-ember inline-flex items-center gap-[10px] h-12 px-5 rounded-xl text-white text-[13.5px] font-medium no-underline"
              style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.25) inset, 0 10px 22px -8px rgba(217,64,42,0.55)' }}
            >
              Ver servicios <ArrR />
            </Link>
            <Link
              href="/como-funciona"
              className="inline-flex items-center gap-[10px] h-12 px-5 rounded-xl text-[13.5px] font-medium no-underline border"
              style={{ background: '#25201B', color: '#F4EEDF', borderColor: '#25201B' }}
            >
              Cómo funciona <ArrTr />
            </Link>
          </div>
        </div>
      </RevealDiv>

    </main>
  )
}