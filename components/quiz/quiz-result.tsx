'use client'

import {
  CheckCircle2,
  Gift,
  MessageCircle,
  Sparkles,
} from 'lucide-react'
import type { QuizConfig, QuizLink } from '@/lib/quiz/types'
import {
  primaryButtonClass,
  screenHeadingClass,
  secondaryButtonClass,
} from './styles'
import { useFocusOnMount } from './use-focus-on-mount'

function linkProps(link: QuizLink) {
  return link.openInNewTab
    ? {
        href: link.url,
        target: '_blank',
        rel: 'noopener noreferrer',
      }
    : { href: link.url }
}

export function QuizResult({
  content,
  name,
}: {
  content: QuizConfig['result']
  name: string
}) {
  const headingRef = useFocusOnMount<HTMLHeadingElement>()
  const firstName = name.trim().split(/\s+/)[0] ?? ''
  const title = content.title.replace('{name}', firstName)

  const isKit365 =
    content.primaryCta?.label.includes('KIT 365')

  return (
    <div className="flex flex-1 flex-col gap-8 pt-10 sm:pt-14">
      <section
        className="text-center"
        aria-labelledby="result-title"
      >
        <div
          aria-hidden="true"
          className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-accent text-primary animate-in zoom-in-50 duration-500 motion-reduce:animate-none"
        >
          <CheckCircle2
            className="size-10"
            strokeWidth={1.75}
          />
        </div>

        <h1
          id="result-title"
          ref={headingRef}
          tabIndex={-1}
          className={`${screenHeadingClass} sm:text-4xl`}
        >
          {title}
        </h1>

        <p className="mt-3 text-pretty text-lg text-muted-foreground">
          {content.description}
        </p>
      </section>

      {isKit365 && content.primaryCta ? (
        <section
          aria-labelledby="kit-title"
          className="rounded-3xl border border-pink-200 bg-pink-50 p-6 text-center sm:p-8"
        >
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-white text-primary">
            <Gift
              className="size-9"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </div>

          <span className="inline-flex rounded-full bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary">
            TU REGALO GRATUITO
          </span>

          <h2
            id="kit-title"
            className="mt-4 text-2xl font-bold text-primary sm:text-3xl"
          >
            KIT 365 POMBALFIT
          </h2>

          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Tu primer paso para aprender a cuidarte a partir de los 40 y construir hábitos saludables los 365 días del año.
          </p>

          <ul className="mt-6 flex flex-col gap-4 text-left text-sm text-foreground sm:text-base">
            {[
              'Guía para empezar a cuidarte a partir de los 40',
              'Hábitos saludables para tu día a día',
              'Guía: Tu día perfecto',
              'Recetas saludables, fáciles y deliciosas',
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-3"
              >
                <CheckCircle2
                  className="mt-0.5 size-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col gap-3">
            <a
              {...linkProps(content.primaryCta)}
              className={primaryButtonClass}
            >
              {content.primaryCta.label}
            </a>

            <p className="text-xs text-muted-foreground">
              Se abrirá una carpeta con todos tus regalos.
              Podrás consultarlos y descargarlos gratuitamente.
            </p>
          </div>

          <p className="mt-5 text-sm font-medium text-primary">
            Un regalo de Blanca y todo el equipo de PombalFit. 💗
          </p>
        </section>
      ) : null}

      <section
        aria-labelledby="upsell-title"
        className="rounded-3xl border border-border bg-secondary p-6 sm:p-8"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
          <Sparkles
            className="size-3.5"
            aria-hidden="true"
          />
          PombalFit
        </span>

        <h2
          id="upsell-title"
          className="mt-4 text-balance text-xl font-bold leading-snug text-foreground sm:text-2xl"
        >
          {content.upsell.title}
        </h2>

        <div className="mt-3 flex flex-col gap-3 text-pretty text-base leading-relaxed text-muted-foreground">
          {content.upsell.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3">
          {content.upsell.consultCta ? (
            <a
              {...linkProps(content.upsell.consultCta)}
              className={
                isKit365
                  ? secondaryButtonClass
                  : primaryButtonClass
              }
            >
              <MessageCircle
                className="size-5"
                aria-hidden="true"
              />
              {content.upsell.consultCta.label}
            </a>
          ) : null}

          <a
            {...linkProps(content.upsell.cta)}
            className={secondaryButtonClass}
          >
            {content.upsell.cta.label}
          </a>
        </div>
      </section>
    </div>
  )
}
