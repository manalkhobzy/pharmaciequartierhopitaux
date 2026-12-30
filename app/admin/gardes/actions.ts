'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const HEURE_RE = /^([01]\d|2[0-3]):[0-5]\d$/

export type GardeActionResult = { error: string } | undefined

type GardeData = {
  date_debut: string; date_fin: string; heure_ouverture: string
  heure_fermeture: string; jours_annonce: number; note: string
}

function lireGarde(formData: FormData): GardeData | { error: string } {
  const date_debut = String(formData.get('date_debut') ?? '')
  const date_fin = String(formData.get('date_fin') ?? '')
  const heure_ouverture = String(formData.get('heure_ouverture') ?? '')
  const heure_fermeture = String(formData.get('heure_fermeture') ?? '')
  const jours_annonce = Number(formData.get('jours_annonce') ?? 3)
  const note = String(formData.get('note') ?? '').trim()

  if (!DATE_RE.test(date_debut) || !DATE_RE.test(date_fin)) return { error: 'Dates invalides.' }
  if (date_fin < date_debut) return { error: 'La date de fin doit être après la date de début.' }
  if (!HEURE_RE.test(heure_ouverture) || !HEURE_RE.test(heure_fermeture)) return { error: 'Heures invalides.' }
  if (!Number.isInteger(jours_annonce) || jours_annonce < 0 || jours_annonce > 30) {
    return { error: "Le nombre de jours d'annonce doit être entre 0 et 30." }
  }

  return { date_debut, date_fin, heure_ouverture, heure_fermeture, jours_annonce, note }
}

function revalidateSite() {
  // Le bandeau est dans le layout racine : toutes les pages publiques sont concernées
  revalidatePath('/', 'layout')
  revalidatePath('/admin/gardes')
}

export async function createGardeAction(formData: FormData): Promise<GardeActionResult> {
  const data = lireGarde(formData)
  if ('error' in data) return data
  const supabase = await createClient()
  const { error } = await supabase.from('gardes').insert(data)
  if (error) return { error: `Enregistrement impossible : ${error.message}` }

  revalidateSite()
  redirect('/admin/gardes')
}

export async function updateGardeAction(formData: FormData): Promise<GardeActionResult> {
  const data = lireGarde(formData)
  if ('error' in data) return data
  const supabase = await createClient()
  const id = formData.get('id') as string
  const { error } = await supabase.from('gardes').update(data).eq('id', id)
  if (error) return { error: `Enregistrement impossible : ${error.message}` }

  revalidateSite()
  redirect('/admin/gardes')
}

export async function deleteGardeAction(formData: FormData) {
  const supabase = await createClient()
  const id = formData.get('id') as string
  await supabase.from('gardes').delete().eq('id', id)

  revalidateSite()
}
