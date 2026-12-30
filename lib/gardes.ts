import { createClient } from '@/lib/supabase/server'
import type { Garde } from '@/lib/supabase/types'
import { aujourdhuiCasablanca, statutGarde, type StatutGarde } from '@/lib/garde-utils'

export type { Garde }

export interface GardeAffichee {
  garde: Garde
  statut: Extract<StatutGarde, 'en_cours' | 'a_venir'>
  aujourdhui: string
}

/**
 * Garde à afficher sur le site : celle en cours, sinon la prochaine
 * si on est dans sa période d'annonce. null s'il n'y en a pas
 * (ou si la table n'existe pas encore : le site s'affiche normalement).
 */
export async function getGardeAffichee(): Promise<GardeAffichee | null> {
  try {
    const aujourdhui = aujourdhuiCasablanca()
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('gardes')
      .select('*')
      .gte('date_fin', aujourdhui)
      .order('date_debut', { ascending: true })
      .limit(10)
    if (error || !data) return null

    for (const garde of data as Garde[]) {
      const statut = statutGarde(garde, aujourdhui)
      if (statut === 'en_cours' || statut === 'a_venir') return { garde, statut, aujourdhui }
    }
    return null
  } catch {
    return null
  }
}

export async function getAllGardes(): Promise<Garde[]> {
  const supabase = await createClient()
  const { data } = await supabase
    .from('gardes')
    .select('*')
    .order('date_debut', { ascending: false })
  return (data ?? []) as Garde[]
}
