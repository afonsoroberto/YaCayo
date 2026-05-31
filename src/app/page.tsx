import Hero from '@/components/home/Hero'
import Link from 'next/link'
import { ArrR, ArrTr } from '@/components/ui/Icons'

export default function Home() {
  return (
    <main>
      <Hero />

      {/* CTA strip */}
      <section className="mt-[120px] max-w-[1280px] mx-auto px-7">
        <div className="relative rounded-card-xl overflow-hidden px-[56px] py-[56px] grid grid-cols-1 nav:grid-cols-[1.6fr_auto] gap-9 items-center"
          style={{ background: 'linear-gradient(160deg,#1C1814,#15120F)', color: '#F4EEDF' }}>
          {/* Glow */}
          <div className="absolute -right-[80px] -top-[80px] w-[340px] h-[340px] rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle,rgba(244,183,49,0.24),transparent 60%)', filter: 'blur(30px)' }} />
          <div className="relative">
            <h3 className="m-0 font-medium tracking-[-0.022em] leading-[1.1]"
              style={{ fontSize: 'clamp(26px,3vw,40px)', maxWidth: '28ch' }}>
              ¿Cobras por <span className="text-ember-grad font-semibold">Pago Móvil</span> todos los días?{' '}
            </h3>
            <p className="mt-[10px] mb-0 text-[14px] leading-[1.55] max-w-[48ch]" style={{ color: '#B6AE9F' }}>
              Entonces YaCayó puede ayudarte a validar, conciliar y cerrar caja sin perder tiempo revisando capturas.
            </p>
          </div>
          <div className="relative flex flex-col gap-[10px]">
            <Link href="/nosotros"
              className="bg-ember inline-flex items-center gap-[10px] h-12 px-5 rounded-xl text-white text-[13.5px] font-medium no-underline whitespace-nowrap"
              style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.25) inset, 0 10px 22px -8px rgba(217,64,42,0.55)' }}>
              Conoce al equipo <ArrR />
            </Link>
            <Link href="/servicios"
              className="inline-flex items-center gap-[10px] h-12 px-5 rounded-xl text-[13.5px] font-medium no-underline whitespace-nowrap border"
              style={{ background: '#25201B', color: '#F4EEDF', borderColor: '#25201B' }}>
              Ver servicios <ArrTr />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}