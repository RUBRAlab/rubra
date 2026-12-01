import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { useLanguage } from '../i18n/LanguageContext'
import { PageNav } from '../components/PageNav'
import { SiteFooter, FloatingWhatsApp } from '../components/SiteFooter'
import { casosDeUso, FUNCIONES, INDUSTRIAS, type Funcion, type Industria } from './data'
import { DETALLES } from './detalles'

export const COPY = {
  es: {
    metaTitle: 'Casos de uso | RUBRA lab: qué puede automatizar tu negocio',
    metaDescription: 'Cobrar cuotas por débito, responder WhatsApp con un agente, tomar pedidos mayoristas, controlar gastos de obra. Tareas concretas que ya resolvimos en negocios reales.',
    kicker: 'Casos de uso',
    titleParts: ['Tareas que tu negocio', 'puede dejar de hacer a mano.'],
    intro: 'Cada una sale de un proyecto real que construimos. Filtrá por lo que te importa y mirá cómo funciona, paso a paso.',
    funcion: 'Función',
    industria: 'Industria',
    todas: 'Todas',
    todasIndustrias: 'Todas las industrias',
    ejecucion: 'Así funciona',
    prueba: 'Dónde lo hicimos',
    vacio: 'No hay casos con esa combinación todavía. Probá con otro filtro.',
    resultados: (n: number) => (n === 1 ? '1 caso' : `${n} casos`),
    ctaQuestion: '¿Qué tarea te come el día?',
    ctaText: 'Contanos cuál es y te decimos si se puede automatizar, cuánto lleva y cuánto cuesta.',
    ctaLink: 'Contanos',
    verCasos: 'Ver los casos completos',
    verDetalle: 'Ver cómo funciona',
  },
  en: {
    metaTitle: 'Use cases | RUBRA lab: what your business can automate',
    metaDescription: 'Collect fees by direct debit, answer WhatsApp with an agent, take wholesale orders, track construction spending. Concrete tasks we already solved for real businesses.',
    kicker: 'Use cases',
    titleParts: ['Tasks your business', 'can stop doing by hand.'],
    intro: 'Each one comes from a real project we built. Filter by what matters to you and see how it works, step by step.',
    funcion: 'Function',
    industria: 'Industry',
    todas: 'All',
    todasIndustrias: 'All industries',
    ejecucion: 'How it works',
    prueba: 'Where we built it',
    vacio: 'No use cases for that combination yet. Try another filter.',
    resultados: (n: number) => (n === 1 ? '1 use case' : `${n} use cases`),
    ctaQuestion: 'Which task eats up your day?',
    ctaText: 'Tell us which one and we’ll tell you whether it can be automated, how long it takes and what it costs.',
    ctaLink: 'Tell us',
    verCasos: 'See the full case studies',
    verDetalle: 'See how it works',
  },
} as const

const pill = (activo: boolean) =>
  `px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
    activo ? 'bg-ink text-white border-ink' : 'bg-white text-stone-700 border-stone-200 hover:border-stone-300'
  }`

export default function CasosDeUso() {
  const { language, lp } = useLanguage()
  const c = COPY[language]
  const [funcion, setFuncion] = useState<Funcion | null>(null)
  const [industria, setIndustria] = useState<Industria | null>(null)

  usePageMeta({ title: c.metaTitle, description: c.metaDescription, path: '/casos-de-uso' })

  // Un caso sin industrias sirve para todas, así que aparece con cualquier filtro de industria.
  const visibles = casosDeUso.filter(
    (caso) =>
      (!funcion || caso.funcion === funcion) &&
      (!industria || caso.industrias.length === 0 || caso.industrias.includes(industria)),
  )

  return (
    <div className="min-h-screen bg-canvas">
      <PageNav />

      <main className="pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-widest text-green-600 uppercase mb-4">{c.kicker}</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold tracking-[-0.04em] leading-[1.02] text-ink mb-6">
            {c.titleParts[0]}<br />{c.titleParts[1]}
          </h1>
          <p className="text-lg text-stone-600 leading-relaxed max-w-2xl mb-12">{c.intro}</p>

          <div className="flex flex-col gap-5 mb-10">
            <div>
              <p className="text-[0.7rem] font-semibold tracking-widest text-stone-500 uppercase mb-3">{c.funcion}</p>
              <div className="flex flex-wrap gap-2">
                <button type="button" className={pill(funcion === null)} onClick={() => setFuncion(null)} aria-pressed={funcion === null}>
                  {c.todas}
                </button>
                {(Object.keys(FUNCIONES) as Funcion[]).map((f) => (
                  <button key={f} type="button" className={pill(funcion === f)} onClick={() => setFuncion(f)} aria-pressed={funcion === f}>
                    {FUNCIONES[f][language]}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[0.7rem] font-semibold tracking-widest text-stone-500 uppercase mb-3">{c.industria}</p>
              <div className="flex flex-wrap gap-2">
                <button type="button" className={pill(industria === null)} onClick={() => setIndustria(null)} aria-pressed={industria === null}>
                  {c.todas}
                </button>
                {(Object.keys(INDUSTRIAS) as Industria[]).map((i) => (
                  <button key={i} type="button" className={pill(industria === i)} onClick={() => setIndustria(i)} aria-pressed={industria === i}>
                    {INDUSTRIAS[i][language]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className="text-sm text-stone-500 mb-5" aria-live="polite">{c.resultados(visibles.length)}</p>

          {visibles.length === 0 ? (
            <p className="text-stone-600 bg-white rounded-[2rem] border border-stone-200 p-8">{c.vacio}</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibles.map((caso) => {
                const t = caso[language]
                const detalle = DETALLES[caso.id]
                const industrias = caso.industrias.length
                  ? caso.industrias.map((i) => INDUSTRIAS[i][language]).join(' · ')
                  : c.todasIndustrias
                return (
                  <article
                    key={caso.id}
                    id={caso.id}
                    className="flex flex-col bg-white rounded-[2rem] p-6 md:p-7 border border-stone-200"
                  >
                    <p className="text-[0.7rem] font-semibold tracking-widest text-green-600 uppercase mb-3">
                      {FUNCIONES[caso.funcion][language]}
                    </p>
                    <h2 className="font-display text-xl md:text-2xl font-semibold tracking-tight text-ink mb-3 leading-tight">
                      {detalle ? (
                        <Link to={lp(`/casos-de-uso/${detalle.slug}`)} className="hover:text-green-700 transition-colors">
                          {t.titulo}
                        </Link>
                      ) : (
                        t.titulo
                      )}
                    </h2>
                    <p className="text-stone-600 leading-relaxed mb-6">{t.dolor}</p>

                    <p className="text-[0.7rem] font-semibold tracking-widest text-stone-500 uppercase mb-3">{c.ejecucion}</p>
                    <ol className="relative flex flex-col gap-3 mb-6 flex-1 border-l border-stone-200 ml-2">
                      {t.pasos.map((paso, n) => (
                        <li key={n} className="pl-5 relative text-sm text-stone-700 leading-snug">
                          <span
                            className={`absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full ${
                              n === t.pasos.length - 1 ? 'bg-green-600' : 'bg-stone-300'
                            }`}
                            aria-hidden="true"
                          />
                          {paso}
                        </li>
                      ))}
                    </ol>

                    <div className="pt-4 border-t border-stone-200">
                      <p className="text-[0.7rem] font-semibold tracking-widest text-stone-500 uppercase mb-1">{c.prueba}</p>
                      <p className="text-sm text-ink leading-snug mb-2">{t.prueba}</p>
                      <p className="text-xs text-stone-500">{industrias}</p>
                      {detalle && (
                        <Link
                          to={lp(`/casos-de-uso/${detalle.slug}`)}
                          className="inline-flex items-center gap-2 text-sm text-ink font-medium mt-4 group"
                        >
                          {c.verDetalle} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          )}

          <div className="mt-16 md:mt-20 bg-ink rounded-[2.5rem] px-8 py-12 md:px-14 md:py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-xl">
              <p className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.03em] text-white leading-tight mb-3">
                {c.ctaQuestion}
              </p>
              <p className="text-stone-400 leading-relaxed">{c.ctaText}</p>
            </div>
            <div className="flex flex-col gap-4 shrink-0">
              <a
                href={lp('/#contacto')}
                className="inline-flex items-center justify-center gap-2 bg-green-400 text-green-950 px-7 py-4 rounded-full font-semibold hover:bg-green-300 transition-colors"
              >
                {c.ctaLink} <ArrowRight className="w-4 h-4" />
              </a>
              <Link to={lp('/casos')} className="text-sm text-stone-400 hover:text-white transition-colors text-center">
                {c.verCasos}
              </Link>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  )
}
