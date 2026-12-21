---
title: 'Revizio: a Playwright end-to-end testing suite for an LMS'
description: 'Design of a Playwright end-to-end testing suite in TypeScript for Revizio, a React learning management system (LMS): reliability and regression testing.'
summary: 'Playwright E2E tests in TypeScript and better testability of the React frontend.'
category: work
client: 'Revizio, online learning management system (LMS)'
date: 2025-06-01
period: 'From February 2024'
stack: ['Playwright', 'TypeScript', 'React', 'End-to-end testing', 'Quality assurance', 'CI/CD']
cover: ../../../assets/projects/revizio-cover.webp
coverAlt: 'Illustration of a developer writing automated tests for Revizio'
gallery:
  - src: ../../../assets/projects/revizio-admin.webp
    alt: 'The Revizio admin interface: the list of subjects (in French)'
  - src: ../../../assets/projects/revizio-playwright.webp
    alt: 'Running the tests in the Playwright UI: passing login scenarios'
  - src: ../../../assets/projects/revizio-test-code.webp
    alt: 'Excerpt of a Playwright test in TypeScript: an administrator creates a user'
---

I joined the **Revizio** project to improve the quality and stability of this modern learning management system (LMS). The platform was already functional, but it had no automated tests, which made it hard to catch regressions and ensure reliability with each new release.

My mission was to design and implement a comprehensive **end-to-end (E2E)** testing suite from the ground up with **Playwright**.

## My technical contributions

- **Writing test scenarios**: a wide range of automated tests in TypeScript covering all critical user workflows: login, course enrollment, content navigation, quiz completion and administrative functions.
- **Improving frontend testability**: I modified the existing React (TypeScript) frontend to add stable test IDs and other attributes, so Playwright can select UI elements reliably. This work in the frontend code was essential to get non-brittle tests.

## Outcome and impact

- **Increased reliability**: a much lower risk of shipping bugs to production.
- **Developer efficiency**: manual regression testing is automated, freeing up development time.
- **Greater confidence**: the team ships new features faster, on a stable foundation.
