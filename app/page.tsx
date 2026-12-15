import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MapPin, Mail, Phone } from 'lucide-react'
import { news } from '@/app/data/news'
import { programs } from '@/app/data/programs'
import { history } from '@/app/data/history'
import { team } from '@/app/data/team'

const pillars = [
  {
    title: 'Notre mission',
    text: 'Mettre fin à toutes les formes de discrimination dont sont victimes les femmes du secteur minier de la RDC.',
  },
  {
    title: 'Notre vision',
    text: "Contribuer à une RDC développée, qui intègre l'approche genre dans le secteur minier.",
  },
  {
    title: 'Nos valeurs',
    text: 'La bonne gouvernance, l’équité et la transparence guident toutes nos actions.',
  },
]

const programAnchors = ['technique', 'leadership', 'entrepreneuriat']

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
}

export default function HomePage() {
  const featured = [9, 5, 6]
  const latestNews = featured
    .map((id) => news.find((n) => n.id === id))
    .filter((n): n is (typeof news)[number] => Boolean(n))
  const teamPhotos = new Set(['dorothee', 'florence', 'alphonsine'])

  return (
    <div className="bg-white text-gray-800 pt-20">
      {/* Hero */}
      <section className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold tracking-wide text-accent-600 uppercase mb-4">
              Women in Mining DRC · Lubumbashi
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.1] text-primary font-semibold">
              La plateforme des femmes du secteur minier congolais.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-700 max-w-xl">
              Lancée en juin 2019 à l&apos;occasion de la DRC Mining Week, WIM DRC forme,
              accompagne et représente les femmes qui travaillent dans les mines de la
              République Démocratique du Congo.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3.5 hover:bg-primary-800 transition-colors"
              >
                Devenir membre <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/programmes"
                className="inline-flex items-center gap-2 border border-primary text-primary font-semibold px-6 py-3.5 hover:bg-primary-50 transition-colors"
              >
                Nos programmes
              </Link>
            </div>
          </div>
          <figure className="lg:col-span-6">
            <div className="relative aspect-[4/3] bg-gray-100">
              <Image
                src="/images/indaba/IMG_1013.jpg"
                alt="Des membres de WIM DRC lors du Mining Indaba 2026 à Cape Town"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                priority
              />
            </div>
            <figcaption className="mt-2 text-sm text-gray-500">
              Mining Indaba 2026, Cape Town. Photo : WIM DRC.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-3 gap-10">
          {pillars.map((p) => (
            <div key={p.title} className="border-t-2 border-primary pt-5">
              <h2 className="font-serif text-2xl text-primary font-semibold">{p.title}</h2>
              <p className="mt-3 leading-relaxed text-gray-700">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Programmes */}
      <section id="programmes" className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex items-end justify-between gap-6 mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl text-primary font-semibold">
              Nos programmes
            </h2>
            <Link href="/programmes" className="hidden sm:inline-flex items-center gap-2 text-primary font-semibold hover:text-accent-600">
              Tous les programmes <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <ul className="divide-y divide-gray-200 border-y border-gray-200">
            {programs.map((program, i) => (
              <li key={program.id}>
                <Link
                  href={`/programmes#${programAnchors[i] ?? ''}`}
                  className="group grid md:grid-cols-12 gap-3 md:gap-8 py-7 items-baseline"
                >
                  <span className="md:col-span-1 font-serif text-2xl text-accent-600">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="md:col-span-4 font-serif text-2xl text-primary font-semibold group-hover:underline underline-offset-4">
                    {program.title}
                  </h3>
                  <p className="md:col-span-6 text-gray-700 leading-relaxed">
                    {program.description}
                  </p>
                  <ArrowRight className="hidden md:block md:col-span-1 justify-self-end w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Parcours */}
      <section className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold">Notre parcours</h2>
          <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {history.map((h) => (
              <li key={h.year} className="border-t border-accent pt-4">
                <p className="font-serif text-3xl text-accent">{h.year}</p>
                <p className="mt-2 font-medium leading-snug">{h.title}</p>
                <p className="mt-2 text-sm text-primary-100 leading-relaxed">{h.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Actualités */}
      <section id="actualites" className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <h2 className="font-serif text-3xl sm:text-4xl text-primary font-semibold mb-10">
            Actualités
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {latestNews.map((item) => (
              <article key={item.id}>
                <Link href={`/news/${item.slug}`} className="group block">
                  <div className="relative aspect-[3/2] bg-gray-100 overflow-hidden">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-4 text-sm text-gray-500">{item.date}</p>
                  <h3 className="mt-1 font-serif text-xl text-primary font-semibold leading-snug group-hover:underline underline-offset-4">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-gray-700 leading-relaxed line-clamp-3">{item.excerpt}</p>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Équipe */}
      <section id="equipe" className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <h2 className="font-serif text-3xl sm:text-4xl text-primary font-semibold mb-10">
            Direction
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => {
              const key = member.image.split('/').pop()?.replace('.jpg', '') ?? ''
              const hasPhoto = teamPhotos.has(key)
              return (
                <div key={member.id}>
                  <div className="relative aspect-square bg-primary-100 flex items-center justify-center overflow-hidden">
                    {hasPhoto ? (
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(min-width: 1024px) 25vw, 50vw"
                        className="object-cover"
                      />
                    ) : (
                      <span className="font-serif text-5xl text-primary-400">
                        {initials(member.name)}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 font-serif text-xl text-primary font-semibold">{member.name}</h3>
                  <p className="mt-1 text-sm text-gray-600 leading-snug">{member.role}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl text-primary font-semibold">
              Rejoindre WIM DRC ou nous soutenir
            </h2>
            <p className="mt-4 text-lg text-gray-700 leading-relaxed max-w-lg">
              Professionnelle du secteur minier, entreprise partenaire ou institution :
              écrivez-nous et nous vous répondrons.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3.5 hover:bg-primary-800 transition-colors"
            >
              Nous contacter <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <ul className="space-y-5 text-gray-700">
            <li className="flex gap-3">
              <MapPin className="w-5 h-5 mt-1 text-accent-600 shrink-0" />
              <span>
                Avenue Biayi, coin de l&apos;église
                <br />
                Lubumbashi, Haut-Katanga, RDC
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="w-5 h-5 mt-1 text-accent-600 shrink-0" />
              <span>+243 991 900 624</span>
            </li>
            <li className="flex gap-3">
              <Mail className="w-5 h-5 mt-1 text-accent-600 shrink-0" />
              <a href="mailto:contact@wim-drc.com" className="hover:underline">
                contact@wim-drc.com
              </a>
            </li>
          </ul>
        </div>
      </section>
    </div>
  )
}
