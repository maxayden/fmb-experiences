# Francorchamps Motors Experience

Site de génération de leads (FR / NL / EN), même DA que « Ferrari During Winter » et « Volants Rétrofit ».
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

## Parcours
Langue (FR / NL / EN) → concession (Francorchamps Motors Luxembourg ou Brussels) → sélection + coordonnées → merci.
Les cartes affichent uniquement les titres (activités) et les titres + dates (events).

## Un site pour tous les events
Chaque event a son propre QR code : `https://<domaine>/?src=<nom-de-l-event>` (ex. `?src=Autoworld 18.12`).
Le lead arrive dans Notion avec Source = ce nom (sans paramètre : « Site web »). L'option est créée
automatiquement dans Notion, rien à modifier dans le code.

## Concession
Ajouter dans Notion une colonne **Concession** de type *Select* (options : Francorchamps Motors Luxembourg,
Francorchamps Motors Brussels). Tant qu'elle n'existe pas, la concession est écrite en tête du Message.

## Notion
Base dédiée : **Leads Activités & Events 2027** (dans *Francorchamps Motors*)
https://app.notion.com/p/42a27c7708ae8113b5e8d3f710062805

Colonnes : Client, Statut (Nouveau / Contacté / Intéressé / Inscrit / Pas intéressé), Activités, Events 2027,
Email, Téléphone, Langue (FR / NL / EN), Message, Reçu le.

⚠️ Connecter l'intégration Notion à cette base : ouvrir la base → ••• → Connexions → ajouter l'intégration.

## Vercel
Variables d'environnement :
- `NOTION_TOKEN` = secret de l'intégration Notion (la même que pour les autres sites)
- `NOTION_DATABASE_ID` = `42a27c7708ae8113b5e8d3f710062805`

Si l'API échoue, le formulaire bascule sur Formspree (`mgavrezp`) avec le sujet « Nouveau lead — Activités & Events 2027 ».
