import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { useLanguage } from '../i18n/LanguageContext'
import { PageNav } from '../components/PageNav'
import { SiteFooter, FloatingWhatsApp } from '../components/SiteFooter'
import { casosDeUso, FUNCIONES, INDUSTRIAS } from './data'
import { DETALLES, detallePorSlug } from './detalles'

const COPY = {
  es: {
    volver: 'Casos de uso',
    pasos: 'Así funciona, paso a paso',
    incluye: 'Qué incluye',
    donde: 'Dónde lo hicimos',
    verCaso: 'Leer el caso completo',
    costo: 'Cuánto lleva y cuánto cuesta',
    faq: 'Preguntas frecuentes',
    relacionados: 'Otras tareas que se pueden automatizar',
    ctaQuestion: '¿Tu negocio tiene esta tarea?',
    ctaText: 'Contanos cómo la resuelven hoy y te decimos qué se puede automatizar, cuánto lleva y cuánto cuesta.',
    ctaLink: 'Contanos',
    todas: 'Todas las industrias',
  },
  en: {
    volver: 'Use cases',
    pasos: 'How it works, step by step',
    incluye: 'What’s included',
    donde: 'Where we built it',
    verCaso: 'Read the full case study',
    costo: 'How long it takes and what it costs',
    faq: 'FAQ',
    relacionados: 'Other tasks you can automate',
    ctaQuestion: 'Does your business have this task?',
    ctaText: 'Tell us how you handle it today and we’ll tell you what can be automated, how long it takes and what it costs.',
    ctaLink: 'Tell us',
    todas: 'All industries',
  },
} as const

const h2 = 'font-display text-2xl md:text-3xl font-semibold tracking-[-0.03em] text-ink mb-5'

export default function CasoDeUsoDetalle() {
  const { slug } = useParams<{ slug: string }>()
  const { language, lp } = useLanguage()
  const c = COPY[language]
  const encontrado = slug ? detallePorSlug(slug) : undefined
  const caso = encontrado && casosDeUso.find((x) => x.id === encontrado.id)
  const d = encontrado?.detalle
  const t = d?.[language]

  usePageMeta({
    title: t?.metaTitle ?? 'RUBRA lab',
    description: t?.metaDescription ?? '',
    path: d ? `/casos-de-uso/${d.slug}` : '/casos-de-uso',
  })

  if (!caso || !d || !t) return <Navigate to={lp('/casos-de-uso')} replace />

  // Relacionados: primero los de la misma industria, después los de la misma función.
  const comparten = (x: typeof caso) => x.industrias.some((i) => caso.industrias.includes(i))
  const relacionados = casosDeUso
    .filter((x) => x.id !== caso.id)
    .sort((a, b) => Number(comparten(b)) - Number(comparten(a)) || Number(b.funcion === caso.funcion) - Number(a.funcion === caso.funcion))
    .slice(0, 3)

  const industrias = caso.industrias.length ? caso.industrias.map((i) => INDUSTRIAS[i][language]).join(' · ') : c.todas

  return (
    <div className="min-h-screen bg-canvas">
      <PageNav />

      <main className="pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          <Link to={lp('/casos-de-uso')} className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-ink transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> {c.volver}
          </Link>
          <p className="text-xs font-semibold tracking-widest text-green-600 uppercase mb-4">
            {FUNCIONES[caso.funcion][language]} · {industrias}
          </p>
          <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-[-0.04em] leading-[1.05] text-ink mb-8">{t.h1}</h1>
          <div className="flex flex-col gap-5 mb-14">
            {t.intro.map((p, i) => (
              <p key={i} className={i === 0 ? 'text-lg text-stone-700 leading-relaxed' : 'text-stone-600 leading-relaxed'}>
                {p}
              </p>
            ))}
          </div>

          <section className="mb-14">
            <h2 className={h2}>{c.pasos}</h2>
            <ol className="flex flex-col gap-4 border-l border-stone-300 ml-2">
              {caso[language].pasos.map((paso, n, todos) => (
                <li key={n} className="pl-6 relative text-stone-700 leading-relaxed">
                  <span
                    className={`absolute -left-[6px] top-2 w-[11px] h-[11px] rounded-full ${n === todos.length - 1 ? 'bg-green-600' : 'bg-stone-400'}`}
                    aria-hidden="true"
                  />
                  {paso}
                </li>
              ))}
            </ol>
          </section>

          <section className="mb-14">
            <h2 className={h2}>{c.incluye}</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {t.incluye.map((item, i) => (
                <li key={i} className="flex gap-3 bg-white rounded-2xl border border-stone-200 p-4 text-sm text-stone-700 leading-snug">
                  <Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-14 bg-white rounded-[2rem] border border-stone-200 p-7 md:p-9">
            <h2 className={h2}>{c.donde}</h2>
            <p className="text-stone-600 leading-relaxed mb-5">{t.dondeLoHicimos}</p>
            {d.casoSlug && (
              <Link to={lp(`/casos/${d.casoSlug}`)} className="inline-flex items-center gap-2 text-ink font-medium group">
                {c.verCaso} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
          </section>

          <section className="mb-14">
            <h2 className={h2}>{c.costo}</h2>
            <p className="text-stone-600 leading-relaxed mb-5">{t.costo}</p>
            {d.externo && (
              <a href={d.externo.url} className="inline-flex items-center gap-2 text-green-700 font-medium hover:underline">
                {d.externo[language]} <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </section>

          <section className="mb-14">
            <h2 className={h2}>{c.faq}</h2>
            <div className="flex flex-col divide-y divide-stone-200 border-y border-stone-200">
              {t.faq.map((f, i) => (
                <div key={i} className="py-5">
                  <h3 className="font-semibold text-ink mb-2">{f.pregunta}</h3>
                  <p className="text-stone-600 leading-relaxed">{f.respuesta}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className={h2}>{c.relacionados}</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {relacionados.map((r) => {
                const rd = DETALLES[r.id]
                const href = rd ? `/casos-de-uso/${rd.slug}` : `/casos-de-uso#${r.id}`
                return (
                  // <a> y no <Link>: react-router no hace scroll al ancla de la tarjeta.
                  <a
                    key={r.id}
                    href={lp(href)}
                    className="group flex flex-col bg-white rounded-2xl border border-stone-200 p-5 hover:border-stone-300 hover:shadow-lg hover:shadow-black/[0.05] transition-all"
                  >
                    <p className="text-[0.65rem] font-semibold tracking-widest text-green-600 uppercase mb-2">{FUNCIONES[r.funcion][language]}</p>
                    <p className="text-sm font-medium text-ink leading-snug flex-1">{r[language].titulo}</p>
                    <ArrowRight className="w-4 h-4 mt-4 text-stone-400 group-hover:text-ink group-hover:translate-x-1 transition-all" />
                  </a>
                )
              })}
            </div>
          </section>

          <div className="bg-ink rounded-[2.5rem] px-8 py-12 md:px-12 md:py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-md">
              <p className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.03em] text-white leading-tight mb-3">{c.ctaQuestion}</p>
              <p className="text-stone-400 leading-relaxed">{c.ctaText}</p>
            </div>
            <a
              href={lp('/#contacto')}
              className="inline-flex items-center justify-center gap-2 bg-green-400 text-green-950 px-7 py-4 rounded-full font-semibold hover:bg-green-300 transition-colors shrink-0"
            >
              {c.ctaLink} <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </main>

      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  )
}
