import Link from 'next/link'

interface InnerHeroProps {
  title: string
  subtitle?: string
  /** kept for compatibility with existing pages; no longer used */
  backgroundImage?: string
  breadcrumbs?: {
    label: string
    href: string
  }[]
}

export function InnerHero({ title, subtitle, breadcrumbs }: InnerHeroProps) {
  return (
    <section className="bg-gray-50 border-b border-gray-200 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {breadcrumbs && (
          <nav aria-label="Fil d'Ariane" className="text-sm text-gray-500 mb-5">
            <Link href="/" className="hover:text-primary hover:underline">
              Accueil
            </Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.href}>
                <span className="mx-2">/</span>
                <Link href={crumb.href} className="text-primary hover:underline">
                  {crumb.label}
                </Link>
              </span>
            ))}
          </nav>
        )}
        <h1 className="font-serif text-4xl sm:text-5xl text-primary font-semibold leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-lg text-gray-700 max-w-2xl leading-relaxed">{subtitle}</p>
        )}
      </div>
    </section>
  )
}
