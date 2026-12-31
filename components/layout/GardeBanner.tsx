'use client'

import { usePathname } from 'next/navigation'
import { Moon, Phone } from 'lucide-react'
import { PHARMACIE } from '@/lib/constants'
import { texteBandeauGarde } from '@/lib/garde-utils'
import type { GardeAffichee } from '@/lib/gardes'

export default function GardeBanner({ garde: affichee }: { garde: GardeAffichee | null }) {
  const pathname = usePathname()
  if (!affichee || pathname.startsWith('/admin') || pathname === '/maintenance') return null

  const { garde, statut, aujourdhui } = affichee
  const { titre, periode, horaires } = texteBandeauGarde(garde, statut, aujourdhui)

  return (
    <div role="status" className="bg-navy-dark text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-2.5 sm:gap-3">
        <span className="shrink-0 w-9 h-9 rounded-full bg-logo-lime/15 flex items-center justify-center" aria-hidden="true">
          <Moon className="w-5 h-5 text-logo-lime fill-logo-lime" />
        </span>
        <div className="flex-1 min-w-0 leading-snug lg:flex lg:items-baseline lg:gap-4">
          <p className="text-[15px] font-bold text-logo-lime">{titre}</p>
          <p className="text-[13px] sm:text-sm font-medium first-letter:uppercase">{periode}</p>
          <p className="text-xs sm:text-sm text-blue-100">
            {horaires}
            {garde.note && <> · {garde.note}</>}
          </p>
        </div>
        <a
          href={`tel:${PHARMACIE.telephoneLink}`}
          aria-label={`Appeler la pharmacie au ${PHARMACIE.telephone}`}
          className="shrink-0 inline-flex items-center justify-center gap-2 w-11 h-11 sm:w-auto sm:h-auto sm:px-4 sm:py-2.5 rounded-full bg-logo-lime text-navy-dark text-sm font-bold hover:bg-white transition-colors"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">Appeler</span>
        </a>
      </div>
    </div>
  )
}
