import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import GardeForm from '@/components/admin/GardeForm'
import { createGardeAction } from '../actions'

export default function NouvelleGardePage() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/gardes" className="text-gray-400 hover:text-gray-700 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Nouvelle garde</h1>
          <p className="text-sm text-gray-500 mt-0.5">Programmez une période de garde et ses horaires</p>
        </div>
      </div>
      <GardeForm action={createGardeAction} submitLabel="Enregistrer la garde" />
    </div>
  )
}
