import { InnerHero } from '@/components/inner-hero'
import { programs } from '@/app/data/programs'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const anchors = ['technique', 'leadership', 'entrepreneuriat']

export default function ProgramsContent() {
  return (
    <div className="bg-white">
      <InnerHero
        title="Nos programmes"
        subtitle="Des initiatives concrètes pour renforcer les compétences et le leadership des femmes du secteur minier."
        breadcrumbs={[{ label: 'Programmes', href: '/programmes' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-gray-200">
        {programs.map((program, index) => (
          <section
            key={program.id}
            id={anchors[index]}
            className="py-14 lg:py-16 grid lg:grid-cols-12 gap-8 lg:gap-14 items-center scroll-mt-24"
          >
            <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="relative aspect-[4/3] bg-gray-100">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="font-serif text-xl text-accent-600">
                Programme {String(index + 1).padStart(2, '0')}
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl text-primary font-semibold">
                {program.title}
              </h2>
              <p className="mt-4 text-lg text-gray-700 leading-relaxed max-w-2xl">
                {program.description}
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 text-primary font-semibold border-b-2 border-accent pb-0.5 hover:text-accent-600"
              >
                Nous contacter pour ce programme <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        ))}
      </div>

      <section className="bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold">Soutenir nos programmes</h2>
          <p className="mt-4 text-lg text-primary-100 leading-relaxed">
            Entreprises et institutions : devenez partenaire et contribuez à l&apos;autonomisation
            des femmes dans le secteur minier.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block bg-white text-primary font-semibold px-8 py-3.5 hover:bg-accent-100 transition-colors"
          >
            Devenir partenaire
          </Link>
        </div>
      </section>
    </div>
  )
}
