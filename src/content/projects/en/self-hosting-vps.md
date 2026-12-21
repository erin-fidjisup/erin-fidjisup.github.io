---
title: 'Self-hosting websites on a VPS'
description: 'Research and production deployment of a self-hosted website solution at Reboot Conseil: VPS, Nginx, Azure CI/CD, Certbot SSL and Application Insights monitoring.'
summary: 'From benchmarking hosting options to an automated VPS deployment with Nginx and CI/CD.'
category: work
client: 'Reboot Conseil'
date: 2023-10-01
period: 'October 2023'
stack: ['VPS', 'Nginx', 'Docker', 'Azure CI/CD', 'Certbot', 'Application Insights', 'Python', 'OVHcloud']
cover: ../../../assets/projects/vps-cover.webp
coverAlt: 'Illustration of a web hosting workstation'
gallery:
  - src: ../../../assets/projects/vps-nginx.webp
    alt: 'Illustration of an Nginx web server in a datacenter'
  - src: ../../../assets/projects/vps-monitoring.webp
    alt: 'Illustration of a monitoring room with dashboards'
---

The goal of this project was to **self-host the company’s websites on a Virtual Private Server (VPS)**, with as much automation as possible in the deployment.

## Research phase

I first compared the options available to understand the requirements and their trade-offs: turnkey hosting solutions, a VPS, a Kubernetes cluster, or private cloud hosting.

## Implementation

- **Testing** on a VPS with an **Nginx** web server.
- **Production deployment** on the VPS through **Azure CI/CD** pipelines.
- **Automatic renewal of SSL certificates** with **Certbot**.
- **Monitoring** with **Azure Application Insights**.
- **Domain names** managed through **OVHcloud**.

A key part of the project was a **Python script that streamlines the deployment** process, making each release both efficient and reliable.
