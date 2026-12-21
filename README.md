# Portfolio – Erin Supiot

Site personnel bilingue : <https://erin-fidjisup.github.io/> (français) et <https://erin-fidjisup.github.io/en/> (anglais).

Construit avec [Astro](https://astro.build) : le site est 100 % statique, sans JavaScript de framework, avec des images converties en WebP et redimensionnées au build. Il est publié sur GitHub Pages par GitHub Actions.

## Prérequis

- Node.js **22.23 ou plus récent** (recommandé : 24, voir `.nvmrc`).
  Avec nvm-windows : `nvm install 24` puis `nvm use 24` (dans un terminal administrateur).

## Commandes

| Commande          | Action                                                    |
| ----------------- | --------------------------------------------------------- |
| `npm install`     | Installe les dépendances                                  |
| `npm run dev`     | Serveur de développement sur <http://localhost:4321>      |
| `npm run build`   | Génère le site dans `dist/`                               |
| `npm run preview` | Sert `dist/` en local pour vérifier le build              |
| `npm run check`   | Vérifie les types et le contenu (lancé aussi en CI)       |

## Modifier le contenu

| Je veux changer…                                                  | Fichier                                   |
| ----------------------------------------------------------------- | ----------------------------------------- |
| Email, téléphone, LinkedIn, GitHub, disponibilité                 | `src/data/profile.ts` (objet `profile`)   |
| CV, compétences, services, témoignages, titre et description SEO  | `src/data/profile.ts` (objet `content`, FR et EN) |
| Un projet                                                         | `src/content/projects/fr/<slug>.md` et `src/content/projects/en/<slug>.md` |
| Les textes de l'interface (menu, boutons…)                        | `src/i18n/ui.ts`                          |
| Le style                                                          | `src/styles/global.css`                   |
| L'image de partage (LinkedIn, Slack…)                             | `public/og-image.jpg` (1200 × 630)        |

### Ajouter un projet

1. Déposer les images dans `src/assets/projects/` (JPG, PNG ou WebP, Astro les optimise).
2. Créer `src/content/projects/fr/mon-projet.md` et `src/content/projects/en/mon-projet.md` (même nom de fichier dans les deux langues pour qu'ils soient liés) :

```md
---
title: 'Titre du projet'
description: 'Description de 120 à 160 caractères, utilisée par Google et les réseaux sociaux.'
summary: 'Une ligne affichée sur la carte du projet.'
category: work # freelance, startup, work ou school
client: 'Entreprise ou contexte'
date: 2025-06-01 # sert au tri (le plus récent en premier)
period: 'Juin 2025'
stack: ['React', 'Node.js']
cover: ../../../assets/projects/mon-projet.jpg
coverAlt: 'Ce que montre l’image'
featured: false # true pour l'afficher en premier
gallery:
  - src: ../../../assets/projects/mon-projet-2.png
    alt: 'Ce que montre l’image'
links:
  - label: 'Voir le site'
    url: 'https://exemple.com'
---

Le texte du projet en Markdown (titres `##`, listes, **gras**…).
```

Le build échoue avec un message clair si un champ manque, si une image est introuvable ou si la description est trop longue.

## Structure

```text
src/
├── assets/            images optimisées au build (portrait, fond, logo, projets)
├── components/        en-tête, pied de page, SEO, icônes, carte projet
├── content/projects/  un fichier Markdown par projet et par langue
├── content.config.ts  schéma des projets (champs obligatoires)
├── data/profile.ts    contenu du CV (FR + EN) et coordonnées
├── i18n/ui.ts         textes de l'interface et chemins par langue
├── layouts/           gabarit HTML commun
├── lib/               lecture et tri des projets
├── pages/             routes : /, /en/, /projets/<slug>/, /en/projects/<slug>/, 404
├── styles/            CSS global et polices
└── views/             pages d'accueil et de projet (partagées entre les langues)
public/                fichiers copiés tels quels : favicons, og-image, robots.txt
```

## SEO en place

- `<title>` et meta description uniques par page, URL canonique, balises `hreflang` FR/EN.
- Open Graph et Twitter Cards (image de partage 1200 × 630, image de couverture pour chaque projet).
- Données structurées JSON-LD : `ProfilePage` + `Person` (accueil), `CreativeWork` + `BreadcrumbList` (projets).
- `sitemap-index.xml` généré automatiquement et `robots.txt`.
- Une vraie page HTML indexable par projet (avant, les projets ne s'ouvraient que dans une lightbox).
- Les anciennes URL (`/St-500.html`, `/gandalf.html`…) redirigent vers les nouvelles pages : voir `legacyPages` dans `astro.config.mjs`.

## Déploiement

Réglage à faire une seule fois sur GitHub : **Settings → Pages → Build and deployment → Source : GitHub Actions**.

Ensuite, chaque push sur `master` lance `.github/workflows/deploy.yml` : vérification, build, puis publication.

Après la mise en ligne, soumettre `https://erin-fidjisup.github.io/sitemap-index.xml` dans [Google Search Console](https://search.google.com/search-console) pour accélérer l'indexation.
