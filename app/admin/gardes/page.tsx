import Link from 'next/link'
import { PlusCircle, Pencil, Moon } from 'lucide-react'
import { getAllGardes } from '@/lib/gardes'
import {
  aujourdhuiCasablanca,
  statutGarde,
  formatDateLongue,
  formatPlageHoraire,
  type StatutGarde,
} from '@/lib/garde-utils'
import { deleteGardeAction } from './actions'
import DeleteConfirmButton from '@/components/admin/DeleteConfirmButton'

const STATUTS: Record<StatutGarde, { label: string; className: string }> = {
  en_cours:  { label: 'En cours',           className: 'bg-green-100 text-green-700' },
  a_venir:   { label: 'Annoncée sur le site', className: 'bg-amber-100 text-amber-700' },
  planifiee: { label: 'Programmée',         className: 'bg-blue-50 text-blue-600' },
  terminee:  { label: 'Terminée',           className: 'bg-gray-100 text-gray-500' },
}

export default async function GardesPage() {
  const gardes = await getAllGardes()
  const aujourdhui = aujourdhuiCasablanca()

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gardes</h1>
          <p className="text-sm text-gray-500 mt-1">
            Un bandeau s&apos;affiche sur tout le site pendant la garde et quelques jours avant.
          </p>
        </div>
        <Link
          href="/admin/gardes/nouveau"
          className="shrink-0 flex items-center gap-2 bg-primary text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-primary-light transition-colors"
        >
          <PlusCircle size={16} />
          <span className="hidden sm:inline">Nouvelle garde</span>
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {gardes.length === 0 ? (
          <div className="text-center py-16">
            <Moon size={28} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-400 mb-3">Aucune garde programmée</p>
            <Link href="/admin/gardes/nouveau" className="text-primary text-sm font-medium hover:underline">
              Ajouter une garde →
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-gray-50">
            {gardes.map((garde) => {
              const statut = STATUTS[statutGarde(garde, aujourdhui)]
              const annee = garde.date_debut.slice(0, 4) !== garde.date_fin.slice(0, 4)
              return (
                <li key={garde.id} className="px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-semibold text-gray-900">
                        {garde.date_debut === garde.date_fin
                          ? `Le ${formatDateLongue(garde.date_debut, true)}`
                          : `Du ${formatDateLongue(garde.date_debut, annee)} au ${formatDateLongue(garde.date_fin, true)}`}
                      </p>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${statut.className}`}>
                        {statut.label}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Ouvert {formatPlageHoraire(garde)}
                      {' · '}annoncée {garde.jours_annonce} jour{garde.jours_annonce > 1 ? 's' : ''} avant
                      {garde.note && <> · {garde.note}</>}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 sm:justify-end">
                    <Link
                      href={`/admin/gardes/${garde.id}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-600 hover:bg-primary/10 hover:text-primary transition-colors"
                    >
                      <Pencil size={12} />
                      Modifier
                    </Link>
                    <DeleteConfirmButton
                      formAction={deleteGardeAction}
                      id={garde.id}
                      message="Supprimer cette garde ?"
                    />
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
