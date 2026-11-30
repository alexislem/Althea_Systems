import { produits } from "./produits.js";
import { trierCatalogue } from "./tri.js";
import { afficherCatalogue } from "./catalogue.js";
import { attendre } from "./outils.js";
import { actualiserLiensLangues, t, tn } from "./langue.js";

export const normaliser = (texte) => String(texte).normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export const lireNombre = (texte, parDefaut) => {
  if (typeof texte !== "string" || texte.trim() === "") return parDefaut;
  const nombre = Number(texte);
  return Number.isFinite(nombre) && nombre >= 0 ? nombre : parDefaut;
};

const CATEGORIES = ["diagnostic", "consommables", "soins", "hygiene", "mobilier"];
const TRIS = ["pertinence", "prix", "nouveaute", "disponibilite"];

export const lireCriteres = (params) => ({
  titre: params.get("q") ?? params.get("titre") ?? "",
  description: params.get("description") ?? "",
  caracteristique: params.get("caracteristique") ?? "",
  prixMin: lireNombre(params.get("prixMin"), 0),
  prixMax: lireNombre(params.get("prixMax"), Infinity),
  categories: params.getAll("categorie[]").filter((c) => CATEGORIES.includes(c)),
  dispo: ["1", "oui", "true", "on"].includes(params.get("disponible")),
  tri: TRIS.includes(params.get("tri")) ? params.get("tri") : "pertinence",
  ordre: params.get("ordre") === "desc" ? "desc" : "asc"
});

export const correspondance = (texte, recherche) => {
  const demande = normaliser(recherche);
  if (demande === "") return 4;
  const contenu = normaliser(texte ?? "");
  const morceaux = [contenu, ...contenu.split(/[^\p{L}\p{N}-]+/u).filter(Boolean)];
  if (morceaux.some((mot) => mot === demande)) return 1;
  if (morceaux.some((mot) => distance(mot, demande) === 1)) return 2;
  if (morceaux.some((mot) => mot.startsWith(demande))) return 3;
  if (contenu.includes(demande)) return 4;
  return 0;
};

export const distance = (a, b) => {
  const gauche = Array.from(normaliser(a));
  const droite = Array.from(normaliser(b));
  let precedente = Array.from({ length: droite.length + 1 }, (_, i) => i);
  gauche.forEach((lettre, i) => {
    const courante = [i + 1];
    droite.forEach((autre, j) => {
      courante[j + 1] = Math.min(courante[j] + 1, precedente[j + 1] + 1,
        precedente[j] + (lettre === autre ? 0 : 1));
    });
    precedente = courante;
  });
  return precedente[droite.length];
};

export const chercher = (liste, criteres = {}) => {
  const { titre = "", description = "", caracteristique = "", prixMin = 0,
    prixMax = Infinity, categories = [], dispo = false } = criteres;
  const base = trierCatalogue(liste);
  const resultats = base.map((p) => ({ produit: p,
    nom: correspondance(p.nom, titre),
    description: correspondance(p.description, description)
  })).filter(({ produit: p, nom, description: rangDescription }) =>
    nom > 0 && rangDescription > 0
    && p.prix >= prixMin && p.prix <= prixMax
    && (!dispo || p.stock > 0)
    && (categories.length === 0 || categories.includes(p.categorie))
    && normaliser(Array.isArray(p.caracteristiques)
      ? p.caracteristiques.join(" ") : p.caracteristiques ?? "")
      .includes(normaliser(caracteristique))
  ).sort((a, b) => a.nom - b.nom || a.description - b.description)
    .map(({ produit }) => produit);
  return trierResultats(resultats, criteres);
};

export const filtrerProduits = (liste, criteres = {}) => chercher(liste, {
  ...criteres, titre: criteres.titre ?? criteres.mot ?? ""
});

export const trierResultats = (liste, { tri = "pertinence", ordre = "asc" } = {}) => {
  const sens = ordre === "desc" ? -1 : 1;
  if (tri === "pertinence") return [...liste];
  return [...liste].sort((a, b) => {
    if (tri === "disponibilite") return sens * (Number(b.stock > 0) - Number(a.stock > 0));
    if (tri === "prix") return sens * (a.prix - b.prix);
    if (tri === "nouveaute") {
      return sens * ((Date.parse(a.dateAjout) || 0) - (Date.parse(b.dateAjout) || 0));
    }
    return 0;
  });
};

export const afficherResultats = (criteres) => {
  const liste = document.querySelector("#resultats-produits");
  if (!liste) return null;
  const debut = performance.now();
  const trouves = chercher(produits, criteres);
  afficherCatalogue(liste, trouves);
  const titre = document.querySelector("#titre-resultats");
  const nombre = tn("produits", trouves.length);
  titre.textContent = normaliser(criteres.titre) === ""
    ? t("tous-produits", { nombre })
    : t("resultats-pour", { mot: criteres.titre, nombre });
  document.querySelector("#aucun-resultat").hidden = trouves.length !== 0;
  const duree = performance.now() - debut;
  liste.dataset.dureeRechercheMs = duree.toFixed(2);
  if (duree > 100) console.warn(`Recherche et affichage : ${duree.toFixed(2)} ms (limite : 100 ms).`);
  return { trouves, duree };
};

export const initialiserRecherche = () => {
  if (!document.querySelector("#resultats-produits")) return;
  const params = new URLSearchParams(location.search);
  const criteres = lireCriteres(params);
  document.querySelectorAll(".resultats .pagination").forEach((p) => p.hidden = true);
  const entete = document.querySelector(".recherche input[name='q']");
  if (entete) entete.value = criteres.titre;
  const formulaire = document.querySelector(".facettes");
  if (!formulaire) {
    afficherResultats(criteres);
    return;
  }
  const renseigner = (nom, valeur) => {
    const champ = formulaire.elements.namedItem(nom);
    if (champ) champ.value = valeur;
  };
  renseigner("q", criteres.titre);
  renseigner("description", criteres.description);
  renseigner("caracteristique", criteres.caracteristique);
  renseigner("prixMin", params.has("prixMin") ? String(criteres.prixMin) : "");
  renseigner("prixMax", Number.isFinite(criteres.prixMax) ? String(criteres.prixMax) : "");
  renseigner("tri", criteres.tri);
  renseigner("ordre", criteres.ordre);
  formulaire.elements.namedItem("disponible").checked = criteres.dispo;
  formulaire.querySelectorAll("[name='categorie[]']").forEach((c) => {
    c.checked = criteres.categories.includes(c.value);
  });
  const mettreAJour = () => {
    const valeurs = new URLSearchParams(new FormData(formulaire));
    const nouveauxCriteres = lireCriteres(valeurs);
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) valeurs.set("lang", url.searchParams.get("lang"));
    url.search = valeurs.toString();
    history.replaceState(null, "", url);
    actualiserLiensLangues();
    if (entete) entete.value = nouveauxCriteres.titre;
    const ordre = formulaire.elements.namedItem("ordre");
    ordre.disabled = nouveauxCriteres.tri === "pertinence";
    afficherResultats(nouveauxCriteres);
  };
  const apresLaFrappe = attendre(mettreAJour, 200);
  formulaire.addEventListener("input", (event) => {
    if (event.target.matches("input:not([type='checkbox'])")) apresLaFrappe();
  });
  formulaire.addEventListener("change", (event) => {
    if (event.target.matches("select, input[type='checkbox']")) {
      apresLaFrappe.annuler();
      mettreAJour();
    }
  });
  formulaire.addEventListener("submit", (event) => {
    event.preventDefault();
    apresLaFrappe.annuler();
    mettreAJour();
  });
  formulaire.elements.namedItem("ordre").disabled = criteres.tri === "pertinence";
  afficherResultats(criteres);
};
