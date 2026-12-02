import type { CSSProperties } from 'react'
import { fraccion, normalizarBarras } from '../lib/graficas'

// Gráficas de barras en SVG propio, sin librerías. El crecimiento al aparecer
// es CSS (base.css, «Anillos y barras»): solo transform.

const ANCHO = 300
const ALTO = 72
const BARRA = 18
/** Alto mínimo (unidades del viewBox, ≈ px) de una barra con valor distinto de 0. */
const ALTO_MINIMO = 4

export interface DatoBarra {
  clave: string
  /** Rótulo corto bajo la barra («nov.»). */
  etiqueta: string
  /** Nombre completo para la etiqueta accesible («noviembre de 2026»). */
  nombre: string
  /** Valor con signo (p. ej. céntimos). */
  valor: number
  /** Valor ya formateado para leerlo bajo la barra. */
  texto: string
}

interface PropsBarras {
  datos: DatoBarra[]
  /** Título de la gráfica para la etiqueta accesible. */
  titulo: string
  /** Índice de la barra destacada en lima (por defecto, la última). */
  actual?: number
  /** Texto añadido a la barra destacada en la etiqueta («este mes»). */
  textoActual?: string
}

/**
 * Barras verticales: la destacada en el color de progreso y el resto en gris.
 * Las negativas bajan desde la línea de cero. Debajo de cada barra va su
 * valor y su rótulo en texto; el conjunto es role="img" con todo dicho en la
 * etiqueta.
 */
export function Barras({ datos, titulo, actual = datos.length - 1, textoActual = 'actual' }: PropsBarras) {
  const { cero, barras } = normalizarBarras(
    datos.map((d) => d.valor),
    ALTO_MINIMO / ALTO,
  )
  const hueco = ANCHO / Math.max(1, datos.length)
  const yCero = cero * ALTO
  const etiqueta = `${titulo}: ${datos.map((d, i) => `${d.nombre}${i === actual ? ` (${textoActual})` : ''}, ${d.texto}`).join('; ')}`

  return (
    <div className="barras" role="img" aria-label={etiqueta} style={{ '--n': datos.length } as CSSProperties}>
      <svg className="barras__svg" viewBox={`0 0 ${ANCHO} ${ALTO}`} aria-hidden="true" focusable="false">
        {barras.map((b, i) => {
          const alto = b.alto * ALTO
          if (alto < 0.5) return null
          return (
            <rect
              key={datos[i].clave}
              className={`barras__barra${i === actual ? ' barras__barra--actual' : ''}${b.negativa ? ' barras__barra--negativa' : ''}`}
              x={i * hueco + (hueco - BARRA) / 2}
              y={b.y * ALTO}
              width={BARRA}
              height={alto}
              rx={Math.min(BARRA / 2, alto / 2)}
              style={{ '--i': i } as CSSProperties}
            />
          )
        })}
        <line className="barras__cero" x1={0} x2={ANCHO} y1={yCero} y2={yCero} />
      </svg>
      <ol className="barras__rotulos" aria-hidden="true">
        {datos.map((d, i) => (
          <li key={d.clave} className={i === actual ? 'barras__rotulo barras__rotulo--actual' : 'barras__rotulo'}>
            <span className={`num${d.valor < 0 ? ' text-danger' : ''}`}>{d.texto}</span>
            <span>{d.etiqueta}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

interface PropsBarra {
  /** Rótulo visible («Hábitos»). */
  rotulo: string
  /** Cifra visible a la derecha («2/3», «45 %»). */
  texto: string
  /** Etiqueta accesible («Hábitos de hoy: 2 de 3»). */
  etiqueta: string
  hechas: number
  total: number
}

/** Barra horizontal con su rótulo y su cifra escritos encima. */
export function BarraProgreso({ rotulo, texto, etiqueta, hechas, total }: PropsBarra) {
  return (
    <div className="barra-fila">
      <div className="barra-fila__cab" aria-hidden="true">
        <span>{rotulo}</span>
        <span className="num barra-fila__cifra">{texto}</span>
      </div>
      <div className="barra" role="img" aria-label={etiqueta}>
        <div className="barra__relleno" style={{ '--valor': fraccion(hechas, total) } as CSSProperties} />
      </div>
    </div>
  )
}
