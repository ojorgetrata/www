'use client'

import React, { useMemo, useState } from 'react'

type Props = {
  heading?: string | null
  description?: string | null
  defaultCurrentLoanBalance?: number | null
  defaultDownPayment?: number | null
  defaultCurrentInterestRate?: number | null
  defaultCurrentTermYears?: number | null
  defaultNewInterestRate?: number | null
  defaultNewTermYears?: number | null
  defaultClosingCosts?: number | null
  disclaimer?: string | null
  showComparison?: boolean
}
import { cn } from '@/utilities/ui'
import { useLocale } from '@/providers/Locale'

type FieldProps = {
  label: string
  id: string
  value: number
  onChange: (value: number) => void
  min?: number
  step?: number
  prefix?: string
  suffix?: string
}

const NumberField: React.FC<FieldProps> = ({
  label,
  id,
  value,
  onChange,
  min = 0,
  step = 1,
  prefix,
  suffix,
}) => {
  return (
    <label className="block" htmlFor={id}>
      <span className="mb-2 block text-sm font-medium text-foreground">{label}</span>
      <div className="relative">
        {prefix && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            {prefix}
          </span>
        )}
        <input
          id={id}
          type="number"
          min={min}
          step={step}
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => onChange(e.target.value === '' ? 0 : Number(e.target.value))}
          className={cn(
            'flex h-11 w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background transition-colors',
            'placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
            prefix && 'pl-7',
            suffix && 'pr-10',
          )}
        />
        {suffix && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            {suffix}
          </span>
        )}
      </div>
    </label>
  )
}

const formatCurrency = (value: number, locale: 'pt' | 'en' = 'pt') =>
  new Intl.NumberFormat(locale === 'en' ? 'en-GB' : 'pt-PT', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0)

const formatMonths = (months: number) => {
  if (!Number.isFinite(months) || months <= 0) return 'N/D'
  if (months < 12) {
    const m = Math.ceil(months)
    return `${m} ${m === 1 ? 'mês' : 'meses'}`
  }
  const years = months / 12
  const rounded = Math.round(years * 10) / 10
  return `${rounded} ${rounded === 1 ? 'ano' : 'anos'}`
}

const monthlyPayment = (principal: number, annualRatePercent: number, termYears: number) => {
  const n = Math.max(0, Math.round(termYears * 12))
  if (n === 0) return 0
  const r = Math.max(0, annualRatePercent) / 100 / 12
  if (r === 0) return principal / n
  const factor = Math.pow(1 + r, n)
  return (principal * r * factor) / (factor - 1)
}

export const RefinanceCalculatorBlock: React.FC<Props> = ({
  heading,
  description,
  defaultCurrentLoanBalance,
  defaultDownPayment,
  defaultCurrentInterestRate,
  defaultCurrentTermYears,
  defaultNewInterestRate,
  defaultNewTermYears,
  defaultClosingCosts,
  disclaimer,
  showComparison = true,
}) => {
  const { locale } = useLocale()
  const [currentBalance, setCurrentBalance] = useState<number>(defaultCurrentLoanBalance ?? 350000)
  const [downPayment, setDownPayment] = useState<number>(defaultDownPayment ?? 0)
  const [currentRate, setCurrentRate] = useState<number>(defaultCurrentInterestRate ?? 6.75)
  const [currentTerm, setCurrentTerm] = useState<number>(defaultCurrentTermYears ?? 25)
  const [rateType, setRateType] = useState<'fixed' | 'variable'>('fixed')
  const [newRate, setNewRate] = useState<number>(defaultNewInterestRate ?? 5.75)
  const [euribor, setEuribor] = useState<number>(3.25)
  const [spread, setSpread] = useState<number>(1.0)
  const [newTerm, setNewTerm] = useState<number>(defaultNewTermYears ?? 25)
  const [closingCosts, setClosingCosts] = useState<number>(defaultClosingCosts ?? 5000)

  const effectiveNewRate = rateType === 'variable' ? Math.max(0, euribor + spread) : newRate
  const financedAmount = Math.max(0, currentBalance - (showComparison ? 0 : downPayment))

  const results = useMemo(() => {
    const principal = Math.max(0, currentBalance)
    const loanPrincipal = showComparison ? principal : Math.max(0, principal - downPayment)
    const currentMonthly = monthlyPayment(principal, currentRate, currentTerm)
    const newMonthly = monthlyPayment(loanPrincipal, effectiveNewRate, newTerm)
    const monthlySavings = currentMonthly - newMonthly
    const currentTotalInterest = currentMonthly * Math.max(0, currentTerm) * 12 - principal
    const newTotalInterest = newMonthly * Math.max(0, newTerm) * 12 - loanPrincipal
    const lifetimeSavings = currentTotalInterest - newTotalInterest - Math.max(0, closingCosts)
    const breakEvenMonths =
      monthlySavings > 0 ? Math.max(0, closingCosts) / monthlySavings : Infinity

    return {
      currentMonthly,
      newMonthly,
      monthlySavings,
      currentTotalInterest,
      newTotalInterest,
      lifetimeSavings,
      breakEvenMonths,
    }
  }, [currentBalance, downPayment, showComparison, currentRate, currentTerm, effectiveNewRate, newTerm, closingCosts])

  const savingsPositive = results.monthlySavings > 0

  return (
    <div className="container">
      <div className="overflow-hidden rounded-[2rem] bg-muted/35">
        <div className="bg-muted/50 px-5 py-6 md:px-8 md:py-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
            Calculadora
          </p>
          {heading && (
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              {heading}
            </h2>
          )}
          {description && <p className="mt-3 max-w-3xl text-base text-muted-foreground">{description}</p>}
        </div>

        <div className="grid gap-0 lg:grid-cols-12">
          <div className="p-5 md:p-8 lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <NumberField
                id="currentBalance"
                label={showComparison ? (locale === 'en' ? 'Current loan balance' : 'Saldo atual do empréstimo') : (locale === 'en' ? 'Property price / Loan amount' : 'Preço do imóvel / Valor do empréstimo')}
                value={currentBalance}
                onChange={setCurrentBalance}
                min={0}
                step={1000}
                prefix="€"
              />
              {!showComparison && (
                <NumberField
                  id="downPayment"
                  label={locale === 'en' ? 'Initial down payment' : 'Entrada inicial'}
                  value={downPayment}
                  onChange={setDownPayment}
                  min={0}
                  step={1000}
                  prefix="€"
                />
              )}
              {showComparison && (
                <NumberField
                  id="closingCosts"
                  label={locale === 'en' ? 'Estimated closing costs' : 'Custos de fecho estimados'}
                  value={closingCosts}
                  onChange={setClosingCosts}
                  min={0}
                  step={100}
                  prefix="€"
                />
              )}
              {showComparison && (
                <NumberField
                  id="currentRate"
                  label={locale === 'en' ? 'Current interest rate' : 'Taxa de juro atual'}
                  value={currentRate}
                  onChange={setCurrentRate}
                  min={0}
                  step={0.125}
                  suffix="%"
                />
              )}
              <div className="block">
                <span className="mb-2 block text-sm font-medium text-foreground">{locale === 'en' ? 'Rate type' : 'Tipo de taxa'}</span>
                <div className="grid grid-cols-2 gap-2 rounded-md bg-muted/50 p-1">
                  <button
                    type="button"
                    onClick={() => setRateType('fixed')}
                    className={cn(
                      'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                      rateType === 'fixed' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    Taxa fixa
                  </button>
                  <button
                    type="button"
                    onClick={() => setRateType('variable')}
                    className={cn(
                      'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                      rateType === 'variable' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    Taxa variável
                  </button>
                </div>
              </div>

              {rateType === 'fixed' ? (
                <NumberField
                  id="newRate"
                  label={showComparison ? (locale === 'en' ? 'New interest rate (fixed)' : 'Nova taxa de juro (fixa)') : (locale === 'en' ? 'Interest rate (fixed)' : 'Taxa de juro (fixa)')}
                  value={newRate}
                  onChange={setNewRate}
                  min={0}
                  step={0.125}
                  suffix="%"
                />
              ) : (
                <>
                  <NumberField
                    id="euribor"
                    label={locale === 'en' ? 'Euribor' : 'Euribor'}
                    value={euribor}
                    onChange={setEuribor}
                    min={0}
                    step={0.01}
                    suffix="%"
                  />
                  <NumberField
                    id="spread"
                    label={locale === 'en' ? 'Spread' : 'Spread'}
                    value={spread}
                    onChange={setSpread}
                    min={0}
                    step={0.01}
                    suffix="%"
                  />
                </>
              )}
              {showComparison && (
                <NumberField
                  id="currentTerm"
                  label={locale === 'en' ? 'Remaining term' : 'Prazo restante'}
                  value={currentTerm}
                  onChange={setCurrentTerm}
                  min={1}
                  step={1}
                  suffix="yr"
                />
              )}
              <NumberField
                id="newTerm"
                label={showComparison ? (locale === 'en' ? 'New loan term' : 'Novo prazo do empréstimo') : (locale === 'en' ? 'Term (years)' : 'Prazo (anos)')}
                value={newTerm}
                onChange={setNewTerm}
                min={1}
                step={1}
                suffix="yr"
              />
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              {showComparison
                ? (locale === 'en' ? 'Adjust the values to compare your current loan with a refinance option.' : 'Ajuste os valores para comparar o seu empréstimo atual com uma opção de refinanciamento.')
                : (locale === 'en' ? 'Adjust the values to estimate your monthly mortgage payment.' : 'Ajuste os valores para estimar a prestação mensal do seu financiamento.')}
            </p>
          </div>

          <div className="bg-muted/20 p-5 md:p-8 lg:col-span-5">
            <div className="rounded-[1.5rem] bg-background p-6 shadow-sm">
              <h3 className="text-lg font-semibold tracking-tight">{locale === 'en' ? 'Your estimate' : 'A sua estimativa'}</h3>

              <div className="mt-5 rounded-[1.25rem] bg-primary/[0.08] p-5">
                <p className="text-sm font-medium text-muted-foreground">{locale === 'en' ? 'Estimated monthly payment' : 'Prestação mensal estimada'}</p>
                <p className="mt-2 text-4xl font-bold tracking-tight text-primary">
                  {formatCurrency(results.newMonthly, locale)}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {rateType === 'variable'
                    ? (locale === 'en'
                        ? `Estimated variable rate: ${(euribor + spread).toFixed(2)}% (Euribor + spread).`
                        : `Taxa variável estimada: ${(euribor + spread).toFixed(2)}% (Euribor + spread).`)
                    : (locale === 'en'
                        ? 'Based on the amount, fixed rate and term entered.'
                        : 'Com base no valor, taxa fixa e prazo indicados.')}
                </p>
              </div>

              {!showComparison && (
                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-border/60 pb-4">
                  <span className="text-sm text-muted-foreground">{locale === 'en' ? 'Financed amount' : 'Valor financiado'}</span>
                  <span className="text-base font-semibold">{formatCurrency(financedAmount, locale)}</span>
                </div>
              )}

              <div className="mt-5 space-y-4">
                {showComparison && (
                  <div className="flex items-baseline justify-between gap-4 border-b border-border/60 pb-4">
                    <span className="text-sm text-muted-foreground">Prestação mensal atual</span>
                    <span className="text-base font-semibold">{formatCurrency(results.currentMonthly, locale)}</span>
                  </div>
                )}
                {showComparison && (
                  <div className="flex items-baseline justify-between gap-4 border-b border-border/60 pb-4">
                    <span className="text-sm text-muted-foreground">Nova prestação mensal</span>
                    <span className="text-base font-semibold text-primary">
                      {formatCurrency(results.newMonthly, locale)}
                    </span>
                  </div>
                )}
                {showComparison && (
                  <div className="flex items-baseline justify-between gap-4 border-b border-border/60 pb-4">
                    <span className="text-sm text-muted-foreground">Poupança mensal estimada</span>
                    <span
                      className={cn(
                        'text-lg font-bold',
                        savingsPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-foreground',
                      )}
                    >
                      {formatCurrency(results.monthlySavings, locale)}
                    </span>
                  </div>
                )}
                {showComparison && (
                  <div className="flex items-baseline justify-between gap-4 border-b border-border/60 pb-4">
                    <span className="text-sm text-muted-foreground">Ponto de equilíbrio</span>
                    <span className="text-base font-semibold">
                      {savingsPositive ? formatMonths(results.breakEvenMonths) : 'Sem poupança mensal'}
                    </span>
                  </div>
                )}
                {showComparison && (
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm text-muted-foreground">Poupança total estimada</span>
                    <span
                      className={cn(
                        'text-base font-semibold',
                        results.lifetimeSavings >= 0
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-amber-600 dark:text-amber-400',
                      )}
                    >
                      {formatCurrency(results.lifetimeSavings, locale)}
                    </span>
                  </div>
                )}

                {!showComparison && (
                  <div className="flex items-baseline justify-between gap-4 border-b border-border/60 pb-4">
                    <span className="text-sm text-muted-foreground">Valor do empréstimo</span>
                    <span className="text-base font-semibold">{formatCurrency(currentBalance, locale)}</span>
                  </div>
                )}
                {!showComparison && (
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm text-muted-foreground">Total de juros estimado</span>
                    <span className="text-base font-semibold text-foreground">
                      {formatCurrency(Math.max(0, results.newTotalInterest), locale)}
                    </span>
                  </div>
                )}
              </div>

              {showComparison && (
                <div className="mt-6 rounded-xl bg-muted/50 p-4 text-sm text-muted-foreground">
                  <div className="flex justify-between gap-4">
                    <span>Juros totais (atual)</span>
                    <span className="font-medium text-foreground">
                      {formatCurrency(Math.max(0, results.currentTotalInterest), locale)}
                    </span>
                  </div>
                  <div className="mt-2 flex justify-between gap-4">
                    <span>Juros totais (novo)</span>
                    <span className="font-medium text-foreground">
                      {formatCurrency(Math.max(0, results.newTotalInterest), locale)}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {disclaimer && (
          <p className="mx-auto mt-8 max-w-4xl text-center text-xs leading-relaxed text-muted-foreground">
            {disclaimer}
          </p>
        )}
      </div>
    </div>
  )
}
