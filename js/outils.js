export const formaterPrix = (prix) => `${prix.toFixed(2).replace(".", ",")} €`;

export const attendre = (fonction, delai = 200) => {
  let minuterie;
  const patienter = (...argumentsRecus) => {
    clearTimeout(minuterie);
    minuterie = setTimeout(() => fonction(...argumentsRecus), delai);
  };
  patienter.annuler = () => clearTimeout(minuterie);
  return patienter;
};
