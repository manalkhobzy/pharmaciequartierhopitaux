import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import GardeForm from '@/components/admin/GardeForm'
import type { Garde } from '@/lib/supabase/types'
import { updateGardeAction } from '../actions'

export default async function EditGardePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()
  const { data: garde } = await supabase.from('gardes').select('*').eq('id', id).single()

  if (!garde) notFound()

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/gardes" className="text-gray-400 hover:text-gray-700 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Modifier la garde</h1>
        </div>
      </div>
      <GardeForm garde={garde as Garde} action={updateGardeAction} submitLabel="Enregistrer les modifications" />
    </div>
  )
}
