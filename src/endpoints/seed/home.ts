import type { RequiredDataFromCollectionSlug } from 'payload'
import type { Media } from '@/payload-types'

type HomeArgs = {
  heroImage: Media
  metaImage: Media
  contactForm?: any
}

export const home: (args: HomeArgs) => RequiredDataFromCollectionSlug<'pages'> = ({
  heroImage,
  metaImage,
  contactForm,
}) => {
  return {
    slug: 'home',
    _status: 'published',
    hero: {
      type: 'highImpact',
      links: [
        {
          link: {
            type: 'custom',
            appearance: 'default',
            label: 'Ver imóveis',
            url: '/resources',
          },
        },
        {
          link: {
            type: 'custom',
            appearance: 'outline',
            label: 'Falar connosco',
            url: 'mailto:consulting@ojorgetrata.pt',
          },
        },
      ],
      media: heroImage.id,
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
                  text: 'Encontre o imóvel certo com apoio de confiança.',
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
                  text: 'Ajudamos a comprar, vender e financiar com clareza. Explore imóveis e simule a sua prestação mensal num só lugar.',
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
    layout: [
      {
        blockName: 'Imóveis em destaque',
        blockType: 'archive',
        categories: [],
        introContent: {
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
                    text: 'Imóveis em destaque',
                    version: 1,
                  },
                ],
                direction: 'ltr',
                format: '',
                indent: 0,
                tag: 'h2',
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
                    text: 'Uma seleção de oportunidades para comprar ou investir.',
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
        populateBy: 'collection',
        relationTo: 'posts',
        limit: 3,
      },
      {
        blockType: 'quote',
        quote: 'A melhor decisão imobiliária é a que combina confiança, clareza e o ritmo certo para a sua vida.',
        author: 'Jorge Coelho',
        role: 'Consultor imobiliário',
      } as any,
      {
        blockType: 'refinanceCalculator',
        heading: 'Calcule a sua prestação mensal',
        description:
          'Simule o seu financiamento com taxa fixa ou variável e perceba rapidamente o valor estimado da prestação.',
        defaultCurrentLoanBalance: 250000,
        defaultCurrentInterestRate: 4.5,
        defaultCurrentTermYears: 30,
        defaultNewInterestRate: 3.5,
        defaultNewTermYears: 30,
        defaultClosingCosts: 0,
        disclaimer:
          'Simulação meramente indicativa. Os valores reais dependem das condições do banco e do seu perfil.',
      } as any,
      ...(contactForm
        ? [
            {
              blockName: 'Formulário de contacto',
              blockType: 'formBlock',
              enableIntro: true,
              form: contactForm,
              introContent: {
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
                          text: 'Fale connosco',
                          version: 1,
                        },
                      ],
                      direction: 'ltr',
                      format: '',
                      indent: 0,
                      tag: 'h2',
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
                          text: 'Tem dúvidas sobre um imóvel ou financiamento? Envie-nos uma mensagem.',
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
          ]
        : []),
    ],
    meta: {
      description: 'Imóveis e simulação de financiamento com acompanhamento próximo. Jorge Coelho.',
      image: heroImage.id,
      title: 'Jorge Coelho | Imóveis & Financiamento',
    },
    title: 'Home',
  } as any
}
