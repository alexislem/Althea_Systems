
import { produits } from "./produits.js";
import { afficherCatalogue } from "./catalogue.js";
import { trierCatalogue } from "./tri.js";
import { attendre } from "./outils.js";
import { ajouter } from "./panier.js";
import { mettreAJourIcone } from "./icone-panier.js";
import { t, tn } from "./langue.js";

/* Catégories autorisées */
const CATEGORIES = [
  "diagnostic",
  "soins",
  "mobilier",
  "consommables"
];

/* Tris autorisés */
const TRIS_RECHERCHE = [
  "pertinence",
  "prix",
  "nouveaute",
  "disponibilite"
];

/* Fonctions de comparaison pour chaque tri */
export const COMPARER = {
  prix: (a, b) => a.prix - b.prix,

  nouveaute: (a, b) =>
    a.dateAjout.localeCompare(b.dateAjout),

  disponibilite: (a, b) =>
    Number(b.stock > 0) - Number(a.stock > 0)
};

/* Normalise un texte */
export const normaliser = (texte) => {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
};

/* Lit un nombre positif et fini */
export const lireNombre = (texte, parDefaut) => {

  if (texte === null || texte.trim() === "") {
    return parDefaut;
  }

  const nombre = Number(texte);

  if (!Number.isFinite(nombre) || nombre < 0) {
    return parDefaut;
  }

  return nombre;
};

/* Filtrage conservé pour les fonctionnalités du Jour 3 */
export const filtrerProduits = (
  liste,
  {
    mot = "",
    prixMin = 0,
    prixMax = Infinity,
    dispo = false
  } = {}
) => {

  const motNormalise = normaliser(mot);

  return liste.filter((produit) => {

    const nomCorrespond =
      normaliser(produit.nom).includes(motNormalise);

    const prixCorrespond =
      produit.prix >= prixMin &&
      produit.prix <= prixMax;

    const dispoCorrespond =
      !dispo || produit.stock > 0;

    return (
      nomCorrespond &&
      prixCorrespond &&
      dispoCorrespond
    );
  });
};

/* Calcule la distance de Levenshtein */
export const distance = (a, b) => {

  let avant = [...Array(b.length + 1).keys()];

  for (let i = 1; i <= a.length; i++) {

    const ligne = [i];

    for (let j = 1; j <= b.length; j++) {

      const cout = a[i - 1] === b[j - 1]
        ? 0
        : 1;

      ligne[j] = Math.min(
        avant[j] + 1,
        ligne[j - 1] + 1,
        avant[j - 1] + cout
      );
    }

    avant = ligne;
  }

  return avant[b.length];
};

/* Donne un rang à une correspondance */
export const correspondance = (texte, recherche) => {

  const motRecherche = normaliser(recherche);
  const texteNormalise = normaliser(texte);

  if (motRecherche === "") {
    return 4;
  }

  /* Compare le texte entier et chacun de ses mots */
  const mots = texteNormalise
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

  const candidats = [texteNormalise, ...mots];

  // Rang 1 : correspondance exacte
  if (
    candidats.some(
      (candidat) => candidat === motRecherche
    )
  ) {
    return 1;
  }

  // Rang 2 : un caractère de différence
  if (motRecherche.length >= 4) {

    const proche = candidats.some((candidat) => {

      if (
        Math.abs(
          candidat.length - motRecherche.length
        ) > 1
      ) {
        return false;
      }

      return distance(candidat, motRecherche) === 1;
    });

    if (proche) {
      return 2;
    }
  }

  // Rang 3 : commence par
  if (
    candidats.some((candidat) =>
      candidat.startsWith(motRecherche)
    )
  ) {
    return 3;
  }

  // Rang 4 : contient
  if (
    candidats.some((candidat) =>
      candidat.includes(motRecherche)
    )
  ) {
    return 4;
  }

  return 0;
};

/* Lit et valide les paramètres de recherche */
export const lireCriteres = (params) => {

  const titre = (
    params.get("q") ||
    params.get("titre") ||
    params.get("nom") ||
    ""
  ).trim();

  const description = (
    params.get("description") || ""
  ).trim();

  const caracteristique = (
    params.get("caracteristique") || ""
  ).trim();

  const categories = [
    ...new Set(
      params
        .getAll("categorie[]")
        .filter((categorie) =>
          CATEGORIES.includes(categorie)
        )
    )
  ];

  const prixMin = lireNombre(
    params.get("prixMin"),
    0
  );

  const prixMax = lireNombre(
    params.get("prixMax"),
    Infinity
  );

  const dispo =
    params.get("disponible") === "1";

  const triDemande = params.get("tri");

  const tri = TRIS_RECHERCHE.includes(triDemande)
    ? triDemande
    : "pertinence";

  const ordre = params.get("ordre") === "desc"
    ? "desc"
    : "asc";

  return {
    titre,
    description,
    caracteristique,
    categories,
    prixMin,
    prixMax,
    dispo,
    tri,
    ordre
  };
};

/* Filtre et trie les produits selon les critères */
export const chercher = (liste, criteres) => {

  const caracteristiqueRecherchee = normaliser(
    criteres.caracteristique
  );

  /* Filtre d'abord les prix et la disponibilité */
  const premiersResultats = filtrerProduits(liste, {
    prixMin: criteres.prixMin,
    prixMax: criteres.prixMax,
    dispo: criteres.dispo
  });

  const rangs = new Map();

  /* Applique les correspondances et les autres filtres */
  const resultats = premiersResultats.filter(
    (produit) => {

      const rangTitre = correspondance(
        produit.nom,
        criteres.titre
      );

      const rangDescription = correspondance(
        produit.description || "",
        criteres.description
      );

      if (rangTitre === 0 || rangDescription === 0) {
        return false;
      }

      const caracteristiquesCorrespondent =
        caracteristiqueRecherchee === "" ||
        (produit.caracteristiques || []).some(
          (caracteristique) =>
            normaliser(caracteristique)
              .includes(caracteristiqueRecherchee)
        );

      const categorieCorrespond =
        criteres.categories.length === 0 ||
        criteres.categories.includes(
          produit.categorie
        );

      if (
        !caracteristiquesCorrespondent ||
        !categorieCorrespond
      ) {
        return false;
      }

      rangs.set(produit.id, {
        titre: rangTitre,
        description: rangDescription
      });

      return true;
    }
  );

  /* Classement initial recommandé */
  const catalogueTrie = trierCatalogue(resultats);

  /* Tri par pertinence */
  if (
    criteres.tri === "pertinence" ||
    !Object.hasOwn(COMPARER, criteres.tri)
  ) {

    return catalogueTrie.sort((a, b) => {

      const rangA = rangs.get(a.id);
      const rangB = rangs.get(b.id);

      return (
        rangA.titre - rangB.titre ||
        rangA.description - rangB.description
      );
    });
  }

  /* Autres tris : prix, nouveauté ou disponibilité */
  const sens = criteres.ordre === "desc"
    ? -1
    : 1;

  return [...resultats].sort(
    (a, b) =>
      sens * COMPARER[criteres.tri](a, b)
  );
};

/* Cherche, affiche et mesure la durée du traitement */
export const afficherResultats = (criteres) => {

  const liste = document.querySelector(
    "#resultats-produits"
  );

  const titre = document.querySelector(
    "#titre-resultats"
  );

  const aucunResultat = document.querySelector(
    "#aucun-resultat"
  );

  if (!liste || !titre || !aucunResultat) {
    return;
  }

  /* Démarre la mesure de performance */
  const debut = performance.now();

  /* Recherche les produits */
  const resultats = chercher(produits, criteres);

  /* Génère les cartes produits */
  afficherCatalogue(liste, resultats);

  const nombre = resultats.length;

  /* Met à jour le titre avec du texte sécurisé */
  if (criteres.titre !== "") {

    titre.textContent =
      `Résultats pour « ${criteres.titre} » : ` +
      `${nombre} produit${nombre > 1 ? "s" : ""}`;

  } else {

    titre.textContent =
      `Tous les produits : ${nombre}`;
  }

  /* Affiche ou masque le message aucun résultat */
  aucunResultat.hidden = nombre > 0;

  /* Mesure le temps total */
  const duree = performance.now() - debut;

  if (duree > 100) {
    console.warn(
      `Recherche lente : ${duree.toFixed(2)} ms`
    );
  }

  return resultats;
};

/* Initialise la page de recherche */
export const initialiserRecherche = () => {

  const liste = document.querySelector(
    "#resultats-produits"
  );

  const titre = document.querySelector(
    "#titre-resultats"
  );

  const aucunResultat = document.querySelector(
    "#aucun-resultat"
  );

  if (!liste || !titre || !aucunResultat) {
    return;
  }

  /* Lit les paramètres de l'URL */
  const params = new URLSearchParams(
    window.location.search
  );

  const criteres = lireCriteres(params);

  /* Affiche les résultats au chargement */
  afficherResultats(criteres);

  /* Restaure la recherche rapide */
  const champEntete = document.querySelector(
    'header input[name="q"]'
  );

  if (champEntete) {
    champEntete.value = criteres.titre;
  }

  /* Restaure le titre */
  const champTitre = document.querySelector("#f-nom");

  if (champTitre) {
    champTitre.value = criteres.titre;
  }

  /* Restaure la description */
  const champDescription = document.querySelector(
    "#f-description"
  );

  if (champDescription) {
    champDescription.value = criteres.description;
  }

  /* Restaure la caractéristique */
  const champCaracteristique = document.querySelector(
    "#f-caracteristique"
  );

  if (champCaracteristique) {
    champCaracteristique.value =
      criteres.caracteristique;
  }

  /* Restaure les prix */
  const champPrixMin = document.querySelector(
    "#f-prix-min"
  );

  const champPrixMax = document.querySelector(
    "#f-prix-max"
  );

  if (champPrixMin) {
    champPrixMin.value =
      Number.isFinite(criteres.prixMin) &&
      criteres.prixMin !== 0
        ? String(criteres.prixMin)
        : "";
  }

  if (champPrixMax) {
    champPrixMax.value =
      Number.isFinite(criteres.prixMax)
        ? String(criteres.prixMax)
        : "";
  }

  /* Restaure les catégories */
  document.querySelectorAll(
    'input[name="categorie[]"]'
  ).forEach((caseCategorie) => {

    caseCategorie.checked =
      criteres.categories.includes(
        caseCategorie.value
      );
  });

  /* Restaure la disponibilité */
  const caseDisponible = document.querySelector(
    "#f-disponible"
  );

  if (caseDisponible) {
    caseDisponible.checked = criteres.dispo;
  }

  /* Restaure le tri */
  const choixTri = document.querySelector("#f-tri");

  if (choixTri) {
    choixTri.value = criteres.tri;
  }

  /* Restaure le sens du tri */
  const choixOrdre = document.querySelector(
    "#f-ordre"
  );

  if (choixOrdre) {
    choixOrdre.value = criteres.ordre;
  }

  /* Masque l'ancienne pagination */
  const pagination = document.querySelector(
    ".pagination"
  );

  if (pagination) {
    pagination.hidden = true;
  }

  /* Recherche en direct après 200 ms sans saisie */
  if (champTitre) {

    const rechercherApresPause = attendre(() => {

      const texte = champTitre.value.trim();

      /* Modifie l'URL sans recharger la page */
      const adresse = new URL(window.location.href);

      // Retire les anciens noms du critère
      adresse.searchParams.delete("q");
      adresse.searchParams.delete("nom");

      if (texte !== "") {
        adresse.searchParams.set("titre", texte);
      } else {
        adresse.searchParams.delete("titre");
      }

      history.replaceState(
        null,
        "",
        adresse.pathname +
        adresse.search +
        adresse.hash
      );

      /* Met à jour les résultats */
      const nouveauxCriteres = lireCriteres(
        adresse.searchParams
      );

      afficherResultats(nouveauxCriteres);

      /* Synchronise le champ de recherche rapide */
      if (champEntete) {
        champEntete.value = texte;
      }

    }, 200);

    champTitre.addEventListener(
      "input",
      rechercherApresPause
    );
  }

  /* Ajout au panier depuis les résultats */
  liste.addEventListener("click", (event) => {

    const bouton = event.target.closest(
      "button[data-id]"
    );

    if (!bouton || bouton.disabled) {
      return;
    }

    ajouter(bouton.dataset.id);
    mettreAJourIcone();
  });
};
