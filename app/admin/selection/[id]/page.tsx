import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import type { ProduitSelection } from '@/lib/supabase/types'
import ProduitForm from '@/components/admin/ProduitForm'
import { updateProduitAction } from '../actions'

export default async function EditProduitPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data } = await supabase.from('produits_selection').select('*').eq('id', id).single()
  if (!data) notFound()
  const produit = data as ProduitSelection

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/selection" aria-label="Retour à la sélection" className="text-gray-400 hover:text-gray-700 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-gray-900">Modifier le produit</h1>
          <p className="text-sm text-gray-500 mt-0.5 truncate">{produit.nom}</p>
        </div>
      </div>
      <ProduitForm produit={produit} action={updateProduitAction} submitLabel="Enregistrer les modifications" />
    </div>
  )
}
