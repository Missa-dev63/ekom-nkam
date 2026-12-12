# Ekom-Nkam — destination touristique

Site de promotion d’**Ekom-Nkam** (Baré-Bakem, Moungo, Cameroun) : histoire, culture et danses, gastronomie, restaurants, lieux à voir, chutes de Tarzan, expériences et hébergements.

Slogan : **Ekom-Nkam : les chutes de Tarzan, l’âme du Moungo.**

Projet citoyen — hommage au MINTOUL. Ce n’est **pas** un site officiel.

## Stack

Next.js App Router · TypeScript · Tailwind · Framer Motion · GSAP/Lenis · Lucide · react-hook-form + Zod · Nodemailer

## Installation

```bash
npm install
cp .env.example .env.local
npm run dev
```

→ [http://127.0.0.1:3000](http://127.0.0.1:3000)

## Contenu éditable

| Sujet | Fichier |
|---|---|
| Navigation | `content/navigation.json` |
| Accueil | `content/home.json` |
| Lieux à voir | `content/lieux.json` |
| Gastronomie | `content/gastronomie.json` |
| Restaurants | `content/restaurants.json` |
| Expériences | `content/experiences.json` |
| Hébergements | `content/hebergements.json` |
| Pages MD | `content/**/*.md` |

Les fiches marquées **À confirmer** attendent une validation terrain (tarifs, restos, contacts).

## Scripts

```bash
npm run dev
npm run build
npm run start
```
