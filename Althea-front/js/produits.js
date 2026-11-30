
/* Catalogue des produits Althea Systems */
export const produits = [];

/* Crée une erreur avec un type identifiable */
const echec = (type, message) => {
  return Object.assign(new Error(message), { type });
};

/* Vérifie les données obligatoires d'un produit */
export const produitValide = (produit) => {

  if (
    !produit ||
    typeof produit !== "object" ||
    Array.isArray(produit)
  ) {
    return false;
  }

  // Identifiant en minuscules, chiffres et tirets
  const idValide =
    typeof produit.id === "string" &&
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(produit.id);

  // Nom non vide
  const nomValide =
    typeof produit.nom === "string" &&
    produit.nom.trim().length > 0;

  // Prix positif et fini
  const prixValide =
    typeof produit.prix === "number" &&
    Number.isFinite(produit.prix) &&
    produit.prix > 0;

  // Stock entier positif ou nul
  const stockValide =
    Number.isInteger(produit.stock) &&
    produit.stock >= 0;

  return idValide && nomValide && prixValide && stockValide;
};

/* Prépare les champs facultatifs d'un produit */
const preparerProduit = (produit) => {

  // Catégories autorisées
  const categories = [
    "diagnostic",
    "soins",
    "mobilier",
    "consommables"
  ];

  return {
    id: produit.id,
    nom: produit.nom.trim(),
    prix: produit.prix,
    stock: produit.stock,

    prioritaire:
      typeof produit.prioritaire === "boolean"
        ? produit.prioritaire
        : false,

    categorie:
      categories.includes(produit.categorie)
        ? produit.categorie
        : "",

    dateAjout:
      typeof produit.dateAjout === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(produit.dateAjout)
        ? produit.dateAjout
        : "",

    description:
      typeof produit.description === "string"
        ? produit.description
        : "",

    caracteristiques:
      Array.isArray(produit.caracteristiques)
        ? produit.caracteristiques.filter(
            (element) => typeof element === "string"
          )
        : []
  };
};

/* Charge le catalogue depuis le fichier JSON */
export const chargerProduits = async () => {

  let reponse;

  // Vérifie les erreurs de réseau
  try {
    reponse = await fetch("data/produits.json");
  } catch {
    throw echec(
      "reseau",
      "Impossible de contacter le serveur."
    );
  }

  // Fichier absent
  if (reponse.status === 404) {
    throw echec(
      "absent",
      "Le fichier produits.json est introuvable."
    );
  }

  // Autre erreur HTTP
  if (!reponse.ok) {
    throw echec(
      "serveur",
      `Erreur du serveur : ${reponse.status}`
    );
  }

  let donnees;

  // Vérifie que le JSON est lisible
  try {
    donnees = await reponse.json();
  } catch {
    throw echec(
      "format",
      "Le fichier JSON est incorrect."
    );
  }

  // Le catalogue doit être un tableau
  if (!Array.isArray(donnees)) {
    throw echec(
      "format",
      "Le catalogue doit contenir un tableau."
    );
  }

  // Ignore les produits invalides et les doublons
  const identifiants = new Set();

  const produitsValides = donnees
    .filter(produitValide)
    .filter((produit) => {

      if (identifiants.has(produit.id)) {
        return false;
      }

      identifiants.add(produit.id);
      return true;
    })
    .map(preparerProduit);

  // Met à jour le tableau sans changer sa référence
  produits.splice(
    0,
    produits.length,
    ...produitsValides
  );

  return produits;
};

/* Recherche un produit par son identifiant */
export const trouverProduit = (id) => {
  return produits.find(
    (produit) => produit.id === id
  );
};
