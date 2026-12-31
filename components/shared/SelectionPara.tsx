import Image from 'next/image'
import { Info, MessageCircle, ShoppingBag } from 'lucide-react'
import { lienReservation, type ProduitPara } from '@/lib/selection-para'

/** Cartes produits de la sélection, communes à l'accueil et à la page Parapharmacie. */
export default function SelectionPara({ produits }: { produits: ProduitPara[] }) {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {produits.map((produit) => (
          <article
            key={produit.id}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-row md:flex-col"
          >
            <div className="relative w-28 h-28 m-3 mr-0 rounded-xl overflow-hidden shrink-0 md:m-0 md:rounded-none md:w-full md:h-auto md:aspect-square bg-gray-100">
              {produit.image_url ? (
                <Image
                  src={produit.image_url}
                  alt={[produit.nom, produit.format].filter(Boolean).join(', ')}
                  fill
                  sizes="(max-width: 768px) 112px, 33vw"
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <ShoppingBag size={28} className="text-gray-400" strokeWidth={1.8} />
                </div>
              )}
            </div>
            <div className="p-4 md:p-5 flex flex-col flex-1 min-w-0">
              {produit.offre && (
                <span className="self-start bg-pharmacy-green text-white text-[11px] font-bold px-2.5 py-1 rounded-full mb-2">
                  {produit.offre}
                </span>
              )}
              <h3 className="font-bold text-gray-900 leading-snug">{produit.nom}</h3>
              <p className="text-xs font-medium text-gray-500 mb-2">{produit.format}</p>
              <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">{produit.description}</p>
              <a
                href={lienReservation(produit)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Réserver ${produit.nom} sur WhatsApp`}
                className="btn-navy self-start"
              >
                <MessageCircle size={15} /> Réserver
              </a>
            </div>
          </article>
        ))}
      </div>
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-4 md:px-5 mt-6">
        <Info className="w-6 h-6 text-amber-600 shrink-0" strokeWidth={1.8} aria-hidden="true" />
        <div className="text-sm md:text-base text-amber-900 leading-relaxed">
          <p className="font-semibold mb-1">Selon le stock, à retirer en pharmacie.</p>
          <p>
            Un complément alimentaire ne remplace pas une alimentation variée. Demandez conseil à notre équipe,{' '}
            <strong className="font-semibold">
              surtout en cas de grossesse, d&apos;allaitement ou de traitement en cours
            </strong>
            .
          </p>
        </div>
      </div>
    </>
  )
}
