// Qué es una foto y un precio válidos para el catálogo de suplementos.
//
// Copiado del esquema de Club de Piel (skincare-afiliados, src/lib/relevamiento.ts):
// las dos reglas viven en un solo lugar para que el admin y la página pública
// no tengan cada una su versión. No hay scraping: la foto y el precio los pega
// Ian a mano desde la publicación de Mercado Libre.

/** Rango razonable para un suplemento o elemento base en ARS. Sanity check. */
const PRECIO_MIN = 1_000
const PRECIO_MAX = 500_000

/** Pasado este tiempo, el precio se muestra como "a confirmar" en vez del número. */
export const DIAS_PRECIO_VIGENTE = 30

export type ErrorRelevamiento =
  | 'precio_no_numerico'
  | 'precio_fuera_de_rango'
  | 'imagen_no_es_ml'
  | 'imagen_miniatura'

export const MOTIVO: Record<ErrorRelevamiento, string> = {
  precio_no_numerico: 'El precio no se entiende como número.',
  precio_fuera_de_rango: `El precio está fuera del rango razonable ($${PRECIO_MIN.toLocaleString('es-AR')} a $${PRECIO_MAX.toLocaleString('es-AR')}).`,
  imagen_no_es_ml: 'La foto tiene que ser una URL de imagen de Mercado Libre (mlstatic.com).',
  imagen_miniatura: 'Esa foto es una miniatura: abrí la imagen grande de la publicación y copiá esa URL.',
}

/**
 * Acepta lo que se copie y pegue de Mercado Libre: `24.693`, `$24.693`,
 * `24693`, `24.693,00`, `$ 24.693`. En Argentina el punto es de miles y la
 * coma es decimal: un parser al revés convierte $24.693 en 24 pesos.
 */
export function normalizarPrecio(crudo: string | number): { precio: number } | { error: ErrorRelevamiento } {
  if (typeof crudo === 'number') crudo = String(Math.round(crudo))
  const limpio = crudo
    .replace(/\s/g, '')
    .replace(/^\$/, '')
    .replace(/ARS/gi, '')
    .replace(/\.(?=\d{3}\b)/g, '')
    .replace(/,\d{1,2}$/, '')

  if (!/^\d+$/.test(limpio)) return { error: 'precio_no_numerico' }
  const precio = Number(limpio)
  if (precio < PRECIO_MIN || precio > PRECIO_MAX) return { error: 'precio_fuera_de_rango' }
  return { precio }
}

/**
 * Valida la URL de la foto y la deja en la variante cuadrada con fondo blanco
 * (`-V.webp`), que es la que usan las tarjetas. Las miniaturas (sin `_2X_`) se
 * rechazan porque se ven pixeladas.
 */
export function normalizarImagen(crudo: string): { url: string } | { error: ErrorRelevamiento } {
  const limpio = crudo.trim().replace(/[<>]/g, '')
  if (!/^https:\/\/\S*mlstatic\.com\//i.test(limpio)) return { error: 'imagen_no_es_ml' }
  if (!/_2X_/.test(limpio)) return { error: 'imagen_miniatura' }

  const base = limpio.replace(/-[A-Z]\.(webp|jpg|jpeg|png).*$/i, '')
  const cuadrada = base.replace(/D_NQ_NP_/, 'D_Q_NP_')
  return { url: `${cuadrada}-V.webp` }
}

/** Precio con fecha: si el relevamiento es viejo, no se muestra el número. */
export function precioParaMostrar(
  precioArs: number | null,
  relevadoEn: Date | null,
  hoy: Date = new Date(),
): { texto: string; nota: string } | null {
  if (!precioArs) return null
  if (!relevadoEn) return null
  const dias = (hoy.getTime() - relevadoEn.getTime()) / 86_400_000
  if (dias > DIAS_PRECIO_VIGENTE) return null
  const fecha = relevadoEn.toLocaleDateString('es-AR', { day: 'numeric', month: 'numeric', timeZone: 'America/Argentina/Buenos_Aires' })
  return {
    texto: `$${Math.round(precioArs).toLocaleString('es-AR')}`,
    nota: `precio al ${fecha} · puede cambiar en Mercado Libre`,
  }
}
