import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { normalizarImagen, normalizarPrecio, precioParaMostrar } from '../src/lib/suplementos/relevamiento'

describe('suplementos — precio pegado de ML', () => {
  it('lee el punto como separador de miles', () => {
    for (const crudo of ['24.693', '$24.693', '$ 24.693', '24693', '24.693,00']) {
      assert.deepEqual(normalizarPrecio(crudo), { precio: 24693 })
    }
  })
  it('rechaza lo que no es precio o está fuera de rango', () => {
    assert.deepEqual(normalizarPrecio('abc'), { error: 'precio_no_numerico' })
    assert.deepEqual(normalizarPrecio('24,69'), { error: 'precio_fuera_de_rango' })
    assert.deepEqual(normalizarPrecio('999.999'), { error: 'precio_fuera_de_rango' })
  })
  it('acepta un número ya guardado', () => {
    assert.deepEqual(normalizarPrecio(108000), { precio: 108000 })
  })
})

describe('suplementos — foto de ML', () => {
  it('pasa la imagen grande a la variante cuadrada de las tarjetas', () => {
    const r = normalizarImagen('https://http2.mlstatic.com/D_NQ_NP_2X_123456-MLA789-F.webp')
    assert.deepEqual(r, { url: 'https://http2.mlstatic.com/D_Q_NP_2X_123456-MLA789-V.webp' })
  })
  it('rechaza miniaturas y fotos de otros sitios', () => {
    assert.deepEqual(normalizarImagen('https://http2.mlstatic.com/D_Q_NP_123456-MLA789-I.webp'), { error: 'imagen_miniatura' })
    assert.deepEqual(normalizarImagen('https://ejemplo.com/foto.jpg'), { error: 'imagen_no_es_ml' })
  })
})

describe('suplementos — precio en la tarjeta', () => {
  const hoy = new Date('2026-12-11T15:00:00Z')
  it('muestra el precio con su fecha si es reciente', () => {
    const r = precioParaMostrar(108000, new Date('2026-12-07T15:00:00Z'), hoy)
    assert.equal(r?.texto, '$108.000')
    assert.match(r?.nota ?? '', /^precio al 7\/12/)
  })
  it('no muestra un número viejo ni uno sin fecha', () => {
    assert.equal(precioParaMostrar(108000, new Date('2026-10-01T15:00:00Z'), hoy), null)
    assert.equal(precioParaMostrar(108000, null, hoy), null)
    assert.equal(precioParaMostrar(null, new Date(), hoy), null)
  })
})
