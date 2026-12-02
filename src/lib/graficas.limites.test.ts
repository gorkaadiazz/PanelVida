// Casos límite de los cálculos de anillos y barras y de formatearEurosCorto:
// cambio de día, mes y año en hora de Madrid, horario de verano, valores raros.
import { describe, expect, it } from 'vitest'
import { formatearEurosCorto } from './dinero'
import { fraccionCuentaAtras, normalizarBarras, porcentajeDelDia, porcentajeSemanal, tareasDeHoy } from './graficas'

const hecha = (hecha_en: string) => ({ hecha: true, hecha_en, fecha_limite: null })
const pendiente = (fecha_limite: string | null) => ({ hecha: false, hecha_en: null, fecha_limite })

describe('tareasDeHoy: límites de día en Madrid', () => {
  it('cambio de año: 23:30 UTC del 31/12 ya es 1/1 en Madrid (UTC+1)', () => {
    expect(tareasDeHoy([hecha('2026-12-31T23:30:00Z')], '2027-01-01')).toEqual({ hechas: 1, total: 1 })
    expect(tareasDeHoy([hecha('2026-12-31T23:30:00Z')], '2026-12-31')).toEqual({ hechas: 0, total: 0 })
    // 22:59:59 UTC sigue siendo 31/12 (23:59:59 en Madrid)
    expect(tareasDeHoy([hecha('2026-12-31T22:59:59Z')], '2026-12-31')).toEqual({ hechas: 1, total: 1 })
  })
  it('cambio de mes con horario de verano (UTC+2): 22:30 UTC del 31/05 es 1/6', () => {
    expect(tareasDeHoy([hecha('2026-05-31T22:30:00Z')], '2026-06-01')).toEqual({ hechas: 1, total: 1 })
    expect(tareasDeHoy([hecha('2026-05-31T21:59:59Z')], '2026-05-31')).toEqual({ hechas: 1, total: 1 })
  })
  it('día del cambio a verano (29/03/2026): 00:30 local = 23:30 UTC del 28', () => {
    expect(tareasDeHoy([hecha('2026-03-28T23:30:00Z')], '2026-03-29')).toEqual({ hechas: 1, total: 1 })
    // 22:30 UTC del 29 ya es 00:30 del 30 (UTC+2)
    expect(tareasDeHoy([hecha('2026-03-29T22:30:00Z')], '2026-03-30')).toEqual({ hechas: 1, total: 1 })
  })
  it('día del cambio a invierno (25/10/2026): 22:30 UTC del 24 es 00:30 del 25', () => {
    expect(tareasDeHoy([hecha('2026-10-24T22:30:00Z')], '2026-10-25')).toEqual({ hechas: 1, total: 1 })
    // 23:30 UTC del 25 ya es 00:30 del 26 (UTC+1)
    expect(tareasDeHoy([hecha('2026-10-25T23:30:00Z')], '2026-10-26')).toEqual({ hechas: 1, total: 1 })
    expect(tareasDeHoy([hecha('2026-10-25T22:30:00Z')], '2026-10-25')).toEqual({ hechas: 1, total: 1 })
  })
  it('instante con desfase explícito se interpreta igual', () => {
    expect(tareasDeHoy([hecha('2027-01-01T00:15:00+01:00')], '2027-01-01')).toEqual({ hechas: 1, total: 1 })
  })
  it('pendientes: atrasadas del año anterior cuentan, las de mañana no', () => {
    const r = tareasDeHoy([pendiente('2026-12-31'), pendiente('2027-01-01'), pendiente('2027-01-02')], '2027-01-01')
    expect(r).toEqual({ hechas: 0, total: 2 })
  })
  it('hecha con fecha límite futura cuenta si se hizo hoy', () => {
    expect(tareasDeHoy([{ hecha: true, hecha_en: '2026-12-02T09:00:00Z', fecha_limite: '2027-03-01' }], '2026-12-02')).toEqual({ hechas: 1, total: 1 })
  })
})

describe('porcentajeDelDia: límites', () => {
  it('hechas por encima del total se acotan al 100 %', () => {
    expect(porcentajeDelDia({ habitos: { hechas: 5, total: 3 }, tareas: { hechas: 0, total: 0 }, meta: null })).toBe(100)
  })
  it('meta negativa cuenta como 0 y meta NaN se ignora', () => {
    expect(porcentajeDelDia({ habitos: { hechas: 1, total: 1 }, tareas: { hechas: 0, total: 0 }, meta: -40 })).toBe(50)
    expect(porcentajeDelDia({ habitos: { hechas: 1, total: 1 }, tareas: { hechas: 0, total: 0 }, meta: Number.NaN })).toBe(100)
  })
  it('redondeo de medias: 1/3 y 0 → 17', () => {
    expect(porcentajeDelDia({ habitos: { hechas: 1, total: 3 }, tareas: { hechas: 0, total: 1 }, meta: null })).toBe(17)
  })
  it('todo hecho da 100 y nada hecho da 0', () => {
    expect(porcentajeDelDia({ habitos: { hechas: 3, total: 3 }, tareas: { hechas: 2, total: 2 }, meta: 100 })).toBe(100)
    expect(porcentajeDelDia({ habitos: { hechas: 0, total: 3 }, tareas: { hechas: 0, total: 2 }, meta: 0 })).toBe(0)
  })
})

describe('porcentajeSemanal: límites', () => {
  it('un día de siete redondea a 14 y seis a 86', () => {
    const fila = (n: number) => Array.from({ length: 7 }, (_, i) => ({ hecho: i < n }))
    expect(porcentajeSemanal(fila(1))).toBe(14)
    expect(porcentajeSemanal(fila(6))).toBe(86)
    expect(porcentajeSemanal(fila(0))).toBe(0)
  })
})

describe('fraccionCuentaAtras: límites', () => {
  it('mañana, el día 29 y el 31', () => {
    expect(fraccionCuentaAtras(1)).toBeCloseTo(29 / 30)
    expect(fraccionCuentaAtras(29)).toBeCloseTo(1 / 30)
    expect(fraccionCuentaAtras(31)).toBe(0)
  })
  it('horizonte no finito o negativo da 0, nunca NaN', () => {
    expect(fraccionCuentaAtras(5, Number.NaN)).toBe(0)
    expect(fraccionCuentaAtras(5, Number.POSITIVE_INFINITY)).toBe(0)
    expect(fraccionCuentaAtras(5, -10)).toBe(0)
    expect(fraccionCuentaAtras(Number.POSITIVE_INFINITY)).toBe(0)
  })
})

describe('normalizarBarras: límites', () => {
  const dentro = (r: ReturnType<typeof normalizarBarras>) => {
    expect(r.cero).toBeGreaterThanOrEqual(0)
    expect(r.cero).toBeLessThanOrEqual(1)
    for (const b of r.barras) {
      expect(Number.isFinite(b.y)).toBe(true)
      expect(b.alto).toBeGreaterThanOrEqual(0)
      expect(b.y).toBeGreaterThanOrEqual(-1e-12)
      expect(b.y + b.alto).toBeLessThanOrEqual(1 + 1e-12)
    }
  }
  it('−0 se trata como 0 (no es barra negativa)', () => {
    expect(normalizarBarras([-0, 10]).barras[0]).toEqual({ y: 1, alto: 0, negativa: false })
  })
  it('infinitos se tratan como 0', () => {
    const r = normalizarBarras([Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY, 10])
    expect(r.barras[0].alto).toBe(0)
    expect(r.barras[1].alto).toBe(0)
    expect(r.barras[2]).toEqual({ y: 0, alto: 1, negativa: false })
  })
  it('una sola barra negativa ocupa todo el alto', () => {
    expect(normalizarBarras([-1])).toEqual({ cero: 0, barras: [{ y: 0, alto: 1, negativa: true }] })
  })
  it('alto mínimo máximo (0,5) con positivos y negativos desiguales sigue dentro', () => {
    const r = normalizarBarras([1000, -1, 1, -1000], 0.5)
    expect(r.cero).toBe(0.5)
    for (const b of r.barras) expect(b.alto).toBeCloseTo(0.5)
    dentro(r)
  })
  it('alto mínimo con un negativo minúsculo frente a un positivo enorme deja sitio debajo del cero', () => {
    const r = normalizarBarras([99_999_999_999, -1], 0.1)
    expect(r.cero).toBeCloseTo(0.9)
    expect(r.barras[1].alto).toBeCloseTo(0.1)
    dentro(r)
  })
  it('alto mínimo negativo se ignora', () => {
    expect(normalizarBarras([1, 1000], -0.3)).toEqual(normalizarBarras([1, 1000]))
  })
  it('barrido: siempre dentro de 0-1 con céntimos con signo y mínimos variados', () => {
    const series = [
      [12050, -3399, 0, 1, -1, 250000],
      [-5, -5, -5],
      [7, 7, 7],
      [0, 0, -0],
      [123456789, -987654321, 42, -42, 0, 1],
    ]
    for (const s of series) for (const m of [0, 0.01, 4 / 72, 0.25, 0.5]) dentro(normalizarBarras(s, m))
  })
})

describe('formatearEurosCorto: límites', () => {
  const corto = (c: number) => formatearEurosCorto(c).replace(/\s/g, ' ')
  it('trabaja en céntimos enteros y redondea a euro', () => {
    expect(corto(1)).toBe('0 €')
    expect(corto(49)).toBe('0 €')
    expect(corto(50)).toBe('1 €')
    expect(corto(99949)).toBe('999 €')
  })
  it('lo que redondea a 1000 € ya se abrevia («1 mil €», no «1000 €»)', () => {
    expect(corto(99950)).toBe('1 mil €')
    expect(corto(99999)).toBe('1 mil €')
    expect(corto(-99950)).toBe('−1 mil €')
    expect(corto(100000)).toBe('1 mil €')
  })
  it('−0 y negativos que redondean a 0 se muestran como «0 €»', () => {
    expect(corto(-0)).toBe('0 €')
    expect(corto(-49)).toBe('0 €')
    expect(corto(-50)).toBe('−1 €')
    expect(corto(-12050)).toBe('−121 €')
  })
  it('millones y el paso de «mil» a «M»', () => {
    expect(corto(99_995_000)).toBe('1 M €')
    expect(corto(100_000_000)).toBe('1 M €')
    expect(corto(-250_000_000)).toBe('−2,5 M €')
    expect(corto(1_000_000_000_00)).toBe('1000 M €')
  })
  it('usa el menos tipográfico, nunca el guion', () => {
    expect(formatearEurosCorto(-150000)).not.toMatch(/-/)
    expect(formatearEurosCorto(-150000).startsWith('−')).toBe(true)
  })
})
