import { describe, expect, it } from 'vitest'
import {
  aPorcentaje,
  fraccion,
  fraccionCuentaAtras,
  normalizarBarras,
  porcentajeDelDia,
  porcentajeSemanal,
  tareasDeHoy,
} from './graficas'

describe('fraccion', () => {
  it('divide y acota a 0-1', () => {
    expect(fraccion(2, 3)).toBeCloseTo(2 / 3)
    expect(fraccion(5, 3)).toBe(1)
    expect(fraccion(-1, 3)).toBe(0)
  })
  it('sin total o con valores raros da 0', () => {
    expect(fraccion(1, 0)).toBe(0)
    expect(fraccion(1, -2)).toBe(0)
    expect(fraccion(Number.NaN, 3)).toBe(0)
    expect(fraccion(1, Number.POSITIVE_INFINITY)).toBe(0)
  })
})

describe('aPorcentaje', () => {
  it('redondea y acota', () => {
    expect(aPorcentaje(2 / 3)).toBe(67)
    expect(aPorcentaje(1.5)).toBe(100)
    expect(aPorcentaje(-0.2)).toBe(0)
    expect(aPorcentaje(Number.NaN)).toBe(0)
  })
})

describe('tareasDeHoy', () => {
  const hoy = '2026-12-02'
  it('cuenta hechas hoy en hora de Madrid y pendientes de hoy o atrasadas', () => {
    const r = tareasDeHoy(
      [
        { hecha: true, hecha_en: '2026-12-02T10:00:00Z', fecha_limite: null },
        // 23:30 UTC del 1 = 00:30 del 2 en Madrid: cuenta como hoy
        { hecha: true, hecha_en: '2026-12-01T23:30:00Z', fecha_limite: null },
        { hecha: true, hecha_en: '2026-12-01T10:00:00Z', fecha_limite: null }, // ayer
        { hecha: false, hecha_en: null, fecha_limite: '2026-12-02' }, // vence hoy
        { hecha: false, hecha_en: null, fecha_limite: '2026-11-20' }, // atrasada
        { hecha: false, hecha_en: null, fecha_limite: '2026-12-10' }, // futura: no
        { hecha: false, hecha_en: null, fecha_limite: null }, // sin fecha: no
      ],
      hoy,
    )
    expect(r).toEqual({ hechas: 2, total: 4 })
  })
  it('sin tareas da 0/0', () => {
    expect(tareasDeHoy([], hoy)).toEqual({ hechas: 0, total: 0 })
  })
  it('hecha sin instante no cuenta', () => {
    expect(tareasDeHoy([{ hecha: true, hecha_en: null, fecha_limite: hoy }], hoy)).toEqual({ hechas: 0, total: 0 })
  })
})

describe('porcentajeDelDia', () => {
  it('media de las partes que se pueden medir', () => {
    expect(porcentajeDelDia({ habitos: { hechas: 2, total: 4 }, tareas: { hechas: 1, total: 1 }, meta: 30 })).toBe(60)
  })
  it('ignora las partes sin total y la meta nula', () => {
    expect(porcentajeDelDia({ habitos: { hechas: 2, total: 3 }, tareas: { hechas: 0, total: 0 }, meta: null })).toBe(67)
    expect(porcentajeDelDia({ habitos: { hechas: 0, total: 0 }, tareas: { hechas: 0, total: 0 }, meta: 0 })).toBe(0)
  })
  it('null si no hay nada que medir', () => {
    expect(porcentajeDelDia({ habitos: { hechas: 0, total: 0 }, tareas: { hechas: 0, total: 0 }, meta: null })).toBeNull()
  })
  it('acota la meta a 0-100', () => {
    expect(porcentajeDelDia({ habitos: { hechas: 0, total: 0 }, tareas: { hechas: 0, total: 0 }, meta: 250 })).toBe(100)
  })
})

describe('porcentajeSemanal', () => {
  it('días hechos sobre días de la fila', () => {
    const dias = [true, false, true, true, false, false, true].map((hecho) => ({ hecho }))
    expect(porcentajeSemanal(dias)).toBe(57)
  })
  it('vacía o toda hecha', () => {
    expect(porcentajeSemanal([])).toBe(0)
    expect(porcentajeSemanal(Array.from({ length: 7 }, () => ({ hecho: true })))).toBe(100)
  })
})

describe('fraccionCuentaAtras', () => {
  it('se llena según se acerca el día', () => {
    expect(fraccionCuentaAtras(0)).toBe(1)
    expect(fraccionCuentaAtras(15)).toBe(0.5)
    expect(fraccionCuentaAtras(30)).toBe(0)
    expect(fraccionCuentaAtras(90)).toBe(0)
  })
  it('acota días negativos y horizontes raros', () => {
    expect(fraccionCuentaAtras(-3)).toBe(1)
    expect(fraccionCuentaAtras(3, 0)).toBe(0)
    expect(fraccionCuentaAtras(Number.NaN)).toBe(0)
    expect(fraccionCuentaAtras(5, 10)).toBe(0.5)
  })
})

describe('normalizarBarras', () => {
  it('solo positivos: cero abajo y la mayor ocupa todo el alto', () => {
    const r = normalizarBarras([50, 100, 0])
    expect(r.cero).toBe(1)
    expect(r.barras[1]).toEqual({ y: 0, alto: 1, negativa: false })
    expect(r.barras[0]).toEqual({ y: 0.5, alto: 0.5, negativa: false })
    expect(r.barras[2]).toEqual({ y: 1, alto: 0, negativa: false })
  })
  it('con negativos: el cero se reparte y las negativas bajan desde él', () => {
    const r = normalizarBarras([300, -100])
    expect(r.cero).toBe(0.75)
    expect(r.barras[0]).toEqual({ y: 0, alto: 0.75, negativa: false })
    expect(r.barras[1]).toEqual({ y: 0.75, alto: 0.25, negativa: true })
  })
  it('solo negativos: cero arriba', () => {
    const r = normalizarBarras([-10, -20])
    expect(r.cero).toBe(0)
    expect(r.barras[1]).toEqual({ y: 0, alto: 1, negativa: true })
  })
  it('todo a cero, vacío o valores raros no rompe', () => {
    expect(normalizarBarras([0, 0])).toEqual({ cero: 1, barras: [{ y: 1, alto: 0, negativa: false }, { y: 1, alto: 0, negativa: false }] })
    expect(normalizarBarras([])).toEqual({ cero: 1, barras: [] })
    expect(normalizarBarras([Number.NaN, 10]).barras[0]).toEqual({ y: 1, alto: 0, negativa: false })
  })
  it('con alto mínimo, las barras distintas de 0 se ven aunque haya un mes enorme', () => {
    const r = normalizarBarras([120_000_000, 500, 0, -300], 0.05)
    expect(r.barras[1].alto).toBeCloseTo(0.05)
    expect(r.barras[1].y).toBeCloseTo(r.cero - 0.05)
    expect(r.barras[2]).toEqual({ y: r.cero, alto: 0, negativa: false })
    expect(r.barras[3].alto).toBeCloseTo(0.05)
    expect(r.barras[3].negativa).toBe(true)
    // el cero deja sitio a la negativa mínima
    expect(r.cero).toBeLessThanOrEqual(0.95)
    for (const b of r.barras) {
      expect(b.y).toBeGreaterThanOrEqual(0)
      expect(b.y + b.alto).toBeLessThanOrEqual(1 + 1e-9)
    }
  })
  it('el alto mínimo no encoge las barras que ya lo superan y se acota a 0-0,5', () => {
    expect(normalizarBarras([50, 100], 0.05).barras).toEqual(normalizarBarras([50, 100]).barras)
    const r = normalizarBarras([1, 1000], 9)
    expect(r.barras[0].alto).toBe(0.5)
    expect(normalizarBarras([1, 1000], Number.NaN)).toEqual(normalizarBarras([1, 1000]))
  })
  it('importes enormes en céntimos siguen dentro de 0-1', () => {
    const r = normalizarBarras([99_999_999_999, -99_999_999_999])
    expect(r.cero).toBe(0.5)
    for (const b of r.barras) {
      expect(b.y).toBeGreaterThanOrEqual(0)
      expect(b.y + b.alto).toBeLessThanOrEqual(1)
    }
  })
})
