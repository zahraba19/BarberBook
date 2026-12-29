// Données locales des barbiers pour BarberBook
// Contient 6 barbiers avec photos, adresses, notes, descriptions, services en TND et créneaux.

/**
 * Génère les 7 prochains jours à partir d'aujourd'hui.
 * Permet d'avoir des dates toujours valides et dynamiques.
 */
export const getNext7Days = () => {
  const days = [];
  const dayNamesFr = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
  const fullDayNamesFr = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
  const monthNamesFr = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];

  const today = new Date();

  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const isoDate = `${year}-${month}-${day}`;

    const shortDay = dayNamesFr[d.getDay()];
    const fullDay = fullDayNamesFr[d.getDay()];
    const monthName = monthNamesFr[d.getMonth()];

    days.push({
      date: isoDate,
      dayNumber: String(d.getDate()),
      shortLabel: i === 0 ? "Auj." : shortDay,
      fullLabel: i === 0 ? `Aujourd'hui (${day} ${monthName})` : `${fullDay} ${day} ${monthName}`,
      isToday: i === 0,
    });
  }

  return days;
};

// Horaires disponibles toutes les 30 min entre 09:00 et 18:00
export const STANDARD_TIME_SLOTS = [
  '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '12:00', '12:30',
  '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30',
  '18:00'
];

export const BARBERS = [
  {
    id: '1',
    name: 'Karim Ben Salem',
    shopName: 'The Golden Blade Barber',
    city: 'Tunis',
    address: '14 Avenue Habib Bourguiba, Tunis Centre',
    rating: 4.9,
    reviewsCount: 142,
    photo: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&auto=format&fit=crop&q=80',
    description:
      'Artisan barbier avec plus de 10 ans de savoir-faire. Spécialiste des dégradés millimétrés (fades) et du rasage traditionnel au coupe-chou avec serviette chaude.',
    services: [
      { id: 's101', name: 'Coupe classique aux ciseaux', price: 20, duration: 30 },
      { id: 's102', name: 'Dégradé américain (Fade)', price: 25, duration: 40 },
      { id: 's103', name: 'Taille et sculpture de barbe', price: 15, duration: 25 },
      { id: 's104', name: 'Formule VIP (Coupe + Barbe + Soin)', price: 35, duration: 55 },
      { id: 's105', name: 'Soin du visage & serviette chaude', price: 15, duration: 20 },
    ],
  },
  {
    id: '2',
    name: 'Yassine Mansour',
    shopName: "Gentleman's Club Barbershop",
    city: 'La Marsa',
    address: '28 Rue de la Plage, La Marsa Plage',
    rating: 4.8,
    reviewsCount: 98,
    photo: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&auto=format&fit=crop&q=80',
    description:
      "Ambiance feutrée et lounge au cœur de La Marsa. Yassine prend soin de votre image avec précision, soins capillaires haut de gamme et conseils morphologiques sur mesure.",
    services: [
      { id: 's201', name: 'Coupe stylisée & coiffage', price: 25, duration: 35 },
      { id: 's202', name: 'Sculpture de barbe à l’huile d’argan', price: 20, duration: 30 },
      { id: 's203', name: 'Combo Gentleman (Coupe + Barbe)', price: 40, duration: 60 },
      { id: 's204', name: 'Coupe junior (-12 ans)', price: 18, duration: 25 },
    ],
  },
  {
    id: '3',
    name: 'Mehdi Trabelsi',
    shopName: 'L’Atelier du Barbier',
    city: 'Sousse',
    address: '7 Boulevard 14 Janvier, Khezama, Sousse',
    rating: 4.9,
    reviewsCount: 115,
    photo: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=800&auto=format&fit=crop&q=80',
    description:
      'Passionné par les tendances vintage et urbaines. Mehdi vous accueille dans un espace dynamique pour une coupe nette, un entretien de barbe irréprochable et un café offert.',
    services: [
      { id: 's301', name: 'Coupe tendance & Shampoing', price: 22, duration: 35 },
      { id: 's302', name: 'Entretien barbe & contours précis', price: 16, duration: 25 },
      { id: 's303', name: 'Formule Complète Atelier', price: 34, duration: 50 },
      { id: 's304', name: 'Coloration / Camouflage barbe', price: 20, duration: 30 },
    ],
  },
  {
    id: '4',
    name: 'Sami Khemir',
    shopName: 'Vintage Fade Lounge',
    city: 'Ariana',
    address: '15 Avenue Hédi Nouira, Ennasr 2, Ariana',
    rating: 4.7,
    reviewsCount: 84,
    photo: 'https://images.unsplash.com/photo-1517832606589-7629c339590a?w=800&auto=format&fit=crop&q=80',
    description:
      'Spécialiste incontournable du taper, buzz cut et des finitions parfaites. Sami propose des soins visage purifiants avec vapeur pour détendre chaque client.',
    services: [
      { id: 's401', name: 'Coupe Dégradé & Razor finish', price: 24, duration: 35 },
      { id: 's402', name: 'Taille barbe & vapeur chaude', price: 18, duration: 30 },
      { id: 's403', name: 'Formule Ennasr Prestige', price: 38, duration: 55 },
      { id: 's404', name: 'Masque noir purifiant au charbon', price: 14, duration: 20 },
    ],
  },
  {
    id: '5',
    name: 'Amine Jaziri',
    shopName: 'Prestige Barber Studio',
    city: 'Sfax',
    address: '42 Avenue Hédi Chaker, Sfax Ville',
    rating: 4.8,
    reviewsCount: 77,
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80',
    description:
      "Un espace moderne dédié aux hommes soucieux de leur apparence. Service ponctuel, produits professionnels italiens et ambiance conviviale garantie.",
    services: [
      { id: 's501', name: 'Coupe classique ou moderne', price: 18, duration: 30 },
      { id: 's502', name: 'Rasage à l’ancienne', price: 14, duration: 20 },
      { id: 's503', name: 'Duo Coupe + Barbe Prestige', price: 30, duration: 45 },
      { id: 's504', name: 'Traitement antipelliculaire & massage', price: 16, duration: 25 },
    ],
  },
  {
    id: '6',
    name: 'Sofiene Cherif',
    shopName: 'Le Carré des Barbiers',
    city: 'Bizerte',
    address: '9 Rue Taieb Mehiri, Vieux Port, Bizerte',
    rating: 4.6,
    reviewsCount: 63,
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80',
    description:
      'Situé à deux pas du Vieux Port de Bizerte, Sofiene perpétue l’art de la coiffure masculine traditionnelle avec une touche de modernité.',
    services: [
      { id: 's601', name: 'Coupe express & brushing', price: 16, duration: 25 },
      { id: 's602', name: 'Taille de barbe soignée', price: 12, duration: 20 },
      { id: 's603', name: 'Pack Traditionnel (Coupe + Barbe)', price: 26, duration: 40 },
      { id: 's604', name: 'Épilation sourcils / nez au fil', price: 8, duration: 15 },
    ],
  },
];

/**
 * Calcule le prix minimum parmi les services d'un barbier.
 */
export const getMinPrice = (barber) => {
  if (!barber.services || barber.services.length === 0) return 0;
  return Math.min(...barber.services.map((s) => s.price));
};

export default BARBERS;
