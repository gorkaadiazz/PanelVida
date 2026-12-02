import type { CSSProperties, ReactNode } from 'react'
import { aPorcentaje } from '../lib/graficas'

// Anillo de progreso en SVG propio. El llenado al aparecer y la corrección al
// cambiar de valor son CSS (base.css, «Anillos y barras»): solo se anima
// stroke-dashoffset y, con movimiento reducido, aparece ya lleno.
//
// El SVG lleva role="img" y la etiqueta en español; el contenido del centro
// es solo visual (la etiqueta ya dice lo mismo), así que va aria-hidden.

interface Props {
  /** Progreso de 0 a 1 (se acota). */
  valor: number
  /** Etiqueta accesible, p. ej. «Hábitos de hoy: 2 de 3». */
  etiqueta: string
  /** Lado en px. */
  tamano?: number
  /** Grosor del trazo en px. */
  grosor?: number
  /** Cifra o texto del centro (opcional). */
  children?: ReactNode
  className?: string
}

export function Anillo({ valor, etiqueta, tamano = 64, grosor = 8, children, className }: Props) {
  const pct = aPorcentaje(valor)
  const c = tamano / 2
  const r = (tamano - grosor) / 2

  return (
    <span className={`anillo-caja${className ? ` ${className}` : ''}`} style={{ '--anillo-lado': `${tamano}px` } as CSSProperties}>
      <svg className="anillo" width={tamano} height={tamano} viewBox={`0 0 ${tamano} ${tamano}`} role="img" aria-label={etiqueta}>
        {/* Girado −90° para que empiece arriba y avance en el sentido del reloj */}
        <g transform={`rotate(-90 ${c} ${c})`}>
          <circle className="anillo__pista" cx={c} cy={c} r={r} strokeWidth={grosor} />
          <circle
            className={`anillo__valor${pct === 0 ? ' anillo__valor--cero' : ''}`}
            cx={c}
            cy={c}
            r={r}
            strokeWidth={grosor}
            pathLength={100}
            style={{ '--valor': pct } as CSSProperties}
          />
        </g>
      </svg>
      {children !== undefined && (
        <span className="anillo__centro" aria-hidden="true">
          {children}
        </span>
      )}
    </span>
  )
}
