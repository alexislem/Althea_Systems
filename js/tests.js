import { formaterPrix } from "./outils.js";
import { lirePanier } from "./panier.js";
import { creerCarte } from "./catalogue.js";

export const lancerTestsPanier = () => {
  const chercher = (id) => id === "gants" ? { stock: 3 } : undefined;
  const essais = [
    ["JSON cassé", lirePanier("[", chercher).length === 0],
    ["quantité hors limites", lirePanier('[{"id":"gants","quantite":4}]', chercher).length === 0],
    ["produit inconnu", lirePanier('[{"id":"inconnu","quantite":1}]', chercher).length === 0],
    ["panier valide", lirePanier('[{"id":"gants","quantite":2}]', chercher)[0]?.quantite === 2]
  ];
  if (typeof document !== "undefined") {
    const nom = "Gants nitrile <b>texte de test</b>";
    const carte = creerCarte({ id: "gants", nom, prix: 10, stock: 3 });
    const lien = carte.querySelector("h3 a");
    essais.push(["nom traité comme texte", lien?.textContent === nom && lien.childElementCount === 0]);
  }
  essais.forEach(([nom, ok]) => console.assert(ok, nom));
  const reussis = essais.filter(([, ok]) => ok).length;
  console.log(`Panier et affichage : ${reussis} / ${essais.length}`);
  return { reussis, total: essais.length };
};
import { verifierNom, verifierEmail, verifierMotDePasse, verifierInscription } from "./validation.js";

export const lancerTestsFormulaires = () => {
  const essais = [
    ["apostrophe typographique autorisée", verifierNom("N’Diaye") === null],
    ["nom numérique refusé", verifierNom("12345") !== null],
    ["adresse sans arobase refusée", verifierEmail("nom.exemple.fr") !== null],
    ["sept caractères refusés", verifierMotDePasse("Abcde1!") !== null],
    ["mot de passe incomplet refusé", verifierMotDePasse("abcdefg1") !== null],
    ["cinq règles respectées", verifierMotDePasse("Abcdef1!") === null],
    ["confirmation différente", verifierInscription({ motDePasse: "Abcdef1!", confirmation: "Autre1!!" }).confirmation === "erreur-confirmation"]
  ];
  if (typeof window !== "undefined") {
    essais.push(["seuls le panier et la langue sont stockés",
      Object.keys(localStorage).every((cle) => ["althea-panier", "althea-langue"].includes(cle))]);
  }
  essais.forEach(([nom, ok]) => console.assert(ok, `Échec : ${nom}`));
  const reussis = essais.filter(([, ok]) => ok).length;
  console.log(`Formulaires : ${reussis} / ${essais.length} tests réussis`);
  return { reussis, total: essais.length };
};
import { trierCatalogue, trierPar } from "./tri.js";
import { normaliser, filtrerProduits, lireCriteres, distance, correspondance, chercher, trierResultats } from "./recherche.js";

export const lancerTests = () => {
  const liste = [
    { id: "epuise", prix: 1, stock: 0, prioritaire: false },
    { id: "normal", prix: 20, stock: 2, prioritaire: false },
    { id: "prioritaire", prix: 30, stock: 2, prioritaire: true },
    { id: "prioritaire-epuise", prix: 2, stock: 0, prioritaire: true }
  ];
  const avant = JSON.stringify(liste);
  const tries = trierCatalogue(liste);
  const essais = [
    ["prix 89.9", formaterPrix(89.9, "fr-FR") === "89,90\u00a0€"],
    ["prix 24", formaterPrix(24, "fr-FR") === "24,00\u00a0€"],
    ["épuisés à la fin", tries.slice(-2).every((p) => p.stock === 0)],
    ["prioritaire en tête", tries[0].id === "prioritaire"],
    ["prioritaire épuisé reste à la fin", tries.findIndex((p) => p.id === "prioritaire-epuise") > tries.findIndex((p) => p.id === "normal")],
    ["tableau original intact", JSON.stringify(liste) === avant && tries !== liste],
    ["tri par prix et épuisés à la fin", trierPar(liste, "prix-croissant").map((p) => p.id).join() === "normal,prioritaire,epuise,prioritaire-epuise"],
    ["tri inconnu recommandé", JSON.stringify(trierPar(liste, "<script>")) === JSON.stringify(tries)],
    ["normalisation", normaliser(" StéThoscope ") === "stethoscope"],
    ["filtre prix maximum", filtrerProduits([{ nom: "A", prix: 12, stock: 1 }, { nom: "B", prix: 70, stock: 1 }], { prixMax: 50 }).length === 1]
  ];
  essais.forEach(([nom, ok]) => console.assert(ok, `Échec : ${nom}`));
  const reussis = essais.filter(([, ok]) => ok).length;
  console.log(`Tests : ${reussis} / ${essais.length} réussis`);
  return { reussis, total: essais.length, essais };
};

export const lancerTestsJour4 = () => {
  const criteres = (texte) => lireCriteres(new URLSearchParams(texte));
  const exemples = [
    { id: "milieu", nom: "Un xxoto", prix: 10, stock: 2 },
    { id: "debut", nom: "Otoscope portatif", prix: 10, stock: 2 },
    { id: "exact", nom: "Oto", prix: 10, stock: 2 },
    { id: "absent", nom: "Balance", prix: 10, stock: 2 }
  ];
  const essais = [
    ["catégorie inconnue ignorée", criteres("categorie[]=pirate").categories.length === 0],
    ["prix abc ignoré", criteres("prixMax=abc").prixMax === Infinity],
    ["ordre inconnu", criteres("ordre=pirate").ordre === "asc"],
    ["distance d'une lettre", distance("stetoscope", "stethoscope") === 1],
    ["rang exact sur un mot", correspondance("Otoscope à LED", "otoscope") === 1],
    ["rang début", correspondance("Oxymètre au doigt", "oxy") === 3],
    ["rang contenu", correspondance("Tensiomètre", "iomet") === 4],
    ["rang vide", correspondance("Otoscope", "") === 4],
    ["rang absent", correspondance("Balance", "otoscope") === 0],
    ["ordre complet", chercher(exemples, { titre: "oto" }).map((p) => p.id).join() === "exact,debut,milieu"],
    ["copie de recherche", exemples[0].id === "milieu"],
    ["description filtrée", chercher([{ nom: "A", description: "Écran lumineux", prix: 1, stock: 1 }], { description: "ecran" }).length === 1],
    ["prix et disponibilité", chercher([{ nom: "A", prix: 20, stock: 1 }, { nom: "B", prix: 80, stock: 1 }, { nom: "C", prix: 10, stock: 0 }], { prixMax: 50, dispo: true }).length === 1]
  ];
  const lampes = ["Superlampe", "Lampeur", "Lampes", "Lampe"].map((nom, index) => ({
    id: `lampe-${index}`, nom, prix: index + 1, stock: 1,
    dateAjout: `2026-01-0${index + 1}`
  }));
  const pertinents = chercher(lampes, { titre: "lampe" });
  essais.push(
    ["rang un caractère", correspondance("Lampes", "Lampe") === 2],
    ["quatre rangs dans l'ordre", pertinents.map((p) => p.nom).join() === "Lampe,Lampes,Lampeur,Superlampe"],
    ["pertinence jamais inversée", chercher(lampes, { titre: "lampe", tri: "pertinence", ordre: "desc" }).map((p) => p.nom).join() === "Lampe,Lampes,Lampeur,Superlampe"],
    ["prix décroissants", trierResultats(lampes, { tri: "prix", ordre: "desc" }).map((p) => p.prix).join() === "4,3,2,1"],
    ["prix croissants", trierResultats(lampes, { tri: "prix", ordre: "asc" }).map((p) => p.prix).join() === "1,2,3,4"],
    ["nouveauté décroissante", trierResultats(lampes, { tri: "nouveaute", ordre: "desc" })[0].dateAjout === "2026-01-04"],
    ["nouveauté croissante", trierResultats(lampes, { tri: "nouveaute", ordre: "asc" })[0].dateAjout === "2026-01-01"],
    ["disponibles d'abord", trierResultats([{ stock: 0 }, { stock: 1 }], { tri: "disponibilite", ordre: "asc" })[0].stock === 1],
    ["disponibilité inversée", trierResultats([{ stock: 1 }, { stock: 0 }], { tri: "disponibilite", ordre: "desc" })[0].stock === 0]
  );
  essais.forEach(([nom, ok]) => console.assert(ok, `Échec Jour 4 : ${nom}`));
  const reussis = essais.filter(([, ok]) => ok).length;
  console.log(`Tests Jour 4 : ${reussis} / ${essais.length} réussis`);
  return { reussis, total: essais.length, essais };
};
