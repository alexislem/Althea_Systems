
import { trouverProduit } from "./produits.js";
import { ajouter } from "./panier.js";
import { mettreAJourIcone } from "./icone-panier.js";
import { formaterPrix } from "./outils.js";
import { t } from "./langue.js";

/* Initialise la fiche du produit sélectionné */
export const initialiserFiche = () => {

  const fiche = document.querySelector("article.fiche");

  if (!fiche) {
    return;
  }

  /* Identifie le produit dans l'URL */
  const parametres = new URLSearchParams(
    window.location.search
  );

  const id = parametres.get("id") || fiche.dataset.id;

  const produit = trouverProduit(id);

  /* Gestion d'un produit introuvable */
  if (!produit) {

    const titre = fiche.querySelector(
      ".fiche-infos h1"
    );

    if (titre) {
      titre.textContent = t("fiche-introuvable");
    }

    document.title =
      `${t("fiche-introuvable")} - Althea Systems`;

    // Masque les informations de l'ancien produit
    const prix = fiche.querySelector(".prix-fiche");
    const stock = fiche.querySelector(".stock");

    if (prix) {
      prix.hidden = true;
    }

    if (stock) {
      stock.textContent = t("fiche-absent");
    }

    // Désactive l'achat
    const formulaire = fiche.querySelector("form.achat");

    if (formulaire) {

      formulaire.querySelectorAll(
        "input, button, select"
      ).forEach((element) => {
        element.disabled = true;
      });

      const message = formulaire.querySelector(
        ".message-achat"
      );

      if (message) {
        message.textContent = t("fiche-ajout-impossible");
      }
    }

    // Masque les sections non pertinentes
    const images = fiche.querySelector(
      ".fiche-images"
    );

    const description = fiche.querySelector(
      ".fiche-description"
    );

    const avis = document.querySelector(".avis");

    if (images) {
      images.hidden = true;
    }

    if (description) {
      description.hidden = true;
    }

    if (avis) {
      avis.hidden = true;
    }

    console.warn(`Produit introuvable : ${id}`);
    return;
  }


/* Récupère le nom traduit du produit */
const cleNom = `produit-nom-${produit.id}`;
const traductionNom = t(cleNom);

const nomAffiche = traductionNom === cleNom
  ? produit.nom
  : traductionNom;

/* Récupère la description traduite du produit */
const cleDescription = `produit-desc-${produit.id}`;
const traductionDescription = t(cleDescription);

const descriptionAffichee =
  traductionDescription === cleDescription
    ? produit.description
    : traductionDescription;


  /* Synchronise l'identifiant du produit */
  fiche.dataset.id = produit.id;

  /* Met à jour le nom du produit */
  const titreProduit = fiche.querySelector(
    ".fiche-infos h1"
  );

  if (titreProduit) {
    titreProduit.textContent = nomAffiche;
  }

  document.title = `${nomAffiche} - Althea Systems`;


/* Met à jour la description dans la bonne langue */
const descriptionProduit = fiche.querySelector(
  ".fiche-description > .description"
);

if (descriptionProduit) {
  descriptionProduit.textContent = descriptionAffichee;
}


  /* Met à jour le prix */
  const zonePrix = fiche.querySelector(".prix-fiche");
  const montant = zonePrix?.querySelector("data");

  if (montant) {

    montant.value = String(produit.prix);
    montant.textContent = formaterPrix(produit.prix);

  } else if (zonePrix) {

    zonePrix.textContent = formaterPrix(produit.prix);
  }

  /* Met à jour le fil d'Ariane */
  const lienAriane = document.querySelector(
    '.ariane a[aria-current="page"]'
  );

  if (lienAriane) {

    lienAriane.textContent = nomAffiche;

    lienAriane.href =
      `produit.html?id=${encodeURIComponent(produit.id)}`;
  }

  /* Récupère le formulaire d'achat */
  const formulaire = fiche.querySelector("form.achat");

  if (!formulaire) {
    return;
  }

  const champ = formulaire.querySelector(
    'input[type="number"]'
  );

  const bouton = formulaire.querySelector(
    'button[type="submit"]'
  );

  const message = formulaire.querySelector(
    ".message-achat"
  );

  if (!champ || !bouton || !message) {
    return;
  }

  /* Vérifie la disponibilité */
  const rupture = produit.stock === 0;

  champ.disabled = rupture;
  bouton.disabled = rupture;

  bouton.textContent = rupture
    ? t("rupture")
    : t("ajouter-panier");

  /* Affiche le stock dans la bonne langue */
  const indicationStock = fiche.querySelector(
    ".stock"
  );

  if (indicationStock) {

    indicationStock.textContent = rupture
      ? t("dispo-rupture")
      : t("dispo-stock");

    indicationStock.classList.toggle(
      "stock-rupture",
      rupture
    );
  }

  /* Gestion de l'achat */
  formulaire.noValidate = true;

  formulaire.addEventListener("submit", (event) => {

    event.preventDefault();

    // Refuse un produit épuisé
    if (produit.stock === 0) {

      message.textContent = t("fiche-rupture");
      return;
    }

    // Lit la quantité sélectionnée
    const quantite = Number(champ.value);

    // Vérifie une quantité entière entre 1 et 10
    if (
      champ.value.trim() === "" ||
      !Number.isInteger(quantite) ||
      quantite < 1 ||
      quantite > 10
    ) {

      message.textContent = t("achat-quantite");
      champ.focus();
      return;
    }

    /* Ajoute les exemplaires au panier */
    for (let i = 0; i < quantite; i++) {
      ajouter(produit.id);
    }

    /* Confirme l'ajout du produit */
    message.textContent = t("achat-ok", {
  quantite,
  nom: nomAffiche
});

    /* Actualise le compteur du panier */
    mettreAJourIcone();
  });
};
