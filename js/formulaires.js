import { t, tn } from "./langue.js";
import { reglesManquantes, verifierConnexion, verifierInscription } from "./validation.js";

const pause = (duree) => new Promise((resoudre) => setTimeout(resoudre, duree));

const lireDonnees = (formulaire) => {
  const donnees = Object.fromEntries(new FormData(formulaire));
  donnees.cgu = formulaire.elements.cgu?.checked === true;
  return donnees;
};

const texteErreur = (cle, donnees) => {
  if (cle === "erreur-mdp") {
    const manque = reglesManquantes(donnees.motDePasse).map((regle) => t(`regle-${regle}`)).join(", ");
    return t(cle, { manque });
  }
  return t(cle);
};

const afficherErreurs = (formulaire, erreurs, donnees) => {
  Object.keys(formulaire.elements).forEach((nom) => {
    const champ = formulaire.elements[nom];
    if (!(champ instanceof HTMLElement) || !champ.name) return;
    const cle = erreurs[champ.name];
    const message = formulaire.querySelector(`#erreur-${champ.name}`);
    if (cle) {
      champ.setAttribute("aria-invalid", "true");
      if (message) message.textContent = texteErreur(cle, donnees);
    } else {
      champ.removeAttribute("aria-invalid");
    }
  });
};

const afficherResume = (formulaire, erreurs) => {
  const resume = formulaire.parentElement?.querySelector(".resume-erreurs");
  const noms = Object.keys(erreurs);
  if (!resume) return;
  resume.replaceChildren();
  if (noms.length === 0) {
    resume.hidden = true;
    return;
  }
  const titre = document.createElement("p");
  titre.textContent = tn("resume", noms.length);
  const liste = document.createElement("ul");
  noms.forEach((nom) => {
    const champ = formulaire.elements[nom];
    if (!(champ instanceof HTMLElement)) return;
    const lien = document.createElement("a");
    lien.href = `#${champ.id}`;
    lien.textContent = formulaire.querySelector(`label[for="${champ.id}"]`)?.textContent?.trim() ?? nom;
    lien.addEventListener("click", () => champ.focus());
    const item = document.createElement("li");
    item.append(lien);
    liste.append(item);
  });
  resume.append(titre, liste);
  resume.hidden = false;
  resume.focus();
};

const mettreAJourRegles = (champ) => {
  const manquantes = new Set(reglesManquantes(champ.value));
  champ.form?.querySelectorAll("[data-regle]").forEach((item) => {
    const estOk = !manquantes.has(item.dataset.regle);
    item.classList.toggle("regle-ok", estOk);
    item.classList.toggle("regle-manque", !estOk);
    const symbole = document.createElement("span");
    symbole.setAttribute("aria-hidden", "true");
    symbole.textContent = estOk ? "✓ " : "✗ ";
    const statut = document.createElement("span");
    statut.className = "visually-hidden";
    statut.textContent = t(estOk ? "regle-ok" : "regle-manque");
    item.replaceChildren(symbole, t(`regle-${item.dataset.regle}`), statut);
  });
};

export const initialiserInscription = () => {
  const formulaire = document.querySelector("#form-inscription");
  if (!formulaire) return;
  formulaire.noValidate = true;
  const motDePasse = formulaire.elements.motDePasse;
  const statut = formulaire.querySelector(".message-formulaire");
  if (motDePasse instanceof HTMLInputElement) {
    mettreAJourRegles(motDePasse);
    motDePasse.addEventListener("input", () => mettreAJourRegles(motDePasse));
  }
  formulaire.addEventListener("submit", (event) => {
    event.preventDefault();
    if (statut) statut.textContent = "";
    const donnees = lireDonnees(formulaire);
    const erreurs = verifierInscription(donnees);
    afficherErreurs(formulaire, erreurs, donnees);
    afficherResume(formulaire, erreurs);
    if (Object.keys(erreurs).length !== 0) return;
    if (statut) statut.textContent = t("inscription-ok");
  });
};

export const initialiserConnexion = () => {
  const formulaire = document.querySelector("#form-connexion");
  if (!formulaire) return;
  formulaire.noValidate = true;
  const bouton = formulaire.querySelector("button[type='submit']");
  const statut = formulaire.querySelector(".message-formulaire");
  formulaire.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (statut) statut.textContent = "";
    const donnees = lireDonnees(formulaire);
    const erreurs = verifierConnexion(donnees);
    afficherErreurs(formulaire, erreurs, donnees);
    afficherResume(formulaire, erreurs);
    if (Object.keys(erreurs).length !== 0) return;
    if (bouton) bouton.disabled = true;
    if (statut) statut.textContent = t("connexion-en-cours");
    await pause(600);
    if (bouton) {
      bouton.disabled = false;
      bouton.textContent = t("connexion-bouton");
    }
    formulaire.elements.motDePasse.value = "";
    if (statut) statut.textContent = t("connexion-echec");
  });
};
