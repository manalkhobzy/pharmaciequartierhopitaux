import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import ProduitForm from '@/components/admin/ProduitForm'
import { createProduitAction } from '../actions'

export default function NouveauProduitPage() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/selection" aria-label="Retour à la sélection" className="text-gray-400 hover:text-gray-700 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Nouveau produit</h1>
      </div>
      <ProduitForm action={createProduitAction} submitLabel="Ajouter le produit" />
    </div>
  )
}
