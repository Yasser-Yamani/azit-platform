/*
 * Demonstration data.
 * These companies are fictional and have no real contact details.
 */

export const sectors = [
  "Industrie",
  "Agroalimentaire",
  "Logistique",
  "Services",
  "Technologies",
];

export const cities = [
  "Casablanca",
  "Tanger",
  "Rabat",
  "Marrakech",
  "Agadir",
  "Fès",
];

export const companies = [
  {
    slug: "entreprise-demo-a",
    initials: "A",
    name: "Entreprise démo A",
    sector: "Industrie",
    city: "Casablanca",
    description:
      "Fabrication de pièces et de composants pour les professionnels.",
    overview:
      "Cet exemple présente un atelier qui réalise des pièces métalliques " +
      "à partir de plans fournis par ses clients. Sa fiche permet de " +
      "consulter ses activités avant de préparer une demande.",
    services: [
      "Usinage de pièces sur plan",
      "Assemblage de composants",
      "Fabrication en petites séries",
    ],
    keywords: ["métal", "usinage", "fabrication", "composants", "atelier"],
    variant: 0,
    featured: true,
  },
  {
    slug: "entreprise-demo-b",
    initials: "B",
    name: "Entreprise démo B",
    sector: "Logistique",
    city: "Tanger",
    description:
      "Transport de marchandises, stockage et coordination des expéditions.",
    overview:
      "Cette fiche illustre une activité de transport entre plusieurs " +
      "villes marocaines. Les prestations présentées couvrent la " +
      "préparation des expéditions et le stockage temporaire.",
    services: [
      "Transport routier de marchandises",
      "Stockage temporaire",
      "Préparation des expéditions",
    ],
    keywords: ["transport", "stockage", "livraison", "fret", "expédition"],
    variant: 1,
    featured: true,
  },
  {
    slug: "entreprise-demo-c",
    initials: "C",
    name: "Entreprise démo C",
    sector: "Technologies",
    city: "Rabat",
    description:
      "Développement de logiciels et accompagnement des équipes techniques.",
    overview:
      "Un exemple de société informatique proposant des applications " +
      "adaptées aux opérations quotidiennes des entreprises : suivi " +
      "des demandes, gestion de dossiers et outils internes.",
    services: [
      "Développement d’applications web",
      "Intégration de logiciels",
      "Maintenance applicative",
      "Accompagnement technique",
    ],
    keywords: ["logiciel", "informatique", "application", "web", "maintenance"],
    variant: 2,
    featured: true,
  },
  {
    slug: "entreprise-demo-d",
    initials: "D",
    name: "Entreprise démo D",
    sector: "Agroalimentaire",
    city: "Agadir",
    description:
      "Conditionnement de produits alimentaires pour les distributeurs.",
    overview:
      "Cette entreprise fictive représente un prestataire de " +
      "conditionnement. La fiche décrit les opérations proposées, " +
      "de la préparation des lots à leur mise en emballage.",
    services: [
      "Conditionnement de produits",
      "Étiquetage des emballages",
      "Préparation de lots",
    ],
    keywords: ["alimentaire", "conditionnement", "emballage", "distribution"],
    variant: 1,
    featured: false,
  },
  {
    slug: "entreprise-demo-e",
    initials: "E",
    name: "Entreprise démo E",
    sector: "Services",
    city: "Marrakech",
    description:
      "Organisation de rencontres professionnelles et de visites d’entreprise.",
    overview:
      "Un exemple de prestataire événementiel pour les entreprises. " +
      "Ses activités comprennent la recherche de lieux, la coordination " +
      "des intervenants et l’accueil des participants.",
    services: [
      "Organisation de séminaires",
      "Coordination de rencontres professionnelles",
      "Préparation de visites d’entreprise",
    ],
    keywords: ["événement", "séminaire", "rencontre", "organisation"],
    variant: 0,
    featured: false,
  },
  {
    slug: "entreprise-demo-f",
    initials: "F",
    name: "Entreprise démo F",
    sector: "Industrie",
    city: "Fès",
    description:
      "Conception et fabrication d’emballages en carton pour les entreprises.",
    overview:
      "Cette fiche présente un fabricant fictif d’emballages. Elle " +
      "illustre la manière de détailler une offre de cartons adaptés " +
      "aux dimensions des produits et aux besoins d’expédition.",
    services: [
      "Fabrication de cartons sur mesure",
      "Impression sur emballages",
      "Étude de formats de protection",
    ],
    keywords: [
      "carton",
      "emballage",
      "impression",
      "fabrication",
      "protection",
    ],
    variant: 2,
    featured: false,
  },
];

function normalizeText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr")
    .replace(/[’']/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function getCompanyBySlug(slug) {
  return companies.find((company) => company.slug === slug);
}

export function getFeaturedCompanies() {
  return companies.filter((company) => company.featured);
}

export function filterCompanies({ query = "", sector = "", city = "" } = {}) {
  const searchTerms = normalizeText(query).split(" ").filter(Boolean);
  const selectedSector = normalizeText(sector);
  const selectedCity = normalizeText(city);

  return companies.filter((company) => {
    if (selectedSector && normalizeText(company.sector) !== selectedSector) {
      return false;
    }

    if (selectedCity && normalizeText(company.city) !== selectedCity) {
      return false;
    }

    const searchableText = normalizeText(
      [
        company.name,
        company.sector,
        company.city,
        company.description,
        ...company.services,
        ...company.keywords,
      ].join(" "),
    );

    return searchTerms.every((term) => searchableText.includes(term));
  });
}
