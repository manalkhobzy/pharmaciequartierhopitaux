import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import GardeBanner from "@/components/layout/GardeBanner"
import { getGardeAffichee, type GardeAffichee } from "@/lib/gardes"
import { PHARMACIE } from '@/lib/constants'

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://pharmaciequartierhopitaux.com"),
  verification: {
    google: "h75h7Z_86qtL5ZsinTWGj8xG4QRSrTQ0Jlmbg-rWJcI",
  },
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Pharmacie & Para Quartier des Hôpitaux à Casablanca",
    template: "%s | Pharmacie & Para Quartier des Hôpitaux",
  },
  description:
    "Pharmacie moderne au 279 Bd Abdelmoumen Casablanca. Parapharmacie, ordonnance WhatsApp, conseils personnalisés. Dr Manal Khobzi Sordo.",
  keywords: [
    "pharmacie casablanca",
    "pharmacie abdelmoumen",
    "parapharmacie casablanca",
    "ordonnance whatsapp",
    "pharmacie quartier hopitaux casablanca",
    "dr manal khobzi sordo",
  ],
  openGraph: {
    locale: "fr_MA",
    type: "website",
    siteName: "Pharmacie & Para Quartier des Hôpitaux",
    title: "Pharmacie & Para Quartier des Hôpitaux à Casablanca",
    description:
      "Pharmacie moderne au 279 Bd Abdelmoumen Casablanca. Parapharmacie en libre accès, ordonnance WhatsApp.",
  },
  robots: { index: true, follow: true },
}

const baseJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Pharmacy", "LocalBusiness"],
  name: "Pharmacie & Para Quartier des Hôpitaux",
  description: "Pharmacie moderne et parapharmacie en libre accès à Casablanca.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "279 Boulevard Abdelmoumen",
    addressLocality: "Casablanca",
    postalCode: "20340",
    addressCountry: "MA",
  },
  telephone: "+212522860654",
  url: "https://pharmaciequartierhopitaux.com",
  openingHours: ["Mo-Fr 09:00-20:00", "Sa 09:00-13:30"],
  sameAs: ["https://instagram.com/pharmaquartierdeshopitaux"],
  geo: { "@type": "GeoCoordinates", latitude: "33.5992", longitude: "-7.6254" },
}

const JOURS_SCHEMA = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
  .map((d) => `https://schema.org/${d}`)

// Pendant une garde (ou juste avant), on ajoute ses horaires exceptionnels,
// bornés par validFrom / validThrough, pour que Google puisse les reprendre.
function buildJsonLd(affichee: GardeAffichee | null) {
  if (!affichee) return baseJsonLd
  const { garde } = affichee
  return {
    ...baseJsonLd,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: JOURS_SCHEMA,
        opens: garde.heure_ouverture,
        closes: garde.heure_fermeture === "00:00" ? "23:59" : garde.heure_fermeture,
        validFrom: garde.date_debut,
        validThrough: garde.date_fin,
      },
    ],
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const garde = await getGardeAffichee()
  const jsonLd = buildJsonLd(garde)

  return (
    <html lang="fr" className={inter.variable}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <GardeBanner garde={garde} />
        <Header />
        <main>{children}</main>
        <Footer />
        {/* Bouton WhatsApp flottant */}
        <a
          href={`https://wa.me/${PHARMACIE.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition-transform"
          style={{ backgroundColor: "#25D366" }}
          aria-label="Contacter sur WhatsApp"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 fill-white" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>
      </body>
    </html>
  )
}
