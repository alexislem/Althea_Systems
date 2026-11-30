
import { formaterPrix } from "./outils.js";
import { trierCatalogue, trierPar, lireTri } from "./tri.js";
import {
  normaliser,
  filtrerProduits,
  lireCriteres,
  chercher,
  distance,
  correspondance
} from "./recherche.js";
import { creerCarte } from "./catalogue.js";

/* Exécute les tests du catalogue, du tri et de la recherche */
export const lancerTests = () => {

  // Produits fictifs réservés aux tests
  const donneesTest = [
    {
      id: "epuise",
      nom: "Produit épuisé",
      prix: 5,
      stock: 0,
      prioritaire: false
    },
    {
      id: "normal",
      nom: "Produit normal",
      prix: 20,
      stock: 3,
      prioritaire: false
    },
    {
      id: "epuise-prioritaire",
      nom: "Produit épuisé prioritaire",
      prix: 3,
      stock: 0,
      prioritaire: true
    },
    {
      id: "prioritaire",
      nom: "Produit prioritaire",
      prix: 40,
      stock: 2,
      prioritaire: true
    }
  ];

  // Mémorise l'ordre initial pour vérifier qu'il ne change pas
  const ordreInitial = donneesTest.map((p) => p.id).join(",");

  const catalogueTrie = trierCatalogue(donneesTest);

  const prixCroissant = trierPar(
    donneesTest,
    "prix-croissant"
  );

  const triInconnu = trierPar(
    donneesTest,
    "tri-inconnu"
  );

  // Vérifie le filtrage avec un prix maximum de 20 €
  const resultatsPrixMax = filtrerProduits(
    donneesTest,
    { prixMax: 20 }
  );

  /* Produit piégé utilisé uniquement pour tester la sécurité XSS */
  const nomPiege =
    'Gants nitrile <img src="x" onerror="alert(1)">';

  const produitPiege = {
    id: "gants-nitrile-test-xss",
    nom: nomPiege,
    prix: 12.90,
    stock: 5,
    prioritaire: false
  };

  // Génère une carte sans l'ajouter au catalogue réel
  const cartePiegee = creerCarte(produitPiege);

  const lienPiege = cartePiegee.querySelector("h3 a");

  // Vérifie que la balise HTML reste du texte
  const xssProtege =
    lienPiege !== null &&
    lienPiege.textContent === nomPiege &&
    lienPiege.querySelector("img") === null;


/* Test des paramètres de recherche invalides */

// Catégorie inconnue
const criteresCategorieInconnue = lireCriteres(
  new URLSearchParams("categorie[]=pirate")
);

// Prix maximum incorrect
const criteresPrixInvalide = lireCriteres(
  new URLSearchParams("prixMax=abc")
);

// Ordre de tri inconnu
const criteresOrdreInconnu = lireCriteres(
  new URLSearchParams("ordre=inverse")
);


/* Produits fictifs pour vérifier l'ordre de correspondance */
const produitsCorrespondance = [
  {
    id: "contient",
    nom: "Superlampe",
    prix: 10,
    stock: 5,
    prioritaire: false,
    description: ""
  },
  {
    id: "commence",
    nom: "Lampeur",
    prix: 10,
    stock: 5,
    prioritaire: false,
    description: ""
  },
  {
    id: "proche",
    nom: "Lampes",
    prix: 10,
    stock: 5,
    prioritaire: false,
    description: ""
  },
  {
    id: "exact",
    nom: "Lampe",
    prix: 10,
    stock: 5,
    prioritaire: false,
    description: ""
  }
];

/* Lance une recherche pour vérifier le classement */
const criteresLampe = lireCriteres(
  new URLSearchParams("q=lampe")
);

const ordreCorrespondance = chercher(
  produitsCorrespondance,
  criteresLampe
).map((produit) => produit.id);


/* Produits fictifs pour tester les nouveaux tris */
const produitsTriJ4 = [
  {
    id: "ancien",
    nom: "Produit ancien",
    prix: 10,
    stock: 3,
    prioritaire: false,
    dateAjout: "2026-09-01",
    description: ""
  },
  {
    id: "cher",
    nom: "Produit cher",
    prix: 50,
    stock: 0,
    prioritaire: false,
    dateAjout: "2026-02-01",
    description: ""
  },
  {
    id: "nouveau",
    nom: "Produit nouveau",
    prix: 30,
    stock: 8,
    prioritaire: false,
    dateAjout: "2026-11-01",
    description: ""
  }
];

/* Prépare les trois classements */
const triPrixDescendant = chercher(
  produitsTriJ4,
  lireCriteres(
    new URLSearchParams("tri=prix&ordre=desc")
  )
);

const triNouveauteDescendant = chercher(
  produitsTriJ4,
  lireCriteres(
    new URLSearchParams("tri=nouveaute&ordre=desc")
  )
);

const triDisponibilite = chercher(
  produitsTriJ4,
  lireCriteres(
    new URLSearchParams("tri=disponibilite&ordre=asc")
  )
);

  const essais = [

    // Test 1 : prix décimal
    [
      "Formatage du prix 89.9",
      formaterPrix(89.9) === "89,90 €"
    ],

    // Test 2 : prix entier
    [
      "Formatage du prix 24",
      formaterPrix(24) === "24,00 €"
    ],

    // Test 3 : produits épuisés à la fin
    [
      "Produits épuisés à la fin",
      catalogueTrie.slice(-2).every(
        (p) => p.stock === 0
      )
    ],

    // Test 4 : produit prioritaire disponible en tête
    [
      "Produit prioritaire en tête",
      catalogueTrie[0].id === "prioritaire"
    ],

    // Test 5 : produit épuisé prioritaire à la fin
    [
      "Produit épuisé prioritaire à la fin",
      catalogueTrie.slice(-2).some(
        (p) => p.id === "epuise-prioritaire"
      )
    ],

    // Test 6 : le tri ne modifie pas la liste d'origine
    [
      "Tableau d'origine inchangé",
      donneesTest.map((p) => p.id).join(",") === ordreInitial
      && catalogueTrie !== donneesTest
    ],

    // Test 7 : tri par prix avec ruptures à la fin
    [
      "Prix croissant avec épuisés à la fin",
      prixCroissant[0].id === "normal"
      && prixCroissant[1].id === "prioritaire"
      && prixCroissant.slice(-2).every(
        (p) => p.stock === 0
      )
    ],

    // Test 8 : un tri inconnu utilise le tri recommandé
    [
      "Tri inconnu remplacé par recommandé",
      lireTri("tri-inconnu") === "recommande"
      && triInconnu.map((p) => p.id).join(",")
        === catalogueTrie.map((p) => p.id).join(",")
    ],

    // Test 9 : suppression des accents et majuscules
    [
      "Normalisation du mot StéThoscope",
      normaliser(" StéThoscope ") === "stethoscope"
    ],

    // Test 10 : filtre avec un prix maximum de 20 €
    [
      "Filtre par prix maximum",
      resultatsPrixMax.length === 3
      && resultatsPrixMax.every(
        (p) => p.prix <= 20
      )
      && !resultatsPrixMax.some(
        (p) => p.id === "prioritaire"
      )
    ],

    
// Test 11 : protection contre les injections XSS
[
  "Protection XSS du nom du produit",
  xssProtege
],

// Test 12 : catégorie inconnue ignorée
[
  "Catégorie inventée ignorée",
  criteresCategorieInconnue.categories.length === 0 &&
  chercher(
    donneesTest,
    criteresCategorieInconnue
  ).length === donneesTest.length
],

// Test 13 : prix maximum non numérique ignoré
[
  "Prix maximum invalide ignoré",
  criteresPrixInvalide.prixMax === Infinity &&
  chercher(
    donneesTest,
    criteresPrixInvalide
  ).length === donneesTest.length
],

// Test 14 : ordre inconnu remplacé par croissant
[
  "Ordre inconnu remplacé par croissant",
  criteresOrdreInconnu.ordre === "asc"
],

// Test 15 : distance de Levenshtein
[
  "Distance entre stetoscope et stethoscope",
  distance("stetoscope", "stethoscope") === 1
],

// Test 16 : correspondance exacte
[
  "Rang 1 : correspondance exacte",
  correspondance("Otoscope à LED", "otoscope") === 1
],

// Test 17 : un caractère de différence
[
  "Rang 2 : un caractère différent",
  correspondance("Stéthoscope", "stetoscope") === 2
],

// Test 18 : commence par
[
  "Rang 3 : commence par",
  correspondance("Oxymètre de pouls", "oxy") === 3
],

// Test 19 : contient
[
  "Rang 4 : contient",
  correspondance("Tensiomètre de poignet", "iomet") === 4
],

// Test 20 : aucune correspondance
[
  "Rang 0 : aucune correspondance",
  correspondance("Otoscope", "thermometre") === 0
],


// Test 21 : classement complet par pertinence
[
  "Ordre des correspondances 1, 2, 3, 4",
  ordreCorrespondance.join(",") ===
    "exact,proche,commence,contient"
],

// Test 22 : prix décroissant
[
  "Tri par prix décroissant",
  triPrixDescendant.map((p) => p.id).join(",") ===
    "cher,nouveau,ancien"
],

// Test 23 : nouveauté décroissante
[
  "Tri par nouveauté décroissante",
  triNouveauteDescendant.map((p) => p.id).join(",") ===
    "nouveau,ancien,cher"
],

// Test 24 : produits disponibles en premier
[
  "Tri par disponibilité",
  triDisponibilite.map((p) => p.id).join(",") ===
    "ancien,nouveau,cher"
]

  ];

  // Affiche les erreurs des tests qui échouent
  essais.forEach(([nom, reussi]) => {
    console.assert(reussi, `Échec : ${nom}`);
  });

  // Compte les tests réussis
  const reussis = essais.filter(
    ([, reussi]) => reussi
  ).length;

  console.log(`Tests : ${reussis} / ${essais.length} réussis`);
};
