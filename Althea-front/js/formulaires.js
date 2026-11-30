import {
  verifierInscription,
  verifierConnexion,
  reglesManquantes,
  REGLES_MDP
} from "./validation.js";

import { MESSAGES } from "./messages.js";

/* Champs du formulaire d'inscription */
const CHAMPS_INSCRIPTION = [
  "prenom",
  "nom",
  "email",
  "motDePasse",
  "confirmationMotDePasse",
  "acceptationCgu"
];

/* Lit les informations du formulaire */
export const lire = (formulaire) => {

  const champ = (nom) =>
    formulaire.elements.namedItem(nom);

  return {
    prenom: champ("prenom")?.value ?? "",
    nom: champ("nom")?.value ?? "",
    email: champ("email")?.value ?? "",
    motDePasse: champ("motDePasse")?.value ?? "",

    confirmationMotDePasse:
      champ("confirmationMotDePasse")?.value ?? "",

    acceptationCgu:
      champ("acceptationCgu")?.checked ?? false
  };
};

/* Transforme un code d'erreur en message compréhensible */
const texteErreur = (code, valeur = "") => {

  if (code === "erreur-mdp") {

    const manquantes = reglesManquantes(valeur);

    const descriptions = manquantes.map(
      (cle) => MESSAGES[cle]
    );

    return MESSAGES["erreur-mdp"].replace(
      "{manque}",
      descriptions.join(", ")
    );
  }

  return MESSAGES[code] || MESSAGES["erreur-requis"];
};

/* Marque ou réinitialise un champ */
export const marquer = (champ, codeErreur) => {

  if (!champ) {
    return;
  }

  // Retrouve le message grâce à aria-describedby
  const identifiants = (
    champ.getAttribute("aria-describedby") || ""
  ).split(/\s+/);

  const idErreur = identifiants.find(
    (id) => id.startsWith("erreur-")
  );

  const message = idErreur
    ? document.getElementById(idErreur)
    : null;

  if (!message) {
    return;
  }

  // Champ correct : retire l'indication d'erreur
  if (!codeErreur) {
    champ.removeAttribute("aria-invalid");
    message.textContent = "";
    return;
  }

  // Champ incorrect : affiche le message
  champ.setAttribute("aria-invalid", "true");

  message.textContent = texteErreur(
    codeErreur,
    champ.value
  );
};

/* Crée un résumé avec un lien vers chaque champ incorrect */
export const resumer = (formulaire, erreurs) => {

  const resume = formulaire.querySelector(
    ".resume-erreurs"
  );

  if (!resume) {
    return;
  }

  // Vide l'ancien résumé
  resume.replaceChildren();

  const entrees = Object.entries(erreurs);

  if (entrees.length === 0) {
    resume.hidden = true;
    return;
  }

  const nombre = entrees.length;

  const cleResume = nombre === 1
    ? "resume.one"
    : "resume.other";

  const introduction = document.createElement("p");

  introduction.textContent = MESSAGES[cleResume].replace(
    "{n}",
    String(nombre)
  );

  const liste = document.createElement("ul");

  entrees.forEach(([nom, codeErreur]) => {

    const champ = formulaire.elements.namedItem(nom);

    if (!champ || !champ.id) {
      return;
    }

    // Récupère le label du champ
    const label = formulaire.querySelector(
      `label[for="${champ.id}"]`
    );

    const libelle = label
      ? label.textContent
          .replace(/\s+/g, " ")
          .replace(/\s*\(obligatoire\)/i, "")
          .trim()
      : nom;

    const element = document.createElement("li");
    const lien = document.createElement("a");

    lien.href = `#${champ.id}`;

    lien.textContent =
      `${libelle} : ${texteErreur(codeErreur, champ.value)}`;

    // Place le focus directement sur le champ concerné
    lien.addEventListener("click", (event) => {
      event.preventDefault();
      champ.focus();
    });

    element.append(lien);
    liste.append(element);
  });

  resume.append(introduction, liste);

  // Rend le résumé visible et lui donne le focus
  resume.hidden = false;
  resume.focus();
};


/* Suit les cinq règles du mot de passe pendant la saisie */
export const suivreRegles = (champ) => {

  if (!champ) {
    return;
  }

  // Récupère la liste des règles
  const liste = document.querySelector("#regles-mdp");

  if (!liste) {
    return;
  }

  // Vérifie chaque règle du mot de passe
  REGLES_MDP.forEach((regle) => {

    const element = liste.querySelector(
      `[data-regle="${regle.cle}"]`
    );

    if (!element) {
      return;
    }

    // Vérifie si la règle est respectée
    const respectee = regle.test(champ.value);

    // Ajoute ou retire la classe ok
    element.classList.toggle("ok", respectee);

    // Actualise le texte pour les lecteurs d'écran
    const texteAccessible = element.querySelector(
      ".visually-hidden"
    );

    if (texteAccessible) {
      texteAccessible.textContent = respectee
        ? "fait"
        : "manquant";
    }

  });
};

/* Initialise la validation du formulaire d'inscription */
export const initialiserInscription = () => {

  const formulaire = document.querySelector(
    'form.formulaire[action="inscription.html"]'
  );

  if (!formulaire) {
    return;
  }

  // Désactive les bulles de validation natives
  formulaire.noValidate = true;


/* Récupère le champ du mot de passe */
const champMotDePasse = formulaire.elements.namedItem(
  "motDePasse"
);

if (champMotDePasse) {

  // Vérifie les règles après chaque modification
  champMotDePasse.addEventListener("input", () => {
    suivreRegles(champMotDePasse);
  });

  // Initialise l'affichage des règles au chargement
  suivreRegles(champMotDePasse);
}


  const etat = formulaire.querySelector(
    "#etat-inscription"
  );

  // Réinitialise les anciens messages
  CHAMPS_INSCRIPTION.forEach((nom) => {
    const champ = formulaire.elements.namedItem(nom);
    marquer(champ, null);
  });

  /* Vérifie les données lors de l'envoi */
  formulaire.addEventListener("submit", (event) => {

    event.preventDefault();

    // Efface le message de confirmation précédent
    if (etat) {
      etat.hidden = true;
      etat.textContent = "";
    }

    // Lit les valeurs saisies
    const donnees = lire(formulaire);

    // Applique les règles de l'étape 8
    const erreurs = verifierInscription(donnees);

    // Affiche les erreurs à côté des champs concernés
    CHAMPS_INSCRIPTION.forEach((nom) => {

      const champ = formulaire.elements.namedItem(nom);

      marquer(champ, erreurs[nom] || null);
    });

    // Affiche le résumé et gère le focus
    resumer(formulaire, erreurs);

    // Si tout est valide, affiche un message de confirmation
    if (
      Object.keys(erreurs).length === 0 &&
      etat
    ) {
      etat.textContent = MESSAGES["inscription-ok"];
      etat.hidden = false;
    }
  });
};


/* Simule une réponse du serveur après 600 ms */
export const simulerServeur = async () => {

  await new Promise((resolve) => {
    setTimeout(resolve, 600);
  });

  // Aucun serveur d'authentification réel n'est connecté
  return { ok: false };
};

/* Initialise la validation du formulaire de connexion */
export const initialiserConnexion = () => {

  const formulaire = document.querySelector(
    'form.formulaire[action="connexion.html"]'
  );

  // Ne fait rien si nous ne sommes pas sur la page Connexion
  if (!formulaire) {
    return;
  }

  // Utilise nos messages de validation
  formulaire.noValidate = true;

  const champEmail = formulaire.elements.namedItem(
    "email"
  );

  const champMdp = formulaire.elements.namedItem(
    "motDePasse"
  );

  const bouton = formulaire.querySelector(
    'button[type="submit"]'
  );

  if (!champEmail || !champMdp || !bouton) {
    return;
  }

  // Récupère le lien de récupération du mot de passe
  const lienOubli = formulaire.querySelector(
    'a[href="#aide-mot-de-passe"]'
  );

  // Message d'échec de connexion accessible
  const message = document.createElement("p");
  message.id = "message-connexion";
  message.className = "message-connexion";
  message.setAttribute("role", "alert");
  message.setAttribute("tabindex", "-1");
  message.hidden = true;

  // Le lien de récupération vient après le message
  if (lienOubli) {
    lienOubli.before(message);
  } else {
    bouton.before(message);
  }

  let enCours = false;

  /* Vérifie les informations lors de l'envoi */
  formulaire.addEventListener("submit", async (event) => {

    event.preventDefault();

    // Empêche les doubles soumissions
    if (enCours) {
      return;
    }

    message.hidden = true;
    message.textContent = "";

    // Lit les informations saisies
    const donnees = lire(formulaire);

    // Vérifie les champs avec les règles existantes
    const erreurs = verifierConnexion(donnees);

    // Affiche ou retire les erreurs des champs
    marquer(champEmail, erreurs.email || null);
    marquer(champMdp, erreurs.motDePasse || null);

    // Affiche le résumé si des champs sont incorrects
    resumer(formulaire, erreurs);

    if (Object.keys(erreurs).length > 0) {
      return;
    }

    // Bloque l'envoi pendant la simulation
    enCours = true;
    bouton.disabled = true;
    formulaire.setAttribute("aria-busy", "true");

    try {

      const reponse = await simulerServeur();

      if (!reponse.ok) {

        // Ne précise pas quel identifiant est incorrect
        message.textContent =
          MESSAGES["connexion-refusee"];

        message.hidden = false;

        // Efface le mot de passe après l'échec
        champMdp.value = "";

        // Retire une éventuelle ancienne erreur
        marquer(champMdp, null);

        // Place le focus sur le message
        message.focus();
      }

    } catch (erreur) {

      // Même message générique en cas d'échec
      message.textContent =
        MESSAGES["connexion-refusee"];

      message.hidden = false;
      champMdp.value = "";
      message.focus();

    } finally {

      // Réactive le formulaire
      bouton.disabled = false;
      formulaire.removeAttribute("aria-busy");
      enCours = false;
    }
  });
};

