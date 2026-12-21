---
title: 'Gandalf : développement full-stack et commercialisation d’un KMS'
description: 'Chez Reboot Conseil : développement full-stack de Gandalf (Vue.js, Node.js), migration du backend vers C# .NET et passage en SaaS multi-tenant.'
summary: 'Fonctionnalités full-stack, migration du backend vers .NET et passage d’un outil interne à un SaaS multi-tenant.'
category: work
client: 'Reboot Conseil'
date: 2024-01-01
period: 'Juillet 2023 – janvier 2024'
stack: ['Vue.js', 'Vuetify', 'Node.js', 'C# / .NET', 'EF Core', 'Sequelize', 'MSSQL', 'Azure DevOps', 'Scrum']
cover: ../../../assets/projects/gandalf-cover.webp
coverAlt: 'Illustration d’une développeuse travaillant sur le KMS Gandalf'
gallery:
  - src: ../../../assets/projects/gandalf-portfolio-card.png
    alt: 'Fiche de compétences d’une consultante dans la fonctionnalité Portfolio'
  - src: ../../../assets/projects/gandalf-home.webp
    alt: 'Page d’accueil de Gandalf avec les derniers posts'
  - src: ../../../assets/projects/gandalf-login.png
    alt: 'Page de connexion de Gandalf par email ou Azure AD'
---

Chez Reboot Conseil, j’ai contribué au développement de **Gandalf**, un KMS (Knowledge Management System) : la plateforme centrale où les équipes partagent et retrouvent les informations clés de l’entreprise. Mon rôle a couvert un large périmètre, du développement full-stack à la migration de l’architecture backend, et m’a permis de participer à la transformation d’un outil interne en produit SaaS commercial.

## Développement des fonctionnalités

Le projet reposait d’abord sur une stack Node.js et Vue.js :

- **Interface** responsive et moderne en Vue.js avec Vuetify.
- **Backend** robuste en Node.js, organisé en contrôleurs et services, avec Sequelize et MSSQL pour l’accès aux données.
- **Fonctionnalités** : un portfolio qui centralise les compétences des consultants, une connexion sécurisée pour les utilisateurs externes, le versioning des contenus et des modules d’administration ([voir le back-office](../gandalf-backlog/)).
- **Agile / Scrum**, avec Azure DevOps pour le suivi, l’intégration et le déploiement continus.

## Migration technique vers .NET

J’ai participé à la migration du backend de Node.js vers une architecture C# .NET plus robuste et plus évolutive :

- réécriture de la logique métier en C# ;
- remplacement de l’ORM Sequelize par **Entity Framework Core**, pour gagner en performance et en sûreté de typage ;
- transition fluide des données et de la logique entre les deux versions.

## Commercialisation et multi-tenant

Avec la maturité du projet, Gandalf est passé d’outil interne à produit SaaS commercial. J’ai contribué à cette transition :

- conception et mise en place d’une **architecture multi-tenant**, qui permet de servir plusieurs clients depuis une instance unique et sécurisée ;
- participation au **marketing** du produit : supports promotionnels comme les flyers et design du site vitrine.
