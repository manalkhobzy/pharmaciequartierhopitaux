import Link from 'next/link'
import { PlusCircle, Pencil, ChevronUp, ChevronDown, Eye, EyeOff, ShoppingBag } from 'lucide-react'
import { getAllProduitsSelection } from '@/lib/produits-selection'
import DeleteConfirmButton from '@/components/admin/DeleteConfirmButton'
import { deleteProduitAction, moveProduitAction, toggleProduitActiveAction } from './actions'

export default async function SelectionPage() {
  const produits = await getAllProduitsSelection()

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">La sélection du moment</h1>
          <p className="text-sm text-gray-500 mt-1">
            Produits affichés sur l&apos;accueil et la page Parapharmacie. Trois produits visibles forment une ligne complète.
          </p>
        </div>
        {produits && (
          <Link
            href="/admin/selection/nouveau"
            aria-label="Nouveau produit"
            className="shrink-0 flex items-center gap-2 bg-primary text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-primary-light transition-colors"
          >
            <PlusCircle size={16} />
            <span className="hidden sm:inline">Nouveau produit</span>
          </Link>
        )}
      </div>

      {!produits ? (
        <div className="bg-amber-50 border border-amber-200 text-amber-900 text-sm px-5 py-4 rounded-2xl leading-relaxed">
          <p className="font-semibold mb-1">La table des produits n&apos;existe pas encore</p>
          <p>
            Exécutez le fichier <code>supabase/migration-produits-selection.sql</code> dans Supabase, rubrique SQL Editor,
            puis rechargez cette page. En attendant, le site affiche les trois produits d&apos;origine.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {produits.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag size={28} className="text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 mb-3">Aucun produit : le bloc est masqué sur le site</p>
              <Link href="/admin/selection/nouveau" className="text-primary text-sm font-medium hover:underline">
                Ajouter un produit →
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-gray-50">
              {produits.map((produit, i) => (
                <li key={produit.id} className="px-4 py-4 flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="flex flex-col">
                      {(['up', 'down'] as const).map((direction) => (
                        <form key={direction} action={moveProduitAction}>
                          <input type="hidden" name="id" value={produit.id} />
                          <input type="hidden" name="direction" value={direction} />
                          <button
                            type="submit"
                            disabled={direction === 'up' ? i === 0 : i === produits.length - 1}
                            aria-label={`${direction === 'up' ? 'Monter' : 'Descendre'} ${produit.nom}`}
                            className="p-1.5 rounded text-gray-500 hover:text-gray-900 disabled:opacity-20 transition-colors"
                          >
                            {direction === 'up' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                          </button>
                        </form>
                      ))}
                    </div>
                    {produit.image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={produit.image_url} alt="" className="w-14 h-14 rounded-lg object-cover shrink-0" />
                    ) : (
                      <div className="w-14 h-14 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
                        <ShoppingBag size={20} className="text-gray-400" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900">{produit.nom}</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {[produit.format, produit.offre && `Offre : ${produit.offre}`].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:justify-end">
                    <form action={toggleProduitActiveAction}>
                      <input type="hidden" name="id" value={produit.id} />
                      <input type="hidden" name="active" value={String(!produit.active)} />
                      <button
                        type="submit"
                        title={produit.active ? 'Cliquer pour masquer' : 'Cliquer pour afficher'}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide transition-colors ${
                          produit.active
                            ? 'bg-green-100 text-green-700 hover:bg-green-200'
                            : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}
                      >
                        {produit.active ? <Eye size={11} /> : <EyeOff size={11} />}
                        {produit.active ? 'Visible' : 'Masqué'}
                      </button>
                    </form>
                    <Link
                      href={`/admin/selection/${produit.id}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-600 hover:bg-primary/10 hover:text-primary transition-colors"
                    >
                      <Pencil size={12} />
                      Modifier
                    </Link>
                    <DeleteConfirmButton
                      formAction={deleteProduitAction}
                      id={produit.id}
                      message="Supprimer ce produit définitivement ? Pour le retirer temporairement, masquez-le plutôt."
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
