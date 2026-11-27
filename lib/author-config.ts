/**
 * Informations sur l'auteure de LexWatch, affichées par la section « À
 * propos de l'auteure » (voir `components/about/author-card.tsx`).
 * Uniquement des placeholders — à remplacer par les informations réelles.
 * Ce fichier est le seul endroit à modifier pour mettre à jour la
 * présentation de l'auteure sur le site.
 */
export const authorConfig = {
  nom: "Bénédicte Konan",
  initiales: "BK",
  /** Chemin vers une vraie photo, une fois disponible — `null` affiche les initiales. */
  photoUrl: null as string | null,
  role: "Autrice de LexWatch",
  presentation:
    "Étudiante en Master 2 Droit public, je m'intéresse au droit de l'espace et du numérique, deux domaines où les règles se construisent encore et dont les enjeux dépassent largement le cercle des juristes.",
  parcours: [
    "Master 2 Droit public, Université Paris-Saclay",
    "Master 1 Droit public, UVSQ Paris-Saclay",
  ],
  centresInteret: [
    "Droit spatial",
    "Droit du numérique",
    "Protection des données",
    "Vulgarisation juridique",
  ],
};
