'use client'

import { InnerHero } from '@/components/inner-hero'
import { Mail, MapPin, Phone } from 'lucide-react'
import { useForm } from 'react-hook-form'

const EMAIL = 'contact@wim-drc.com'

type FormData = { name: string; email: string; subject: string; message: string }

const subjects: Record<string, string> = {
  info: "Demande d'information",
  membership: "Demande d'adhésion",
  partnership: 'Proposition de partenariat',
  press: 'Presse et médias',
  other: 'Autre',
}

const field =
  'w-full px-4 py-3 border border-gray-300 bg-white focus:border-primary focus:ring-1 focus:ring-primary outline-none'

export default function ContactContent() {
  const { register, handleSubmit } = useForm<FormData>({ defaultValues: { subject: 'info' } })

  // No server receives this form: it opens the visitor's email app with the message
  // prefilled, so nothing is lost or falsely reported as "sent".
  const onSubmit = (data: FormData) => {
    const subject = `[Site WIM DRC] ${subjects[data.subject] ?? data.subject}`
    const body = `${data.message}\n\n${data.name}\n${data.email}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="bg-white">
      <InnerHero
        title="Contact"
        subtitle="Une question, une demande d'adhésion ou un projet de partenariat ? Écrivez-nous."
        breadcrumbs={[{ label: 'Contact', href: '/contact' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-14">
        <div>
          <h2 className="font-serif text-3xl text-primary font-semibold">Nos coordonnées</h2>
          <ul className="mt-8 space-y-6 text-gray-700">
            <li className="flex gap-4">
              <MapPin className="w-5 h-5 mt-1 text-accent-600 shrink-0" />
              <div>
                <p className="font-semibold text-primary">Siège</p>
                Avenue Biayi, coin de l&apos;église
                <br />
                Lubumbashi, Haut-Katanga, RDC
              </div>
            </li>
            <li className="flex gap-4">
              <Phone className="w-5 h-5 mt-1 text-accent-600 shrink-0" />
              <div>
                <p className="font-semibold text-primary">Téléphone</p>
                +243 991 900 624
              </div>
            </li>
            <li className="flex gap-4">
              <Mail className="w-5 h-5 mt-1 text-accent-600 shrink-0" />
              <div>
                <p className="font-semibold text-primary">Courriel</p>
                <a href={`mailto:${EMAIL}`} className="hover:underline">
                  {EMAIL}
                </a>
              </div>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-serif text-3xl text-primary font-semibold">Envoyer un message</h2>
          <p className="mt-2 text-sm text-gray-600">
            Le bouton ouvre votre application de messagerie avec votre message prêt à envoyer.
          </p>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <label className="block text-sm font-medium text-gray-700">
                Nom complet
                <input {...register('name', { required: true })} className={`${field} mt-1`} />
              </label>
              <label className="block text-sm font-medium text-gray-700">
                Courriel
                <input
                  {...register('email', { required: true })}
                  type="email"
                  className={`${field} mt-1`}
                />
              </label>
            </div>
            <label className="block text-sm font-medium text-gray-700">
              Sujet
              <select {...register('subject')} className={`${field} mt-1`}>
                {Object.entries(subjects).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium text-gray-700">
              Message
              <textarea
                {...register('message', { required: true })}
                rows={6}
                className={`${field} mt-1 resize-y`}
              />
            </label>
            <button
              type="submit"
              className="bg-primary text-white font-semibold px-8 py-3.5 hover:bg-primary-800 transition-colors"
            >
              Écrire par courriel
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
