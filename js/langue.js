const LANGUES = {
  fr: { locale: "fr-FR", direction: "ltr" },
  en: { locale: "en-GB", direction: "ltr" },
  ar: { locale: "ar", direction: "rtl" }
};

let codeLangue = "fr";
let dictionnaire = {};

const interpoler = (texte, valeurs = {}) => String(texte).replace(/\{([\w-]+)\}/g,
  (_, cle) => String(valeurs[cle] ?? `{${cle}}`));

const langueDemandee = () => {
  const parametre = new URLSearchParams(location.search).get("lang");
  if (Object.hasOwn(LANGUES, parametre)) return parametre;
  try {
    const enregistree = localStorage.getItem("althea-langue");
    if (Object.hasOwn(LANGUES, enregistree)) return enregistree;
  } catch {
    // L'application reste utilisable si le stockage local est indisponible.
  }
  const navigateur = navigator.language?.split("-")[0];
  return Object.hasOwn(LANGUES, navigateur) ? navigateur : "fr";
};

export const langueCourante = () => codeLangue;
export const localeCourante = () => LANGUES[codeLangue].locale;

export const t = (cle, valeurs = {}) => interpoler(dictionnaire[cle] ?? cle, valeurs);

export const tn = (cle, nombre, valeurs = {}) => {
  const forme = new Intl.PluralRules(codeLangue).select(nombre);
  const clePlurielle = `${cle}.${forme}`;
  const cleParDefaut = `${cle}.other`;
  return t(dictionnaire[clePlurielle] === undefined ? cleParDefaut : clePlurielle,
    { ...valeurs, n: nombre });
};

export const actualiserLiensLangues = () => {
  document.querySelectorAll(".langues a[lang]").forEach((lien) => {
    const url = new URL(location.href);
    url.searchParams.set("lang", lien.lang);
    lien.href = url.href;
    if (lien.lang === codeLangue) lien.setAttribute("aria-current", "true");
    else lien.removeAttribute("aria-current");
  });
};

const traduireElements = () => {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  actualiserLiensLangues();
  document.querySelectorAll('#menu-principal[aria-label]').forEach((menu) => {
    menu.setAttribute("aria-label", dictionnaire["menu-principal"] ?? menu.getAttribute("aria-label"));
  });
  const textesCommuns = new Map([
    ["Aller au contenu", "evitement"], ["Panier", "panier"], ["Menu", "menu"],
    ["Rechercher un produit", "recherche-label"], ["Rechercher", "recherche-bouton"],
    ["Accueil", "nav-accueil"], ["Diagnostic", "nav-diagnostic"],
    ["Se connecter", "nav-connexion"], ["S’inscrire", "nav-inscription"],
    ["CGU", "nav-cgu"], ["Mentions légales", "nav-mentions"], ["Contact", "nav-contact"],
    ["À propos d’Althea Systems", "nav-apropos"], ["Précédent", "precedent"], ["Suivant", "suivant"],
    ["Mot de passe oublié ?", "mdp-oublie"], ["Votre panier est vide.", "panier-vide"],
    ["Adresse e-mail (obligatoire)", "email-obligatoire"],
    ["Mot de passe (obligatoire)", "mdp-obligatoire"],
    ["Prénom (obligatoire)", "prenom-obligatoire"], ["Nom (obligatoire)", "nom-obligatoire"],
    ["Confirmation du mot de passe (obligatoire)", "confirmation-obligatoire"],
    ["J’accepte les CGU (obligatoire)", "cgu-obligatoire"],
    ["Créer mon compte", "creer-compte"], ["Créer un compte", "nav-inscription"],
    ["Filtres", "filtres"],
    ["Titre du produit", "titre-produit"],
    ["Caractéristique", "caracteristique"],
    ["Prix en euros", "prix-euros"],
    ["Minimum", "minimum"],
    ["Maximum", "maximum"],
    ["Catégories", "categories"],
    ["Consommables", "consommables"],
    ["Soins", "soins"],
    ["Hygiène", "hygiene"],
    ["Mobilier médical", "mobilier"],
    ["Disponibles seulement", "disponibles"],
    ["Trier par", "trier"],
    ["Pertinence", "pertinence"],
    ["Prix", "prix"],
    ["Nouveauté", "nouveaute"],
    ["Disponibilité", "disponibilite"],
    ["Ordre", "ordre"],
    ["Croissant", "croissant"],
    ["Décroissant", "decroissant"],
    ["Recommandé", "recommande"],
    ["Prix croissant", "prix-croissant"],
    ["Prix décroissant", "prix-decroissant"],
    ["Aucun produit ne correspond à votre recherche.", "aucun-resultat"],
    ["Mon panier", "mon-panier"],
    ["Continuer mes achats", "continuer"],
    ["Les produits de la catégorie", "produits-categorie"],
    ["Des équipements médicaux pour votre cabinet", "accueil-titre"],
    ["Nos catégories", "nos-categories"],
    ["Avis clients", "avis-clients"],
    ["Produits similaires", "similaires"],
  ]);
  document.querySelectorAll("a, button, label, h1, h2, p, span, option, legend").forEach((element) => {
    if (element.children.length !== 0 || element.hasAttribute("data-i18n")) return;
    const cle = textesCommuns.get(element.textContent.trim());
    if (cle && Object.hasOwn(dictionnaire, cle)) element.textContent = t(cle);
  });
  document.querySelectorAll(".panier, .langues").forEach((element) => {
    [...element.childNodes].filter((noeud) => noeud.nodeType === Node.TEXT_NODE).forEach((noeud) => {
      const cle = textesCommuns.get(noeud.textContent.trim()) ?? (noeud.textContent.includes("Langue") ? "langue" : null);
      if (cle && Object.hasOwn(dictionnaire, cle)) noeud.textContent = ` ${t(cle)} `;
    });
  });
};

export const initialiserLangue = async () => {
  codeLangue = langueDemandee();
  try {
    const dossier = import.meta.env ? "i18n" : "public/i18n";
    let reponse = await fetch(`${dossier}/${codeLangue}.json`);
    if (!reponse.ok && codeLangue !== "fr") {
      codeLangue = "fr";
      reponse = await fetch(`${dossier}/fr.json`);
    }
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
    dictionnaire = await reponse.json();
  } catch (erreur) {
    console.warn("Traduction indisponible, français utilisé.", erreur);
    codeLangue = "fr";
    dictionnaire = { panier: "Panier", chargement: "Chargement…" };
  }
  document.documentElement.lang = codeLangue;
  document.documentElement.dir = LANGUES[codeLangue].direction;
  try {
    localStorage.setItem("althea-langue", codeLangue);
  } catch {
    // L'application n'a pas besoin du stockage local pour traduire cette page.
  }
  traduireElements();
  return codeLangue;
};
