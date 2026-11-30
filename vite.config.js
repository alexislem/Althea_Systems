import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        accueil: "index.html",
        categorie: "categorie.html",
        produit: "produit.html",
        recherche: "recherche.html",
        panier: "panier.html",
        connexion: "connexion.html",
        inscription: "inscription.html"
      }
    }
  }
});
