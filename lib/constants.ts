export const PHARMACIE = {
  nom: "Pharmacie & Para Quartier des Hôpitaux",
  slogan: "Votre santé, notre priorité depuis 45 ans",
  adresse: "279 Boulevard Abdelmoumen, Casablanca 20340, Maroc",
  adresseShort: "279 Bd Abdelmoumen, Casablanca",
  telephone: "05 22 86 06 54",
  telephoneLink: "+212522860654",
  // WhatsApp : SEULE source du numéro sur tout le site. Pour basculer sur la ligne
  // dédiée de la pharmacie, modifier uniquement ces 2 lignes.
  whatsapp: "212627907121",
  whatsappDisplay: "06 27 90 71 21",
  instagram: "pharmaquartierdeshopitaux",
  instagramUrl: "https://www.instagram.com/pharmaquartierdeshopitaux/",
  // Carte : recherche par nom + adresse, Google place le repère sur la fiche de la pharmacie.
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Pharmacie+Quartier+des+H%C3%B4pitaux%2C+279+Boulevard+Abdelmoumen%2C+Casablanca",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sPharmacie+Quartier+des+H%C3%B4pitaux,+279+Boulevard+Abdelmoumen,+Casablanca!6i17!3m1!1sfr!5m1!1sfr",
  noteGoogle: 4.9, // repli si l'API Places ne répond pas (relevé du 16/09/2026)
  nbAvis: 28,
  anneeCreation: 1979,
  horaires: [
    { jour: "Lundi", jourCourt: "Lun", ouverture: "09:00", fermeture: "20:00", ouvert: true },
    { jour: "Mardi", jourCourt: "Mar", ouverture: "09:00", fermeture: "20:00", ouvert: true },
    { jour: "Mercredi", jourCourt: "Mer", ouverture: "09:00", fermeture: "20:00", ouvert: true },
    { jour: "Jeudi", jourCourt: "Jeu", ouverture: "09:00", fermeture: "20:00", ouvert: true },
    { jour: "Vendredi", jourCourt: "Ven", ouverture: "09:00", fermeture: "20:00", ouvert: true },
    { jour: "Samedi", jourCourt: "Sam", ouverture: "09:00", fermeture: "13:30", ouvert: true },
    { jour: "Dimanche", jourCourt: "Dim", ouverture: null, fermeture: null, ouvert: false },
  ],
  whatsappOrdonnanceMsg:
    "Bonjour,%20je%20souhaite%20envoyer%20mon%20ordonnance",
  whatsappContactMsg:
    "Bonjour,%20j%27ai%20une%20question%20pour%20la%20Pharmacie%20%26%20Para%20Quartier%20des%20H%C3%B4pitaux",
} as const

export const SERVICES = [
  {
    id: "ordonnance-whatsapp",
    titre: "Ordonnance WhatsApp",
    description: "Envoyez votre ordonnance par photo, récupérez en pharmacie",
    icon: "MessageCircle",
  },
  {
    id: "preparations-magistrales",
    titre: "Préparations magistrales",
    description: "Formules sur mesure en collaboration avec vos dermatos",
    icon: "FlaskConical",
  },
  {
    id: "parapharmacie",
    titre: "Parapharmacie",
    description: "Libre accès : soins, beauté, hygiène des grandes marques",
    icon: "ShoppingBag",
  },
  {
    id: "phytotherapie",
    titre: "Phytothérapie",
    description: "Plantes médicinales et compléments naturels",
    icon: "Leaf",
  },
  {
    id: "aromatherapie",
    titre: "Aromathérapie",
    description: "Huiles essentielles et conseils d'utilisation",
    icon: "Droplets",
  },
  {
    id: "homeopathie",
    titre: "Homéopathie",
    description: "Sur commande, disponible sous 24 à 48 h",
    icon: "Pill",
  },
  {
    id: "prise-de-tension",
    titre: "Prise de tension",
    description: "Mesure gratuite en officine, sans rendez-vous",
    icon: "Heart",
  },
  {
    id: "conseil-dietetique",
    titre: "Conseil diététique",
    description: "Suivi nutritionnel personnalisé par nos équipes",
    icon: "Apple",
  },
  {
    id: "marques-dermo",
    titre: "Marques dermo",
    description: "La Roche-Posay, Vichy, CeraVe, Dercos, Avène…",
    icon: "Sparkles",
  },
] as const

export const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/notre-pharmacie", label: "Notre pharmacie" },
  { href: "/nos-services", label: "Nos services" },
  { href: "/actualites-et-conseils", label: "Actualités et conseils" },
  { href: "/ordonnance", label: "Ordonnance" },
  { href: "/nous-contacter", label: "Nous contacter" },
] as const
