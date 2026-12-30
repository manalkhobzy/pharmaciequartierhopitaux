'use client'

import { useState, useTransition } from 'react'
import { Loader2, Eye } from 'lucide-react'
import type { Garde } from '@/lib/supabase/types'
import type { GardeActionResult } from '@/app/admin/gardes/actions'
import { ajouterJours, formatDateLongue, texteBandeauGarde } from '@/lib/garde-utils'

interface GardeFormProps {
  garde?: Garde
  action: (formData: FormData) => Promise<GardeActionResult>
  submitLabel: string
}

const INPUT = 'w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors'

export default function GardeForm({ garde, action, submitLabel }: GardeFormProps) {
  const [isPending, startTransition] = useTransition()
  const [dateDebut, setDateDebut] = useState(garde?.date_debut ?? '')
  const [dateFin, setDateFin] = useState(garde?.date_fin ?? '')
  const [ouverture, setOuverture] = useState(garde?.heure_ouverture ?? '09:00')
  const [fermeture, setFermeture] = useState(garde?.heure_fermeture ?? '00:00')
  const [joursAnnonce, setJoursAnnonce] = useState(garde?.jours_annonce ?? 3)
  const [note, setNote] = useState(garde?.note ?? '')
  const [error, setError] = useState('')

  const datesOk = dateDebut !== '' && dateFin !== '' && dateFin >= dateDebut

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    if (!dateDebut || !dateFin) { setError('Les dates de début et de fin sont requises.'); return }
    if (dateFin < dateDebut) { setError('La date de fin doit être après la date de début.'); return }
    if (!ouverture || !fermeture) { setError("Les heures d'ouverture et de fermeture sont requises."); return }
    const fd = new FormData(e.currentTarget)
    startTransition(async () => {
      const result = await action(fd)
      if (result?.error) setError(result.error)
    })
  }

  // Aperçu des deux états du bandeau public
  const apercuGarde: Garde | null = datesOk
    ? {
        id: '', created_at: '', updated_at: '',
        date_debut: dateDebut, date_fin: dateFin,
        heure_ouverture: ouverture || '09:00', heure_fermeture: fermeture || '00:00',
        jours_annonce: joursAnnonce, note: note.trim(),
      }
    : null
  const annonce = apercuGarde && texteBandeauGarde(apercuGarde, 'a_venir', ajouterJours(dateDebut, -1))
  const pendant = apercuGarde && texteBandeauGarde(apercuGarde, 'en_cours', dateDebut)

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {garde && <input type="hidden" name="id" value={garde.id} />}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="lg:col-span-2 space-y-5">

          {/* Période */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4">
            <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Période de garde</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Premier jour *</label>
                <input
                  type="date" name="date_debut" required value={dateDebut}
                  onChange={(e) => {
                    setDateDebut(e.target.value)
                    if (!dateFin || dateFin < e.target.value) setDateFin(e.target.value)
                  }}
                  className={INPUT}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Dernier jour (inclus) *</label>
                <input
                  type="date" name="date_fin" required value={dateFin} min={dateDebut || undefined}
                  onChange={(e) => setDateFin(e.target.value)}
                  className={INPUT}
                />
              </div>
            </div>
          </div>

          {/* Horaires */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4">
            <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Horaires pendant la garde</p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Ouverture *</label>
                <input type="time" name="heure_ouverture" required value={ouverture} onChange={(e) => setOuverture(e.target.value)} className={INPUT} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Fermeture *</label>
                <input type="time" name="heure_fermeture" required value={fermeture} onChange={(e) => setFermeture(e.target.value)} className={INPUT} />
              </div>
            </div>
            <p className="text-[11px] text-gray-400">Mêmes horaires pour chaque jour de la garde. 00:00 = minuit.</p>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Précision (facultatif)</label>
              <input
                name="note" value={note} maxLength={120}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ex. : fermé le 1er janvier de 13h à 15h"
                className={INPUT}
              />
              <p className="text-[11px] text-gray-400 mt-1">Ajoutée à la fin du bandeau.</p>
            </div>
          </div>

        </div>

        <div className="space-y-5">

          {/* Annonce + enregistrement */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-4">Affichage sur le site</p>

            <div className="mb-5">
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Annoncer la garde combien de jours avant ?</label>
              <input
                type="number" name="jours_annonce" min={0} max={30} value={joursAnnonce}
                onChange={(e) => setJoursAnnonce(Number(e.target.value))}
                className={INPUT}
              />
              <p className="text-[11px] text-gray-400 mt-1">
                {datesOk && joursAnnonce > 0
                  ? `Bandeau visible à partir du ${formatDateLongue(ajouterJours(dateDebut, -joursAnnonce))}.`
                  : '0 = bandeau seulement pendant la garde.'}
              </p>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full flex items-center justify-center gap-2 bg-primary text-white text-sm font-semibold py-2.5 rounded-xl hover:bg-primary-light transition-colors disabled:opacity-60"
            >
              {isPending && <Loader2 size={15} className="animate-spin" />}
              {isPending ? 'Enregistrement…' : submitLabel}
            </button>

            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 w-full flex items-center justify-center gap-2 text-gray-500 text-xs font-medium py-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              <Eye size={13} />
              Voir le site
            </a>
          </div>

          {/* Aperçu */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-3">
            <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Aperçu du bandeau</p>
            {!apercuGarde ? (
              <p className="text-xs text-gray-400 italic">Choisissez les dates pour voir l&apos;aperçu.</p>
            ) : (
              <>
                {joursAnnonce > 0 && annonce && (
                  <div>
                    <p className="text-[10px] text-gray-400 mb-1">Avant la garde</p>
                    <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-lg px-3 py-2 text-xs leading-snug">
                      <p><b className="uppercase">{annonce.titre}</b> {annonce.periode}</p>
                      <p className="text-amber-800">{annonce.horaires}{apercuGarde.note && <> · {apercuGarde.note}</>}</p>
                    </div>
                  </div>
                )}
                {pendant && (
                  <div>
                    <p className="text-[10px] text-gray-400 mb-1">Pendant la garde</p>
                    <div className="bg-pharmacy-green text-white rounded-lg px-3 py-2 text-xs leading-snug">
                      <p><b className="uppercase">{pendant.titre}</b> {pendant.periode}</p>
                      <p className="text-white/90">{pendant.horaires}{apercuGarde.note && <> · {apercuGarde.note}</>}</p>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

        </div>
      </div>
    </form>
  )
}
