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

const traduireElements = () => {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll("[data-langue], .langues a[lang]").forEach((lien) => {
    const cible = lien.dataset.langue ?? lien.lang;
    const url = new URL(location.href);
    url.searchParams.set("lang", cible);
    lien.href = url.toString();
    lien.setAttribute("aria-current", cible === codeLangue ? "true" : "false");
  });
  const textesCommuns = new Map([
    ["Aller au contenu", "evitement"], ["Panier", "panier"], ["Menu", "menu"],
    ["Rechercher un produit", "recherche-label"], ["Rechercher", "recherche-bouton"],
    ["Accueil", "nav-accueil"], ["Diagnostic", "nav-diagnostic"],
    ["Se connecter", "nav-connexion"], ["S’inscrire", "nav-inscription"],
    ["CGU", "nav-cgu"], ["Mentions légales", "nav-mentions"], ["Contact", "nav-contact"],
    ["À propos d’Althea Systems", "nav-apropos"], ["Précédent", "precedent"], ["Suivant", "suivant"],
    ["Mot de passe oublié ?", "mdp-oublie"]
  ]);
  document.querySelectorAll("a, button, label, h1, h2, p, span, option, legend").forEach((element) => {
    if (element.children.length !== 0 || element.hasAttribute("data-i18n")) return;
    const cle = textesCommuns.get(element.textContent.trim());
    if (cle) element.textContent = t(cle);
  });
  document.querySelectorAll(".panier, .langues").forEach((element) => {
    [...element.childNodes].filter((noeud) => noeud.nodeType === Node.TEXT_NODE).forEach((noeud) => {
      const cle = textesCommuns.get(noeud.textContent.trim()) ?? (noeud.textContent.includes("Langue") ? "langue" : null);
      if (cle) noeud.textContent = ` ${t(cle)} `;
    });
  });
};

export const initialiserLangue = async () => {
  codeLangue = langueDemandee();
  try {
    const reponse = await fetch(`i18n/${codeLangue}.json`);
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
