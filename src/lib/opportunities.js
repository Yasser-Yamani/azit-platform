/*
 * Fictional opportunities for the AZIT demonstration.
 * No real offers, deadlines, or contact details are published.
 */

export const opportunityTypes = [
  "Partenariat",
  "Appel d’offres",
  "Recherche de fournisseur",
];

export const opportunities = [
  {
    slug: "partenaire-logistique",
    type: "Partenariat",
    title: "Recherche de partenaire logistique",
    description:
      "Organiser des expéditions régulières entre Tanger et Casablanca.",
    city: "Tanger",
    sector: "Logistique",
    companySlug: "entreprise-demo-b",
    overview:
      "Cet exemple porte sur la recherche d’un transporteur pour des " +
      "expéditions entre deux sites. Le volume, les jours de passage " +
      "et les conditions de manutention seraient précisés lors " +
      "d’un premier échange.",
    needs: [
      "Transport routier entre Tanger et Casablanca",
      "Suivi des enlèvements et des livraisons",
      "Interlocuteur chargé de la coordination",
    ],
    responseGuidance:
      "Une réponse pourrait présenter les trajets couverts, les moyens " +
      "de transport disponibles et les informations nécessaires " +
      "à l’établissement d’un devis.",
  },
  {
    slug: "emballages-professionnels",
    type: "Appel d’offres",
    title: "Fourniture d’emballages professionnels",
    description:
      "Identifier un fournisseur pour des commandes récurrentes de cartons.",
    city: "Casablanca",
    sector: "Industrie",
    companySlug: "entreprise-demo-a",
    overview:
      "Cette annonce fictive illustre un besoin d’emballages destinés " +
      "à l’expédition de composants. Les dimensions, les quantités " +
      "et les contraintes de protection resteraient à définir " +
      "avec le fournisseur.",
    needs: [
      "Cartons adaptés aux dimensions des produits",
      "Possibilité de commandes récurrentes",
      "Présentation d’échantillons avant validation",
    ],
    responseGuidance:
      "Le fournisseur pourrait préciser les formats proposés, les " +
      "quantités minimales et les délais habituels de fabrication.",
  },
  {
    slug: "maintenance-application",
    type: "Partenariat",
    title: "Maintenance d’une application de gestion",
    description:
      "Trouver une équipe technique pour suivre et faire évoluer un outil interne.",
    city: "Rabat",
    sector: "Technologies",
    companySlug: "entreprise-demo-c",
    overview:
      "Dans cet exemple, une entreprise cherche un partenaire pour " +
      "reprendre la maintenance d’une application existante. Un examen " +
      "du code et de l’hébergement serait nécessaire avant de " +
      "définir les interventions.",
    needs: [
      "Analyse technique de l’application",
      "Correction des anomalies signalées",
      "Estimation des évolutions demandées",
      "Documentation des interventions",
    ],
    responseGuidance:
      "Une première réponse pourrait décrire les technologies prises " +
      "en charge et la méthode proposée pour examiner l’application.",
  },
  {
    slug: "etiquettes-conditionnement",
    type: "Recherche de fournisseur",
    title: "Impression d’étiquettes pour produits conditionnés",
    description:
      "Comparer des solutions d’étiquetage pour plusieurs formats d’emballage.",
    city: "Agadir",
    sector: "Agroalimentaire",
    companySlug: "entreprise-demo-d",
    overview:
      "Cette demande fictive concerne l’impression d’étiquettes " +
      "à partir de fichiers fournis. Le choix du support dépendrait " +
      "des emballages utilisés et de leurs conditions de stockage.",
    needs: [
      "Impression sur différents formats",
      "Conseil sur les supports et les adhésifs",
      "Épreuve de contrôle avant impression",
    ],
    responseGuidance:
      "Le prestataire pourrait présenter ses supports, les fichiers " +
      "requis et les conditions de réalisation d’un essai.",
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

export function getOpportunityBySlug(slug) {
  return opportunities.find((opportunity) => opportunity.slug === slug);
}

export function filterOpportunities({ query = "", type = "", city = "" } = {}) {
  const terms = normalizeText(query).split(" ").filter(Boolean);
  const selectedType = normalizeText(type);
  const selectedCity = normalizeText(city);

  return opportunities.filter((opportunity) => {
    if (selectedType && normalizeText(opportunity.type) !== selectedType) {
      return false;
    }

    if (selectedCity && normalizeText(opportunity.city) !== selectedCity) {
      return false;
    }

    const searchableText = normalizeText(
      [
        opportunity.title,
        opportunity.type,
        opportunity.description,
        opportunity.city,
        opportunity.sector,
        ...opportunity.needs,
      ].join(" "),
    );

    return terms.every((term) => searchableText.includes(term));
  });
}
