import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Clock, Droplets, MapPin, MessageCircle, Phone, Pill, Sparkles, Wind, type LucideIcon } from 'lucide-react'
import SelectionPara from '@/components/shared/SelectionPara'
import { PHARMACIE } from '@/lib/constants'
import { PARA_VISIBLE } from '@/lib/selection-para'
import { getProduitsSelection } from '@/lib/produits-selection'
import { createClient } from '@/lib/supabase/server'
import type { Membre } from '@/lib/supabase/types'

export const metadata: Metadata = {
  title: 'Parapharmacie à Casablanca',
  description:
    'Parapharmacie en libre accès au 279 Bd Abdelmoumen, Casablanca : soins du visage et du corps, cheveux, hygiène et compléments alimentaires, avec le conseil de notre équipe.',
  alternates: { canonical: '/parapharmacie' },
}

function lienWhatsApp(message: string) {
  return `https://wa.me/${PHARMACIE.whatsapp}?text=${encodeURIComponent(message)}`
}

const RAYONS: {
  titre: string
  texte: string
  marques: string[]
  Icon: LucideIcon
  fond: string
  couleur: string
  message: string
}[] = [
  {
    titre: 'Visage et corps',
    texte: 'Nettoyants, crèmes hydratantes et soins adaptés à votre type de peau.',
    marques: ['La Roche-Posay', 'Vichy', 'CeraVe', 'Avène'],
    Icon: Sparkles,
    fond: '#FCE4EC',
    couleur: '#C2185B',
    message: 'Bonjour, je cherche un soin pour le visage ou le corps : ',
  },
  {
    titre: 'Cheveux',
    texte: 'Shampoings et soins, à choisir selon votre cuir chevelu.',
    marques: ['Dercos'],
    Icon: Wind,
    fond: '#EDE7F6',
    couleur: '#7B1FA2',
    message: 'Bonjour, je cherche un produit pour les cheveux : ',
  },
  {
    titre: 'Hygiène',
    texte: 'Les produits du quotidien pour toute la famille.',
    marques: [],
    Icon: Droplets,
    fond: '#EBF5FB',
    couleur: '#1565C0',
    message: "Bonjour, je cherche un produit d'hygiène : ",
  },
  {
    titre: 'Compléments alimentaires',
    texte: "Vitamines, minéraux et oméga 3, à choisir avec l'équipe.",
    marques: [],
    Icon: Pill,
    fond: '#FFF3E0',
    couleur: '#E65100',
    message: 'Bonjour, je cherche un complément alimentaire : ',
  },
]

const heure = (h: string | null) => h?.replace(/^0/, '').replace(':', 'h')
const [LUNDI, , , , , SAMEDI] = PHARMACIE.horaires

const PILULE = 'inline-flex items-center justify-center gap-2 font-semibold px-6 py-3 rounded-full transition-colors text-sm'

/** Membre de l'équipe chargé de la parapharmacie, d'après son titre dans le back-office. */
async function getConseillerPara(): Promise<Membre | null> {
  const supabase = await createClient()
  const { data } = await supabase
    .from('equipe')
    .select('*')
    .eq('active', true)
    .ilike('titre_long', '%parapharmacie%')
    .order('order_index', { ascending: true })
    .limit(1)
  return (data?.[0] as Membre | undefined) ?? null
}

export default async function ParapharmaciePage() {
  if (!PARA_VISIBLE) notFound()

  const [conseiller, produits] = await Promise.all([getConseillerPara(), getProduitsSelection()])

  return (
    <div className="bg-white">
      {/* ── Fil d'Ariane ── */}
      <div className="border-b border-gray-100">
        <nav aria-label="Fil d'Ariane" className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-navy transition-colors">Accueil</Link>
          <span className="text-gray-300">/</span>
          <span className="text-navy font-medium">Parapharmacie</span>
        </nav>
      </div>

      {/* ── Présentation ── */}
      <section className="bg-primary-50">
        <div className="max-w-7xl mx-auto px-6 py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-navy mb-4">Parapharmacie</h1>
            <p className="text-gray-700 leading-relaxed mb-6">
              Nos rayons sont en libre accès : vous prenez le temps de regarder et de comparer. Si vous hésitez, un membre
              de l&apos;équipe vous aide à choisir selon votre peau, vos habitudes et votre budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={lienWhatsApp('Bonjour, je cherche un produit de parapharmacie : ')}
                target="_blank"
                rel="noopener noreferrer"
                className={`${PILULE} bg-navy text-white hover:bg-navy-dark`}
              >
                <MessageCircle size={16} /> Demander un produit
              </a>
              <a
                href={PHARMACIE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${PILULE} bg-white text-navy border border-navy hover:bg-navy hover:text-white`}
              >
                <MapPin size={16} /> Venir à la pharmacie
              </a>
            </div>
          </div>
          <Image
            src="/images/hero/parapharmacie.webp"
            alt="Rayons en libre accès de la parapharmacie, 279 Bd Abdelmoumen à Casablanca"
            width={600}
            height={300}
            priority
            className="w-full h-auto rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* ── Rayons ── */}
      <section className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        <h2 className="text-2xl font-bold text-navy mb-6">Nos rayons</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {RAYONS.map(({ titre, texte, marques, Icon, fond, couleur, message }) => (
            <div
              key={titre}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: fond }}>
                <Icon size={24} style={{ color: couleur }} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-navy mb-2">{titre}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{texte}</p>
              {marques.length > 0 && (
                <ul aria-label="Marques" className="flex flex-wrap gap-1.5 mt-3">
                  {marques.map((marque) => (
                    <li key={marque} className="text-xs font-medium text-gray-700 bg-gray-100 rounded-full px-2.5 py-1">
                      {marque}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-auto pt-5">
                <a
                  href={lienWhatsApp(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Demander conseil sur WhatsApp : ${titre}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-navy border border-navy rounded-full px-4 py-2 hover:bg-navy hover:text-white transition-colors"
                >
                  <MessageCircle size={15} /> Demander conseil
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Sélection ── */}
      {produits.length > 0 && (
        <section id="selection" className="bg-gray-50 border-y border-gray-100 py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-6 [&_.btn-navy]:rounded-full">
            <h2 className="text-2xl font-bold text-navy mb-2">La sélection du moment</h2>
            <p className="text-gray-600 text-sm mb-6">
              Réservez sur WhatsApp, puis passez retirer votre produit à la pharmacie.
            </p>
            <SelectionPara produits={produits} />
          </div>
        </section>
      )}

      {/* ── Conseil ── */}
      <section className="bg-navy py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
          {conseiller?.photo_url && (
            <Image
              src={conseiller.photo_url}
              alt={conseiller.nom}
              width={224}
              height={224}
              className="w-28 h-28 md:w-36 md:h-36 rounded-2xl object-cover shrink-0"
            />
          )}
          <div className="flex-1">
            <h2 className="text-white text-2xl font-bold mb-2">Besoin d&apos;un conseil ?</h2>
            <p className="text-blue-100 text-sm leading-relaxed max-w-lg">
              Décrivez votre besoin ou envoyez la photo d&apos;un produit que vous utilisez déjà. Notre équipe vous répond et
              vous oriente.
            </p>
            {conseiller && (
              <p className="text-sm text-white mt-3">
                <span className="font-semibold">{conseiller.nom}</span>
                <span className="text-blue-200"> · {conseiller.titre_long}</span>
              </p>
            )}
          </div>
          <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 shrink-0">
            <a
              href={`tel:${PHARMACIE.telephoneLink}`}
              className={`${PILULE} bg-white text-navy hover:bg-gray-100`}
            >
              <Phone size={16} /> Appeler la pharmacie
            </a>
            <a
              href={lienWhatsApp("Bonjour, j'aimerais un conseil en parapharmacie : ")}
              target="_blank"
              rel="noopener noreferrer"
              className={`${PILULE} bg-[#25D366] text-white hover:bg-[#1ebe5d]`}
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── Infos pratiques ── */}
      <section aria-label="Informations pratiques" className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          <InfoCarte titre="Horaires d'ouverture" Icon={Clock}>
            <ul className="space-y-1">
              <li className="flex justify-between">
                <span>Lun – Ven</span>
                <span className="font-medium text-navy">{heure(LUNDI.ouverture)} – {heure(LUNDI.fermeture)}</span>
              </li>
              <li className="flex justify-between">
                <span>Samedi</span>
                <span className="font-medium text-navy">{heure(SAMEDI.ouverture)} – {heure(SAMEDI.fermeture)}</span>
              </li>
              <li className="flex justify-between">
                <span>Dimanche</span>
                <span className="font-medium text-gray-500">Fermé</span>
              </li>
            </ul>
          </InfoCarte>
          <InfoCarte titre="Notre adresse" Icon={MapPin}>
            <p className="leading-relaxed">{PHARMACIE.adresse}</p>
            <a
              href={PHARMACIE.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block font-medium text-navy hover:underline"
            >
              Voir sur Google Maps
            </a>
          </InfoCarte>
          <InfoCarte titre="Nous contacter" Icon={Phone}>
            <a href={`tel:${PHARMACIE.telephoneLink}`} className="block hover:text-navy transition-colors">
              {PHARMACIE.telephone}
            </a>
            <a
              href={`https://wa.me/${PHARMACIE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block font-medium text-pharmacy-green hover:underline"
            >
              WhatsApp : {PHARMACIE.whatsappDisplay}
            </a>
          </InfoCarte>
        </div>
      </section>
    </div>
  )
}

function InfoCarte({ titre, Icon, children }: { titre: string; Icon: LucideIcon; children: React.ReactNode }) {
  return (
    <div className="bg-gray-50 rounded-2xl p-6 text-sm text-gray-600">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-navy/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-navy" aria-hidden="true" />
        </div>
        <h3 className="font-bold text-navy text-base">{titre}</h3>
      </div>
      {children}
    </div>
  )
}
