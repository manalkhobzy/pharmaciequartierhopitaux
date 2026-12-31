export interface Article {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  category: string
  image_url: string | null
  read_time: string
  published: boolean
  published_at: string | null
  created_at: string
  updated_at: string
}

export type ArticleInsert = Omit<Article, 'id' | 'created_at' | 'updated_at'>
export type ArticleUpdate = Partial<ArticleInsert>

export interface Slide {
  id: string
  title: string
  subtitle: string
  cta_label: string
  cta_href: string
  accent_color: string
  bg_gradient: string
  image_url: string | null
  image_alt: string
  order_index: number
  active: boolean
  created_at: string
  updated_at: string
}

export type SlideInsert = Omit<Slide, 'id' | 'created_at' | 'updated_at'>
export type SlideUpdate = Partial<SlideInsert>

export interface Membre {
  id: string
  nom: string
  titre: string
  titre_long: string
  description: string
  photo_url: string | null
  order_index: number
  active: boolean
  created_at: string
  updated_at: string
}

export type MembreInsert = Omit<Membre, 'id' | 'created_at' | 'updated_at'>
export type MembreUpdate = Partial<MembreInsert>

export interface Garde {
  id: string
  /** Premier jour de garde, YYYY-MM-DD */
  date_debut: string
  /** Dernier jour de garde (inclus), YYYY-MM-DD */
  date_fin: string
  /** HH:MM */
  heure_ouverture: string
  /** HH:MM, '00:00' = minuit */
  heure_fermeture: string
  /** Nombre de jours avant la garde où le bandeau l'annonce */
  jours_annonce: number
  note: string
  created_at: string
  updated_at: string
}

/** Produit de « La sélection du moment » (accueil + page Parapharmacie) */
export interface ProduitSelection {
  id: string
  nom: string
  /** Contenance affichée sous le nom */
  format: string
  description: string
  /** Étiquette d'offre, null s'il n'y en a pas */
  offre: string | null
  image_url: string | null
  order_index: number
  active: boolean
  created_at: string
  updated_at: string
}
