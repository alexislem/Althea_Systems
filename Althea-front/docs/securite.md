
# Sécurité du site Althea Systems

## Protections mises en place

| Protection | Où ? | Contre quoi ? |
|---|---|---|
| HTTPS | Liens externes HTML | Protège les échanges avec les sites externes contre l'interception et la modification sur le réseau. |
| noopener noreferrer | Liens externes ouverts dans un nouvel onglet | Empêche le nouvel onglet de contrôler l'onglet d'origine et limite les informations transmises. |
| Méthode GET | Formulaires de recherche | Transmet les critères de recherche dans l'URL sans mélanger les données de recherche et les mots de passe. |
| Méthode POST | Formulaires de connexion et d'inscription | Évite de placer les mots de passe dans l'URL. |
| Fichier .gitignore | Racine du dépôt Git | Empêche l'ajout automatique de fichiers sensibles ou propres à l'environnement local. |
| default-src 'self' | Balise CSP des pages HTML | Restreint par défaut le chargement des ressources à celles provenant du site. |
| object-src 'none' | Balise CSP des pages HTML | Interdit le chargement d'objets intégrés. |
| base-uri 'self' | Balise CSP des pages HTML | Limite les adresses de base autorisées pour les liens. |
| form-action 'self' | Balise CSP des pages HTML | Limite les destinations des formulaires au site lui-même. |
| Referrer Policy | Balise meta des pages HTML | Réduit les informations d'adresse transmises aux sites externes. |


## Test de la politique CSP

Un attribut `style="color: red"` a été ajouté temporairement
au titre principal de la page `index.html`.

Résultat observé :
- Chrome a refusé d'appliquer le style intégré.
- La console a affiché une erreur Content Security Policy.
- La directive `default-src 'self'` a bien bloqué le style.

Après le test, l'attribut temporaire a été supprimé.

## Limites des protections

La politique CSP est actuellement définie dans
une balise meta HTML.

En production, la CSP devrait être envoyée
dans un en-tête HTTP par le serveur.

Les formulaires HTML ne constituent pas une
authentification fonctionnelle : un serveur devra
traiter les requêtes, vérifier les données et
protéger les mots de passe.

La méthode POST ne chiffre pas les échanges :
le site devra utiliser HTTPS en production.

Le fichier .gitignore n'efface pas les secrets
déjà présents dans l'historique Git.

La sécurité doit également être contrôlée
et renforcée côté serveur.


### Validation CSS

| Fichier | Erreurs | Avertissements |
|---|---|---|
| css/variables.css | 0 | 0 |
| css/style.css | 0 | 0 |

Les deux feuilles de style ont été validées avec
le validateur CSS W3C sans erreur ni avertissement.


### Résultats Lighthouse

| Page | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---:|---:|---:|---:|
| Accueil | 100 | 100 | 100 | 100 |
| Catégorie | 100 | 100 | 100 | 100 |
| Produit | 77 | 100 | 100 | 100 |
| Recherche | 100 | 100 | 100 | 100 |
| Connexion | 100 | 100 | 100 | 100 |
| Inscription | 100 | 100 | 100 | 100 |

Les six pages obtiennent un score d'accessibilité
de 100/100, supérieur à l'objectif de 90/100.

Cinq pages obtiennent également 100/100 en performance.
La page Produit obtient 77/100 en performance.

Toutes les pages obtiennent 100/100 en bonnes
pratiques et en SEO.



## Protection contre les failles XSS

Une faille XSS (Cross-Site Scripting) apparaît lorsqu'une
application interprète des données non fiables comme
du code HTML ou JavaScript.

### Test effectué

Un produit contenant le nom suivant a été ajouté
au catalogue :

`Gants nitrile <img src="x" onerror="alert(1)">`

Un test temporaire avec innerHTML a permis de
vérifier le comportement face à un nom contenant
du code HTML.

La politique CSP du site interdit l'exécution
des gestionnaires d'événements intégrés tels
que onerror.

### Correction et protection

La propriété textContent est utilisée pour
afficher les noms de produits.

Elle traite les données comme du texte et
empêche leur interprétation comme du HTML.

Règles conservées dans le projet :

- Ne pas utiliser innerHTML pour afficher des données
  non fiables.
- Utiliser textContent pour les noms et descriptions.
- Conserver la politique CSP.
- Garder le produit de test dans le catalogue.

Résultat attendu : le nom complet est visible
et aucun JavaScript provenant du nom ne s'exécute.

## Sécurité des formulaires — Jour 4

### Limites de la validation côté navigateur

Les formulaires de connexion et d'inscription
utilisent des fonctions JavaScript pour vérifier
les informations saisies.

Cette validation améliore l'expérience utilisateur,
mais ne constitue pas une protection suffisante.

Un utilisateur peut modifier le HTML, retirer
les attributs required et novalidate ou désactiver
JavaScript.

Un véritable serveur devra donc vérifier à nouveau
toutes les données reçues.

### Simulation de connexion

La connexion est simulée avec une attente de 600 ms.

Pendant cette attente, le bouton d'envoi est désactivé
pour éviter les doubles soumissions.

La simulation retourne toujours un échec.

Le message affiché est :

"E-mail ou mot de passe incorrect."

Il ne précise pas si l'adresse e-mail existe,
afin de ne pas faciliter l'identification des comptes.

Le champ du mot de passe est vidé après l'échec.

Aucun compte réel n'est consulté.

### Données conservées dans le navigateur

Seules les données suivantes sont autorisées
dans localStorage :

- althea-panier : identifiants et quantités des produits.
- althea-langue : préférence de langue (Jour 4).

Les informations suivantes ne doivent jamais être
enregistrées dans localStorage :

- Mots de passe
- Numéros de carte bancaire
- Codes de sécurité
- Données personnelles sensibles
- Jetons d'authentification sensibles
- Secrets ou clés privées

Un test automatique vérifie les clés autorisées
et la structure des données sauvegardées.

### Limites du stockage local

localStorage est accessible aux scripts du site
et peut être consulté depuis les outils de
développement du navigateur.

Il ne doit donc pas être utilisé pour conserver
des secrets.

La sécurité d'une application commerciale nécessite
une authentification côté serveur et des échanges HTTPS.

