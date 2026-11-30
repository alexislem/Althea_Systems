export const produits = [];
export const produitValide = (p) => {
  return p !== null
    && typeof p === "object"
    && typeof p.id === "string"
    && /^[a-z0-9-]+$/.test(p.id)
    && typeof p.nom === "string"
    && p.nom.trim() !== ""
    && Number.isFinite(p.prix)
    && p.prix >= 0
    && Number.isInteger(p.stock)
    && p.stock >= 0;
};

const echec = (type, message) => {
  return Object.assign(new Error(message), { type });
};

export const chargerProduits = async () => {
  let reponse;

  try {
    reponse = await fetch("data/produits.json");
    // Live Server expose public/ comme un dossier, tandis que Vite le sert à la racine.
    if (reponse.status === 404 && !import.meta.env) {
      reponse = await fetch("public/data/produits.json");
    }
  } catch {
    throw echec("reseau", "Impossible de contacter le serveur.");
  }

  if (reponse.status === 404) {
    throw echec("absent", "Le fichier des produits est introuvable.");
  }

  if (!reponse.ok) {
    throw echec("serveur", `Erreur HTTP ${reponse.status}.`);
  }

  let donnees;

  try {
    donnees = await reponse.json();
  } catch {
    throw echec("format", "Le fichier ne contient pas un JSON valide.");
  }

  if (!Array.isArray(donnees)) {
    throw echec("format", "Les produits doivent être dans un tableau.");
  }

  const images = {
    "tensiometre-bras": "tensiometre.jpg",
    oxymetre: "oxymetre.jpg",
    stethoscope: "stethoscope.jpg",
    thermometre: "thermometre.jpg",
    otoscope: "otoscope.jpg",
    poignet: "tensiometre-poignet.jpg",
    brassard: "tensiometre-brassard-800.jpg",
    gants: "categorie-hygiene.jpg"
  };
  const valides = donnees.filter(produitValide).map((p) => ({
    ...p,
    image: images[p.id] ?? null,
    description: typeof p.description === "string" ? p.description : "",
    caracteristiques: Array.isArray(p.caracteristiques)
      ? p.caracteristiques.filter((c) => typeof c === "string") : [],
    categorie: typeof p.categorie === "string" ? p.categorie : "",
    prioritaire: p.prioritaire === true
  }));

  produits.splice(0, produits.length, ...valides);
};

export const trouverProduit = (id) => produits.find((produit) => produit.id === id);
