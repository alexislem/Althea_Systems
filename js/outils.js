import { localeCourante } from "./langue.js";

export const formaterPrix = (prix, locale = localeCourante()) =>
  new Intl.NumberFormat(locale, { style: "currency", currency: "EUR" }).format(prix);

export const attendre = (fonction, delai = 200) => {
  let minuterie;
  const patienter = (...argumentsRecus) => {
    clearTimeout(minuterie);
    minuterie = setTimeout(() => fonction(...argumentsRecus), delai);
  };
  patienter.annuler = () => clearTimeout(minuterie);
  return patienter;
};
