'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export type ProduitActionResult = { error: string } | undefined

type ProduitData = {
  nom: string; format: string; description: string
  offre: string | null; image_url: string | null; active: boolean
}

function lireProduit(formData: FormData): ProduitData | { error: string } {
  const texte = (cle: string) => String(formData.get(cle) ?? '').trim()
  const nom = texte('nom')
  const image_url = texte('image_url') || null

  if (!nom) return { error: 'Le nom du produit est requis.' }
  // next/image refuse les autres domaines et ferait planter la page d'accueil
  const stockage = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/`
  if (image_url && !image_url.startsWith('/images/') && !image_url.startsWith(stockage)) {
    return { error: 'Adresse de photo invalide : ajoutez la photo depuis le formulaire.' }
  }

  return {
    nom,
    format: texte('format'),
    description: texte('description'),
    offre: texte('offre') || null,
    image_url,
    active: formData.get('active') === 'true',
  }
}

function revalidateSelection() {
  revalidatePath('/')
  revalidatePath('/parapharmacie')
  revalidatePath('/admin/selection')
}

export async function createProduitAction(formData: FormData): Promise<ProduitActionResult> {
  const produit = lireProduit(formData)
  if ('error' in produit) return produit
  const supabase = await createClient()

  // Un nouveau produit se place en dernier
  const { data: dernier } = await supabase
    .from('produits_selection')
    .select('order_index')
    .order('order_index', { ascending: false })
    .limit(1)
  const order_index = (dernier?.[0]?.order_index ?? -1) + 1

  const { error } = await supabase.from('produits_selection').insert({ ...produit, order_index })
  if (error) return { error: `Enregistrement impossible : ${error.message}` }

  revalidateSelection()
  redirect('/admin/selection')
}

export async function updateProduitAction(formData: FormData): Promise<ProduitActionResult> {
  const produit = lireProduit(formData)
  if ('error' in produit) return produit
  const supabase = await createClient()

  const { error } = await supabase
    .from('produits_selection')
    .update(produit)
    .eq('id', formData.get('id') as string)
  if (error) return { error: `Enregistrement impossible : ${error.message}` }

  revalidateSelection()
  redirect('/admin/selection')
}

export async function toggleProduitActiveAction(formData: FormData) {
  const supabase = await createClient()
  const { error } = await supabase
    .from('produits_selection')
    .update({ active: formData.get('active') === 'true' })
    .eq('id', formData.get('id') as string)
  if (error) throw new Error(error.message)

  revalidateSelection()
}

export async function moveProduitAction(formData: FormData) {
  const supabase = await createClient()
  const { data } = await supabase
    .from('produits_selection')
    .select('id, order_index')
    .order('order_index', { ascending: true })
    .order('created_at', { ascending: true })
  if (!data) return

  const index = data.findIndex((p) => p.id === formData.get('id'))
  const cible = formData.get('direction') === 'up' ? index - 1 : index + 1
  if (index === -1 || cible < 0 || cible >= data.length) return

  const ordre = [...data]
  ;[ordre[index], ordre[cible]] = [ordre[cible], ordre[index]]

  // Renumérotation complète : reste correcte même si deux produits ont le même rang
  const resultats = await Promise.all(
    ordre.flatMap((p, i) =>
      p.order_index === i ? [] : [supabase.from('produits_selection').update({ order_index: i }).eq('id', p.id)],
    ),
  )
  const echec = resultats.find((r) => r.error)
  if (echec?.error) throw new Error(echec.error.message)

  revalidateSelection()
}

export async function deleteProduitAction(formData: FormData) {
  const supabase = await createClient()
  const { error } = await supabase
    .from('produits_selection')
    .delete()
    .eq('id', formData.get('id') as string)
  if (error) throw new Error(error.message)

  revalidateSelection()
}
