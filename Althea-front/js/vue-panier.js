
import {
  panier,
  calculerTotal,
  changerQuantite,
  supprimer
} from "./panier.js";

import { trouverProduit } from "./produits.js";
import { formaterPrix } from "./outils.js";
import { mettreAJourIcone } from "./icone-panier.js";
import { t } from "./langue.js";

/* Affiche le contenu actuel du panier */
export const afficherPanier = () => {

  const liste = document.querySelector("#lignes-panier");
  const messageVide = document.querySelector("#panier-vide");
  const total = document.querySelector("#total");

  if (!liste || !messageVide || !total) {
    return;
  }

  // Supprime les anciennes lignes avant l'affichage
  liste.replaceChildren();

  /* Affiche chaque article sauvegardé */
  panier.forEach((ligne) => {

    const produit = trouverProduit(ligne.id);

    if (!produit) {
      return;
    }

    /* Récupère le nom du produit traduit */
    const cleNom = `produit-nom-${produit.id}`;
    const traductionNom = t(cleNom);

    const nomAffiche = traductionNom === cleNom
      ? produit.nom
      : traductionNom;

    /* Crée la ligne du panier */
    const li = document.createElement("li");
    li.dataset.id = ligne.id;

    const article = document.createElement("article");
    article.className = "ligne-panier";

    // Nom du produit
    const nom = document.createElement("h2");
    nom.textContent = nomAffiche;

    /* Champ de quantité */
    const zoneQuantite = document.createElement("div");
    zoneQuantite.className = "champ-quantite";

    const label = document.createElement("label");
    label.htmlFor = `quantite-${produit.id}`;

    label.textContent = t("panier-quantite-pour", {
      nom: nomAffiche
    });

    const champ = document.createElement("input");
    champ.type = "number";
    champ.id = `quantite-${produit.id}`;
    champ.name = "quantite";
    champ.min = "1";
    champ.max = "99";
    champ.step = "1";
    champ.value = String(ligne.quantite);

    zoneQuantite.append(label, champ);

    /* Sous-total du produit */
    const sousTotal = document.createElement("p");
    sousTotal.className = "sous-total";

    const montant = produit.prix * ligne.quantite;

    sousTotal.textContent = t("sous-total", {
      montant: formaterPrix(montant)
    });

    /* Bouton de suppression */
    const boutonSupprimer = document.createElement("button");
    boutonSupprimer.type = "button";
    boutonSupprimer.className = "btn supprimer";

    boutonSupprimer.textContent = t("supprimer");

    boutonSupprimer.setAttribute(
      "aria-label",
      t("supprimer-nom", {
        nom: nomAffiche
      })
    );

    article.append(
      nom,
      zoneQuantite,
      sousTotal,
      boutonSupprimer
    );

    li.append(article);
    liste.append(li);
  });

  /* Message du panier vide */
  messageVide.textContent = t("panier-vide");
  messageVide.hidden = panier.length > 0;

  /* Montant total du panier */
  total.textContent = formaterPrix(calculerTotal());

  /* Actualise le compteur dans l'en-tête */
  mettreAJourIcone();
};

/* Initialise les interactions du panier */
export const initialiserVuePanier = () => {

  const liste = document.querySelector("#lignes-panier");

  if (!liste) {
    return;
  }

  /* Modification de la quantité */
  liste.addEventListener("change", (event) => {

    const champ = event.target;

    if (!champ.matches('input[name="quantite"]')) {
      return;
    }

    const li = champ.closest("li[data-id]");

    if (!li) {
      return;
    }

    const quantite = Number(champ.value);

    // Refuse une quantité incorrecte
    if (
      champ.value.trim() === "" ||
      !Number.isInteger(quantite) ||
      quantite < 0 ||
      quantite > 99
    ) {
      afficherPanier();
      return;
    }

    // Modifie la quantité dans le panier sauvegardé
    changerQuantite(li.dataset.id, quantite);

    // Actualise les lignes et le total
    afficherPanier();
  });

  /* Suppression d'un produit */
  liste.addEventListener("click", (event) => {

    const bouton = event.target.closest(
      "button.supprimer"
    );

    if (!bouton) {
      return;
    }

    const li = bouton.closest("li[data-id]");

    if (!li) {
      return;
    }

    supprimer(li.dataset.id);

    // Actualise les articles du panier
    afficherPanier();

    // Replace le focus sur le titre du panier
    const titrePanier = document.querySelector(
      "#titre-panier"
    );

    if (titrePanier) {
      titrePanier.focus();
    }
  });

  /* Affichage initial */
  afficherPanier();
};
