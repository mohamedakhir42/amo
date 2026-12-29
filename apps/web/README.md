# AMO — plateforme institutionnelle

Vitrine institutionnelle Astro pour l'Association Marocaine de l'Orphelin.

## Stack
- Astro 5
- React 19 pour les formulaires interactifs
- Tailwind CSS 4 (via le plugin Vite)
- TypeScript
- Lucide React

## Démarrer
```bash
npm install
npm run dev
```
Ouvrir l'URL indiquée par Astro (généralement http://localhost:4321).

## Production
```bash
npm run check
npm run build
npm run preview
```

## Structure
- `src/pages/` : pages publiques
- `src/components/` : navigation, pied de page, formulaire React
- `src/layouts/` : layout global et métadonnées
- `src/data/` : événements et actualités éditoriales
- `src/styles/` : design system et styles globaux

## À personnaliser avant publication
1. Remplacer les photographies de démonstration par des photos AMO autorisées.
2. Vérifier les coordonnées et les informations institutionnelles.
3. Compléter les actualités avec des articles réels et datés.
4. Confirmer les dates exactes des événements auprès de l'équipe AMO.
5. Connecter les formulaires à un backend (API, CRM ou service de formulaires) pour enregistrer les demandes.
6. Ajouter les mentions légales, politique de confidentialité et consentement RGPD / loi marocaine 09-08 adaptés.
7. Configurer le domaine, les analytics respectueux de la vie privée et le référencement.

## Important — formulaires
Les formulaires fournis sont fonctionnels côté interface : validation, choix du parcours et préparation d'un e-mail vers `contact@orphemaroc.com`. Ils ne stockent aucune donnée sur un serveur. Pour recevoir et gérer les demandes automatiquement, branchez un backend sécurisé avant la mise en production.

## Contenu et dates
Le contenu institutionnel est synthétisé à partir de la présentation AMO fournie. Les rendez-vous sont affichés par période (mois/saison) conformément au document, sans inventer d'année ni de date précise. Les actualités sont des emplacements éditoriaux à remplacer par de vraies publications.
