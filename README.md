# Activités & Events 2027 — Francorchamps Motors

Site de génération de leads (FR / NL), même DA que « Ferrari During Winter » et « Volants Rétrofit ».
Le visiteur coche les activités pilotage et/ou les events 2027 qui l'intéressent, laisse ses coordonnées, et le lead arrive dans Notion.

## Fichiers
- `index.html` — page (choix de langue → sélection + coordonnées → merci)
- `fm-logo.png` — logo Francorchamps Motors
- `api/lead.js` — fonction Vercel qui crée une page dans Notion

## Contenu
- Activités : Corso Pilota, Club Challenge, Club Competizioni GT
- Events 2027 : Villa d'Este / FuoriConcorso (21–23 mai), 1000 Miglia Centenary (24–29 mai),
  Casa Maria Luigia (18–20 juin), Monterey Car Week (12–15 août), Bricchi e Ciabòt (30 sept.–3 oct.)

Pour ajouter / renommer une activité ou un event : modifier `ACTIVITIES` / `EVENTS` dans `index.html`
**et** dans `api/lead.js`, et ajouter l'option correspondante dans Notion (le libellé doit être identique).

## Event Mérode — 03.12.2026
La page d'accueil souhaite la bienvenue aux invités du Mérode (FR + NL).
Le QR code doit pointer vers `https://<domaine>/?src=merode` : les leads arrivent alors dans Notion
avec Source = « Mérode 03.12.2026 » (sans le paramètre : « Site web »).
Pour un autre event : ajouter une entrée dans `SOURCES` (index.html), dans `SOURCES` (api/lead.js) et l'option dans Notion.

## Notion
Base dédiée : **Leads Activités & Events 2027** (dans *Francorchamps Motors*)
https://app.notion.com/p/42a27c7708ae8113b5e8d3f710062805

Colonnes : Client, Statut (Nouveau / Contacté / Intéressé / Inscrit / Pas intéressé), Activités, Events 2027,
Email, Téléphone, Langue, Message, Reçu le.

⚠️ Connecter l'intégration Notion à cette base : ouvrir la base → ••• → Connexions → ajouter l'intégration.

## Vercel
Variables d'environnement :
- `NOTION_TOKEN` = secret de l'intégration Notion (la même que pour les autres sites)
- `NOTION_DATABASE_ID` = `42a27c7708ae8113b5e8d3f710062805`

Si l'API échoue, le formulaire bascule sur Formspree (`mgavrezp`) avec le sujet « Nouveau lead — Activités & Events 2027 ».

En ligne : https://fmb-experiences.vercel.app
Leads : Notion > Francorchamps Motors Edition > Leads Event
