---
title: 'Auto-hébergement de sites web sur un VPS'
description: 'Étude et mise en production d’une solution d’auto-hébergement de sites chez Reboot Conseil : VPS, Nginx, CI/CD Azure, SSL Certbot et supervision Application Insights.'
summary: 'Du comparatif des hébergements au déploiement automatisé sur VPS avec Nginx et CI/CD.'
category: work
client: 'Reboot Conseil'
date: 2023-10-01
period: 'Octobre 2023'
stack: ['VPS', 'Nginx', 'Docker', 'Azure CI/CD', 'Certbot', 'Application Insights', 'Python', 'OVHcloud']
cover: ../../../assets/projects/vps-cover.webp
coverAlt: 'Illustration d’un poste de travail dédié à l’hébergement web'
gallery:
  - src: ../../../assets/projects/vps-nginx.webp
    alt: 'Illustration d’un serveur web Nginx dans un datacenter'
  - src: ../../../assets/projects/vps-monitoring.webp
    alt: 'Illustration d’une salle de supervision avec des tableaux de bord'
---

L’objectif de ce projet était d’**auto-héberger les sites web de l’entreprise sur un serveur privé virtuel (VPS)**, en automatisant au maximum le déploiement.

## Phase d’étude

J’ai d’abord comparé les solutions possibles pour cerner le besoin et leurs compromis : solutions clés en main, VPS, cluster Kubernetes ou hébergement en cloud privé.

## Mise en œuvre

- **Tests** sur un VPS avec un serveur web **Nginx**.
- **Mise en production** sur le VPS via des pipelines **Azure CI/CD**.
- **Renouvellement automatique des certificats SSL** avec **Certbot**.
- **Supervision** avec **Azure Application Insights**.
- **Noms de domaine** gérés chez **OVHcloud**.

Un point clé du projet a été le développement d’un **script Python qui simplifie le déploiement**, pour des mises en production à la fois rapides et fiables.
