
# Althea Systems

## Présentation du projet

Althea Systems est un site de présentation et de vente d'équipements médicaux destiné aux particuliers et aux professionnels de santé.

Ce projet a été réalisé dans le cadre de quatre travaux pratiques :

- **Jour 1 — Structurer et styliser** : création des pages HTML, structure sémantique et premiers styles CSS.
- **Jour 2 — Responsive et mise en page** : adaptation aux écrans, accessibilité, sécurité et amélioration de la présentation.
- **Jour 3 — JavaScript et DOM** : développement des fonctionnalités interactives, du catalogue, de la recherche, des avis clients et du panier.
- **Jour 4 — JavaScript avancé et outils de build** : recherche avancée, validation des formulaires, sécurité, internationalisation, prise en charge du RTL, npm, Vite et préparation du rendu final.

L'objectif est de développer un site multipage en HTML5, CSS3 et JavaScript ES6, responsive, accessible et respectant les bonnes pratiques de sécurité et de développement.

Le projet utilise npm et Vite pour le développement et la construction de la version de production.

Il s'agit d'un projet pédagogique front-end. Les interactions commerciales sont simulées dans le navigateur, sans paiement ni commande réelle.

---

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure sémantique des pages |
| CSS3 | Mise en forme et responsive design |
| Flexbox | Organisation des éléments |
| CSS Grid | Grilles et mise en page |
| Media Queries | Adaptation aux différents écrans |
| CSS Scroll Snap | Carrousels et galeries |
| JavaScript ES6 | Fonctionnalités et interactions dynamiques |
| DOM API | Création et modification des éléments HTML |
| Modules JavaScript | Organisation et réutilisation du code |
| Fetch API | Chargement des produits, avis et traductions |
| JSON | Catalogue, avis clients et dictionnaires de traduction |
| localStorage | Sauvegarde du panier et de la langue |
| Intl | Formatage des prix, nombres et pluriels |
| Node.js | Environnement nécessaire aux outils de développement |
| npm | Installation et gestion des dépendances |
| Vite | Serveur de développement et construction du site |
| Git | Gestion des versions |
| GitHub | Hébergement et collaboration |
| Lighthouse | Audits de performance et d'accessibilité |
| W3C Validator | Validation HTML et CSS |

Le site fonctionne sans framework JavaScript.

Vite est utilisé pour le développement et le build, avec la possibilité d'intégrer React ultérieurement.

---

## Installation et lancement du projet

### Prérequis

Pour exécuter Althea Systems, il faut disposer de :

- Git
- Node.js 20.19 ou supérieur
- npm
- Un navigateur récent
- Visual Studio Code (recommandé)

Les versions installées peuvent être vérifiées avec :

```bash
node -v
npm -v
git --version
```

### 1. Cloner le dépôt GitHub

Ouvrir un terminal, puis exécuter :

```bash
git clone https://github.com/alexislem/Althea_Systems.git
cd Althea_Systems/Althea-front
```

Le projet doit être lancé depuis le dossier `Althea-front`, qui contient `package.json`.

### 2. Installer les dépendances

Exécuter :

```bash
npm install
```

Cette commande installe les dépendances déclarées dans `package.json` et verrouillées dans `package-lock.json`.

Le dossier `node_modules/` est créé automatiquement.

Il ne doit pas être ajouté au dépôt GitHub.

### 3. Démarrer le serveur de développement

Exécuter :

```bash
npm run dev
```

Vite affiche une adresse locale, généralement :

http://localhost:5173/

Ouvrir cette adresse dans le navigateur.

Le serveur recharge automatiquement les pages lorsque les fichiers du projet sont modifiés.

Pour arrêter le serveur, utiliser `Ctrl + C` dans le terminal.

### 4. Accéder aux sept pages

| Page | Adresse |
|---|---|
| Accueil | http://localhost:5173/index.html |
| Catalogue | http://localhost:5173/categorie.html |
| Produit | http://localhost:5173/produit.html?id=oxymetre |
| Recherche | http://localhost:5173/recherche.html |
| Panier | http://localhost:5173/panier.html |
| Inscription | http://localhost:5173/inscription.html |
| Connexion | http://localhost:5173/connexion.html |

Le port peut changer si `5173` est déjà utilisé. Dans ce cas, utiliser l'adresse indiquée par Vite.

### 5. Choisir la langue

Althea Systems prend en charge trois langues :

| Code | Langue | Sens de lecture |
|---|---|---|
| `fr` | Français | Gauche vers droite |
| `en` | Anglais | Gauche vers droite |
| `ar` | Arabe | Droite vers gauche |

La langue peut être sélectionnée depuis le menu de navigation ou directement dans l'URL.

Exemples :

- http://localhost:5173/index.html?lang=fr
- http://localhost:5173/index.html?lang=en
- http://localhost:5173/index.html?lang=ar

Le dernier choix de langue est sauvegardé dans `localStorage` sous la clé `althea-langue`.

### 6. Exécuter les tests automatiques

Les tests JavaScript sont disponibles uniquement en développement.

Lancer le serveur :

```bash
npm run dev
```

Puis ouvrir :

http://localhost:5173/categorie.html?tests&lang=fr

Appuyer sur `F12`, puis ouvrir l'onglet Console des outils de développement.

Résultat attendu :

```text
Tests : 31 / 31 réussis
```

Les tests couvrent notamment :

- Le formatage des prix
- Le tri des produits
- Les produits épuisés
- Le filtrage du catalogue
- La protection XSS
- Les paramètres de recherche invalides
- La distance de Levenshtein
- Le classement par pertinence
- Les tris avancés
- La validation des formulaires
- Les règles des mots de passe
- Le stockage local sans données sensibles

### 7. Construire la version de production

Exécuter :

```bash
npm run build
```

Vite génère le dossier `dist/`.

Ce dossier contient les sept pages HTML et les ressources nécessaires au fonctionnement du site.

Les fichiers JavaScript et CSS sont optimisés et minifiés.

Les ressources présentes dans `public/` sont copiées vers `dist/`.

Les tests JavaScript ne sont pas inclus dans le bundle de production lorsqu'ils sont chargés uniquement derrière `import.meta.env.DEV`.

### 8. Prévisualiser la production

Exécuter :

```bash
npm run preview
```

Ouvrir l'adresse indiquée, généralement :

http://localhost:4173/

Vérifier que les sept pages, les produits, le panier et les trois langues fonctionnent correctement.

L'URL contenant `?tests` ne doit pas exécuter les tests automatiques dans cette version.

### 9. Installation propre

Pour vérifier que le projet est reproductible, il est recommandé de le cloner dans un nouveau dossier vide.

Exécuter :

```bash
git clone https://github.com/alexislem/Althea_Systems.git
cd Althea_Systems/Althea-front
npm install
npm run dev
```

Si les pages et les ressources se chargent correctement, l'installation est reproductible.

---

## Organisation du projet

Le dépôt GitHub contient le dossier `Althea-front`, dans lequel se trouvent les fichiers du site.

```text
Althea_Systems/
├── .gitignore
├── README.md
│
└── Althea-front/
    ├── css/
    │   ├── variables.css
    │   └── style.css
    │
    ├── js/
    │   ├── main.js
    │   ├── produits.js
    │   ├── outils.js
    │   ├── tri.js
    │   ├── catalogue.js
    │   ├── recherche.js
    │   ├── fiche.js
    │   ├── avis.js
    │   ├── panier.js
    │   ├── vue-panier.js
    │   ├── icone-panier.js
    │   ├── menu.js
    │   ├── carrousel.js
    │   ├── validation.js
    │   ├── formulaires.js
    │   ├── langue.js
    │   ├── chargement.js
    │   └── tests.js
    │
    ├── public/
    │   ├── img/
    │   ├── data/
    │   │   ├── produits.json
    │   │   └── avis.json
    │   └── i18n/
    │       ├── fr.json
    │       ├── en.json
    │       └── ar.json
    │
    ├── docs/
    │   ├── demo.md
    │   └── autres documents du TP
    │
    ├── index.html
    ├── categorie.html
    ├── produit.html
    ├── recherche.html
    ├── panier.html
    ├── inscription.html
    ├── connexion.html
    │
    ├── package.json
    ├── package-lock.json
    └── vite.config.js
```

Les dossiers `node_modules/` et `dist/` sont générés automatiquement et ignorés par Git.

Le dossier `docs/` contient les documents de suivi et d'évaluation du projet.

---

## Pages réalisées

### Accueil — index.html

La page d'accueil présente l'entreprise et les principales catégories de produits.

Fonctionnalités :

- En-tête avec logo et navigation
- Formulaire de recherche rapide
- Choix de la langue
- Menu responsive utilisable au clavier
- Carrousel de trois diapositives
- Boutons Précédent et Suivant
- Pastilles indiquant la diapositive active
- Présentation de l'entreprise
- Quatre catégories de produits
- Produits du moment
- Pied de page

Le carrousel est rendu interactif avec JavaScript.

Le menu peut être ouvert au clavier et fermé avec la touche Échap.

La page est traduite en français, anglais et arabe.

### Catégorie — categorie.html

La page Catégorie présente le catalogue d'équipements médicaux.

Fonctionnalités :

- Bandeau avec image et titre superposé
- Présentation de la catégorie Diagnostic
- Catalogue de huit produits
- Cartes produits générées en JavaScript
- Grille responsive
- Tri recommandé
- Tri par prix croissant
- Tri par prix décroissant
- Filtre « Disponibles seulement »
- Affichage du nombre de produits
- Produits en rupture de stock placés en dernier
- Boutons désactivés pour les produits épuisés
- Ajout au panier

Les produits sont chargés depuis `public/data/produits.json`.

Le module `js/produits.js` valide et prépare les données avant leur utilisation.

Un produit contenant du texte HTML piégé permet de vérifier la sécurité contre les injections XSS.

La pagination HTML initiale est conservée comme élément de maquette, mais n'est pas utilisée par le catalogue dynamique.

### Produit — produit.html

La page Produit présente une fiche détaillée.

Fonctionnalités :

- Fil d'Ariane
- Galerie de photographies responsive
- Identification du produit depuis son URL
- Nom et prix actualisés avec JavaScript
- Affichage de la disponibilité
- Formulaire d'achat
- Vérification des quantités entre 1 et 10
- Désactivation de l'achat en cas de rupture
- Message de confirmation
- Description et caractéristiques techniques
- Tableau comparatif des tailles de brassard
- Produits similaires
- Avis clients chargés depuis un fichier JSON
- Calcul automatique de la note moyenne
- Version imprimable

Exemple :

```text
produit.html?id=oxymetre
```

Le nom, le prix et la disponibilité sont récupérés depuis le catalogue.

Des traductions sont prévues pour les noms et descriptions des produits possédant une clé dans les dictionnaires.

Certaines illustrations et caractéristiques techniques restent des éléments de démonstration communs aux différentes fiches.

### Recherche — recherche.html

La page Recherche permet de retrouver des équipements médicaux selon plusieurs critères.

Fonctionnalités :

- Recherche rapide depuis l'en-tête
- Recherche avancée par titre
- Recherche par description
- Recherche par caractéristique
- Filtre par catégorie
- Filtre par prix minimum
- Filtre par prix maximum
- Filtre de disponibilité
- Tri par pertinence
- Tri par prix
- Tri par nouveauté
- Tri par disponibilité
- Sens de tri croissant ou décroissant
- Recherche en direct
- Conservation des paramètres dans l'URL
- Affichage du nombre de résultats
- Message lorsqu'aucun produit n'est trouvé

La fonction `normaliser()` permet de comparer les textes sans tenir compte des majuscules et des accents.

La recherche utilise également la distance de Levenshtein pour détecter les mots proches.

Les résultats sont classés selon plusieurs niveaux :

1. Correspondance exacte
2. Correspondance avec un caractère de différence
3. Texte commençant par le terme recherché
4. Texte contenant le terme recherché

Les critères sont récupérés avec `URLSearchParams`.

Les catégories, les prix et les options de tri sont vérifiés avant utilisation.

### Panier — panier.html

La page Panier permet de gérer les produits sélectionnés.

Fonctionnalités :

- Affichage des articles ajoutés
- Affichage des noms et des prix
- Modification des quantités
- Suppression des articles
- Calcul du sous-total par ligne
- Calcul du total TTC
- Message lorsque le panier est vide
- Actualisation du compteur dans l'en-tête
- Sauvegarde avec `localStorage`
- Conservation des articles après actualisation
- Synchronisation entre plusieurs onglets

Les noms des produits peuvent être traduits à partir de leur identifiant.

Le panier est conservé localement dans le navigateur.

### Inscription — inscription.html

La page Inscription contient un formulaire avec validation JavaScript.

Champs :

- Prénom
- Nom
- Adresse e-mail
- Mot de passe
- Confirmation du mot de passe
- Acceptation obligatoire des CGU

Le mot de passe doit respecter cinq règles :

1. Contenir au moins 8 caractères
2. Contenir une majuscule
3. Contenir une minuscule
4. Contenir un chiffre
5. Contenir un caractère spécial

Les règles sont actualisées pendant la saisie.

Les erreurs sont affichées à proximité des champs et dans un résumé accessible au clavier.

Les messages sont traduits selon la langue choisie.

Le formulaire valide les informations, mais ne crée pas de compte réel.

### Connexion — connexion.html

La page Connexion comprend :

- Adresse e-mail
- Mot de passe
- Validation des champs
- Messages d'erreur accessibles
- Résumé des erreurs
- Lien « Mot de passe oublié ? »
- Lien vers l'inscription

Une réponse du serveur est simulée après environ 600 ms.

Le bouton est temporairement désactivé pendant cette simulation pour éviter les doubles soumissions.

En cas d'échec, un message générique est affiché et le mot de passe est effacé.

Aucune authentification réelle n'est disponible pour le moment.

---

## JavaScript — Organisation des modules

Le code JavaScript est organisé en modules ES6 afin de séparer les responsabilités et de faciliter la maintenance.

Les modules se trouvent dans `Althea-front/js/`.

| Fichier | Rôle |
|---|---|
| `main.js` | Point d'entrée et initialisation du site |
| `produits.js` | Chargement et validation du catalogue |
| `outils.js` | Fonctions utilitaires et formatage des prix |
| `tri.js` | Tri recommandé et tri par prix |
| `catalogue.js` | Création des cartes produits |
| `recherche.js` | Recherche avancée, filtres et pertinence |
| `fiche.js` | Affichage dynamique de la fiche produit |
| `avis.js` | Chargement et affichage sécurisé des avis |
| `panier.js` | Gestion et sauvegarde des articles |
| `vue-panier.js` | Affichage et interactions du panier |
| `icone-panier.js` | Actualisation du compteur du panier |
| `menu.js` | Navigation responsive et clavier |
| `carrousel.js` | Gestion du carrousel |
| `validation.js` | Règles de validation des formulaires |
| `formulaires.js` | Gestion des formulaires et erreurs |
| `langue.js` | Chargement et application des traductions |
| `chargement.js` | Messages de chargement et erreurs de données |
| `tests.js` | Tests automatiques de développement |

### Fonctionnalités JavaScript utilisées

Le projet utilise notamment :

- `const` et `let`
- Fonctions fléchées
- Déstructuration des objets
- Template literals
- Modules `import` et `export`
- `map()`, `filter()`, `find()` et `reduce()`
- Copie de tableaux avec `[...liste]`
- `URLSearchParams`
- `createElement()`
- `textContent`
- `addEventListener()`
- `async` et `await`
- `fetch()`
- `JSON.parse()` et `JSON.stringify()`
- `localStorage`
- Événement `storage`
- `try/catch`
- `Intl.NumberFormat`
- `Intl.PluralRules`
- `import.meta.env.DEV`
- Import dynamique avec `import()`

Ces fonctionnalités permettent de développer une interface dynamique sans framework.

---

## Catalogue et tri des produits

### Données des produits

Les produits sont enregistrés dans :

```text
Althea-front/public/data/produits.json
```

Le fichier contient huit produits de démonstration.

Chaque produit comporte plusieurs propriétés.

| Propriété | Description |
|---|---|
| `id` | Identifiant unique |
| `nom` | Nom du produit |
| `prix` | Prix unitaire en euros |
| `stock` | Quantité disponible |
| `prioritaire` | Mise en avant du produit |
| `categorie` | Catégorie du produit |
| `dateAjout` | Date d'ajout |
| `description` | Description du produit |
| `caracteristiques` | Liste des caractéristiques techniques |

### Chargement et validation

Le module `produits.js` charge le catalogue avec `fetch()`.

Il vérifie notamment :

- L'existence du fichier JSON
- La réponse HTTP
- Le format des données
- La validité des identifiants
- Le format des noms
- Les prix positifs
- Les stocks entiers positifs ou nuls
- L'absence de doublons

Les produits invalides sont ignorés.

Des messages adaptés sont affichés lorsqu'une erreur empêche le chargement du catalogue.

### Règle du tri recommandé

Le catalogue applique l'ordre suivant :

1. Produits prioritaires disponibles
2. Autres produits disponibles
3. Produits en rupture de stock

Les produits épuisés sont placés en dernier, même lorsqu'ils sont prioritaires.

Pour le tri par prix, les produits disponibles sont classés par prix croissant ou décroissant, puis viennent les produits épuisés.

La fonction de tri utilise une copie du tableau pour préserver les données d'origine.

### Gestion des ruptures de stock

Lorsqu'un produit possède un stock égal à zéro :

- Une indication de rupture est affichée.
- Le bouton d'ajout au panier est désactivé.
- La fonction d'ajout refuse également le produit.

Cette vérification évite de dépendre uniquement des restrictions de l'interface.

---

## Recherche avancée

### Normalisation

La fonction `normaliser()` permet de rechercher un produit sans tenir compte :

- Des majuscules
- Des accents
- Des espaces inutiles autour du texte

Par exemple, `STETHOSCOPE` peut correspondre à `Stéthoscope`.

### Distance de Levenshtein

La recherche avancée utilise la distance de Levenshtein pour identifier certains mots proches de la recherche saisie.

Cela permet de mieux classer les résultats lorsqu'un caractère diffère.

### Filtres

Les filtres disponibles comprennent :

- Le titre du produit
- La description
- Les caractéristiques
- Les catégories
- Le prix minimum
- Le prix maximum
- La disponibilité

### Tris

Les résultats peuvent être triés selon :

- La pertinence
- Le prix
- La nouveauté
- La disponibilité

Un ordre croissant ou décroissant peut être sélectionné.

Les paramètres invalides sont ignorés ou remplacés par des valeurs par défaut.

### Recherche en direct

Une temporisation permet de limiter le nombre de recherches exécutées pendant la saisie.

Les résultats sont actualisés sans recharger entièrement la page.

Les paramètres sont conservés dans l'URL avec `URLSearchParams`.

---

## Fiche produit et achat

Le module `fiche.js` récupère l'identifiant du produit depuis l'URL.

Il met à jour :

- Le nom du produit
- Le prix
- La disponibilité
- Le bouton d'achat
- Le titre de l'onglet
- Le fil d'Ariane

Lorsque des traductions sont disponibles, le nom et la description sont adaptés à la langue choisie.

Le formulaire d'achat vérifie que la quantité est un entier compris entre 1 et 10.

Les valeurs incorrectes sont refusées avec un message explicite.

Un produit épuisé ne peut pas être ajouté.

Après un ajout réussi, le compteur du panier est actualisé.

---

## Avis clients

Les avis clients sont enregistrés dans :

```text
Althea-front/public/data/avis.json
```

Le module `avis.js` utilise `fetch()` et `async/await` pour charger le fichier.

Les données reçues sont vérifiées avant affichage.

Un avis valide doit :

- Correspondre au produit affiché
- Posséder une note entière entre 1 et 5
- Contenir un nom d'auteur
- Contenir un commentaire sous forme de texte

Les avis invalides sont ignorés.

La moyenne des notes est calculée automatiquement avec `reduce()`.

Le nombre d'avis et la moyenne sont formatés selon la langue active.

Les avis utilisés pendant le TP sont fictifs et contiennent volontairement un exemple de code HTML malveillant pour vérifier la protection contre les injections XSS.

Si le fichier JSON ne peut pas être chargé, un message informe l'utilisateur que les avis sont indisponibles.

Les textes originaux des commentaires restent dans leur langue d'origine.

---

## Gestion du panier

Le panier est géré dans `js/panier.js`.

Les principales fonctions permettent :

- D'ajouter un produit
- De modifier sa quantité
- De supprimer une ligne
- De compter les articles
- De calculer le total

La page Panier est construite dynamiquement avec `vue-panier.js`.

Les sous-totaux sont calculés à partir du prix et de la quantité de chaque article.

### Sauvegarde avec localStorage

Le panier est sauvegardé dans le navigateur sous la clé :

```text
althea-panier
```

La sauvegarde utilise `JSON.stringify()`.

Le chargement utilise `JSON.parse()` et `try/catch`.

Seuls les identifiants et les quantités des produits sont conservés.

Les prix sont récupérés depuis les données du catalogue.

Les données sauvegardées sont vérifiées avant utilisation :

- Produit existant
- Quantité entière
- Quantité comprise entre 1 et 99
- Absence de doublon d'identifiant

Les lignes invalides sont ignorées.

Aucun mot de passe ni donnée bancaire n'est sauvegardé dans le panier.

### Synchronisation entre plusieurs onglets

L'événement `storage` permet de détecter les modifications du panier effectuées depuis un autre onglet du même site.

La fonction `recharger()` relit les données enregistrées.

Elle utilise `splice()` pour remplacer le contenu du tableau sans modifier sa référence.

Le compteur, les articles et le total sont actualisés.

---

## Formulaires et validation

Les modules `validation.js` et `formulaires.js` gèrent les formulaires d'inscription et de connexion.

### Vérification des noms

Les noms doivent contenir des lettres.

Les espaces, apostrophes et tirets sont autorisés.

La longueur maximale est limitée à 50 caractères.

### Vérification de l'adresse e-mail

Le formulaire vérifie le format de l'adresse e-mail et sa longueur maximale.

### Vérification du mot de passe

Le mot de passe doit respecter cinq règles :

- Au moins 8 caractères
- Au moins une majuscule
- Au moins une minuscule
- Au moins un chiffre
- Au moins un caractère spécial

Les règles sont contrôlées pendant la saisie.

### Gestion des erreurs

Les champs incorrects sont identifiés avec `aria-invalid`.

Les messages d'erreur sont associés aux champs avec `aria-describedby`.

Un résumé accessible permet de retrouver les champs incorrects au clavier.

Les messages sont traduits selon la langue active.

### Connexion simulée

La connexion utilise une réponse simulée après environ 600 ms.

Aucun serveur d'authentification réel n'est présent.

Le projet ne stocke pas les mots de passe des utilisateurs.

---

## Internationalisation — Français, anglais et arabe

L'internationalisation a été ajoutée au Jour 4.

Le site prend en charge :

- Français (`fr`)
- Anglais (`en`)
- Arabe (`ar`)

### Organisation des traductions

Les dictionnaires se trouvent dans :

```text
Althea-front/public/i18n/
```

Ils sont répartis dans trois fichiers :

- `fr.json`
- `en.json`
- `ar.json`

Le module `js/langue.js` charge les traductions avec `fetch()`.

### Application des traductions

Les éléments HTML utilisent les attributs suivants :

- `data-i18n`
- `data-i18n-aria-label`
- `data-i18n-placeholder`

La traduction est appliquée avec `textContent` pour éviter l'interprétation de code HTML.

Les messages JavaScript utilisent les fonctions `t()` et `tn()`.

La fonction `tn()` prend en charge les règles de pluriel de la langue sélectionnée.

### Choix de la langue

La priorité est la suivante :

1. Paramètre `lang` de l'URL
2. Langue sauvegardée dans `localStorage`
3. Langue du navigateur
4. Français par défaut

Une traduction française peut être utilisée comme solution de secours lorsqu'une clé est absente dans la langue active.

### Prise en charge du RTL

L'arabe utilise un affichage de droite à gauche.

Le module de langue adapte les attributs `lang` et `dir` de l'élément HTML.

Les feuilles CSS et les composants concernés prennent en compte le sens de lecture.

Les sept pages principales disposent de traductions d'interface.

Certaines données de démonstration, comme les commentaires des avis clients ou des caractéristiques propres aux produits, restent dans leur langue d'origine.

---

## npm, Vite et construction du site

### package.json

Le fichier `package.json` contient les informations du projet et les scripts npm.

Les scripts disponibles sont :

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

### Serveur de développement

La commande :

```bash
npm run dev
```

démarre Vite et permet de développer le site avec rechargement automatique.

### Configuration multipage

Le fichier `vite.config.js` configure la construction des sept pages HTML.

La propriété `base: "./"` permet d'utiliser des chemins relatifs pour le site construit.

La liste des pages est définie dans la configuration du build.

### Ressources publiques

Le dossier `public/` contient les fichiers statiques nécessaires au site :

- Images
- Catalogue JSON
- Avis JSON
- Dictionnaires de traduction

Ces ressources sont copiées dans la version construite.

### Construction de production

La commande :

```bash
npm run build
```

génère le dossier `dist/`.

Les fichiers JavaScript et CSS sont optimisés et minifiés.

Les fichiers générés peuvent recevoir une empreinte dans leur nom afin de faciliter la gestion du cache.

### Tests réservés au développement

Les tests sont chargés dynamiquement seulement lorsque l'environnement est en mode développement et que l'URL contient `?tests`.

Le code utilise :

```javascript
if (
  import.meta.env.DEV &&
  new URLSearchParams(location.search).has("tests")
) {
  const { lancerTests } = await import("./tests.js");
  lancerTests();
}
```

Cette organisation évite d'inclure les tests dans la version destinée à être publiée.

### Préparation de React

Le projet utilise actuellement HTML, CSS et JavaScript sans framework.

L'utilisation de npm et Vite prépare une éventuelle migration vers React.

React n'est pas installé dans cette version du projet.

---

## Responsive

Le site a été développé selon une approche Mobile First.

La mise en page utilise Flexbox et CSS Grid pour s'adapter aux différentes largeurs d'écran.

Les principaux formats étudiés sont :

- 320 px : petits téléphones
- 360 px : téléphones
- 768 px : tablettes
- 1 280 px : ordinateurs

### Captures des pages

| Page | 360 px | 768 px | 1 280 px |
|---|---|---|---|
| Accueil | ![Accueil 360](Althea-front/captures/Accueil_360.png) | ![Accueil 768](Althea-front/captures/Accueil_768.png) | ![Accueil 1280](Althea-front/captures/Accueil_1280.png) |
| Catégorie | ![Catégorie 360](Althea-front/captures/Categorie_360.png) | ![Catégorie 768](Althea-front/captures/Categorie_768.png) | ![Catégorie 1280](Althea-front/captures/Categorie_1280.png) |
| Produit | ![Produit 360](Althea-front/captures/Produit_360.png) | ![Produit 768](Althea-front/captures/Produit_768.png) | ![Produit 1280](Althea-front/captures/Produit_1280.png) |

### Mode sombre

Le site propose un mode sombre automatique grâce à la media query `prefers-color-scheme`.

Les couleurs sont centralisées dans `css/variables.css`.

Les contrastes et la lisibilité des éléments sont pris en compte dans les modes clair et sombre.

![Capture de la page Accueil](Althea-front/captures/Mode_Clair_Accueil.png)

### Affichage en arabe

Le Jour 4 a ajouté la prise en charge du sens RTL.

Les éléments de navigation, les textes et les formulaires doivent rester lisibles et utilisables en arabe.

Les largeurs 320, 768 et 1 280 px font partie des vérifications finales.

---

## Accessibilité

Les améliorations suivantes ont été réalisées :

- HTML sémantique
- Hiérarchie des titres
- Textes alternatifs pour les images
- Navigation au clavier
- Lien d'évitement
- Focus visible
- Zones interactives adaptées au tactile
- Labels associés aux champs
- Messages d'erreur explicites
- Respect de `prefers-reduced-motion`
- Contrastes adaptés aux modes clair et sombre
- Tableaux accessibles aux lecteurs d'écran
- Gestion de `aria-expanded` pour le menu
- Fermeture du menu avec Échap
- Messages dynamiques avec `aria-live`
- Boutons désactivés pour les produits épuisés
- Libellés accessibles pour les boutons de suppression
- Gestion du focus après suppression d'un produit
- Indication de la diapositive active du carrousel
- Résumé accessible des erreurs de formulaire
- Traduction de plusieurs libellés accessibles
- Prise en charge de la direction RTL

Les fonctionnalités interactives sont prévues pour être utilisables au clavier.

---

## Résultats Lighthouse

Les tests Lighthouse ont été réalisés en local sur les six pages initiales du projet à la fin du Jour 2.

| Page | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---:|---:|---:|---:|
| Accueil | 100 | 100 | 100 | 100 |
| Catégorie | 100 | 100 | 100 | 100 |
| Produit | 77 | 100 | 100 | 100 |
| Recherche | 100 | 100 | 100 | 100 |
| Connexion | 100 | 100 | 100 | 100 |
| Inscription | 100 | 100 | 100 | 100 |

Toutes les pages auditées avaient obtenu 100/100 en accessibilité.

L'objectif du TP, fixé à 90/100 minimum en accessibilité, était donc atteint sur les six pages.

Ces résultats correspondent aux audits du Jour 2, avant les évolutions complètes des Jours 3 et 4.

Ils ne constituent pas une nouvelle mesure Lighthouse du build Vite.

---

## Validation du code

### Validation HTML

Les six pages initiales ont été vérifiées avec Nu Html Checker à la fin du Jour 2.

Résultat obtenu à cette étape : aucune erreur HTML.

Des avertissements CSP avaient été observés lors du téléversement des fichiers HTML.

Ils concernaient notamment les feuilles CSS et les images locales.

### Validation CSS

Les deux fichiers CSS ont été contrôlés avec le validateur W3C.

| Fichier | Erreurs | Avertissements |
|---|---:|---:|
| `css/variables.css` | 0 | 0 |
| `css/style.css` | 0 | 0 |

Ces validations ont été effectuées pendant le Jour 2.

Les tests et corrections sont détaillés dans :

`Althea-front/docs/responsive.md`

---

## Tests JavaScript — Jours 3 et 4

### Tests automatiques

Le fichier `js/tests.js` contient 31 tests automatiques utilisant notamment `console.assert()`.

Ils couvrent les fonctionnalités développées au cours des Jours 3 et 4.

### Catalogue et tri

Les premiers tests vérifient :

1. Le formatage d'un prix décimal
2. Le formatage d'un prix entier
3. Le placement des produits épuisés à la fin
4. La priorité d'un produit disponible
5. Le placement d'un produit prioritaire épuisé
6. L'absence de modification du tableau d'origine
7. Le tri par prix avec les produits épuisés à la fin
8. Le retour au tri recommandé si le choix est inconnu
9. La normalisation du texte de recherche
10. Le filtrage par prix maximum

### Sécurité et recherche avancée

Les tests suivants contrôlent :

11. La protection XSS du nom du produit
12. Le rejet des catégories inconnues
13. Le traitement d'un prix maximum invalide
14. Le traitement d'un ordre de tri inconnu
15. La distance de Levenshtein
16. La correspondance exacte
17. La correspondance avec un caractère différent
18. La correspondance en début de texte
19. La correspondance à l'intérieur du texte
20. L'absence de correspondance
21. L'ordre des résultats selon la pertinence
22. Le tri par prix décroissant
23. Le tri par nouveauté
24. Le tri par disponibilité

### Formulaires et stockage

Les derniers tests vérifient :

25. L'acceptation d'un nom avec apostrophe
26. Le refus d'un nom uniquement numérique
27. Le refus d'une adresse e-mail invalide
28. Le refus d'un mot de passe trop court
29. Le refus d'un mot de passe sans majuscule ni caractère spécial
30. L'acceptation d'un mot de passe valide
31. Le stockage local sans données sensibles

### Exécution

Lancer :

```bash
npm run dev
```

Puis ouvrir :

http://localhost:5173/categorie.html?tests&lang=fr

Consulter la console du navigateur avec `F12`.

Résultat attendu :

```text
Tests : 31 / 31 réussis
```

Les tests ne sont pas exécutés dans la version de production générée par Vite.

### Tests fonctionnels

La recette finale prévoit notamment :

- Ouverture des sept pages sans erreur JavaScript
- Chargement du catalogue depuis JSON
- Tris et filtres
- Protection contre les injections HTML
- Menu responsive au clavier
- Navigation du carrousel
- Recherche sans accent
- Recherche approximative
- Classement par pertinence
- Affichage des avis clients
- Validation des quantités d'achat
- Calcul des sous-totaux et du total du panier
- Suppression des articles
- Sauvegarde dans localStorage
- Synchronisation entre deux onglets
- Validation des formulaires
- Vérification des règles de mot de passe
- Traductions françaises, anglaises et arabes
- Affichage RTL
- Affichage sur mobile
- Mode sombre
- Construction de production avec Vite
- Absence des tests dans le build final

Les tests et corrections des premières étapes sont documentés dans :

`Althea-front/docs/tests-js.md`

### Débogage JavaScript

Le débogueur Chrome a été utilisé pour observer le comportement des fonctions du panier.

Des points d'arrêt ont permis de suivre :

- La variable `ligne` lors de l'ajout d'un produit
- La création d'une ligne lors du premier ajout
- L'augmentation de la quantité lors d'un deuxième ajout
- Le calcul du total avec `reduce()`

Les points d'arrêt utilisés pour les tests doivent être supprimés avant le rendu final.

---

## Démonstration et évaluation — Jour 4

L'étape 16 prévoit une démonstration du site entre camarades.

Chaque élève présente une page et un camarade réalise une évaluation.

La grille comporte quatre critères notés de 0 à 2 points.

| Critère | Vérifications | Note maximale |
|---|---|---:|
| Structure | Un h1, titres hiérarchisés, labels | 2 |
| Écrans | 320, 768 et 1280 px, mode sombre, arabe | 2 |
| Clavier | Tab, Entrée, Échap, focus visible | 2 |
| Erreurs | Fichier absent, adresse piégée, affichage sécurisé | 2 |
| **Total** | | **8** |

Les observations, notes et corrections sont à renseigner dans :

`Althea-front/docs/demo.md`

Cette évaluation doit être réalisée avec un camarade avant le rendu final.

La note et les éventuelles corrections ne sont pas renseignées ici tant que l'évaluation n'a pas été effectuée.

---

## Problèmes rencontrés et corrections

### Jours 1 et 2

| Problème | Correction |
|---|---|
| Images trop grandes sur la page Catégorie | Bandeau au format 16/9 avec `object-fit: cover` |
| Produits affichés verticalement sur ordinateur | Grille CSS responsive |
| Organisation de la fiche produit sur ordinateur | Grid avec `grid-template-areas` |
| Avertissement HTML sur la zone du tableau | Remplacement par un `div` avec `role="region"` |
| Tableau trop large sur téléphone | Défilement horizontal limité au tableau |
| Adaptation des couleurs au mode sombre | Variables CSS spécifiques au thème sombre |

### Jour 3

| Problème | Correction |
|---|---|
| Erreur d'import de `mettreAJourIcone` | Correction de l'export du module |
| Erreur JavaScript dans le carrousel | Correction d'une variable non définie |
| Pastilles du carrousel affichées en double | Correction de la génération des indicateurs |
| Recherche n'affichant pas les produits | Correction des imports et de l'initialisation JavaScript |
| Recherche avancée ne récupérant pas le nom | Lecture du paramètre `nom` dans l'URL |
| Les liens des produits ouvraient la même fiche | Transmission de l'identifiant dans l'adresse |
| Nom et prix de la fiche non actualisés | Correction des sélecteurs DOM |
| Panier réinitialisé entre les pages | Sauvegarde avec localStorage |
| Produits de test réapparaissant après suppression | Suppression de l'ajout automatique des produits |
| Erreur d'export de la variable panier | Correction de l'initialisation du panier |
| Panier non synchronisé entre les onglets | Utilisation de l'événement `storage` |
| Conflits Git lors d'une Pull Request | Résolution manuelle des conflits |

### Jour 4

| Problème | Correction |
|---|---|
| Textes de certaines pages non traduits | Ajout des attributs `data-i18n` |
| Textes arabes affichés avec le sens de lecture français | Prise en charge du RTL |
| Résultats de recherche en français | Utilisation des traductions dans `recherche.js` |
| Noms des produits restant en français sur la fiche | Recherche de traduction par identifiant |
| Noms des produits du panier non traduits | Adaptation de `vue-panier.js` |
| Libellés des formulaires non traduits | Ajout des clés dans les trois dictionnaires |
| Besoin d'un serveur de développement commun | Installation de npm et Vite |
| Ressources statiques nécessaires au build | Déplacement vers `public/` |
| Construction limitée à l'accueil | Configuration multipage de Vite |
| Tests inclus dans le code principal | Import dynamique réservé au développement |
| Ancien guide d'installation avec Python | Mise à jour du README avec npm et Vite |

Ces corrections ont été accompagnées de vérifications afin de conserver les fonctionnalités développées précédemment.

---

## Sécurité

Le projet intègre plusieurs mesures de sécurité :

- Liens externes en HTTPS
- Protection des liens ouvrant un nouvel onglet
- Formulaires de recherche utilisant GET
- Formulaires de compte préparés avec POST
- Politique Content Security Policy (CSP)
- Politique Referrer
- Fichier `.gitignore`
- Vérification des paramètres provenant des URL
- Validation des quantités
- Validation des données de localStorage
- Affichage sécurisé avec `textContent`
- Validation des formulaires
- Absence de stockage des mots de passe
- Tests exclus de la version de production

### Protection contre les injections XSS

Les noms de produits, les résultats de recherche et les avis clients sont affichés avec `textContent`.

Cette méthode permet d'afficher le texte sans interpréter les éventuelles balises HTML.

Des données de test contenant des balises HTML ont été utilisées pour vérifier le comportement du site.

La création d'éléments avec `document.createElement()` permet également de contrôler la structure générée.

Les données non fiables ne doivent pas être insérées directement dans `innerHTML`.

### Content Security Policy

La CSP limite les sources de contenu autorisées.

Les tests du Jour 2 avaient confirmé le blocage de certains styles intégrés non autorisés.

Les protections et leurs limites sont détaillées dans :

`Althea-front/docs/securite.md`

### Limites de sécurité

Le site étant un prototype front-end, les vérifications JavaScript sont effectuées côté navigateur.

Une application commerciale réelle nécessiterait également des contrôles côté serveur pour les prix, les stocks, les comptes et les paiements.

Les fichiers générés dans `dist/` sont destinés à être publics.

Aucun secret, mot de passe de service ou clé privée ne doit être placé dans les fichiers du front-end.

---

## Version imprimable

La fiche produit dispose d'une mise en page spécifique à l'impression.

Les menus, formulaires d'achat et éléments inutiles sont masqués.

La version imprimable conserve :

- Le nom et le prix du produit
- Une photographie
- La description
- Les caractéristiques techniques
- Le tableau des tailles

L'aperçu avant impression tenait sur une page A4 dans les conditions testées au Jour 2.

---

## Limites du projet

Le site est un prototype pédagogique.

Certaines fonctionnalités restent à développer :

- Authentification et création de comptes réels
- Backend et base de données
- Paiement et validation de commande
- Gestion des stocks côté serveur
- Pagination dynamique
- Données techniques entièrement adaptées à chaque fiche produit
- Traduction complète des données de catalogue et des avis clients
- Avis clients provenant d'une base de données
- Synchronisation du panier entre différents appareils
- Commandes et historiques d'achats réels

Le panier est enregistré dans le navigateur utilisé.

Les produits, les illustrations et les avis sont des données de démonstration.

Les sept pages principales disposent d'une interface multilingue, mais certains contenus provenant des données restent dans leur langue d'origine.

Une version future pourrait intégrer une API, une base de données, un système de paiement et React.

---

## Gestion des versions avec Git

Le projet utilise Git et GitHub pour gérer les différentes étapes du développement.

Les modifications sont organisées en branches, puis intégrées à `main` à l'aide de Pull Requests.

Cette organisation permet de suivre les changements, de relire le code et de vérifier les fonctionnalités avant leur fusion.

### Vérification des contributions

La commande :

```bash
git shortlog -sn HEAD
```

permet de consulter le nombre de commits par auteur.

Cette vérification fait partie du rendu final du Jour 4.

### Versions du projet

| Version | Contenu |
|---|---|
| Jour 1 | Structure HTML et premiers styles |
| Jour 2 | Responsive, accessibilité, sécurité et audits |
| Jour 3 | JavaScript, catalogue dynamique, recherche, avis et panier |
| Jour 4 | Recherche avancée, formulaires, sécurité, i18n, RTL, npm et Vite |

### Tags Git

Les versions du projet peuvent être identifiées avec des tags Git :

- `jour-2` : rendu du TP Responsive
- `jour-3` : rendu du TP JavaScript
- `jour-4` : rendu final du TP Jour 4

Le tag `jour-4` doit être créé sur `main` après la fusion des corrections et de la documentation finale.

Commandes :

```bash
git switch main
git pull origin main
git tag jour-4
git push origin jour-4
```

Avant de créer le tag, vérifier qu'il n'existe pas déjà avec :

```bash
git tag -l jour-4
```

Les tags permettent de retrouver précisément les versions remises à l'enseignant.

---

## Dépôt GitHub

Le code source du projet est disponible à l'adresse :

https://github.com/alexislem/Althea_Systems

Le dépôt contient les fichiers HTML, CSS et JavaScript, les ressources du catalogue, les traductions, les configurations npm et Vite ainsi que la documentation des travaux pratiques.

Le fichier `README.md` présente le projet et explique comment le lancer.

Le document `Althea-front/docs/demo.md` est prévu pour conserver les résultats de l'évaluation finale du Jour 4.

---

## Conclusion

Althea Systems est un projet front-end développé progressivement au cours de quatre journées de travaux pratiques.

Les premières étapes ont permis de construire un site responsive et accessible.

Le Jour 3 a apporté les fonctionnalités JavaScript principales : catalogue dynamique, recherche, fiches produits, avis et panier.

Le Jour 4 a permis d'améliorer la recherche, de sécuriser la validation des formulaires, d'ajouter trois langues et de préparer le projet à une construction de production avec npm et Vite.

Le projet constitue une base pour une future application e-commerce intégrant une API, un serveur d'authentification, une base de données et éventuellement React.
