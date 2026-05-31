export default function Sticker() {
  return (
    <>
      <style>{`
        @keyframes sticker-spin {
          to { transform: rotate(360deg); }
        }
        .sticker-rotate {
          animation: sticker-spin 18s linear infinite;
        }
      `}</style>
      <div
        className="sticker-rotate absolute"
        style={{
          width: '130px',
          height: '130px',
          right: '-22px',
          top: '-22px',
          zIndex: 10,
        }}
      >
        <svg viewBox="0 0 130 130" width="130" height="130">
          <defs>
            <path id="curve" d="M 65,65 m -52,0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0" />
            <linearGradient id="embG" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#D9402A" />
              <stop offset="0.5" stopColor="#E97A1F" />
              <stop offset="1" stopColor="#F4B731" />
            </linearGradient>
          </defs>
          <circle cx="65" cy="65" r="62" fill="#18140F" />
          <circle cx="65" cy="65" r="58" fill="none" stroke="rgba(255,255,255,0.10)" strokeDasharray="2 5" />
          <circle cx="65" cy="65" r="26" fill="url(#embG)" />
          <text
            fontFamily="monospace"
            fontSize="11"
            fontWeight="600"
            fill="#F4EEDF"
            letterSpacing="3"
          >
            <textPath href="#curve" startOffset="0">
              VERIFICA · CONCILIA · CONTINÚA · HECHO POR Y PARA VENEZOLANOS ·{' '}
            </textPath>
          </text>
        </svg>
      </div>
    </>
  )
}