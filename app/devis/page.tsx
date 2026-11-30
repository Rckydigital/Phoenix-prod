import type { Metadata } from 'next'
import QuotePage from '@/components/pages/QuotePage'

export const metadata: Metadata = {
  title: 'Devis site internet Guadeloupe : gratuit sous 48 h',
  description: 'Devis gratuit pour votre site internet en Guadeloupe : site vitrine, réservation, boutique en ligne ou automatisation IA. Agence locale, réponse sous 48 h.',
  alternates: { canonical: '/devis', languages: { fr: '/devis', en: '/en/quote' } },
}

export default function Page({ searchParams }: { searchParams: { error?: string; service?: string } }) {
  return <QuotePage lang="fr" error={searchParams.error} preset={searchParams.service} />
}
