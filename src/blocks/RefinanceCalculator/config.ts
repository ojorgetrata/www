import type { Block } from 'payload'

export const RefinanceCalculator: Block = {
  slug: 'refinanceCalculator',
  interfaceName: 'RefinanceCalculatorBlock',
  labels: {
    singular: 'Calculadora de Refinanciamento',
    plural: 'Calculadoras de Refinanciamento',
  },
  fields: [
    {
      name: 'heading',
      label: 'Título',
      type: 'text',
      defaultValue: 'Calculadora de poupança no refinanciamento',
    },
    {
      name: 'description',
      label: 'Descrição',
      type: 'textarea',
      defaultValue:
        'Estime a sua nova prestação mensal, a poupança mensal e quanto tempo pode demorar a recuperar os custos do refinanciamento.',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'defaultCurrentLoanBalance',
          label: 'Saldo atual / preço do imóvel predefinido (€)',
          type: 'number',
          defaultValue: 350000,
          min: 0,
          admin: { width: '50%' },
        },
        {
          name: 'defaultDownPayment',
          label: 'Entrada inicial predefinida (€)',
          type: 'number',
          defaultValue: 0,
          min: 0,
          admin: { width: '50%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'defaultCurrentInterestRate',
          label: 'Taxa de juro atual predefinida (%)',
          type: 'number',
          defaultValue: 6.75,
          min: 0,
          admin: { width: '50%', step: 0.01 },
        },
        {
          name: 'defaultCurrentTermYears',
          label: 'Prazo restante predefinido (anos)',
          type: 'number',
          defaultValue: 25,
          min: 1,
          admin: { width: '50%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'defaultNewInterestRate',
          label: 'Nova taxa de juro predefinida (%)',
          type: 'number',
          defaultValue: 5.75,
          min: 0,
          admin: { width: '50%', step: 0.01 },
        },
        {
          name: 'defaultNewTermYears',
          label: 'Novo prazo do empréstimo predefinido (anos)',
          type: 'number',
          defaultValue: 25,
          min: 1,
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'defaultClosingCosts',
      label: 'Custos de fecho predefinidos (€)',
      type: 'number',
      defaultValue: 5000,
      min: 0,
    },
    {
      name: 'disclaimer',
      label: 'Aviso legal',
      type: 'textarea',
      defaultValue:
        'Esta estimativa é apenas para fins informativos e não constitui aconselhamento financeiro. As taxas, prestações e poupanças reais podem variar.',
    },
  ],
}
