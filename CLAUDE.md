# Coooook — Site personnel de recettes de cuisine

## Description
Site de recettes de cuisine personnel en HTML/CSS/JS pur. Pas de framework, pas de build step. On ouvre directement les fichiers HTML dans le navigateur. Tout le contenu est en **français**.

## Structure du projet
```
Coooook/
├── index.html           # Page d'accueil — grille de recettes
├── style.css            # CSS global partagé
├── script.js            # JS — recalcul dynamique des portions
├── CLAUDE.md            # Ce fichier
├── [images].jpg         # Photos des recettes (à la racine)
└── recettes/
    └── [slug].html      # Une page par recette
```

## Procédure pour ajouter une nouvelle recette

### Étape 1 : Préparer l'image
- Placer la photo à la racine du projet (ex: `tiramisu.jpg`)
- Format JPG, taille raisonnable

### Étape 2 : Créer la page recette
- Copier une recette existante (ex: `recettes/pao-de-deus.html`) comme base
- Adapter : titre, description, image, ingrédients, étapes
- **IMPORTANT** : Chaque ingrédient doit avoir les data-attributes pour le recalcul des portions :
  ```html
  <li class="ingredient" data-base-quantity="250" data-unit="g">
      <span class="ingredient__quantity">250</span> <span class="ingredient__unit">g</span> de farine de blé
  </li>
  ```
- Pour les ingrédients sans quantité précise (ex: "sucre glace pour finition"), ne pas mettre de data-base-quantity
- Le conteneur des portions porte `data-default-portions="X"` avec X = le nombre de portions de base de la recette

### Étape 3 : Ajouter la carte dans index.html
- Ajouter un bloc `<a>` avec la classe `recipe-card` dans la grille, **avant** le commentaire `<!-- NOUVELLE RECETTE ICI -->`
- Format :
  ```html
  <a href="recettes/[slug].html" class="recipe-card">
      <img src="[image].jpg" alt="[Nom de la recette]" loading="lazy">
      <div class="recipe-card__content">
          <h2>[Nom de la recette]</h2>
          <p>[Courte description]</p>
          <div class="recipe-card__meta">
              <span>[X] portions</span>
              <span>[Temps total]</span>
          </div>
      </div>
  </a>
  ```

## Conventions
- **Langue** : tout en français
- **Slugs** : minuscules, tirets (ex: `pao-de-deus`, `tarte-aux-pommes`)
- **Images** : à la racine, nommées comme le slug (ex: `pao-de-deus.jpg`)
- **Unités** : grammes (g), millilitres (ml), cuillères à café (c. à café), cuillères à soupe (c. à soupe), unité(s)
- **CSS/JS** : fichiers partagés, chemins relatifs (`../style.css` depuis les recettes)
- **L'utilisateur fournit la recette** : utiliser EXACTEMENT les instructions données, ne pas aller chercher d'autres recettes en ligne
