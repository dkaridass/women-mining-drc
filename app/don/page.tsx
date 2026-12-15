import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { InnerHero } from '@/components/inner-hero'

export const metadata: Metadata = {
  title: 'Soutenir WIM DRC',
  description:
    'Entreprises, institutions et particuliers : découvrez comment soutenir les programmes de Women in Mining DRC.',
}

const ways = [
  {
    title: 'Devenir partenaire',
    who: 'Entreprises minières, institutions, bailleurs',
    text: "Accompagnez nos programmes de formation, de leadership et d'entrepreneuriat dans la durée.",
    href: '/contact?sujet=partnership',
    cta: 'Proposer un partenariat',
  },
  {
    title: 'Faire un don',
    who: 'Particuliers, organisations',
    text: 'Soutenez financièrement les actions de WIM DRC auprès des femmes du secteur minier.',
    href: '/contact?sujet=don',
    cta: 'Nous écrire pour donner',
  },
  {
    title: 'Mettre à disposition des compétences',
    who: 'Professionnelles et professionnels du secteur',
    text: 'Mentorat, interventions en formation, accueil de stagiaires : votre expérience compte.',
    href: '/contact?sujet=info',
    cta: 'Proposer votre aide',
  },
]

export default function DonPage() {
  return (
    <div className="bg-white">
      <InnerHero
        title="Soutenir WIM DRC"
        subtitle="Plusieurs façons de contribuer à la place des femmes dans le secteur minier congolais."
        breadcrumbs={[{ label: 'Soutenir', href: '/don' }]}
      />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-10">
          {ways.map((w) => (
            <div key={w.title} className="border-t-2 border-primary pt-5 flex flex-col">
              <h2 className="font-serif text-2xl text-primary font-semibold">{w.title}</h2>
              <p className="mt-1 text-sm font-medium text-accent-700">{w.who}</p>
              <p className="mt-3 text-gray-700 leading-relaxed flex-1">{w.text}</p>
              <Link
                href={w.href}
                className="mt-6 inline-flex items-center gap-2 text-primary font-semibold border-b-2 border-accent pb-0.5 self-start hover:text-accent-600"
              >
                {w.cta} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-14 max-w-2xl text-gray-700 leading-relaxed">
          Écrivez-nous en précisant le type de soutien envisagé : nous reviendrons vers vous avec
          les modalités. Pour toute question, vous pouvez aussi nous joindre à{' '}
          <a href="mailto:contact@wim-drc.com" className="text-primary underline">
            contact@wim-drc.com
          </a>
          .
        </p>
      </section>
    </div>
  )
}
