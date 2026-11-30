import { t } from "./langue.js";
import { trouverProduit } from "./produits.js";
import { ajouter, panier } from "./panier.js";
import { formaterPrix } from "./outils.js";
import { mettreAJourIcone } from "./icone-panier.js";

export const initialiserFiche = () => {
  const fiche = document.querySelector(".fiche");
  if (!fiche) return null;
  const parametres = new URLSearchParams(location.search);
  const id = parametres.get("id") ?? parametres.get("ref") ?? fiche.dataset.id;
  const produit = trouverProduit(id);
  const formulaire = fiche.querySelector(".achat");
  const champ = formulaire?.querySelector("input[name='quantite']");
  const bouton = formulaire?.querySelector("button[type='submit']");
  const message = formulaire?.querySelector(".message-achat");
  if (!formulaire || !champ || !bouton || !message) return null;
  formulaire.noValidate = true;
  if (!produit) {
    fiche.querySelector("h1").textContent = t("produit-introuvable");
    fiche.querySelector(".prix-fiche").textContent = "";
    fiche.querySelector(".fiche-infos .stock").textContent = t("produit-introuvable-detail");
    champ.disabled = true;
    bouton.disabled = true;
    fiche.querySelector(".fiche-images").hidden = true;
    fiche.querySelector(".fiche-description").hidden = true;
    const sectionAvis = document.querySelector(".avis");
    const etatAvis = document.querySelector("#etat-avis");
    if (etatAvis) etatAvis.textContent = t("avis-aucun");
    document.querySelector("#liste-avis")?.replaceChildren();
    if (sectionAvis) sectionAvis.hidden = true;
    return null;
  }
  fiche.dataset.id = produit.id;
  fiche.querySelector("h1").textContent = produit.nom;
  document.title = `${produit.nom} · Althea Systems`;
  const nomAriane = document.querySelector(".ariane [aria-current]");
  if (nomAriane) nomAriane.textContent = produit.nom;
  fiche.querySelector(".prix-fiche").textContent = `${formaterPrix(produit.prix)} TTC`;
  const stock = fiche.querySelector(".fiche-infos .stock");
  stock.textContent = produit.stock === 0 ? t("rupture") : t("en-stock");
  stock.classList.toggle("stock-rupture", produit.stock === 0);
  champ.disabled = produit.stock === 0;
  bouton.disabled = produit.stock === 0;
  champ.max = "10";
  bouton.textContent = produit.stock === 0 ? t("rupture") : t("ajouter-panier");

  {
    const galerie = fiche.querySelector(".galerie");
    const li = document.createElement("li");
    const image = document.createElement("img");
    if (produit.image) image.src = `${import.meta.env ? "" : "public/"}img/${produit.image}`;
    image.alt = produit.nom;
    image.width = 800;
    image.height = 600;
    if (produit.image) li.append(image);
    galerie.replaceChildren(li);
    const description = fiche.querySelector(".fiche-description");
    const titre = document.createElement("h2");
    titre.textContent = t("description-produit");
    const texte = document.createElement("p");
    texte.textContent = produit.description;
    const details = document.createElement("p");
    details.textContent = Array.isArray(produit.caracteristiques)
      ? produit.caracteristiques.join(" · ") : produit.caracteristiques;
    description.replaceChildren(titre, texte, details);
  }

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault();
    const quantite = Number(champ.value);
    if (produit.stock === 0) {
      message.textContent = t("rupture");
      return;
    }
    if (!Number.isInteger(quantite) || quantite < 1 || quantite > 10) {
      message.textContent = t("achat-quantite");
      champ.setAttribute("aria-invalid", "true");
      champ.focus();
      return;
    }
    const deja = panier.find((ligne) => ligne.id === produit.id)?.quantite ?? 0;
    if (deja + quantite > Math.min(99, produit.stock)) {
      message.textContent = t("panier-maximum");
      champ.setAttribute("aria-invalid", "true");
      champ.focus();
      return;
    }
    champ.removeAttribute("aria-invalid");
    for (let i = 0; i < quantite; i += 1) ajouter(produit.id);
    message.textContent = t("achat-ok", { quantite, nom: produit.nom });
    mettreAJourIcone();
  });
  return produit.id;
};
