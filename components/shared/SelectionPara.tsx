import Image from 'next/image'
import { Info, MessageCircle, ShoppingBag } from 'lucide-react'
import { lienReservation, type ProduitPara } from '@/lib/selection-para'

/** Cartes produits de la sélection, communes à l'accueil et à la page Parapharmacie. */
export default function SelectionPara({ produits }: { produits: ProduitPara[] }) {
  return (
    <>
      {/* Mobile : cartes à faire glisser, sur toute la largeur de l'écran (le parent a un px-6). Dès md : grille. */}
      <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-6 -mx-6 px-6 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:mx-0 md:px-0 md:pb-0">
        {produits.map((produit) => (
          <article
            key={produit.id}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col shrink-0 w-[78%] max-w-80 only:w-full only:max-w-none snap-start md:w-auto md:max-w-none"
          >
            <div className="relative w-full aspect-square shrink-0 bg-gray-100">
              {produit.image_url ? (
                <Image
                  src={produit.image_url}
                  alt={[produit.nom, produit.format].filter(Boolean).join(', ')}
                  fill
                  sizes="(max-width: 768px) 80vw, 33vw"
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
              <h3 className="font-bold text-gray-900 text-lg md:text-base leading-snug">{produit.nom}</h3>
              <p className="text-sm md:text-xs font-medium text-gray-500 mb-2">{produit.format}</p>
              <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">{produit.description}</p>
              <a
                href={lienReservation(produit)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Réserver ${produit.nom} sur WhatsApp`}
                className="btn-navy justify-center py-3 md:py-2.5 md:self-start"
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
