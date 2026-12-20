import type { RequiredDataFromCollectionSlug } from 'payload'

// Used for pre-seeded content so that the homepage is not empty
export const homeStatic: RequiredDataFromCollectionSlug<'pages'> = {
  slug: 'home',
  _status: 'published',
  hero: {
    type: 'lowImpact',
    richText: {
      root: {
        type: 'root',
        children: [
          {
            type: 'heading',
            children: [
              {
                type: 'text',
                detail: 0,
                format: 0,
                mode: 'normal',
                style: '',
                text: 'Decisões de refinanciamento mais inteligentes, de forma simples.',
                version: 1,
              },
            ],
            direction: 'ltr',
            format: '',
            indent: 0,
            tag: 'h1',
            version: 1,
          },
          {
            type: 'paragraph',
            children: [
              {
                type: 'text',
                detail: 0,
                format: 0,
                mode: 'normal',
                style: '',
                text: 'Explore as suas opções, estime a sua poupança e obtenha orientação clara para a sua próxima decisão de crédito habitação.',
                version: 1,
              },
            ],
            direction: 'ltr',
            format: '',
            indent: 0,
            textFormat: 0,
            version: 1,
          },
        ],
        direction: 'ltr',
        format: '',
        indent: 0,
        version: 1,
      },
    },
  },
  meta: {
    description: 'Orientação e ferramentas de refinanciamento para o ajudar a tomar decisões seguras sobre o seu crédito habitação.',
    title: 'Refinanciamento de Crédito Habitação',
  },
  title: 'Início',
  layout: [
    {
      blockType: 'refinanceCalculator' as any,
      heading: 'Calculadora de poupança no refinanciamento',
      description:
        'Estime a sua nova prestação mensal, a poupança mensal e quanto tempo pode demorar a recuperar os custos do refinanciamento.',
      defaultCurrentLoanBalance: 350000,
      defaultCurrentInterestRate: 6.75,
      defaultCurrentTermYears: 25,
      defaultNewInterestRate: 5.75,
      defaultNewTermYears: 25,
      defaultClosingCosts: 5000,
      disclaimer:
        'Esta estimativa é apenas para fins informativos e não constitui aconselhamento financeiro. As taxas, prestações e poupanças reais podem variar.',
    },
  ],
}
