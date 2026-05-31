const BANKS = [
  { p: '0134', c: '#D9402A' },
  { p: '0105', c: '#E97A1F' },
  { p: '0108', c: '#3F6BD9' },
  { p: '0151', c: '#5C8C3F' },
  { p: '0172', c: '#A14CC4' },
  { p: '0191', c: '#322B25' },
  { p: '0175', c: '#D9402A' },
  { p: '0114', c: '#0F8E8E' },
]

const AMOUNTS = [
  '12.480,00', '184.500,00', '3.250,00', '8.940,50',
  '22.100,00', '96.420,00', '1.840,00', '64.300,00',
  '7.250,00', '312.480,00', '4.900,00', '18.640,00',
]

const items = [...AMOUNTS, ...AMOUNTS].map((amt, i) => ({
  amt,
  bank: BANKS[i % BANKS.length],
  time: `2.${(i * 7 + 3) % 9}s`,
}))

export default function Marquee() {
  return (
    <div
      className="relative overflow-hidden marquee-mask"
      style={{
        marginTop: '56px',
        padding: '18px 0',
        borderTop: '1px solid rgba(24,20,15,0.09)',
        borderBottom: '1px solid rgba(24,20,15,0.09)',
        background: 'rgba(251,247,238,0.55)',
        zIndex: 2,
      }}
    >
      <div
        className="flex gap-6"
        style={{
          width: 'max-content',
          animation: 'marquee-scroll 35s linear infinite',
          willChange: 'transform',
        }}
      >
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-[10px] font-mono text-[12px] whitespace-nowrap"
            style={{ color: '#2A241E' }}
          >
            <span
              className="rounded-full"
              style={{
                width: '6px', height: '6px',
                background: '#4F9D6B',
                boxShadow: '0 0 0 3px rgba(79,157,107,0.16)',
                display: 'inline-block',
              }}
            />
            <span>validado</span>
            <span style={{ color: '#9A9285' }}>·</span>
            <span
              className="flex items-center justify-center font-mono font-semibold text-white"
              style={{
                minWidth: '36px',
                padding: '0 5px',
                height: '20px',
                borderRadius: '5px',
                fontSize: '9.5px',
                background: item.bank.c,
              }}
            >
              {item.bank.p}
            </span>
            <span style={{ color: '#9A9285' }}>·</span>
            <span style={{ color: '#18140F', fontWeight: 500 }}>Bs {item.amt}</span>
            <span style={{ color: '#9A9285' }}>·</span>
            <span style={{ color: '#6A6357' }}>{item.time}</span>
          </span>
        ))}
      </div>
    </div>
  )
}