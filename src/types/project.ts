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

export type Project = {
  id: string;
  // « P05 » pour un projet de la formation, « PERSO » pour un projet personnel
  code: string;
  year: string;
  title: string;
  tagline: string;
  category: string;
  cover: string;
  video?: string;
  // Une grande capture puis une capture verticale (ordinateur + mobile, ou montre + iPhone)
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
  // Photo sous licence libre visible sur les captures : citer l'auteur est obligatoire (CC BY)
  photoCredit?: {
    title: string;
    author: string;
    url: string;
    license: string;
    licenseUrl: string;
  };
  iterations?: Iteration[];
};
