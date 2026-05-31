import Link from 'next/link'
import DemoCard from './DemoCard'
import Sticker from './Sticker'
import Marquee from './Marquee'
import { ArrR } from '@/components/ui/Icons'

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ padding: '16px 20px 0px', zIndex: 1 }}
    >
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
        <div className="absolute rounded-full" style={{ width: '520px', height: '520px', left: '-120px', top: '-120px', background: 'radial-gradient(circle,#F4B731,transparent 70%)', filter: 'blur(60px)', opacity: 0.55 }} />
        <div className="absolute rounded-full" style={{ width: '460px', height: '460px', right: '-80px', top: '80px', background: 'radial-gradient(circle,#E97A1F,transparent 70%)', filter: 'blur(60px)', opacity: 0.40 }} />
        <div className="absolute rounded-full" style={{ width: '380px', height: '380px', left: '30%', top: '280px', background: 'radial-gradient(circle,#D9402A,transparent 70%)', filter: 'blur(60px)', opacity: 0.25 }} />
      </div>

      <div className="relative mx-auto" style={{ maxWidth: '1280px', zIndex: 2 }}>

        {/* H1 */}
        <h1
          className="fade-up-2 font-medium mb-0"
          style={{
            fontSize: 'clamp(52px,7.4vw,116px)',
            letterSpacing: '-0.035em',
            lineHeight: 0.96,
            marginTop: 'clamp(32px,6vw,80px)',
          }}
        >
          <span className="block font-semibold" style={{ color: '#18140F' }}>Verifica.</span>
          <span className="block text-serif-italic">Concilia.</span>
          <span className="block font-semibold text-ember-grad">Continúa.</span>
        </h1>

        {/* Eyebrow — below H1 */}
        <span
          className="fade-up-1 inline-flex items-center gap-[9px] text-[12px] backdrop-blur-sm mt-6"
          style={{ padding: '6px 11px 6px 7px', background: 'rgba(255,255,255,0.65)', border: '1px solid rgba(24,20,15,0.09)', borderRadius: '999px', color: '#2A241E' }}
        >
          <span
            className="rounded-full"
            style={{ width: '7px', height: '7px', background: '#4F9D6B', boxShadow: '0 0 0 3px rgba(79,157,107,0.18)', animation: 'pulse-dot 2.4s infinite', display: 'inline-block' }}
          />
          <span className="font-mono text-[11px] uppercase" style={{ letterSpacing: '0.08em' }}>
            Recién horneado · Caracas + Lechería
          </span>
        </span>

        {/* Two-col row — 1 col mobile, 2 col desktop */}
        <div
          className="fade-up-3 mt-8"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 'clamp(32px,4vw,40px)',
            alignItems: 'center',
          }}
        >
          {/* Left: copy + CTAs */}
          <div>
            <p className="m-0 leading-[1.55]" style={{ fontSize: 'clamp(15px,1.3vw,19px)', color: '#2A241E' }}>
              <b>Pagos conciliados en segundos.</b> YaCayó valida referencias de Pago Móvil,{' '}
              <span className="px-1 rounded" style={{ background: 'linear-gradient(110deg,rgba(244,183,49,0) 0%,rgba(244,183,49,0.45) 40%,rgba(233,122,31,0.30) 100%)' }}>
                Hecho para comercios en Venezuela que cobran todos los días,
              </span>
              {' '}cruza bancos y confirma pagos sin perseguir capturas ni revisar Excel a mano.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 items-center">
              <Link
                href="/contacto"
                className="inline-flex items-center gap-[10px] text-white font-medium no-underline"
                style={{ height: '48px', padding: '0 20px', borderRadius: '12px', fontSize: 'clamp(13px,1.2vw,14.5px)', background: 'linear-gradient(135deg,#D9402A 0%,#E97A1F 52%,#F4B731 100%)', boxShadow: '0 1px 0 rgba(255,255,255,0.25) inset, 0 10px 22px -8px rgba(217,64,42,0.55)' }}
              >
                Quiero validar mis pagos <ArrR />
              </Link>
              <Link
                href="/como-funciona"
                className="inline-flex items-center gap-[10px] h-12 px-5 rounded-xl font-medium no-underline border"
                style={{ fontSize: 'clamp(13px,1.2vw,13.5px)', background: '#25201B', color: '#F4EEDF', borderColor: '#25201B' }}
              >
                Ver cómo funciona <ArrR />
              </Link>
            </div>

            <div className="mt-5 text-[12.5px]" style={{ color: '#6A6357' }}>
              <b style={{ color: '#18140F', fontWeight: 500 }}>
                Sin instalar nada. Sin cambiar tu banco. Configurado para tu forma de cobrar.
              </b>
            </div>
          </div>

          {/* Right: demo card — hidden on mobile, shown on desktop */}
          <div
            className="hidden nav:block relative"
            style={{ marginTop: '-160px' }}
          >
            <Sticker />
            <DemoCard />
          </div>
        </div>

        {/* Demo card — mobile only, no sticker, no rotation */}
        <div
          className="nav:hidden relative mt-8 rounded-[22px] overflow-hidden"
          style={{
            background: '#FBF7EE',
            border: '1px solid rgba(24,20,15,0.09)',
            boxShadow: '0 18px 40px -16px rgba(24,20,15,0.18)',
          }}
        >
          <DemoCard />
        </div>

        {/* Marquee */}
        <div className="fade-up-4">
          <Marquee />
        </div>
      </div>
    </section>
  )
}