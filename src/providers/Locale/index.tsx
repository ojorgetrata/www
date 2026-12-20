'use client'

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'

export type Locale = 'pt' | 'en'

type Dictionary = Record<string, string>

const dictionaries: Record<Locale, Dictionary> = {
  pt: {
    'nav.search': 'Pesquisar',
    'nav.language': 'Idioma',
    'footer.rights': 'Todos os direitos reservados.',
    'footer.tagline': 'Apoio claro e próximo para decisões de refinanciamento e crédito habitação.',
    'listing.forSale': 'Para venda',
    'listing.reserved': 'Reservado',
    'listing.sold': 'Vendido',
    'listing.bedrooms': 'Quartos',
    'listing.bathrooms': 'WC',
    'listing.area': 'Área',
    'listing.parking': 'Estac.',
    'listing.readMore': 'Ler mais',
    'listing.noImage': 'Sem imagem',
    'listing.features': 'Comodidades e características',
    'listing.reference': 'Referência',
    'listing.yearBuilt': 'Ano de construção',
    'listing.energy': 'Cert. energético',
    'listing.condition': 'Conservação',
    'listing.available': 'Imóveis disponíveis',
    'listing.availableDesc': 'Descubra oportunidades selecionadas com toda a informação essencial para tomar a melhor decisão.',
    'listing.properties': 'Imóveis',
    'search.title': 'Pesquisar',
    'search.placeholder': 'Pesquisar...',
    'search.noResults': 'Nenhum resultado encontrado.',
    'search.sr': 'Pesquisar',
    'notFound.title': 'Esta página não foi encontrada.',
    'notFound.home': 'Ir para a página inicial',
    'calc.title': 'Calcule a prestação mensal',
    'calc.desc': 'Simule rapidamente a prestação mensal estimada para este imóvel.',
    'calc.monthly': 'Prestação mensal estimada',
    'calc.fixed': 'Taxa fixa',
    'calc.variable': 'Taxa variável',
    'calc.loanAmount': 'Valor do empréstimo',
    'calc.rate': 'Taxa de juro',
    'calc.term': 'Prazo (anos)',
    'calc.interestTotal': 'Total de juros estimado',
    'calc.disclaimer': 'Simulação meramente indicativa. Os valores reais dependem das condições do banco e do seu perfil.',
  },
  en: {
    'nav.search': 'Search',
    'nav.language': 'Language',
    'footer.rights': 'All rights reserved.',
    'footer.tagline': 'Clear, close support for refinancing and home loan decisions.',
    'listing.forSale': 'For sale',
    'listing.reserved': 'Reserved',
    'listing.sold': 'Sold',
    'listing.bedrooms': 'Bedrooms',
    'listing.bathrooms': 'Baths',
    'listing.area': 'Area',
    'listing.parking': 'Parking',
    'listing.readMore': 'Read more',
    'listing.noImage': 'No image',
    'listing.features': 'Amenities and features',
    'listing.reference': 'Reference',
    'listing.yearBuilt': 'Year built',
    'listing.energy': 'Energy cert.',
    'listing.condition': 'Condition',
    'listing.available': 'Available properties',
    'listing.availableDesc': 'Discover selected opportunities with all the essential information to make the best decision.',
    'listing.properties': 'Properties',
    'search.title': 'Search',
    'search.placeholder': 'Search...',
    'search.noResults': 'No results found.',
    'search.sr': 'Search',
    'notFound.title': 'This page could not be found.',
    'notFound.home': 'Go home',
    'calc.title': 'Calculate your monthly payment',
    'calc.desc': 'Quickly simulate the estimated monthly payment for this property.',
    'calc.monthly': 'Estimated monthly payment',
    'calc.fixed': 'Fixed rate',
    'calc.variable': 'Variable rate',
    'calc.loanAmount': 'Loan amount',
    'calc.rate': 'Interest rate',
    'calc.term': 'Term (years)',
    'calc.interestTotal': 'Estimated total interest',
    'calc.disclaimer': 'Indicative simulation only. Actual values depend on bank conditions and your profile.',
  },
}

type LocaleContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string) => string
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>('pt')

  useEffect(() => {
    const saved = window.localStorage.getItem('locale')
    if (saved === 'pt' || saved === 'en') setLocaleState(saved)
  }, [])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    window.localStorage.setItem('locale', next)
    document.documentElement.lang = next
  }, [])

  const t = useCallback((key: string) => {
    return dictionaries[locale][key] ?? dictionaries.pt[key] ?? key
  }, [locale])

  return <LocaleContext.Provider value={{ locale, setLocale, t }}>{children}</LocaleContext.Provider>
}

export const useLocale = () => {
  const ctx = useContext(LocaleContext)
  if (!ctx) {
    return {
      locale: 'pt' as Locale,
      setLocale: () => undefined,
      t: (key: string) => dictionaries.pt[key] ?? key,
    }
  }
  return ctx
}
