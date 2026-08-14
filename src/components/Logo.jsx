/**
 * Monograma RC. `variant="blanco"` lo pinta en blanco/amarillo para fondos oscuros.
 * Si tienes el logo original en PNG, colócalo en `public/logo.png` y reemplaza
 * este SVG por: <img src="/logo.png" alt="RC" height={size} />
 */
export default function Logo({ size = 44, variant = 'color', className = '' }) {
  const letra = variant === 'blanco' ? '#FFFFFF' : '#271F8C'
  const flecha = '#FED501'

  return (
    <svg
      className={className}
      height={size}
      viewBox="0 0 220 200"
      role="img"
      aria-label="RC, Contador Público"
      style={{ display: 'block', width: 'auto' }}
    >
      <g
        fill={letra}
        fontFamily="'Playfair Display', Georgia, 'Times New Roman', serif"
        fontWeight="700"
      >
        <text x="4" y="165" fontSize="200">
          R
        </text>
        <text x="96" y="165" fontSize="200">
          C
        </text>
      </g>
      <g fill={letra}>
        <rect x="86" y="120" width="14" height="48" />
        <rect x="105" y="132" width="14" height="36" />
      </g>
      <path
        d="M8 172 C 46 172, 96 150, 132 104 L 118 96 L 160 78 L 156 124 L 143 116 C 104 168, 52 182, 8 180 Z"
        fill={flecha}
      />
    </svg>
  )
}
