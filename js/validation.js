const NOM_VALIDE = /^[\p{L}][\p{L}\p{M} '’-]*$/u;

export const verifierNom = (valeur) => {
  const texte = String(valeur ?? "").trim();
  return texte.length > 0 && texte.length <= 50 && NOM_VALIDE.test(texte) ? null : "erreur-nom";
};

export const verifierEmail = (valeur) => {
  const texte = String(valeur ?? "").trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(texte) ? null : "erreur-email";
};

export const REGLES_MDP = [
  { cle: "longueur", test: (texte) => Array.from(texte).length >= 8 },
  { cle: "majuscule", test: (texte) => /\p{Lu}/u.test(texte) },
  { cle: "minuscule", test: (texte) => /\p{Ll}/u.test(texte) },
  { cle: "chiffre", test: (texte) => /\d/.test(texte) },
  { cle: "special", test: (texte) => /[^\p{L}\p{N}\s]/u.test(texte) }
];

export const reglesManquantes = (valeur) => {
  const texte = String(valeur ?? "");
  return REGLES_MDP.filter((regle) => !regle.test(texte)).map((regle) => regle.cle);
};

export const verifierMotDePasse = (valeur) => (
  reglesManquantes(valeur).length === 0 ? null : "erreur-mdp"
);

export const verifierInscription = (donnees) => {
  const erreurs = {};
  const prenom = verifierNom(donnees.prenom);
  const nom = verifierNom(donnees.nom);
  const email = verifierEmail(donnees.email);
  const motDePasse = verifierMotDePasse(donnees.motDePasse);
  if (prenom) erreurs.prenom = prenom;
  if (nom) erreurs.nom = nom;
  if (email) erreurs.email = email;
  if (motDePasse) erreurs.motDePasse = motDePasse;
  if (String(donnees.confirmation ?? "") !== String(donnees.motDePasse ?? "")) {
    erreurs.confirmation = "erreur-confirmation";
  }
  if (!donnees.cgu) erreurs.cgu = "erreur-cgu";
  return erreurs;
};

export const verifierConnexion = (donnees) => {
  const erreurs = {};
  const email = verifierEmail(donnees.email);
  if (email) erreurs.email = email;
  if (String(donnees.motDePasse ?? "").trim() === "") erreurs.motDePasse = "erreur-requis";
  return erreurs;
};

export const stockageEstSecurise = (cles) => (
  cles.every((cle) => ["althea-panier", "althea-langue"].includes(cle))
);
