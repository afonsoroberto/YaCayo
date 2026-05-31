'use client'
import { useEffect, useRef, useState } from 'react'
import { Bolt, CheckSm } from '@/components/ui/Icons'

const REFS = ['013482910374', '010592847391', '013438192740']
const AMOUNTS = ['12.480,00', '184.500,00', '8.940,50']

export default function DemoCard() {
  const [refText, setRefText] = useState('')
  const [showing, setShowing] = useState(false)
  const idxRef = useRef(0)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>

    function typeRef(ref: string, done: () => void) {
      let i = 0
      setRefText('')
      const t = setInterval(() => {
        if (i >= ref.length) { clearInterval(t); done(); return }
        setRefText(prev => prev + ref[i++])
      }, 80)
    }

    function run() {
      setShowing(false)
      typeRef(REFS[idxRef.current % REFS.length], () => {
        timer = setTimeout(() => {
          setShowing(true)
          timer = setTimeout(run, 3000)
        }, 700)
      })
      idxRef.current++
    }

    timer = setTimeout(run, 800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className="relative overflow-hidden"
      style={{
        background: '#FBF7EE',
        border: '1px solid rgba(24,20,15,0.09)',
        borderRadius: '28px',
        /* rotation only on desktop — controlled by parent in Hero.tsx */
        boxShadow: '0 18px 40px -16px rgba(24,20,15,0.18), 0 60px 100px -40px rgba(24,20,15,0.20)',
      }}
    >
      {/* Browser chrome */}
      <div
        className="flex items-center gap-2 px-4 py-3"
        style={{ borderBottom: '1px solid rgba(24,20,15,0.05)', background: 'linear-gradient(180deg,#F2ECDD,transparent)' }}
      >
        <span className="w-[9px] h-[9px] rounded-full" style={{ background: '#F26B5E' }} />
        <span className="w-[9px] h-[9px] rounded-full" style={{ background: '#F4B731' }} />
        <span className="w-[9px] h-[9px] rounded-full" style={{ background: '#6FBE7F' }} />
        <span
          className="ml-[14px] font-mono text-[11px]"
          style={{ color: '#6A6357', background: 'rgba(255,255,255,0.6)', padding: '4px 10px', borderRadius: '999px', border: '1px solid rgba(24,20,15,0.09)' }}
        >
          yacayo.tech
        </span>
      </div>

      {/* Form body */}
      <div
        className="flex flex-col gap-[12px] relative"
        style={{ padding: 'clamp(16px,3vw,24px) clamp(16px,3vw,26px)', minHeight: 'clamp(300px,40vw,380px)' }}
      >
        {/* Banco */}
        <div className="font-mono text-[10.5px] uppercase" style={{ letterSpacing: '0.10em', color: '#6A6357' }}>Banco emisor</div>
        <div className="flex items-center gap-[10px] text-[14px]"
          style={{ height: '48px', border: '1px solid rgba(24,20,15,0.09)', borderRadius: '12px', background: '#fff', padding: '0 14px' }}>
          <span className="flex items-center justify-center font-mono text-[9.5px] font-semibold text-white flex-none"
            style={{ width: '22px', height: '22px', borderRadius: '6px', background: 'linear-gradient(135deg,#D9402A,#E97A1F)' }}>
            YC
          </span>
          <span style={{ fontWeight: 500 }}>Detección automática</span>
          <span className="ml-auto font-mono text-[11.5px]" style={{ color: '#4F9D6B' }}>● en vivo</span>
        </div>

        {/* Referencia */}
        <div className="font-mono text-[10.5px] uppercase" style={{ letterSpacing: '0.10em', color: '#6A6357' }}>Referencia</div>
        <div className="flex items-center gap-[10px] font-mono text-[14px]"
          style={{ height: '48px', border: '1px solid rgba(24,20,15,0.09)', borderRadius: '12px', background: '#fff', padding: '0 14px' }}>
          <span style={{ color: '#6A6357' }}>Ref.</span>
          <span>{refText}</span>
          <span className="inline-block ml-[2px]" style={{ width: '1.5px', height: '18px', background: '#18140F', animation: 'blink 1s steps(1) infinite' }} />
          <span className="ml-auto" style={{ color: '#4F9D6B' }}><CheckSm /></span>
        </div>

        {/* Monto */}
        <div className="font-mono text-[10.5px] uppercase" style={{ letterSpacing: '0.10em', color: '#6A6357' }}>Monto</div>
        <div className="flex items-center gap-[10px] font-mono text-[14px]"
          style={{ height: '48px', border: '1px solid rgba(24,20,15,0.09)', borderRadius: '12px', background: '#fff', padding: '0 14px' }}>
          <span style={{ color: '#6A6357' }}>Bs</span>
          <span>{AMOUNTS[0]}</span>
        </div>

        {/* Submit */}
        <button
          className="flex items-center justify-center gap-[10px] text-white text-[14px] font-medium cursor-pointer"
          style={{ marginTop: '4px', height: '48px', borderRadius: '12px', border: 'none', background: 'linear-gradient(135deg,#D9402A 0%,#E97A1F 52%,#F4B731 100%)', boxShadow: '0 1px 0 rgba(255,255,255,0.25) inset, 0 10px 22px -8px rgba(217,64,42,0.55)' }}
        >
          <Bolt /> Validar pago
        </button>

        {/* Success overlay */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            padding: '24px',
            background: 'linear-gradient(180deg,rgba(244,183,49,0.16),rgba(217,64,42,0.06) 60%,transparent), rgba(251,247,238,0.85)',
            backdropFilter: 'blur(6px)',
            opacity: showing ? 1 : 0,
            pointerEvents: showing ? 'auto' : 'none',
            transition: 'opacity 400ms',
          }}
        >
          <div style={{
            background: '#fff',
            border: '1px solid rgba(24,20,15,0.09)',
            borderRadius: '18px',
            padding: '22px',
            width: '100%',
            boxShadow: '0 18px 40px -16px rgba(24,20,15,0.18)',
            transform: showing ? 'none' : 'translateY(8px) scale(0.97)',
            transition: 'transform 500ms cubic-bezier(0.2,0.9,0.3,1.2)',
          }}>
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center text-white flex-none"
                style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg,#D9402A 0%,#E97A1F 52%,#F4B731 100%)', boxShadow: '0 6px 18px -6px rgba(217,64,42,0.55), inset 0 0 0 4px rgba(255,255,255,0.18)', fontSize: '16px' }}>
                ✓
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '15px' }}>YaCayó.</div>
                <div style={{ fontSize: '11.5px', color: '#6A6357', marginTop: '2px' }}>Coincidencia exacta · 2.4 s</div>
              </div>
            </div>

            <div className="grid grid-cols-2"
              style={{ gap: '10px 14px', marginTop: '14px', paddingTop: '14px', borderTop: '1px solid rgba(24,20,15,0.05)' }}>
              {(
                [
                  ['Referencia', '013482910374', true],
                  ['Monto',      'Bs 12.480,00', true],
                  ['Pagador',    'María Romero',  false],
                  ['Validado por','Andrés S.',    false],
                ] as [string, string, boolean][]
              ).map(([label, val, mono]) => (
                <div key={label}>
                  <div className="font-mono uppercase" style={{ fontSize: '9px', letterSpacing: '0.10em', color: '#6A6357', marginBottom: '2px' }}>{label}</div>
                  <div style={{ fontSize: mono ? '12px' : '13px', fontFamily: mono ? 'var(--font-geist-mono), monospace' : undefined }}>{val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}