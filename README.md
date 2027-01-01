# Portfolio — KOUMAI Abdel-Aziz

Portfolio personnel d'**Ingénieur Infrastructure · Data · DevOps** conçu avec **React + TypeScript + Vite + Tailwind CSS**, basé sur l'esthétique du template **Raven** et intégrant la section contact sombre inspirée de **Folio Tailwind**.

## Lancer en local

```bash
npm install
npm run dev
```

## Build de production

```bash
npm run build
```

## Ajouter votre photo professionnelle plus tard

1. Placez votre photo professionnelle dans le dossier `public/` (par exemple `public/photo-pro.jpg`).
2. Ouvrez `src/data/portfolioData.ts` et remplacez :
   ```ts
   photoUrl: null as string | null,
   ```
   par :
   ```ts
   photoUrl: '/photo-pro.jpg',
   ```

## Déploiement sur Vercel

Le projet est déjà configuré pour **Vercel** via `vercel.json` (`framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`).
Il suffit de pousser sur GitHub (`https://github.com/Profzen/portfolio`) puis d'importer le dépôt dans Vercel : le déploiement se fait automatiquement sans configuration supplémentaire.
