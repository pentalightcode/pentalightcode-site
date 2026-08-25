# PROGRESS — PENTALIGHTCODE SITE

## ⚠️ Incident (2026-08-25) — crédits Netlify épuisés par ma faute

17 déploiements poussés en une seule session (un par petite modification, sur ce projet et `tobie-v-amadou-roadmap` combinés) ont épuisé les 300 crédits Netlify gratuits du mois (15 crédits/déploiement, tarif réel confirmé sur netlify.com/pricing — 5 déploiements pour ce projet à eux seuls). **Plus aucun déploiement possible jusqu'au 22/09** (renouvellement du cycle de facturation), et Tobie n'a pas les moyens de payer un plan supérieur dans l'immédiat.

Faute reconnue et corrigée dans le CLAUDE.md global (règle 11, discipline de déploiement) : à l'avenir, grouper les changements liés en un seul déploiement au lieu de pousser après chaque petite modification.

## 2026-08-25 (avant l'incident)

- Adresse de contact confirmée par Tobie : `contact@pentalightcode.com` (remplace le provisoire).
- Site déployé sur Netlify (projet `pentalightcode-site`, dépôt `pentalightcode/pentalightcode-site`) et domaine `pentalightcode.com` branché avec HTTPS actif — les 2 derniers points "en suspens" ci-dessous sont donc résolus.
- Logo intégré (recréation SVG du pentagone/étoile fourni par Tobie) dans le header + favicon.
- Produits/réalisations séparés par catégorie ("Nos produits" vs "Réalisations créatives") suite à un retour de Tobie sur le mélange des natures de contenu.
- Section vision enrichie : texte de mission ("Pourquoi PENTALIGHTCODE") + cybersécurité ajoutée comme domaine à part entière (oubliée initialement alors que centrale à l'identité de l'entreprise).

## 2026-08-24

- Scaffold Vite+React créé, séparé de l'académie (port dev 5174).
- Contenu réel vérifié un par un via GitHub/sites live (pas d'invention) :
  - SmartLearn (lien vers `smartlearn05.netlify.app`)
  - Vigie (lien vers `vigie.pentalightcode.com`)
  - Court-métrage IA « Le prix d'un cœur divisé »
- Correction du footer contact de SmartLearn (email + téléphone → `pentalightcode.com`) :
  - D'abord poussé par erreur sur le mauvais dépôt (`pentalightcode/SMARTLEARN_1.9`, qui n'est pas la source du site live).
  - Bon dépôt retrouvé et corrigé : commit `c0e9a62` sur `PENTACODE_HACKBYIFRI_2026`.
  - Dépôt transféré par Tobie vers l'organisation `pentalightcode` (renommé automatiquement `Smartlearn-V1.8` suite à un conflit de nom). Déploiement continu Netlify confirmé toujours actif après transfert.

## Backlog — SmartLearn (à traiter APRÈS la fin de ce projet)

Remonté par Tobie le 24/08 : SmartLearn ne correspond pas encore à ce qu'il prétend être.
- 🐛 Bug bloquant : impossible de se connecter (login cassé).
- ⚠️ Aucune IA réellement intégrée pour l'instant, alors que c'est censé être le cœur du produit (analyse de chapitre, quiz, planning).
- Dépôt réel confirmé : `github.com/pentalightcode/Smartlearn-V1.8` (ex-`PENTACODE_HACKBYIFRI_2026`).

**Ne pas traiter maintenant** — objectif actuel = terminer le site PENTALIGHTCODE. Revenir sur ce chantier une fois ce projet-ci fini.

## En suspens

- Dépôt `pentalightcode/SMARTLEARN_1.9` porte encore le commit erroné (`56a2863`) — pas la source du site live, impact réel nul. Décision de Tobie (25/08) : laisser tel quel, ne pas y toucher.
