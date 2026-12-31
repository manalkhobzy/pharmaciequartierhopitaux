'use client'

import { useState, useTransition } from 'react'
import { Loader2, ShoppingBag, Upload, X } from 'lucide-react'
import type { ProduitSelection } from '@/lib/supabase/types'
import type { ProduitActionResult } from '@/app/admin/selection/actions'
import { createClient } from '@/lib/supabase/client'

interface ProduitFormProps {
  produit?: ProduitSelection
  action: (formData: FormData) => Promise<ProduitActionResult>
  submitLabel: string
}

const TYPES_PHOTO = ['image/jpeg', 'image/png', 'image/webp']
const TAILLE_MAX_MO = 10

const CHAMP =
  'w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors'
const LIBELLE = 'block text-xs font-medium text-gray-600 mb-1.5'
const CARTE = 'bg-white rounded-2xl border border-gray-100 shadow-sm p-5'
const TITRE_CARTE = 'text-xs font-semibold text-gray-600 uppercase tracking-wide'

export default function ProduitForm({ produit, action, submitLabel }: ProduitFormProps) {
  const [isPending, startTransition] = useTransition()
  const [nom, setNom] = useState(produit?.nom ?? '')
  const [format, setFormat] = useState(produit?.format ?? '')
  const [description, setDescription] = useState(produit?.description ?? '')
  const [offre, setOffre] = useState(produit?.offre ?? '')
  const [imageUrl, setImageUrl] = useState(produit?.image_url ?? '')
  const [active, setActive] = useState(produit?.active ?? true)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setError('')
    if (!TYPES_PHOTO.includes(file.type)) { setError('Format de photo non accepté : utilisez JPG, PNG ou WEBP.'); return }
    if (file.size > TAILLE_MAX_MO * 1024 * 1024) { setError(`Photo trop lourde : ${TAILLE_MAX_MO} Mo maximum.`); return }

    setUploading(true)
    const supabase = createClient()
    const filename = `produits/${Date.now()}-${Math.random().toString(36).slice(2)}.${file.type.split('/')[1]}`
    const { data, error: uploadError } = await supabase.storage
      .from('article-images')
      .upload(filename, file, { contentType: file.type })
    if (uploadError) {
      setError("La photo n'a pas pu être envoyée. Réessayez.")
    } else {
      setImageUrl(supabase.storage.from('article-images').getPublicUrl(data.path).data.publicUrl)
    }
    setUploading(false)
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const fd = new FormData(e.currentTarget)
    startTransition(async () => {
      const resultat = await action(fd)
      if (resultat?.error) setError(resultat.error)
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {produit && <input type="hidden" name="id" value={produit.id} />}
      <input type="hidden" name="image_url" value={imageUrl} />
      <input type="hidden" name="active" value={String(active)} />

      {error && (
        <div role="alert" className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className={`${CARTE} space-y-4`}>
            <p className={TITRE_CARTE}>Produit</p>
            <div>
              <label htmlFor="nom" className={LIBELLE}>Nom *</label>
              <input id="nom" name="nom" value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Forcapil Fortifiant" required maxLength={80} className={CHAMP} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="format" className={LIBELLE}>Contenance</label>
                <input id="format" name="format" value={format} onChange={(e) => setFormat(e.target.value)} placeholder="180 gélules" maxLength={60} className={CHAMP} />
              </div>
              <div>
                <label htmlFor="offre" className={LIBELLE}>Offre (optionnelle)</label>
                <input id="offre" name="offre" value={offre} onChange={(e) => setOffre(e.target.value)} placeholder="1 boîte de 60 offerte" maxLength={40} className={CHAMP} />
                <p className="text-xs text-gray-500 mt-1">Affichée en étiquette verte. Laissez vide s&apos;il n&apos;y en a pas.</p>
              </div>
            </div>
            <div>
              <label htmlFor="description" className={LIBELLE}>Description</label>
              <textarea id="description" name="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} maxLength={220} className={`${CHAMP} resize-none`} />
              <p className="text-xs text-gray-500 mt-1">
                Une ou deux phrases. Décrivez le produit sans promettre de prévenir, traiter ou guérir.
              </p>
            </div>
          </div>

          <div className={CARTE}>
            <p className={`${TITRE_CARTE} mb-3`}>Photo</p>
            {imageUrl ? (
              <div className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imageUrl} alt="Photo du produit" className="w-24 h-24 object-cover rounded-xl shrink-0" />
                <button type="button" onClick={() => setImageUrl('')} className="flex items-center gap-1.5 text-sm text-red-600 hover:text-red-800 transition-colors">
                  <X size={14} /> Retirer la photo
                </button>
              </div>
            ) : (
              <label className="block cursor-pointer">
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-5 text-center hover:border-primary/40 hover:bg-primary-50/30 transition-colors">
                  {uploading
                    ? <Loader2 size={20} className="animate-spin text-gray-400 mx-auto mb-1" />
                    : <Upload size={20} className="text-gray-400 mx-auto mb-1" />}
                  <p className="text-sm text-gray-600">{uploading ? 'Envoi de la photo…' : 'Cliquer pour ajouter une photo'}</p>
                  <p className="text-xs text-gray-500 mt-0.5">JPG, PNG ou WEBP, carrée de préférence, sur fond clair</p>
                </div>
                <input type="file" accept={TYPES_PHOTO.join(',')} className="sr-only" onChange={handleImageUpload} disabled={uploading} />
              </label>
            )}
          </div>
        </div>

        <div className="space-y-5">
          <div className={CARTE}>
            <p className={`${TITRE_CARTE} mb-3`}>Aperçu</p>
            <div className="rounded-2xl border border-gray-200 overflow-hidden">
              {imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={imageUrl} alt="" className="w-full aspect-square object-cover" />
              ) : (
                <div className="w-full aspect-square bg-gray-100 flex items-center justify-center">
                  <ShoppingBag size={28} className="text-gray-400" />
                </div>
              )}
              <div className="p-4">
                {offre && (
                  <span className="inline-block bg-pharmacy-green text-white text-[11px] font-bold px-2.5 py-1 rounded-full mb-2">{offre}</span>
                )}
                <p className="font-bold text-gray-900 leading-snug">{nom || 'Nom du produit'}</p>
                <p className="text-xs font-medium text-gray-500">{format}</p>
                <p className="text-sm text-gray-600 leading-relaxed mt-2">{description}</p>
              </div>
            </div>
          </div>

          <div className={CARTE}>
            <p className={`${TITRE_CARTE} mb-4`}>Publication</p>
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-sm font-medium text-gray-900">Visible</p>
                <p className="text-xs text-gray-500 mt-0.5">{active ? 'Affiché dans la sélection' : 'Masqué du site'}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={active}
                aria-label="Visible sur le site"
                onClick={() => setActive(!active)}
                className={`relative w-11 h-6 rounded-full transition-colors ${active ? 'bg-primary' : 'bg-gray-200'}`}
              >
                <span className={`absolute left-0 top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${active ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
              </button>
            </div>
            <button
              type="submit"
              disabled={isPending || uploading}
              className="w-full flex items-center justify-center gap-2 bg-primary text-white text-sm font-semibold py-2.5 rounded-xl hover:bg-primary-light transition-colors disabled:opacity-60"
            >
              {isPending && <Loader2 size={15} className="animate-spin" />}
              {isPending ? 'Enregistrement…' : submitLabel}
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}
