# Site VENSORA — version 1 (statique)

Site 100 % statique (HTML, CSS, JavaScript). Pas de serveur, pas de base de données.
Slogan : « Votre savoir, votre avenir. » — Palette : #080D18, #14213D, #246BFD, #F4F6FA.

## Contenu du dossier
- `index.html` : accueil. `divisions/` : page « Nos divisions » + 6 pages. `boutique/` : catalogue. `produit.html` : modèle de fiche produit (affichée sur `/boutique/nom-du-produit`).
- `a-propos/`, `assistance/` : pages d'information. `mentions-legales/`, `confidentialite/`, `conditions/`, `remboursement/` : **en cours de rédaction, non indexées**.
- `products.json` : **tous les produits** (voir plus bas). `config.js` : numéro WhatsApp et e-mail.
- `style.css`, `script.js` : styles et logique (recherche, filtres, fiches produits).
- `assets/` : logo et icônes. `_redirects`, `_headers` : réglages Cloudflare Pages. `sitemap.xml`, `robots.txt`, `404.html`.
- `tools/generate.py` : outil facultatif qui régénère les pages HTML (il écrase les modifications faites à la main dans ces pages).

## Ajouter un produit (sans toucher au reste)
La boutique est vide : `"products": []` dans `products.json`. Pour ajouter un produit, mettez un bloc entre les crochets (une virgule entre deux blocs) :

```json
{
  "slug": "nom-du-produit",
  "name": "Nom du produit",
  "division": "ebooks",
  "category": "Ebook",
  "description": "Description courte.",
  "benefits": ["Bénéfice 1", "Bénéfice 2"],
  "format": "PDF",
  "price": 5000,
  "currency": "FCFA",
  "cover": "/assets/produits/nom-du-produit.webp",
  "chariow_url": "https://...",
  "keywords": ["mot", "autre mot"],
  "status": "publie"
}
```
- `slug` : minuscules et tirets, **à ne plus changer** après publication.
- `division` : `ebooks`, `formations`, `marketing-digital`, `creation-video`, `ia-automatisation` ou `logiciels-applications`.
- `price` : un nombre sans guillemets. `cover` : image `.webp` (800 px, moins de 60 Ko) placée dans `assets/produits/` ; sans image, une lettre s'affiche.
- `status` : `brouillon` (invisible), `publie` (visible + bouton Acheter maintenant), `indisponible` (visible, achat bloqué).
- **Validation** : un produit `publie` dont `chariow_url` n'est pas un lien `https://` d'un domaine Chariow (`mychariow.market`, `chariow.com`, réglables dans `config.js`) n'apparaît pas dans la boutique. L'outil facultatif `python3 tools/validate_products.py` signale aussi les autres erreurs (slug en double, division inconnue, prix manquant…).
- Pour qu'un produit soit proposé aux moteurs de recherche, ajoutez son adresse `https://…/boutique/slug` dans `sitemap.xml`.

## Activer une division
Dans `tools/generate.py`, ajoutez son identifiant à `OPERATIONAL` puis relancez le script (ou demandez-le-moi). Aujourd'hui, toutes sont « Bientôt disponible ».

## WhatsApp et e-mail
- `config.js` : numéro WhatsApp et e-mail d'assistance, affichés publiquement (contact professionnel). Pour désactiver le bouton, videz `whatsapp` : il affichera « bientôt disponible ».
- Le numéro est visible par les visiteurs et dans le dépôt public.
- Le bouton ouvre une conversation avec un message prérempli ; le visiteur appuie lui-même sur Envoyer.

## Logo
Fichier `assets/logo.webp` (fond transparent, extrait du visuel officiel). Pour le changer plus tard : remplacez ce fichier par le nouveau logo en conservant le même nom, de proportions similaires (largeur environ 4,7 × la hauteur), et remplacez `assets/favicon-48.png`, `assets/icon-192.png`, `assets/apple-touch-icon.png`, `assets/og-image.jpg`.

## Publier sur Cloudflare Pages depuis un téléphone
Les noms de menus peuvent varier un peu.
1. Sur Android, ouvrez dash.cloudflare.com (mode « Site pour ordinateur » conseillé) et connectez-vous.
2. **Workers & Pages → Create → Pages → Upload assets** (téléchargement direct).
3. Donnez un nom au projet (ex. `vensora-test`), puis envoyez `vensora-site-v2.zip` tel quel (ne le dézippez pas). Validez avec **Deploy**.
4. Ouvrez l'adresse `https://vensora-test.pages.dev` et vérifiez : menu, divisions, boutique vide, assistance, logo.
5. Ce nouveau projet est indépendant de l'ancien `vensora.pages.dev` : vous pouvez tout vérifier sans rien casser. Mettre le site sur `vensora.pages.dev` (qui est lié à GitHub) demande de remplacer les fichiers du dépôt : demandez-moi de vous guider à ce moment-là.
6. Si le nom final du site n'est pas `vensora.pages.dev`, les adresses du sitemap, des balises de partage et de robots.txt doivent être mises à jour (une ligne à me demander).

## Mises à jour
Pour un nouvel envoi : créez un nouveau déploiement dans le même projet (**Create deployment**) avec le nouveau ZIP.
