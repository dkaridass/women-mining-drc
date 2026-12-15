'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '/a-propos', label: 'À propos' },
  { href: '/programmes', label: 'Programmes' },
  { href: '/#actualites', label: 'Actualités' },
  { href: '/#equipe', label: 'Équipe' },
  { href: '/contact', label: 'Contact' },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white border-b border-gray-200">
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between"
        aria-label="Navigation principale"
      >
        <Link href="/" className="flex items-center" aria-label="Women in Mining DRC, accueil">
          <Image
            src="/images/logo/wimdrc-logo-transparent.png"
            alt="Women in Mining DRC"
            width={240}
            height={75}
            className="h-12 w-auto object-contain"
            priority
            unoptimized
          />
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-primary hover:text-accent-600 whitespace-nowrap transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="whitespace-nowrap bg-primary text-white text-[15px] font-semibold px-5 py-2.5 hover:bg-primary-800 transition-colors"
          >
            Faire un don
          </Link>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-primary"
          aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </nav>

      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-4 pb-6">
          <ul className="divide-y divide-gray-100">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-4 text-lg font-medium text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="mt-4 block text-center bg-primary text-white font-semibold py-3"
          >
            Faire un don
          </Link>
        </div>
      )}
    </header>
  )
}
