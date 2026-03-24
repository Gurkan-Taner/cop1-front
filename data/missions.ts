export type Slot = {
  id: string;
  date: string;
  timeStart: string;
  timeEnd: string;
  maxVolunteers: number;
  volunteers: string[];
};

export type Mission = {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  date: string;
  location: string;
  address: string;
  urgent: boolean;
  slots: Slot[];
};

export const categoryColors: Record<string, string> = {
  "Aide sociale": "#2a6f6f",
  Éducation: "#4a6fa5",
  "Sans-abri": "#7a4f6d",
  "Sport & loisirs": "#5a8a3c",
  Solidarité: "#b05a2a",
  "Lien social": "#6a5acd",
};

export const missions: Mission[] = [
  {
    id: "1",
    title: "Distribution alimentaire",
    category: "Aide sociale",
    description:
      "Participation à la distribution hebdomadaire de colis alimentaires auprès des familles en difficulté.",
    longDescription:
      "Chaque samedi matin, notre équipe prépare et distribue des colis alimentaires à plus de 80 familles en situation de précarité. Vous participerez à la réception des denrées, au tri, à la mise en colis et à l'accueil des bénéficiaires. Aucune expérience requise — juste de la bonne volonté et un sourire.",
    date: "Chaque samedi",
    location: "Centre-ville",
    address: "12 rue de la Solidarité, 75001 Paris",
    urgent: true,
    slots: [
      {
        id: "1-1",
        date: "Samedi 28 juin",
        timeStart: "08:00",
        timeEnd: "12:00",
        maxVolunteers: 10,
        volunteers: ["Marie D.", "Thomas L.", "Sophie M."],
      },
      {
        id: "1-2",
        date: "Samedi 5 juillet",
        timeStart: "08:00",
        timeEnd: "12:00",
        maxVolunteers: 10,
        volunteers: ["Jean-Paul R."],
      },
      {
        id: "1-3",
        date: "Samedi 12 juillet",
        timeStart: "08:00",
        timeEnd: "12:00",
        maxVolunteers: 10,
        volunteers: [],
      },
      {
        id: "1-4",
        date: "Samedi 19 juillet",
        timeStart: "08:00",
        timeEnd: "12:00",
        maxVolunteers: 10,
        volunteers: [
          "Clara B.",
          "Ahmed K.",
          "Lucie P.",
          "Marc T.",
          "Nina S.",
          "Romain F.",
          "Eva G.",
          "Paul H.",
          "Alice J.",
          "Tom W.",
        ],
      },
    ],
  },
  {
    id: "2",
    title: "Accompagnement scolaire",
    category: "Éducation",
    description:
      "Soutien scolaire pour les enfants de 6 à 16 ans. Aide aux devoirs, révisions et méthodologie.",
    longDescription:
      "Le programme d'accompagnement scolaire accueille chaque semaine une vingtaine d'enfants pour des séances de soutien personnalisées. En tant que bénévole, vous encadrerez de petits groupes de 2 à 4 élèves sur les matières qui vous correspondent le mieux. Une formation courte est proposée aux nouveaux bénévoles.",
    date: "Mardi & jeudi soir",
    location: "Salle polyvalente",
    address: "45 avenue des Lilas, 75020 Paris",
    urgent: false,
    slots: [
      {
        id: "2-1",
        date: "Mardi 24 juin",
        timeStart: "17:30",
        timeEnd: "19:30",
        maxVolunteers: 10,
        volunteers: ["Isabelle M.", "Karim B.", "Léa R."],
      },
      {
        id: "2-2",
        date: "Jeudi 26 juin",
        timeStart: "17:30",
        timeEnd: "19:30",
        maxVolunteers: 10,
        volunteers: ["Antoine V.", "Sarah N.", "Pierre G.", "Julie C."],
      },
      {
        id: "2-3",
        date: "Mardi 1er juillet",
        timeStart: "17:30",
        timeEnd: "19:30",
        maxVolunteers: 10,
        volunteers: [],
      },
      {
        id: "2-4",
        date: "Jeudi 3 juillet",
        timeStart: "17:30",
        timeEnd: "19:30",
        maxVolunteers: 10,
        volunteers: ["Mathieu L."],
      },
    ],
  },
  {
    id: "3",
    title: "Maraude nocturne",
    category: "Sans-abri",
    description:
      "Aller à la rencontre des personnes sans abri pour leur apporter repas chauds et liens vers l'hébergement.",
    longDescription:
      "La maraude nocturne parcourt les rues du centre-ville chaque vendredi soir pour aller à la rencontre des personnes vivant à la rue. Vous apporterez repas chauds, boissons, couvertures et informations sur les structures d'accueil. Une mission forte humainement, encadrée par des bénévoles expérimentés. Prévoir des chaussures confortables.",
    date: "Vendredis soir",
    location: "Hypercentre",
    address: "Départ : Place de la République",
    urgent: true,
    slots: [
      {
        id: "3-1",
        date: "Vendredi 27 juin",
        timeStart: "21:00",
        timeEnd: "00:00",
        maxVolunteers: 10,
        volunteers: ["Bruno H.", "Camille F."],
      },
      {
        id: "3-2",
        date: "Vendredi 4 juillet",
        timeStart: "21:00",
        timeEnd: "00:00",
        maxVolunteers: 10,
        volunteers: ["Nathalie O."],
      },
      {
        id: "3-3",
        date: "Vendredi 11 juillet",
        timeStart: "21:00",
        timeEnd: "00:00",
        maxVolunteers: 10,
        volunteers: [],
      },
    ],
  },
  {
    id: "4",
    title: "Animation événement sportif",
    category: "Sport & loisirs",
    description:
      "Organisation et animation d'une journée sportive intergénérationnelle. Arbitrage, logistique et accueil.",
    longDescription:
      "Grande journée sportive ouverte à tous, du 6 à 86 ans ! Au programme : tournois de pétanque, relais, jeux collectifs et activités bien-être. En tant que bénévole, vous serez en charge d'un poste selon vos affinités : accueil et inscriptions, arbitrage, restauration, ou logistique générale. Ambiance festive garantie.",
    date: "15 juin 2025",
    location: "Complexe sportif",
    address: "Stade municipal, 91 rue du Sport",
    urgent: false,
    slots: [
      {
        id: "4-1",
        date: "Dimanche 15 juin",
        timeStart: "08:00",
        timeEnd: "13:00",
        maxVolunteers: 10,
        volunteers: ["Yann P.", "Claire S."],
      },
      {
        id: "4-2",
        date: "Dimanche 15 juin",
        timeStart: "13:00",
        timeEnd: "19:00",
        maxVolunteers: 10,
        volunteers: ["Dylan M.", "Zoé A.", "Hugo B."],
      },
    ],
  },
  {
    id: "5",
    title: "Collecte de vêtements",
    category: "Solidarité",
    description:
      "Tri et conditionnement des vêtements collectés lors de la grande campagne de dons.",
    longDescription:
      "Dans le cadre de notre collecte annuelle, des centaines de sacs de vêtements ont été récoltés. Votre mission : trier, contrôler l'état, plier et conditionner les pièces par catégorie. Un travail d'équipe simple, efficace et convivial. Café et croissants assurés pour bien démarrer la matinée !",
    date: "Week-end du 22 juin",
    location: "Entrepôt associatif",
    address: "Zone industrielle Nord, Bâtiment C",
    urgent: false,
    slots: [
      {
        id: "5-1",
        date: "Samedi 22 juin",
        timeStart: "09:00",
        timeEnd: "13:00",
        maxVolunteers: 10,
        volunteers: [
          "Estelle R.",
          "Nicolas D.",
          "Pauline V.",
          "François B.",
          "Amandine T.",
        ],
      },
      {
        id: "5-2",
        date: "Samedi 22 juin",
        timeStart: "14:00",
        timeEnd: "18:00",
        maxVolunteers: 10,
        volunteers: ["Jérémy N.", "Céline A."],
      },
      {
        id: "5-3",
        date: "Dimanche 23 juin",
        timeStart: "09:00",
        timeEnd: "13:00",
        maxVolunteers: 10,
        volunteers: [],
      },
    ],
  },
  {
    id: "6",
    title: "Visite aux personnes âgées",
    category: "Lien social",
    description:
      "Visites régulières à des personnes isolées en EHPAD et à domicile.",
    longDescription:
      "L'isolement des personnes âgées est un enjeu de santé publique majeur. En devenant visiteur bénévole, vous apportez présence, écoute et chaleur humaine à des personnes qui en ont besoin. Les visites durent en général 1h à 1h30, en EHPAD ou à domicile selon les résidants. Une relation qui s'inscrit dans la durée.",
    date: "Tous les mercredis",
    location: "Plusieurs sites",
    address: "Secteur Est — coordonnées précisées à l'inscription",
    urgent: false,
    slots: [
      {
        id: "6-1",
        date: "Mercredi 25 juin",
        timeStart: "14:00",
        timeEnd: "16:00",
        maxVolunteers: 10,
        volunteers: ["Monique T.", "Bernard L.", "Sylvie P.", "Patrick G."],
      },
      {
        id: "6-2",
        date: "Mercredi 2 juillet",
        timeStart: "14:00",
        timeEnd: "16:00",
        maxVolunteers: 10,
        volunteers: ["Renée H.", "Michel C."],
      },
      {
        id: "6-3",
        date: "Mercredi 9 juillet",
        timeStart: "14:00",
        timeEnd: "16:00",
        maxVolunteers: 10,
        volunteers: [],
      },
    ],
  },
];
