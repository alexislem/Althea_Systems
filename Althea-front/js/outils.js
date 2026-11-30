
/* Formate un prix au format français */
export const formaterPrix = (prix) =>
  `${prix.toFixed(2).replace(".", ",")} €`;

/* Attend une pause dans la saisie avant d'exécuter une fonction */
export const attendre = (fonction, delai) => {

  let minuterie;

  return (...argumentsRecus) => {

    clearTimeout(minuterie);

    minuterie = setTimeout(() => {
      fonction(...argumentsRecus);
    }, delai);

  };
};
