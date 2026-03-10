# CONTEXT

## But du Projet
"hemophile.fr" est un portail d'information médical sur l'hémophilie, proposant des parcours adaptés à la fois au grand public et aux professionnels de santé.

## Sitemap Prévu
1. Accueil
2. Comprendre
3. Quotidien (Sports, Droits, Ecole, Voyages)
4. Ressources/Blog
5. Pros
6. Urgences

## État Actuel
- Nuxt.js et Tailwind CSS sont configurés.
- L'arborescence et le routage complet des pages sont en place (`pages/` et `layouts/`).
- Composants UI de base intégrés (AppHeader, AppFooter, HeroBanner).
- Le layout par défaut et la page d'accueil ont été mis à jour pour utiliser ces composants globaux.
- Session 3.5 : Correction d'urgence : Le fichier `assets/css/tailwind.css` a été créé à la racine et lié correctement dans `nuxt.config.ts` pour résoudre un crash au build.
- Hotfix appliqué : Création de assets/css/tailwind.css pour résoudre l'erreur de build.
- Hotfix : Création du fichier tailwind.css manquant et vérification de nuxt.config.ts. Correction : placement dans app/assets/css/ pour une compatibilité Nuxt 4 (`~/` alias pointe vers srcDir/app).
- Pages statiques majeures intégrées : Création du contenu visuel et textuel pour les pages "comprendre", "droits", et "pros" (Session 4 finalisée).
- Hotfix de l'API sports.ts appliqué. API articles.ts créée et page ressources/index.vue dynamisée.
- API News créée et intégrée sur l'accueil et les ressources.
- SEO et Analytics configurés, application prête pour la production.
- Session 8 : Enrichissement du contenu médical (Comprendre, École, Voyages).
- Session 9 : Ajout d'une barre de recherche et de filtres réactifs sur l'annuaire des sports.

## Prochaines Étapes
- Session 10 : Préparation et Déploiement sur VPS OVH (Debian/NGINX).
