# Rainbow Creations

Site personnel de Junior : un espace pour présenter un parcours, des créations
et un moyen de contact. Construit en **HTML, CSS et JavaScript natifs**, sans
framework ni étape de compilation, pour rester simple et facile à faire évoluer.

## Structure du projet

```
rainbow-creations/
├── index.html          → page d'accueil
├── presentation.html   → parcours et présentation personnelle
├── creations.html      → galerie de projets / créations
├── contact.html        → formulaire et moyens de contact
├── style.css            → feuille de style unique, partagée par toutes les pages
├── site.js              → navigation auto-masquée et enregistrement hors ligne
├── service_worker.js    → mise en cache des pages et ressources
```

Chaque page HTML est indépendante (pas de framework, pas de bundler) et
partage la même feuille de style `style.css`. Le fichier CSS est organisé en
grandes sections numérotées (variables, header/nav, composants, une section
par page, responsive, accessibilité) pour être facile à parcourir.

La barre de navigation se masque en faisant défiler la page vers le bas. Elle
réapparaît en remontant, en plaçant le pointeur près du haut de l'écran ou en
lui donnant le focus au clavier. Le lien « Aller au contenu » permet de passer
directement à la page avec le clavier.

## Lancer le projet en local

Aucune installation n'est nécessaire : ce sont des fichiers HTML/CSS statiques.

- **Le plus simple** : double-clique sur `index.html` pour l'ouvrir dans ton
  navigateur.
- **Recommandé pendant le développement** (pour éviter certains soucis de
  chemins relatifs) : lance un petit serveur local, par exemple avec
  l'extension "Live Server" de VS Code, ou en ligne de commande :

  ```bash
  # Si tu as Python installé
  python3 -m http.server 8000
  # puis ouvre http://localhost:8000
  ```

## Où ajouter ton contenu

Cherche les commentaires `À MODIFIER` dans le code : ils indiquent les
endroits pensés pour être personnalisés (coordonnées de contact, projets de
la page Créations, etc.). Les commentaires `ÉVOLUTION FUTURE` repèrent les
endroits où tu pourras plus tard ajouter du JavaScript ou un backend.

## Prochaines étapes possibles

- Connecter le formulaire de contact à un vrai service d'envoi (ex.
  Formspree, ou un petit backend).
- Remplacer les mini-visuels de la page Créations par de vraies captures de
  projets.
- Ajouter du JavaScript pour des interactions plus poussées (filtrage des
  créations, animations au scroll, etc.).

## Déploiement sur GitHub Pages

1. Crée un dépôt Git et pousse ce dossier dessus.
2. Dans les paramètres du dépôt GitHub, section **Pages**, choisis la branche
   principale (`main`) comme source.
3. Ton site sera disponible à une adresse du type
   `https://ton-pseudo.github.io/nom-du-depot/`.
