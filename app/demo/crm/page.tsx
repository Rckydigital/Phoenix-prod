import type { Metadata } from 'next'
import { demoQG } from '@/lib/qgDemo'
import Link from 'next/link'
import Shell from '@/components/qg/Shell'

// Démo publique du CRM LeadFlow (pipeline + agence 3D), sans connexion.
// Données 100 % fictives (lib/qgDemo.ts) : ne jamais brancher loadQG() ici.
export const metadata: Metadata = {
  title: 'Démo LeadFlow : le CRM qui ressemble à votre agence',
  description: 'Démo publique de LeadFlow, le CRM amélioré grâce à l’IA de Rcky Digital : pipeline en glisser-déposer, fiches clients et vue vivante de l’agence en 3D. Données fictives.',
  alternates: { canonical: '/demo/crm' },
  openGraph: {
    title: 'Démo LeadFlow : le CRM qui ressemble à votre agence',
    description: 'Pipeline, fiches clients et agence en 3D avec des agents IA. Données fictives.',
    url: '/demo/crm',
  },
}

export const dynamic = 'force-dynamic'

export default function Page() {
  return (
    <>
      <div className="fixed inset-x-0 top-16 z-40 bg-[#F2A65A] px-4 py-1.5 text-center text-xs font-semibold text-ink md:top-20">
        Démo : toutes les données affichées sont fictives
      </div>
      <Shell data={demoQG()} demo publique />

      <section className="bg-white py-16 md:py-20">
        <div className="container-site max-w-3xl">
          <h2 className="section-title">À quoi sert LeadFlow ?</h2>
          <p className="mt-4 leading-relaxed text-ink-soft">
            LeadFlow est le CRM que j’utilise chez Rcky Digital pour suivre chaque demande, du premier message jusqu’au
            devis signé. Il est amélioré grâce à l’IA : il repère les relances à faire et aide à préparer les prochaines
            actions, mais c’est toujours vous qui validez.
          </p>
          <h3 className="mt-10 text-xl font-bold text-ink">Ce que vous voyez dans cette démo</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-soft">
            <li>Un pipeline en glisser-déposer : chaque prospect avance d’une étape à l’autre (nouveau, contacté, gagné, perdu), avec les relances dues mises en évidence.</li>
            <li>Une fiche par client avec l’historique des échanges et la prochaine action à faire.</li>
            <li>Une vue de l’agence en 3D, où chaque agent IA a un rôle précis (secrétaire, commercial, marketing, finance…).</li>
          </ul>
          <h3 className="mt-10 text-xl font-bold text-ink">Pour qui ?</h3>
          <p className="mt-4 leading-relaxed text-ink-soft">
            Pour les petites entreprises et les indépendants qui reçoivent des demandes par leur site, WhatsApp ou les
            réseaux sociaux, et qui perdent des clients faute de répondre assez vite. Toutes les données de cette page
            sont fictives.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/rendez-vous" className="btn-primary">Réserver un appel gratuit</Link>
            <Link href="/demo" className="font-semibold text-brand-deep hover:underline">Voir la démo LeadFlow pas à pas →</Link>
            <Link href="/services" className="font-semibold text-brand-deep hover:underline">Services et tarifs →</Link>
          </div>
        </div>
      </section>
    </>
  )
}
