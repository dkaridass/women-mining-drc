'use client'

import { useEffect, useState } from 'react'
import { InnerHero } from '@/components/inner-hero'
import { Mail, MapPin, Phone } from 'lucide-react'
import { useForm } from 'react-hook-form'

const EMAIL = 'contact@wim-drc.com'

type FormData = { name: string; email: string; subject: string; message: string; 'bot-field'?: string }

const subjects: Record<string, string> = {
  info: "Demande d'information",
  membership: "Demande d'adhésion",
  partnership: 'Proposition de partenariat',
  don: 'Don ou soutien financier',
  press: 'Presse et médias',
  other: 'Autre',
}

const field =
  'w-full px-4 py-3 border border-gray-300 bg-white focus:border-primary focus:ring-1 focus:ring-primary outline-none'

const encode = (data: Record<string, string>) =>
  Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v ?? '')}`)
    .join('&')

export default function ContactContent() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const { register, handleSubmit, reset, setValue } = useForm<FormData>({
    defaultValues: { subject: 'info' },
  })

  // Allow links such as /contact?sujet=don to preselect the subject.
  useEffect(() => {
    const sujet = new URLSearchParams(window.location.search).get('sujet')
    if (sujet && subjects[sujet]) setValue('subject', sujet)
  }, [setValue])

  const onSubmit = async (data: FormData) => {
    setStatus('sending')
    try {
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({
          'form-name': 'contact',
          'bot-field': data['bot-field'] ?? '',
          name: data.name,
          email: data.email,
          subject: subjects[data.subject] ?? data.subject,
          message: data.message,
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('success')
      reset({ subject: 'info' })
    } catch {
      setStatus('error')
    }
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
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
            <p className="hidden">
              <label>
                Ne pas remplir : <input {...register('bot-field')} tabIndex={-1} autoComplete="off" />
              </label>
            </p>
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
              disabled={status === 'sending'}
              className="bg-primary text-white font-semibold px-8 py-3.5 hover:bg-primary-800 transition-colors disabled:opacity-60"
            >
              {status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'}
            </button>
            {status === 'success' && (
              <p role="status" className="border-l-4 border-green-600 bg-green-50 text-green-800 px-4 py-3">
                Merci, votre message a bien été envoyé. Nous vous répondrons dès que possible.
              </p>
            )}
            {status === 'error' && (
              <p role="alert" className="border-l-4 border-red-600 bg-red-50 text-red-800 px-4 py-3">
                L&apos;envoi a échoué. Votre message n&apos;a pas été transmis : écrivez-nous
                directement à{' '}
                <a href={`mailto:${EMAIL}`} className="underline font-semibold">
                  {EMAIL}
                </a>
                .
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}
