// Fonctions pures autour des gardes : utilisables côté serveur et client.
// Les dates sont manipulées en chaînes YYYY-MM-DD (dates "calendrier", sans heure),
// et "aujourd'hui" est toujours calculé à l'heure de Casablanca, quel que soit
// le fuseau du serveur ou du visiteur.

import type { Garde } from '@/lib/supabase/types'

export type StatutGarde = 'en_cours' | 'a_venir' | 'planifiee' | 'terminee'

const TIMEZONE = 'Africa/Casablanca'

/** Date du jour à Casablanca, au format YYYY-MM-DD. */
export function aujourdhuiCasablanca(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TIMEZONE }).format(now)
}

function toUtcDate(iso: string): Date {
  return new Date(`${iso}T00:00:00Z`)
}

export function ajouterJours(iso: string, n: number): string {
  const d = toUtcDate(iso)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

/** Jour de la semaine d'une date YYYY-MM-DD (0 = dimanche … 6 = samedi). */
export function jourSemaine(iso: string): number {
  return toUtcDate(iso).getUTCDay()
}

export function statutGarde(garde: Pick<Garde, 'date_debut' | 'date_fin' | 'jours_annonce'>, aujourdhui: string): StatutGarde {
  if (aujourdhui > garde.date_fin) return 'terminee'
  if (aujourdhui >= garde.date_debut) return 'en_cours'
  if (aujourdhui >= ajouterJours(garde.date_debut, -garde.jours_annonce)) return 'a_venir'
  return 'planifiee'
}

export function estJourDeGarde(garde: Pick<Garde, 'date_debut' | 'date_fin'>, iso: string): boolean {
  return iso >= garde.date_debut && iso <= garde.date_fin
}

/** "lundi 28 décembre" (ou "lundi 28 décembre 2027" avec l'année). */
export function formatDateLongue(iso: string, avecAnnee = false): string {
  return new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'UTC',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    ...(avecAnnee ? { year: 'numeric' } : {}),
  }).format(toUtcDate(iso))
}

/** "28/12/2026" */
export function formatDateCourte(iso: string): string {
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

/** "09:00" → "9h", "13:30" → "13h30", "00:00" → "minuit" */
export function formatHeure(hhmm: string): string {
  const [h, m] = hhmm.split(':')
  const heures = Number(h)
  if (heures === 0 && m === '00') return 'minuit'
  return `${heures}h${m === '00' ? '' : m}`
}

/** "de 9h à minuit" */
export function formatPlageHoraire(garde: Pick<Garde, 'heure_ouverture' | 'heure_fermeture'>): string {
  return `de ${formatHeure(garde.heure_ouverture)} à ${formatHeure(garde.heure_fermeture)}`
}

/** Textes du bandeau public, selon que la garde est en cours ou annoncée. */
export function texteBandeauGarde(garde: Garde, statut: StatutGarde, aujourdhui: string) {
  const plage = formatPlageHoraire(garde)
  const unSeulJour = garde.date_debut === garde.date_fin
  const memeAnnee = garde.date_debut.slice(0, 4) === garde.date_fin.slice(0, 4)

  if (statut === 'en_cours') {
    const titre = 'Pharmacie de garde'
    const periode = garde.date_fin === aujourdhui
      ? "aujourd'hui"
      : `jusqu'au ${formatDateLongue(garde.date_fin)} inclus`
    const horaires = unSeulJour || garde.date_fin === aujourdhui
      ? `Ouvert ${plage}`
      : `Ouvert tous les jours ${plage}`
    return { titre, periode, horaires }
  }

  const titre = 'Bientôt de garde'
  const periode = unSeulJour
    ? `le ${formatDateLongue(garde.date_debut)}`
    : `du ${formatDateLongue(garde.date_debut, !memeAnnee)} au ${formatDateLongue(garde.date_fin, !memeAnnee)}`
  const horaires = unSeulJour ? `Ouvert ${plage}` : `Ouvert tous les jours ${plage}`
  return { titre, periode, horaires }
}
