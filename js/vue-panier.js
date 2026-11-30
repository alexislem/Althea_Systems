import { t } from "./langue.js";
import { panier, calculerTotal, changerQuantite, supprimer, stockageDisponible } from "./panier.js";
import { trouverProduit } from "./produits.js";
import { formaterPrix } from "./outils.js";
import { mettreAJourIcone } from "./icone-panier.js";

export const afficherPanier = () => {
  const liste = document.querySelector("#lignes-panier");
  if (!liste) return;
  liste.replaceChildren();
  panier.forEach(({ id, quantite }) => {
    const produit = trouverProduit(id);
    if (!produit) return;
    const li = document.createElement("li");
    li.dataset.id = id;
    li.className = "ligne-panier";
    const nom = document.createElement("a");
    nom.href = `produit.html?id=${encodeURIComponent(id)}`;
    nom.textContent = produit.nom;
    const groupe = document.createElement("div");
    const label = document.createElement("label");
    label.htmlFor = `quantite-${id}`;
    label.textContent = `${t("quantite")}— ${produit.nom}`;
    const champ = document.createElement("input");
    champ.id = `quantite-${id}`;
    champ.type = "number";
    champ.name = "quantite";
    champ.min = "0";
    champ.max = String(Math.min(99, produit.stock));
    champ.step = "1";
    champ.value = String(quantite);
    groupe.append(label, champ);
    const total = document.createElement("p");
    total.className = "sous-total";
    total.textContent = t("sous-total", { prix: formaterPrix(Math.round(produit.prix * 100) * quantite / 100) });
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.dataset.supprimer = id;
    bouton.textContent = t("supprimer");
    bouton.setAttribute("aria-label", t("supprimer-nom", { nom: produit.nom }));
    li.append(nom, groupe, total, bouton);
    liste.append(li);
  });
  document.querySelector("#total").textContent = formaterPrix(calculerTotal());
  document.querySelector("#panier-vide").hidden = panier.length !== 0;
  const stockage = document.querySelector("#message-stockage");
  if (stockage) stockage.textContent = stockageDisponible ? "" : t("panier-stockage");
  mettreAJourIcone();
};

export const initialiserPanier = () => {
  const liste = document.querySelector("#lignes-panier");
  if (!liste) return;
  const titre = document.querySelector("#titre-panier");
  const message = document.querySelector("#message-panier");
  liste.addEventListener("change", (event) => {
    if (!(event.target instanceof HTMLInputElement) || event.target.name !== "quantite") return;
    const id = event.target.closest("li[data-id]")?.dataset.id;
    const texte = event.target.value.trim();
    const quantite = texte === "" ? NaN : Number(texte);
    const ok = changerQuantite(id, quantite);
    afficherPanier();
    message.textContent = ok ? t("panier-quantite-ok") : t("panier-quantite-erreur");
    const nouveau = document.getElementById(`quantite-${id}`);
    if (nouveau) nouveau.focus();
    else titre.focus();
  });
  liste.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const bouton = event.target.closest("button[data-supprimer]");
    if (!bouton || !liste.contains(bouton)) return;
    supprimer(bouton.dataset.supprimer);
    afficherPanier();
    message.textContent = t("panier-supprime");
    titre.focus();
  });
  afficherPanier();
};
