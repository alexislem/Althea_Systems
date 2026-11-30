import { MESSAGES } from "./messages.js";

export const montrerChargement = (zone = document.querySelector("main")) => {
  if (!zone) return () => {};
  const etat = document.createElement("p");
  etat.className = "etat-chargement";
  etat.setAttribute("role", "status");
  etat.textContent = MESSAGES.chargement;
  const ancienEtat = zone.getAttribute("aria-busy");
  zone.setAttribute("aria-busy", "true");
  zone.before(etat);
  return () => {
    etat.remove();
    if (ancienEtat === null) zone.removeAttribute("aria-busy");
    else zone.setAttribute("aria-busy", ancienEtat);
  };
};

export const montrerErreurDonnees = (erreur, zone = document.querySelector("main")) => {
  if (!zone) return;
  const alerte = document.createElement("div");
  alerte.className = "alerte-site";
  alerte.setAttribute("role", "alert");
  const texte = document.createElement("p");
  const type = erreur?.type;
  texte.textContent = ["reseau", "absent", "serveur", "format"].includes(type)
    ? MESSAGES[type] : MESSAGES.serveur;
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = MESSAGES.reessayer;
  bouton.addEventListener("click", () => location.reload());
  alerte.append(texte, bouton);
  zone.querySelector(".alerte-site")?.remove();
  zone.prepend(alerte);
};
