# PROGRESS — PENTALIGHTCODE SITE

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

- Dépôt `pentalightcode/SMARTLEARN_1.9` porte encore le commit erroné (`56a2863`) — pas la source du site live, impact réel nul, mais à nettoyer un jour si besoin.
- Email de contact du site PENTALIGHTCODE : provisoire (`geduldamadou@gmail.com`) en attendant que Tobie confirme une adresse dédiée.
- Déploiement du site PENTALIGHTCODE sur Netlify + DNS `pentalightcode.com` : pas encore fait.
