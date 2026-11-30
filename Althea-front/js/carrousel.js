
/* Initialise les commandes et le suivi du carrousel */
export const initialiserCarrousel = () => {

  const zone = document.querySelector("#une-defile");
  const precedent = document.querySelector(".precedent");
  const suivant = document.querySelector(".suivant");

  // Vérifie que le carrousel et ses boutons existent
  if (!zone || !precedent || !suivant) {
    return;
  }

  /* Déplace le carrousel selon le sens de lecture */
  const defiler = (sens) => {

    const reduireAnimations = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Inverse le déplacement lorsque la page est en arabe
    const rtl = getComputedStyle(zone).direction === "rtl";

    const direction = rtl ? -1 : 1;

    zone.scrollBy({
      left: sens * direction * zone.clientWidth,
      behavior: reduireAnimations ? "auto" : "smooth"
    });
  };

  /* Navigation avec les boutons */
  precedent.addEventListener("click", () => {
    defiler(-1);
  });

  suivant.addEventListener("click", () => {
    defiler(1);
  });

  /* Récupère les diapositives et les pastilles */
  const slides = zone.querySelectorAll(":scope > li");
  const pastilles = document.querySelectorAll(".pastilles a");

  if (slides.length === 0 || pastilles.length === 0) {
    return;
  }

  /* Suit la diapositive visible */
  const observateur = new IntersectionObserver(
    (entrees) => {

      entrees.forEach((entree) => {

        if (!entree.isIntersecting) {
          return;
        }

        const id = entree.target.id;

        // Actualise la pastille active
        pastilles.forEach((pastille) => {

          if (pastille.hash === `#${id}`) {
            pastille.setAttribute(
              "aria-current",
              "true"
            );
          } else {
            pastille.removeAttribute(
              "aria-current"
            );
          }
        });
      });

    },
    {
      root: zone,
      threshold: 0.6
    }
  );

  /* Surveille les diapositives */
  slides.forEach((slide) => {
    observateur.observe(slide);
  });
};
