import { createClient } from '@/lib/supabase/server'
import type { ProduitSelection } from '@/lib/supabase/types'
import { PRODUITS_PAR_DEFAUT, type ProduitPara } from '@/lib/selection-para'

/** Codes renvoyés quand la migration n'a pas encore été exécutée. */
const TABLE_ABSENTE = ['PGRST205', '42P01']

/** Produits visibles sur le site, dans l'ordre choisi en admin. */
export async function getProduitsSelection(): Promise<ProduitPara[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('produits_selection')
    .select('id, nom, format, description, offre, image_url')
    .eq('active', true)
    .order('order_index', { ascending: true })
    .order('created_at', { ascending: true })

  if (error) return TABLE_ABSENTE.includes(error.code) ? PRODUITS_PAR_DEFAUT : []
  return data as ProduitPara[]
}

/** Tous les produits, pour l'admin. null si la table n'existe pas encore. */
export async function getAllProduitsSelection(): Promise<ProduitSelection[] | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('produits_selection')
    .select('*')
    .order('order_index', { ascending: true })
    .order('created_at', { ascending: true })

  if (error) {
    if (TABLE_ABSENTE.includes(error.code)) return null
    throw new Error(error.message)
  }
  return data as ProduitSelection[]
}
