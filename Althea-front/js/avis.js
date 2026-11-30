
import { t, tn, locale } from "./langue.js";

/* Crée un élément HTML pour afficher un avis client */
const creerAvis = (avis) => {

  const li = document.createElement("li");
  const article = document.createElement("article");

  // Nom de l'auteur
  const auteur = document.createElement("strong");
  auteur.textContent = avis.auteur;

  // Étoiles affichées à l'écran
  const etoiles = document.createElement("span");

  etoiles.textContent =
    "★".repeat(avis.note) +
    "☆".repeat(5 - avis.note);

  etoiles.setAttribute("aria-hidden", "true");

  // Note accessible pour les lecteurs d'écran
  const noteAccessible = document.createElement("span");
  noteAccessible.className = "visually-hidden";

  noteAccessible.textContent = t("sur-5", {
    n: avis.note
  });

  // Regroupe l'auteur et la note
  const entete = document.createElement("p");

  entete.append(
    auteur,
    document.createTextNode(" — "),
    etoiles,
    noteAccessible
  );

  // Texte de l'avis sans interpréter de HTML
  const texte = document.createElement("p");
  texte.textContent = avis.texte;

  article.append(entete, texte);
  li.append(article);

  return li;
};

/* Charge et affiche les avis du produit courant */
export const chargerAvis = async () => {

  const fiche = document.querySelector("article.fiche");

  const etat = document.querySelector("#etat-avis");
  const liste = document.querySelector("#liste-avis");

  if (!fiche || !etat || !liste) {
    return;
  }

  const idProduit = fiche.dataset.id;

  /* Affiche le message de chargement */
  etat.textContent = t("avis-chargement");
  liste.replaceChildren();

  try {

    /* Charge le fichier des avis */
    const reponse = await fetch("data/avis.json");

    if (!reponse.ok) {
      throw new Error(
        `Erreur HTTP : ${reponse.status}`
      );
    }

    const tousLesAvis = await reponse.json();

    if (!Array.isArray(tousLesAvis)) {
      throw new Error("Format des avis invalide");
    }

    /* Garde uniquement les avis valides du produit */
    const avisValides = tousLesAvis.filter((avis) => {

      return (
        avis !== null &&
        typeof avis === "object" &&
        avis.produit === idProduit &&
        Number.isInteger(avis.note) &&
        avis.note >= 1 &&
        avis.note <= 5 &&
        typeof avis.auteur === "string" &&
        typeof avis.texte === "string"
      );
    });

    /* Affiche les avis */
    avisValides.forEach((avis) => {
      liste.append(creerAvis(avis));
    });

    /* Aucun avis trouvé */
    if (avisValides.length === 0) {

      etat.textContent = t("avis-aucun");
      return;
    }

    /* Calcule la moyenne des notes */
    const somme = avisValides.reduce(
      (total, avis) => total + avis.note,
      0
    );

    const moyenne = somme / avisValides.length;

    /* Formate la moyenne selon la langue */
    const moyenneFormatee = new Intl.NumberFormat(
      locale(),
      {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
      }
    ).format(moyenne);

    /* Traduit le nombre d'avis */
    const nombre = avisValides.length;

    etat.textContent = t("avis-resume", {
      nombre: tn("avis", nombre),
      moyenne: moyenneFormatee
    });

  } catch (erreur) {

    // Garde le détail technique dans la console
    console.error(
      "Impossible de charger les avis :",
      erreur
    );

    // Affiche un message traduit
    etat.textContent = t("avis-erreur");
  }
};
