import Link from 'next/link'
import Image from 'next/image'

const productoLinks = ['Validación', 'Conciliación', 'Reportes', 'API']

const companiaLinks = [
  { label: 'Sobre nosotros', href: '/nosotros' },
  { label: 'Cómo funciona', href: '/como-funciona' },
  { label: 'Contacto', href: '/contacto' },
]

const contactoLinks = [
  { label: 'yacayove@gmail.com', href: 'mailto:yacayove@gmail.com' },
  { label: 'WhatsApp', href: 'https://wa.me/584120000000' },
  { label: '@yacayo.ve', href: 'https://instagram.com/yacayo.ve' },
]

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col">
      <h4
        className="m-0 font-mono uppercase font-medium text-[11px]"
        style={{ letterSpacing: '0.10em', color: '#F4EEDF', marginBottom: '14px' }}
      >
        {title}
      </h4>
      {children}
    </div>
  )
}

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{
        marginTop: '60px',
        background: 'linear-gradient(180deg,#1C1814,#15120F)',
        color: '#B6AE9F',
        padding: '64px 28px 28px',
      }}
    >
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          right: '-120px',
          bottom: '-120px',
          width: '380px',
          height: '380px',
          background: 'radial-gradient(circle,rgba(244,183,49,0.18),transparent 60%)',
          filter: 'blur(30px)',
        }}
      />

      <div
        className="relative mx-auto grid gap-8"
        style={{
          maxWidth: '1280px',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        }}
      >
        {/* Brand */}
        <div className="flex flex-col" style={{ gap: '14px', maxWidth: '30ch' }}>
          <div className="flex items-center" style={{ gap: '10px', color: '#F4EEDF' }}>
            <Image src="/yacayo-icon.png" alt="" width={34} height={34} className="rounded-[9px]" />
            <strong style={{ fontSize: '18px', fontWeight: 600 }}>YaCayó · VE</strong>
          </div>
          <p className="m-0 text-[13px] leading-[1.55]" style={{ color: '#9C9385' }}>
            Pagos conciliados en segundos. Hecho para cómo paga Venezuela.
          </p>
          <div
            className="font-mono uppercase text-[10.5px]"
            style={{ letterSpacing: '0.10em', color: '#6c655a' }}
          >
            v1.4 · Caracas + Lechería
          </div>
        </div>

        {/* Producto */}
        <FooterCol title="Producto">
          <Link href="/servicios" className="text-[13.5px] py-1 no-underline hover:text-[#F4EEDF] transition-colors" style={{ color: '#B6AE9F' }}>Validación</Link>
          <Link href="/servicios" className="text-[13.5px] py-1 no-underline hover:text-[#F4EEDF] transition-colors" style={{ color: '#B6AE9F' }}>Conciliación</Link>
          <Link href="/servicios" className="text-[13.5px] py-1 no-underline hover:text-[#F4EEDF] transition-colors" style={{ color: '#B6AE9F' }}>Reportes</Link>
          <Link href="/servicios" className="text-[13.5px] py-1 no-underline hover:text-[#F4EEDF] transition-colors" style={{ color: '#B6AE9F' }}>API</Link>
        </FooterCol>

        {/* Compañía */}
        <FooterCol title="Compañía">
          <Link href="/nosotros"      className="text-[13.5px] py-1 no-underline hover:text-[#F4EEDF] transition-colors" style={{ color: '#B6AE9F' }}>Sobre nosotros</Link>
          <Link href="/como-funciona" className="text-[13.5px] py-1 no-underline hover:text-[#F4EEDF] transition-colors" style={{ color: '#B6AE9F' }}>Cómo funciona</Link>
          <Link href="/contacto"      className="text-[13.5px] py-1 no-underline hover:text-[#F4EEDF] transition-colors" style={{ color: '#B6AE9F' }}>Contacto</Link>
        </FooterCol>

        {/* Contacto */}
        <FooterCol title="Contacto">
          <a href="mailto:yacayove@gmail.com" className="text-[13.5px] py-1 no-underline hover:text-[#F4EEDF] transition-colors" style={{ color: '#B6AE9F' }}>yacayove@gmail.com</a>
          <a href="https://wa.me/584120000000" className="text-[13.5px] py-1 no-underline hover:text-[#F4EEDF] transition-colors" style={{ color: '#B6AE9F' }}>WhatsApp</a>
          <a href="https://instagram.com/yacayo.ve" className="text-[13.5px] py-1 no-underline hover:text-[#F4EEDF] transition-colors" style={{ color: '#B6AE9F' }}>@yacayo.ve</a>
        </FooterCol>
      </div>

      {/* Bottom bar */}
      <div
        className="relative mx-auto font-mono text-[11px] flex flex-col gap-2"
        style={{
          maxWidth: '1280px',
          marginTop: '48px',
          paddingTop: '22px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          letterSpacing: '0.04em',
          color: '#6c655a',
        }}
      >
        <span>© 2026 YaCayó · VE · Verifica. Concilia. Continúa.</span>
        <span style={{ color: '#9bbd9f' }}>● operativo · soluciones a la medida</span>
      </div>
    </footer>
  )
}