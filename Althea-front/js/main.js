
import {
  produits,
  trouverProduit,
  chargerProduits
} from "./produits.js";

import { trierPar, lireTri } from "./tri.js";
import { afficherCatalogue } from "./catalogue.js";

import {
  ajouter,
  CLE,
  recharger,
  initialiserPanier
} from "./panier.js";

import { mettreAJourIcone } from "./icone-panier.js";
import { initialiserMenu } from "./menu.js";
import { initialiserCarrousel } from "./carrousel.js";
import { initialiserFiche } from "./fiche.js";
import { chargerAvis } from "./avis.js";
import { initialiserRecherche } from "./recherche.js";

import {
  initialiserVuePanier,
  afficherPanier
} from "./vue-panier.js";

import {
  montrerChargement,
  montrerErreurDonnees
} from "./chargement.js";

import {
  initialiserInscription,
  initialiserConnexion
} from "./formulaires.js";

import { initialiserLangue, tn } from "./langue.js";

/* Charge les traductions avant l'affichage du site */
await initialiserLangue();

/* Initialise les composants indépendants du catalogue */
initialiserMenu();
initialiserCarrousel();
initialiserInscription();
initialiserConnexion();

/* Charge les produits avant les autres fonctionnalités */
const zonePrincipale = document.querySelector("main");

const finChargement = zonePrincipale
  ? montrerChargement(zonePrincipale)
  : () => {};

let catalogueCharge = false;

try {

  // Attend les produits depuis data/produits.json
  await chargerProduits();

  // Recharge le panier seulement après les produits
  initialiserPanier();

  catalogueCharge = true;

} catch (erreur) {

  // Conserve le détail technique dans la console
  console.warn(
    "Impossible de charger le catalogue :",
    erreur
  );

  // Informe le visiteur avec un message compréhensible
  if (zonePrincipale) {
    montrerErreurDonnees(erreur, zonePrincipale);
  }

} finally {

  // Supprime toujours l'indicateur de chargement
  finChargement();

}

/* Initialise le site lorsque le catalogue est disponible */
if (catalogueCharge) {


/* Initialise la fiche produit */
initialiserFiche();

/* Charge les avis uniquement pour un produit existant */
const fiche = document.querySelector("article.fiche");

if (fiche) {

  const parametres = new URLSearchParams(
    window.location.search
  );

  const id = parametres.get("id") || fiche.dataset.id;

  if (trouverProduit(id)) {
    chargerAvis();
  }
}


  /* Initialise la recherche */
  initialiserRecherche();

  /* Récupère les éléments de la page Catégorie */
  const liste = document.querySelector("#liste-produits");
  const caseDispo = document.querySelector("#dispo-seulement");
  const nombreProduits = document.querySelector("#nb-produits");
  const choixTri = document.querySelector("#choix-tri");

  if (liste && caseDispo && nombreProduits && choixTri) {

    // Récupère le tri indiqué dans l'adresse
    const parametres = new URLSearchParams(
      window.location.search
    );

    choixTri.value = lireTri(parametres.get("tri"));

    /* Filtre, trie et affiche les produits */
    const rafraichir = () => {

      const produitsFiltres = caseDispo.checked
        ? produits.filter((produit) => produit.stock > 0)
        : produits;

      const produitsTries = trierPar(
        produitsFiltres,
        choixTri.value
      );

      afficherCatalogue(liste, produitsTries);

      const nombre = produitsTries.length;

      nombreProduits.textContent = tn("produits", nombre);
    };

    /* Filtre de disponibilité */
    caseDispo.addEventListener("change", rafraichir);

    /* Mise à jour du tri */
    choixTri.addEventListener("change", () => {

      const adresse = new URL(window.location.href);

      adresse.searchParams.set("tri", choixTri.value);

      history.replaceState(
        null,
        "",
        adresse.pathname + adresse.search + adresse.hash
      );

      rafraichir();
    });

    /* Ajout au panier depuis le catalogue */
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

    // Affiche le catalogue après son chargement
    rafraichir();
  }

  /* Met à jour le compteur du panier */
  mettreAJourIcone();

  /* Initialise la page Panier */
  if (document.querySelector("#lignes-panier")) {
    initialiserVuePanier();
  }

  /* Charge les tests uniquement en développement */
  if (
    import.meta.env.DEV &&
    new URLSearchParams(window.location.search).has("tests")
  ) {
    const { lancerTests } = await import("./tests.js");
    lancerTests();
  }

  /* Synchronise le panier entre plusieurs onglets */
  window.addEventListener("storage", (event) => {

    if (event.key !== CLE) {
      return;
    }

    // Recharge le panier avec les nouvelles données
    recharger();

    // Actualise l'indicateur
    mettreAJourIcone();

    // Actualise la page Panier si elle est ouverte
    if (document.querySelector("#lignes-panier")) {
      afficherPanier();
    }
  });

}
