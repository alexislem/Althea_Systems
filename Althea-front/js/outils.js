
import { locale } from "./langue.js";

/* Formate le prix selon la langue du site */
export const formaterPrix = (
  prix,
  langue = locale()
) => {

  return new Intl.NumberFormat(langue, {
    style: "currency",
    currency: "EUR"
  }).format(prix);
};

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
