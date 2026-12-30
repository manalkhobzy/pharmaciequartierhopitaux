'use client'

import { usePathname } from 'next/navigation'
import { Phone } from 'lucide-react'
import { PHARMACIE } from '@/lib/constants'
import { texteBandeauGarde } from '@/lib/garde-utils'
import type { GardeAffichee } from '@/lib/gardes'

export default function GardeBanner({ garde: affichee }: { garde: GardeAffichee | null }) {
  const pathname = usePathname()
  if (!affichee || pathname.startsWith('/admin') || pathname === '/maintenance') return null

  const { garde, statut, aujourdhui } = affichee
  const { titre, periode, horaires } = texteBandeauGarde(garde, statut, aujourdhui)
  const enCours = statut === 'en_cours'

  return (
    <div
      role="status"
      className={enCours ? 'bg-pharmacy-green text-white' : 'bg-amber-50 text-amber-900 border-b border-amber-200'}
    >
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="min-w-0 text-sm leading-snug">
          <p>
            <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wide text-xs mr-1.5 align-middle">
              {enCours && (
                <span className="relative flex w-2 h-2" aria-hidden="true">
                  <span className="absolute inline-flex w-full h-full rounded-full bg-white opacity-75 animate-ping" />
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-white" />
                </span>
              )}
              {titre}
            </span>
            <span className="align-middle">{periode}</span>
          </p>
          <p className={`text-xs sm:text-sm ${enCours ? 'text-white/90' : 'text-amber-800'}`}>
            {horaires}
            {garde.note && <> · {garde.note}</>}
          </p>
        </div>
        <a
          href={`tel:${PHARMACIE.telephoneLink}`}
          className={`shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full transition-colors ${
            enCours ? 'bg-white text-pharmacy-green hover:bg-white/90' : 'bg-amber-600 text-white hover:bg-amber-700'
          }`}
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Appeler</span>
        </a>
      </div>
    </div>
  )
}
