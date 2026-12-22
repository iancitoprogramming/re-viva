import Link from 'next/link'
import { INSTAGRAM_URL, PLAN_CTA_HREF } from '@/lib/constants'

const GOLD    = '#C9A84C'
const IVORY   = '#F5F2E7'
const IVORY60 = 'rgba(245,242,231,0.60)'
const GLASS   = 'rgba(255,255,255,0.035)'
const BORDER  = 'rgba(201,168,76,0.13)'

export default function Resultados() {
  return (
    <section
      data-reveal
      className="px-6 py-24"
      style={{
        background:
          'radial-gradient(ellipse at 20% 50%, rgba(201,168,76,0.05) 0%, transparent 50%), #0a0a08',
      }}
    >
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="mb-12" data-reveal-child>
          <p className="text-xs font-semibold tracking-widest uppercase mb-4"
             style={{ color: GOLD }}>
            Resultados reales
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl leading-tight mb-4"
              style={{ color: IVORY }}
              data-gold-underline>
            Esto es lo que pasa cuando hay método.
          </h2>
          <p className="text-base max-w-md leading-relaxed"
             style={{ color: IVORY60 }}>
            Las transformaciones hablan solas. Seguí <strong style={{ color: IVORY }}>@igztrainer</strong> para ver casos reales de personas que pasaron por el proceso.
          </p>
        </div>

        {/* Instagram card — glass */}
        <div
          data-card-reveal
          className="rounded-3xl p-8 sm:p-12 flex flex-col sm:flex-row items-center gap-8"
          style={{
            background: GLASS,
            border: `1px solid ${BORDER}`,
            backdropFilter: 'blur(14px)',
          }}
        >

          {/* Ícono Instagram */}
          <div className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm"
               style={{ background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)' }}>
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
            </svg>
          </div>

          {/* Texto + botones */}
          <div className="flex-1 text-center sm:text-left">
            <p className="font-serif text-xl mb-1" style={{ color: IVORY }}>@igztrainer</p>
            <p className="text-sm mb-5 leading-relaxed" style={{ color: IVORY60 }}>
              Transformaciones reales, contenido educativo y el proceso de adentro hacia afuera.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 font-semibold px-6 py-3 rounded-xl text-sm transition-all active:scale-[0.98]"
                style={{ background: GOLD, color: '#0a0a08' }}
              >
                Ver resultados en Instagram
              </a>
              <Link
                href={PLAN_CTA_HREF}
            target="_blank"
            rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 font-semibold px-6 py-3 rounded-xl text-sm transition-all"
                style={{
                  border: `1px solid ${BORDER}`,
                  color: GOLD,
                  background: 'transparent',
                }}
              >
                Empezar mi proceso →
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
