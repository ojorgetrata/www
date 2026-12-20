'use client'
import React from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { ArrowDownRight, BadgeEuro, Home, ShieldCheck } from 'lucide-react'

export const HighImpactHero: React.FC<Page['hero']> = ({ links, media, richText }) => {
  return (
    <section className="relative overflow-hidden bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-primary/[0.07] blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-muted blur-3xl" />
      </div>

      <div className="container relative py-10 md:py-14 lg:py-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="max-w-[44rem]">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Imobiliário & Refinanciamento
              </span>
              <span className="hidden h-px w-10 bg-border sm:block" />
              <span className="text-sm text-muted-foreground">Decisões com clareza</span>
            </div>

            {richText && (
              <RichText
                className="mb-7 [&_h1]:max-w-[11ch] [&_h1]:text-4xl [&_h1]:font-bold [&_h1]:leading-[0.96] [&_h1]:tracking-tight sm:[&_h1]:text-5xl lg:[&_h1]:text-6xl [&_p]:mt-5 [&_p]:max-w-[36rem] [&_p]:text-base [&_p]:leading-relaxed [&_p]:text-muted-foreground md:[&_p]:text-lg"
                data={richText}
                enableGutter={false}
              />
            )}

            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              {Array.isArray(links) && links.length > 0 && (
                <ul className="flex flex-wrap gap-3">
                  {links.map(({ link }, i) => {
                    return (
                      <li key={i}>
                        <CMSLink size="lg" {...link} />
                      </li>
                    )
                  })}
                </ul>
              )}

              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-muted/70 text-primary">
                  <ArrowDownRight className="h-4 w-4" />
                </span>
                <span className="max-w-[14rem] leading-snug">
                  Encontre o imóvel certo e simule o seu financiamento.
                </span>
              </div>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-[1.25rem] bg-muted/45 p-4">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-background text-primary">
                  <Home className="h-4 w-4" />
                </div>
                <p className="text-sm font-semibold text-foreground">Imóveis selecionados</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Opções com informação clara e essencial.
                </p>
              </div>
              <div className="rounded-[1.25rem] bg-muted/45 p-4">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-background text-primary">
                  <BadgeEuro className="h-4 w-4" />
                </div>
                <p className="text-sm font-semibold text-foreground">Simulação de poupança</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Perceba o impacto real da prestação e da taxa.
                </p>
              </div>
              <div className="rounded-[1.25rem] bg-muted/45 p-4">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-background text-primary">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <p className="text-sm font-semibold text-foreground">Acompanhamento próximo</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Apoio em cada etapa da decisão.
                </p>
              </div>
            </div>
          </div>

          <div className="relative min-h-[20rem] lg:min-h-0">
            <div className="relative mx-auto flex h-full w-full max-w-[36rem] lg:ml-auto">
              <div
                aria-hidden="true"
                className="absolute -inset-x-4 -top-4 bottom-10 -z-10 rounded-[2.5rem] bg-gradient-to-br from-primary/12 via-muted/40 to-transparent"
              />

              <div className="relative min-h-[20rem] w-full overflow-hidden rounded-[2rem] bg-muted/30 lg:min-h-full">
                {media && typeof media === 'object' ? (
                  <Media
                    fill
                    imgClassName="object-contain object-center"
                    priority
                    resource={media}
                  />
                ) : (
                  <div className="flex h-full min-h-[20rem] items-end bg-gradient-to-br from-primary/10 via-background to-muted p-8">
                    <div className="max-w-sm">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Destaque</p>
                      <p className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
                        O seu próximo imóvel pode começar aqui.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="absolute -bottom-5 left-4 right-4 z-10 grid gap-3 sm:left-6 sm:right-auto sm:grid-cols-2">
                <div className="rounded-[1.25rem] bg-background/95 p-4 shadow-lg backdrop-blur">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    Processo simples
                  </p>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    Comparar, simular e decidir
                  </p>
                </div>
                <div className="rounded-[1.25rem] bg-primary p-4 text-primary-foreground shadow-lg">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-primary-foreground/80">
                    Foco
                  </p>
                  <p className="mt-2 text-sm font-semibold">
                    Melhores condições para o seu crédito
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="h-8 md:h-10" />
    </section>
  )
}
