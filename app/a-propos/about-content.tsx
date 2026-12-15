import Image from 'next/image'
import { InnerHero } from '@/components/inner-hero'
import { team } from '@/app/data/team'
import { history } from '@/app/data/history'

const values = [
  'Transparence et intégrité',
  'Excellence et leadership',
  'Solidarité et inclusivité',
  'Partenariat stratégique',
]

const photos = new Set(['dorothee', 'florence', 'alphonsine'])

export default function AboutContent() {
  return (
    <div className="bg-white">
      <InnerHero
        title="À propos"
        subtitle="L'histoire, la mission et la direction de Women in Mining DRC."
        breadcrumbs={[{ label: 'À propos', href: '/a-propos' }]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-3 gap-10">
        <div className="border-t-2 border-primary pt-5">
          <h2 className="font-serif text-2xl text-primary font-semibold">Notre mission</h2>
          <p className="mt-3 text-gray-700 leading-relaxed">
            Mettre fin à toutes formes de discriminations dont sont victimes les femmes du secteur
            minier de la RDC et promouvoir leur leadership à tous les niveaux.
          </p>
        </div>
        <div className="border-t-2 border-primary pt-5">
          <h2 className="font-serif text-2xl text-primary font-semibold">Notre vision</h2>
          <p className="mt-3 text-gray-700 leading-relaxed">
            Une République Démocratique du Congo développée où l&apos;industrie extractive intègre
            pleinement l&apos;approche genre et bénéficie équitablement à toutes et tous.
          </p>
        </div>
        <div className="border-t-2 border-primary pt-5">
          <h2 className="font-serif text-2xl text-primary font-semibold">Nos valeurs</h2>
          <ul className="mt-3 space-y-2 text-gray-700">
            {values.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-gray-50 border-y border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="font-serif text-3xl sm:text-4xl text-primary font-semibold">
            Notre histoire
          </h2>
          <p className="mt-3 text-gray-700">
            Depuis 2019, WIM DRC agit pour la place des femmes dans les mines.
          </p>
          <ol className="mt-10 divide-y divide-gray-200 border-y border-gray-200">
            {history.map((item) => (
              <li key={item.year} className="grid sm:grid-cols-[6rem_1fr] gap-2 sm:gap-6 py-6">
                <span className="font-serif text-2xl text-accent-600">{item.year}</span>
                <div>
                  <h3 className="font-serif text-xl text-primary font-semibold">{item.title}</h3>
                  <p className="mt-1 text-gray-700 leading-relaxed">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-serif text-3xl sm:text-4xl text-primary font-semibold mb-10">
          Équipe dirigeante
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => {
            const key = member.image.split('/').pop()?.replace('.jpg', '') ?? ''
            return (
              <div key={member.id}>
                <div className="relative aspect-square bg-primary-100 flex items-center justify-center overflow-hidden">
                  {photos.has(key) ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover"
                    />
                  ) : (
                    <span className="font-serif text-5xl text-primary-400">
                      {member.name
                        .split(' ')
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join('')}
                    </span>
                  )}
                </div>
                <h3 className="mt-4 font-serif text-xl text-primary font-semibold">{member.name}</h3>
                <p className="mt-1 text-sm font-medium text-accent-700">{member.role}</p>
                <p className="mt-2 text-sm text-gray-700 leading-relaxed">{member.description}</p>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
