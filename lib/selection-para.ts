import { PHARMACIE } from '@/lib/constants'
import type { ProduitSelection } from '@/lib/supabase/types'

/**
 * INTERRUPTEUR DE MISE EN LIGNE
 * false : le bloc d'accueil et la page /parapharmacie sont invisibles sur le site public
 *         (visibles seulement en local avec `npm run dev`).
 * true  : tout devient public au prochain déploiement.
 * À passer à true après validation des produits et des textes par Dr Manal Khobzi Sordo.
 */
const PARA_EN_LIGNE: boolean = true

export const PARA_VISIBLE = PARA_EN_LIGNE || process.env.NODE_ENV === 'development'

/** Destination des liens « Parapharmacie » du site. */
export const PARA_HREF = PARA_VISIBLE ? '/parapharmacie' : '/nos-services'

export type ProduitPara = Pick<ProduitSelection, 'id' | 'nom' | 'format' | 'description' | 'offre' | 'image_url'>

// Les produits se gèrent dans /admin/selection. Cette liste ne sert que tant que la table
// produits_selection n'existe pas (supabase/migration-produits-selection.sql).
// Textes : décrire le produit, sans promettre de prévenir, traiter ou guérir.
export const PRODUITS_PAR_DEFAUT: ProduitPara[] = [
  {
    id: 'forcapil-pack',
    nom: 'Forcapil Fortifiant',
    format: '180 gélules + 60 offertes',
    description: 'Pour les cheveux et les ongles affaiblis. Quatre mois de cure pour le prix de trois.',
    offre: '1 boîte de 60 offerte',
    image_url: '/images/produits/forcapil-pack.webp',
  },
  {
    id: 'effinov-omega-3',
    nom: 'EffiNov Oméga 3',
    format: '100 capsules',
    description: "Complément à base d'huile de poissons sauvages, d'une marque française.",
    offre: null,
    image_url: '/images/produits/effinov-omega-3.webp',
  },
  {
    id: 'ccygne-beauty-boost',
    nom: 'Ccygne Beauty Boost',
    format: '60 gummies, goût fraise',
    description: 'Biotine, vitamine B6 et zinc en gummies vegan. Un mois à deux gummies par jour.',
    offre: null,
    image_url: '/images/produits/ccygne-beauty-boost.webp',
  },
]

export function lienReservation(produit: ProduitPara): string {
  const message = `Bonjour, je souhaite réserver ce produit : ${produit.nom}${produit.format ? ` (${produit.format})` : ''}. Est-il disponible ?`
  return `https://wa.me/${PHARMACIE.whatsapp}?text=${encodeURIComponent(message)}`
}
