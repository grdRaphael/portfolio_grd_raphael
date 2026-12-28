type IterationImage = {
  src: string;
  alt: string;
  version: string;
};

// Un choix de design montré en avant / après : le constat, puis la décision
export type Iteration = {
  title: string;
  problem: string;
  change: string;
  before: IterationImage;
  after: IterationImage;
  // Les deux images ont la même taille : le navigateur réserve leur place avant de les charger
  width: number;
  height: number;
};

// Un chiffre clé : « 4 700 », puis ce qu'il mesure
export type Stat = {
  value: string;
  label: string;
};

type Screen = {
  src: string;
  alt: string;
};

// Une grande version du projet, avec trois écrans et ce qu'elle m'a appris
export type Stage = {
  label: string;
  period: string;
  // Les couleurs du panneau (voir Evolution.scss)
  theme: string;
  title: string;
  text: string;
  lesson: {
    title: string;
    text: string;
  };
  screens: Screen[];
};

// Un point fort montré en gros plan ; « bottom » cadre le bas de l'écran
export type Feature = Screen & {
  title: string;
  text: string;
  focus?: string;
};

export type Project = {
  id: string;
  // « perso » ou « formation » : c'est ce que trient les filtres de l'accueil
  origin: string;
  // « P05 » pour un projet de la formation, « PERSO » pour un projet personnel
  code: string;
  year: string;
  title: string;
  tagline: string;
  category: string;
  cover: string;
  video?: string;
  // Une grande capture puis une capture verticale (ordinateur + mobile, ou montre + iPhone).
  // Vide quand la fiche montre déjà ses écrans plus haut
  captures: {
    src: string;
    alt: string;
  }[];
  logos: {
    name: string;
    src: string;
  }[];
  context: string;
  objectives: string;
  // Rubrique facultative : ma place dans un projet mené avec d'autres outils ou personnes
  role?: string;
  stack: string;
  skills: string;
  results: string;
  improvements: string;
  // Tous les projets n'ont pas de démo ni de dépôt public : la note explique pourquoi
  links: {
    demo?: string;
    github?: string;
    note?: string;
  };
  // Présentation détaillée, facultative : chiffres clés, versions successives, points forts
  stats?: Stat[];
  evolution?: {
    title: string;
    intro: string;
    stages: Stage[];
  };
  features?: {
    title: string;
    features: Feature[];
  };
  // Photos sous licence libre visibles sur les captures : citer l'auteur est obligatoire (CC BY)
  photoCredits?: {
    title: string;
    author: string;
    url: string;
    license: string;
    licenseUrl: string;
  }[];
  iterations?: Iteration[];
};
