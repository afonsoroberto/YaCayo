'use client'
import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { ArrR, ArrTr, CheckSm, Plus } from '@/components/ui/Icons'

/* ── Visual panels ── */
function VisualValidacion() {
  return (
    <div className="relative overflow-hidden rounded-[22px] flex flex-col justify-between h-full"
      style={{ padding: '22px', minHeight: '180px', background: 'radial-gradient(circle at 80% 20%,rgba(244,183,49,0.20),transparent 60%), linear-gradient(180deg,#F2ECDD,#FBF7EE)', border: '1px solid rgba(24,20,15,0.09)' }}>
      <div className="font-mono text-[10.5px] uppercase" style={{ letterSpacing: '0.10em', color: '#6A6357' }}>Validación promedio</div>
      <div style={{ fontSize: 'clamp(24px,3vw,36px)', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.1, marginTop: '12px' }}>en <span style={{ fontFamily: 'var(--font-geist-mono)' }}>segundos</span></div>
      <div className="font-mono text-[11px]" style={{ color: '#6A6357' }}>Sin capturas · sin llamadas al banco</div>
    </div>
  )
}

function VisualConciliacion() {
  return (
    <div className="relative overflow-hidden rounded-[22px] flex flex-col justify-between h-full"
      style={{ padding: '22px', minHeight: '180px', background: 'radial-gradient(circle at 80% 20%,rgba(244,183,49,0.20),transparent 60%), linear-gradient(180deg,#F2ECDD,#FBF7EE)', border: '1px solid rgba(24,20,15,0.09)' }}>
      <div className="font-mono text-[10.5px] uppercase" style={{ letterSpacing: '0.10em', color: '#6A6357' }}>Diferencia objetivo</div>
      <div style={{ fontSize: 'clamp(28px,3vw,44px)', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1, marginTop: '12px', color: '#4F9D6B', fontFamily: 'var(--font-geist-mono)' }}>Bs 0,00</div>
      <div className="font-mono text-[11px]" style={{ color: '#6A6357' }}>Cuadre exacto al cierre del día</div>
    </div>
  )
}

function VisualReportes() {
  const pts = [70,58,62,45,50,38,42,30,35,20,25,18,22,10]
  const w = 240, h = 90
  const maxY = Math.max(...pts), minY = Math.min(...pts)
  const scaleY = (v: number) => h - ((v - minY) / (maxY - minY)) * (h - 16) - 8
  const scaleX = (i: number) => (i / (pts.length - 1)) * w
  const line = pts.map((v, i) => `${i === 0 ? 'M' : 'L'}${scaleX(i).toFixed(1)},${scaleY(v).toFixed(1)}`).join(' ')
  const area = `${line} L${w},${h} L0,${h} Z`
  return (
    <div className="relative overflow-hidden rounded-[22px] flex flex-col h-full"
      style={{ padding: '22px', minHeight: '180px', background: 'radial-gradient(circle at 80% 20%,rgba(244,183,49,0.20),transparent 60%), linear-gradient(180deg,#F2ECDD,#FBF7EE)', border: '1px solid rgba(24,20,15,0.09)' }}>
      <div className="font-mono text-[10.5px] uppercase" style={{ letterSpacing: '0.10em', color: '#6A6357' }}>Volumen 14 días</div>
      <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="80" preserveAspectRatio="none" style={{ marginTop: '12px' }}>
        <defs>
          <linearGradient id="vG" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#E97A1F" stopOpacity="0.35" />
            <stop offset="1" stopColor="#E97A1F" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#vG)" />
        <path d={line} fill="none" stroke="#E97A1F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="font-mono text-[11px] mt-2" style={{ color: '#6A6357' }}>Volumen agregado · ejemplo ilustrativo</div>
    </div>
  )
}

function VisualApi() {
  return (
    <div className="relative overflow-hidden rounded-[22px] flex flex-col h-full"
      style={{ padding: '22px', minHeight: '180px', background: 'radial-gradient(circle at 80% 20%,rgba(244,183,49,0.20),transparent 60%), linear-gradient(180deg,#F2ECDD,#FBF7EE)', border: '1px solid rgba(24,20,15,0.09)' }}>
      <div className="font-mono text-[10.5px] uppercase" style={{ letterSpacing: '0.10em', color: '#6A6357' }}>Ejemplo · POST /validate</div>
      <pre style={{ margin: '14px 0 0', background: '#fff', border: '1px solid rgba(24,20,15,0.05)', borderRadius: '10px', padding: '12px', overflow: 'hidden', fontSize: '11px', color: '#2A241E', fontFamily: 'var(--font-geist-mono)', lineHeight: 1.55 }}>
{`{
  "ref":    "0XXXXXXXXXXX",
  "amount": 12480.00,
  "phone":  "+58XXXXXXXXXX"
}`}
      </pre>
      <div className="font-mono text-[11px] mt-3" style={{ color: '#6A6357' }}>Respuesta: 380 ms</div>
    </div>
  )
}

/* ── Services data ── */
const SERVICES = [
  {
    idx: '/ 01',
    title: <>Validación instantánea de <span style={{ fontFamily: 'var(--font-instrument)', fontStyle: 'italic', fontWeight: 400 }}>Pago Móvil</span></>,
    tag: 'Conectamos con los principales bancos del país, configurados a la medida de tu empresa. Cero capturas de pantalla.',
    body: 'Tu cajero pega la referencia y YaCayó la cruza contra el extracto bancario del día. Detectamos banco emisor, monto y origen automáticamente. Si coincide, el pago queda firmado y trazable; si no, te avisamos antes de que el cliente salga de la tienda. El listado exacto de bancos lo configuramos contigo según el setup de tu empresa.',
    features: ['2.6 segundos promedio por transacción', 'Detección automática del banco emisor', 'Bloqueo de duplicados y referencias inventadas', 'Integración personalizada por cliente'],
    visual: <VisualValidacion />,
  },
  {
    idx: '/ 02',
    title: <>Conciliación y <span style={{ fontFamily: 'var(--font-instrument)', fontStyle: 'italic', fontWeight: 400 }}>cierre de día</span> automático</>,
    tag: 'Cuadre por banco, cajero y producto en un solo clic. Sin Excel, sin lágrimas.',
    body: 'YaCayó cruza tus ventas con los pagos validados y genera el cuadre final del día. Diferencias resaltadas, pendientes etiquetados, todo trazable. El reporte se envía solo por correo a la hora que prefieras.',
    features: ['Cuadre multi-banco y multi-cajero', 'Detección de pagos duplicados', 'Reporte automático al cierre', 'Adaptado al flujo de tu empresa'],
    visual: <VisualConciliacion />,
  },
  {
    idx: '/ 03',
    title: <>Panel de <span style={{ fontFamily: 'var(--font-instrument)', fontStyle: 'italic', fontWeight: 400 }}>métricas</span> y reportes</>,
    tag: 'Dashboard en tiempo real con todos los pagos, bancos, cajeros y picos del día.',
    body: 'Visualiza cuándo cobras más, qué banco procesa más rápido y qué cajero valida más. Filtros por fecha, banco, cliente y monto. Comparte el dashboard con tu contador o socios sin darles tu clave del banco.',
    features: ['Reportes diarios, semanales y mensuales', 'Exportación a Excel, CSV y PDF', 'Acceso multiusuario con permisos', 'Comparativas mes a mes'],
    visual: <VisualReportes />,
  },
  {
    idx: '/ 04',
    title: <>API y <span style={{ fontFamily: 'var(--font-instrument)', fontStyle: 'italic', fontWeight: 400 }}>integraciones a la medida</span></>,
    tag: 'Mete YaCayó dentro de tu POS, tu e-commerce o tu sistema interno en una tarde.',
    body: 'API REST simple y documentada. Webhooks para confirmar pagos desde tu propio sistema. Plugins para los principales POS y e-commerces venezolanos. Cada integración se diseña con tu equipo según el flujo de tu empresa.',
    features: ['API REST + Webhooks', 'Integraciones a la medida', 'Soporte técnico humano, en español', 'Sandbox gratis para pruebas'],
    visual: <VisualApi />,
  },
]

/* ── Accordion row ── */
function ServiceRow({ s, isOpen, onToggle, delay }: {
  s: typeof SERVICES[0]
  isOpen: boolean
  onToggle: () => void
  delay: number
}) {
  const innerRef = useRef<HTMLDivElement>(null)
  const [maxH, setMaxH] = useState(0)

  useEffect(() => {
    if (innerRef.current) setMaxH(innerRef.current.scrollHeight)
  }, [])

  return (
    <article style={{ borderBottom: '1px solid rgba(24,20,15,0.09)', animation: `fade-up 0.6s ${delay}ms cubic-bezier(0.2,0.8,0.2,1) both` }}>

      {/* Clickable header */}
      <div
        className="cursor-pointer select-none"
        style={{
          padding: 'clamp(18px,3vw,28px) 0',
          display: 'grid',
          gridTemplateColumns: 'clamp(32px,6vw,80px) 1fr auto',
          gap: 'clamp(12px,2vw,28px)',
          alignItems: 'start',
        }}
        onClick={onToggle}
      >
        <div className="font-mono text-[12px] pt-[6px]" style={{ letterSpacing: '0.08em', color: '#6A6357' }}>{s.idx}</div>
        <div>
          <div style={{ fontSize: 'clamp(20px,3.2vw,44px)', fontWeight: 500, letterSpacing: '-0.020em', lineHeight: 1.05 }}>{s.title}</div>
          <div className="text-[13px] mt-2" style={{ color: '#6A6357' }}>{s.tag}</div>
        </div>
        <div
          className="flex items-center justify-center flex-none"
          style={{
            width: 'clamp(36px,4vw,44px)', height: 'clamp(36px,4vw,44px)', borderRadius: '50%',
            border: isOpen ? 'none' : '1px solid rgba(24,20,15,0.09)',
            background: isOpen ? '#18140F' : '#FBF7EE',
            color: isOpen ? '#fff' : '#18140F',
            transition: 'background 200ms',
          }}
        >
          <div style={{ transform: isOpen ? 'rotate(45deg)' : 'none', transition: 'transform 300ms cubic-bezier(0.2,0.8,0.2,1)' }}>
            <Plus />
          </div>
        </div>
      </div>

      {/* Panel — 2 col desktop, 1 col mobile */}
      <div style={{
        overflow: 'hidden',
        maxHeight: isOpen ? `${maxH}px` : '0px',
        opacity: isOpen ? 1 : 0,
        transition: 'max-height 420ms cubic-bezier(0.2,0.8,0.2,1), opacity 300ms, margin-bottom 420ms',
        marginBottom: isOpen ? '28px' : '0',
      }}>
        <div
          ref={innerRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: 'clamp(16px,3vw,32px)',
            paddingBottom: '4px',
          }}
        >
          <div>
            <p className="m-0 mb-[14px] leading-[1.55]" style={{ fontSize: 'clamp(14px,1.2vw,16px)', color: '#2A241E' }}>{s.body}</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {s.features.map(f => (
                <li key={f} className="flex items-start gap-[10px] text-[13.5px]" style={{ color: '#2A241E' }}>
                  <span style={{ color: '#E97A1F', flexShrink: 0, marginTop: '2px' }}><CheckSm /></span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div>{s.visual}</div>
        </div>
      </div>
    </article>
  )
}

/* ── Page ── */
export default function Servicios() {
  const [open, setOpen] = useState<number>(0)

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
            <span>Servicios</span>
          </div>

          {/* Hero text — stacked on mobile, side by side on desktop */}
          <div className="flex flex-col nav:flex-row nav:items-end nav:justify-between gap-6 mt-4">
            <h1 className="fade-up-2 font-medium m-0" style={{ fontSize: 'clamp(32px,5.6vw,84px)', letterSpacing: '-0.032em', lineHeight: 0.98 }}>
              Cuatro cosas que{' '}
              <span style={{ fontFamily: 'var(--font-instrument)', fontStyle: 'italic', fontWeight: 400 }}>ya hacemos</span>{' '}
              <span className="text-ember-grad font-semibold">mejor que nadie.</span>
            </h1>
            <p className="fade-up-3 m-0 leading-[1.6]" style={{ maxWidth: '42ch', fontSize: 'clamp(14px,1.2vw,16px)', color: '#2A241E', flexShrink: 0 }}>
              Todo se configura contigo. Tu volumen, tus bancos, tu equipo, tu flujo. Empieza con uno o con los cuatro; nuestro setup es personalizado para cada empresa que llega a YaCayó.
            </p>
          </div>
        </div>
      </section>

      {/* ── Accordion ── */}
      <section style={{ padding: '0 20px 60px' }}>
        <div className="mx-auto" style={{ maxWidth: '1280px', borderTop: '1px solid rgba(24,20,15,0.09)' }}>
          {SERVICES.map((s, i) => (
            <ServiceRow
              key={i}
              s={s}
              isOpen={open === i}
              onToggle={() => setOpen(prev => prev === i ? -1 : i)}
              delay={i * 60}
            />
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ maxWidth: '1280px', margin: '0 auto clamp(60px,10vw,120px)', padding: '0 20px' }}>
        <div
          className="relative rounded-[22px] overflow-hidden"
          style={{ padding: 'clamp(28px,5vw,56px)', background: 'linear-gradient(160deg,#1C1814,#15120F)', color: '#F4EEDF' }}
        >
          <div className="absolute rounded-full pointer-events-none" style={{ right: '-80px', top: '-80px', width: '340px', height: '340px', background: 'radial-gradient(circle,rgba(244,183,49,0.24),transparent 60%)', filter: 'blur(30px)' }} />
          <div className="relative">
            <h3 className="m-0 font-medium" style={{ fontSize: 'clamp(22px,3vw,40px)', letterSpacing: '-0.022em', lineHeight: 1.1 }}>
              <span style={{ fontFamily: 'var(--font-instrument)', fontStyle: 'italic', fontWeight: 400 }}>Personalizado</span> para tu empresa.{' '}
              <span className="text-ember-grad font-semibold">Siempre.</span>
            </h3>
            <p className="mt-[10px] mb-0 text-[14px] leading-[1.55]" style={{ color: '#B6AE9F' }}>
              Cada implementación es distinta. Cuéntanos qué necesitas y armamos un setup que cuadre con tu operación.
            </p>
          </div>
          <div className="relative flex flex-wrap gap-[10px] mt-6">
            <Link href="/contacto" className="bg-ember inline-flex items-center gap-[10px] h-12 px-5 rounded-xl text-white text-[13.5px] font-medium no-underline" style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.25) inset, 0 10px 22px -8px rgba(217,64,42,0.55)' }}>
              Solicitar demo <ArrR />
            </Link>
            <Link href="/como-funciona" className="inline-flex items-center gap-[10px] h-12 px-5 rounded-xl text-[13.5px] font-medium no-underline border" style={{ background: '#25201B', color: '#F4EEDF', borderColor: '#25201B' }}>
              Ver cómo funciona <ArrTr />
            </Link>
          </div>
        </div>
      </section>

    </main>
  )
}