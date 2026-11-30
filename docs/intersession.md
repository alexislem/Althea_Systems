# Vérification des formulaires · Jour 4

## Vérifications dans le code

| Point vérifié | Connexion | Inscription |
|---|---|---|
| Chaque champ possède un label relié | Oui | Oui |
| Les types des champs sont adaptés | Oui | Oui |
| Les champs de saisie possèdent autocomplete | Oui | Oui |
| Le formulaire utilise method="post" | Oui | Oui |
| Les champs obligatoires sont indiqués | Oui | Oui |
| Le CSS prévoit une hauteur minimale de 44 px pour les champs de saisie | Oui | Oui |

## Vérifications restantes

- Tester les deux formulaires au clavier.
- Faire vérifier une page par un camarade.
- Vérifier les deux pages au validateur HTML.
- Noter les erreurs éventuelles et leurs corrections.

## Tests manuels

- Connexion : contour du focus visible et envoi vide bloqué.
- Inscription : contour du focus visible et envoi vide bloqué,
  avec retour sur le champ Prénom.

## Validation HTML

- Connexion : aucune erreur HTML signalée.
- Quatre avertissements CSP concernant les CSS, le JavaScript
  et le logo ; à vérifier dans le navigateur local.

- Inscription : aucune erreur HTML signalée.
- Quatre avertissements CSP concernant les CSS, le JavaScript
  et le logo ; à vérifier dans le navigateur local.