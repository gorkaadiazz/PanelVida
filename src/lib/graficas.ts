// Cálculos puros de los anillos y las barras de Inicio y Hábitos.
// Sin React ni Supabase: reciben números o filas y devuelven fracciones
// (0-1) o porcentajes enteros (0-100) listos para pintar.

import { diaEnMadrid, type FechaDia } from './fechas'
import type { TareaBasica } from './tareas'

/** Días de la cuenta atrás que llenan el anillo del próximo examen. */
export const HORIZONTE_CUENTA_ATRAS = 30

/** Fracción `parte / total` acotada a 0-1. 0 si no hay total o no son números. */
export function fraccion(parte: number, total: number): number {
  if (!Number.isFinite(parte) || !Number.isFinite(total) || total <= 0) return 0
  return Math.min(1, Math.max(0, parte / total))
}

/** Fracción 0-1 → porcentaje entero 0-100 (redondeado). */
export function aPorcentaje(f: number): number {
  if (!Number.isFinite(f)) return 0
  return Math.round(Math.min(1, Math.max(0, f)) * 100)
}

export interface Recuento {
  hechas: number
  total: number
}

/**
 * Tareas de hoy: las hechas hoy (en hora de Madrid) frente a esas más las
 * pendientes que vencen hoy o ya están atrasadas. Las pendientes sin fecha o
 * con fecha futura no cuentan: no son «de hoy».
 */
export function tareasDeHoy(tareas: readonly Pick<TareaBasica, 'hecha' | 'hecha_en' | 'fecha_limite'>[], hoy: FechaDia): Recuento {
  let hechas = 0
  let pendientes = 0
  for (const t of tareas) {
    if (t.hecha) {
      if (t.hecha_en && diaEnMadrid(t.hecha_en) === hoy) hechas += 1
    } else if (t.fecha_limite && t.fecha_limite <= hoy) {
      pendientes += 1
    }
  }
  return { hechas, total: hechas + pendientes }
}

export interface PartesDelDia {
  habitos: Recuento
  tareas: Recuento
  /** Progreso de la meta de ahorro 0-100, o null si no hay meta. */
  meta: number | null
}

/**
 * % del día: la media de las partes que tienen algo que medir (hábitos con
 * total > 0, tareas con total > 0 y meta si existe), en entero 0-100.
 * null si no hay ninguna parte que medir.
 */
export function porcentajeDelDia({ habitos, tareas, meta }: PartesDelDia): number | null {
  const partes: number[] = []
  if (habitos.total > 0) partes.push(fraccion(habitos.hechas, habitos.total))
  if (tareas.total > 0) partes.push(fraccion(tareas.hechas, tareas.total))
  if (meta !== null && Number.isFinite(meta)) partes.push(fraccion(meta, 100))
  if (partes.length === 0) return null
  return aPorcentaje(partes.reduce((a, b) => a + b, 0) / partes.length)
}

/** Porcentaje 0-100 de días hechos en una fila de la cuadrícula (la semana). */
export function porcentajeSemanal(dias: readonly { hecho: boolean }[]): number {
  return aPorcentaje(fraccion(dias.filter((d) => d.hecho).length, dias.length))
}

/**
 * Fracción del anillo de cuenta atrás: se llena según se acerca el día.
 * Hoy (0 días) = 1; a `horizonte` días o más = 0.
 */
export function fraccionCuentaAtras(dias: number, horizonte: number = HORIZONTE_CUENTA_ATRAS): number {
  if (!Number.isFinite(dias) || !Number.isFinite(horizonte) || horizonte <= 0) return 0
  return Math.min(1, Math.max(0, 1 - dias / horizonte))
}

export interface BarraNormalizada {
  /** Borde superior de la barra, en fracción del alto (0 = arriba). */
  y: number
  /** Alto de la barra, en fracción del alto total (≥ 0). */
  alto: number
  negativa: boolean
}

export interface BarrasNormalizadas {
  /** Línea de cero, en fracción del alto (0 = arriba, 1 = abajo). */
  cero: number
  barras: BarraNormalizada[]
}

/**
 * Coloca valores con signo en un alto de 0 a 1: las positivas suben desde la
 * línea de cero y las negativas bajan. Sin negativos, el cero queda abajo;
 * sin positivos, arriba. Todo a cero: barras de alto 0 sobre el cero abajo.
 *
 * `altoMinimo` (fracción 0-0,5) da a toda barra con valor distinto de 0 ese
 * alto como mínimo, para que un mes enorme no haga desaparecer a los demás.
 * Solo cambia el dibujo: el importe se lee en el texto de cada barra. Las
 * barras con valor 0 siguen con alto 0.
 */
export function normalizarBarras(valores: readonly number[], altoMinimo = 0): BarrasNormalizadas {
  const limpios = valores.map((v) => (Number.isFinite(v) ? v : 0))
  const minimo = Number.isFinite(altoMinimo) ? Math.min(0.5, Math.max(0, altoMinimo)) : 0
  const maxPos = Math.max(0, ...limpios)
  const maxNeg = Math.max(0, ...limpios.map((v) => -v))
  const rango = maxPos + maxNeg
  let cero = rango > 0 ? maxPos / rango : 1
  // Que el mínimo quepa a cada lado del cero que tenga barras
  if (maxPos > 0) cero = Math.max(cero, minimo)
  if (maxNeg > 0) cero = Math.min(cero, 1 - minimo)
  const barras = limpios.map((v) => {
    if (v === 0) return { y: cero, alto: 0, negativa: false }
    if (v < 0) {
      const alto = Math.max(minimo, (-v / maxNeg) * (1 - cero))
      return { y: cero, alto, negativa: true }
    }
    const alto = Math.max(minimo, (v / maxPos) * cero)
    return { y: cero - alto, alto, negativa: false }
  })
  return { cero, barras }
}
