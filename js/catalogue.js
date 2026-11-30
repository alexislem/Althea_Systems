import { formaterPrix } from "./outils.js";
import { t } from "./langue.js";

export const creerCarte = (produit) => {
  const { id, nom, prix, stock, image: fichierImage } = produit;
  const li = document.createElement("li");
  const article = document.createElement("article");
  article.className = "produit";

  const image = document.createElement("img");
  if (fichierImage) image.src = `${import.meta.env ? "" : "public/"}img/${fichierImage}`;
  image.alt = nom;
  image.width = 800;
  image.height = 600;
  image.loading = "lazy";

  const titre = document.createElement("h3");
  const lien = document.createElement("a");
  lien.href = `produit.html?id=${encodeURIComponent(id)}`;
  lien.textContent = nom;
  titre.append(lien);

  const prixP = document.createElement("p");
  prixP.className = "prix";
  prixP.textContent = formaterPrix(prix);

  const stockP = document.createElement("p");
  stockP.className = "stock";
  stockP.textContent = t(stock === 0 ? "rupture" : stock < 5 ? "stock-faible" : "en-stock");
  stockP.classList.toggle("stock-rupture", stock === 0);

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.dataset.id = id;
  bouton.disabled = stock === 0;
  bouton.textContent = t(stock === 0 ? "indisponible" : "ajouter-panier");
  bouton.setAttribute("aria-label", `${bouton.textContent} : ${nom}`);

  if (fichierImage) article.append(image);
  article.append(titre, prixP, stockP, bouton);
  li.append(article);
  return li;
};

export const afficherCatalogue = (liste, produits) => {
  liste.replaceChildren();
  produits.forEach((produit) => liste.append(creerCarte(produit)));
};
