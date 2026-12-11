# Site VENSORA

Site 100 % statique (HTML, CSS, JavaScript), sans serveur ni base de données. Compatible GitHub et Cloudflare Pages.
Identité : Graphite & Soft Coral, glassmorphism premium. Slogan : « Votre savoir, votre avenir. »

## Contenu
- Pages : accueil, `divisions/` (6 divisions), `boutique/`, `produit.html` (fiche chargée par `/boutique/<slug>`), `a-propos/`, `assistance/`, `espace-client/`, pages légales provisoires, `404.html`.
- `products.json` : catalogue (statuts `brouillon`, `publie`, `indisponible`). `config.js` : WhatsApp et e-mail.
- `style.css`, `script.js` (boutique, contact), `prefs.js` (thème et couleur d'accent, enregistrés sur l'appareil).
- `assets/` : logo (clair et sombre), images des divisions, personnage, icônes. `_headers`, `_redirects`, `robots.txt`, `sitemap.xml`.
- `tools/generate.py` : régénère toutes les pages et le sitemap. Modifiez le script, pas les pages : `python3 tools/generate.py`.

## Ce qui est réellement actif
Recherche sans accents, filtres, fiches produit, achat par lien Chariow, WhatsApp et e-mail, préférences d'apparence.
Non actif (affiché comme tel) : connexion, inscription, favoris, profil. Pages légales : provisoires et non indexées.

## Ajouter un produit
Dans `products.json`, ajoutez un bloc à `products` : `slug` (minuscules et tirets, ne jamais le changer), `name`, `division`, `category`, `description`, `benefits`, `format`, `price`, `currency`, `keywords`, `cover` (image `/assets/produits/nom.webp`, optionnelle), `chariow_url` (https), `status`. Ajoutez l'adresse `/boutique/slug` dans `tools/generate.py` si vous voulez la référencer dans le sitemap.

## Images à fournir
- Division **Formations** et division **Création vidéo** : déposer `assets/img/formations.webp` et `assets/img/creation-video.webp` (1200×675), puis dans `tools/generate.py` remplacer `None` par le nom du fichier pour ces deux divisions et relancer le script.

## Vérifier après déploiement
`/boutique/` s'ouvre, `/boutique/<slug>` affiche la fiche (règle `_redirects`), une adresse inconnue affiche la 404, aucune erreur en console, temps de chargement sur réseau mobile.
