# Site VENSORA — version 3 (statique)

Site 100 % statique (HTML, CSS, JavaScript) : pas de serveur ni de base de données. Slogan : « Votre savoir, votre avenir. »
Compatible GitHub et Cloudflare Pages. Direction artistique : Glassmorphism Premium (clair, verre dépoli, bleu avec retenue).

## Fonctionnel dès la publication
- Accueil, « Nos divisions », six pages de division, À propos, Assistance, pages légales (squelettes), page 404.
- Boutique : recherche par nom et mots-clés (insensible aux accents et aux majuscules), filtres division et catégorie, fiches `/boutique/nom-du-produit`, statuts `publie` / `indisponible` / `brouillon`, achat par lien Chariow.
- Boutique Chariow officielle (https://iacyipdf.mychariow.market) : boutons sur l'accueil et la page Boutique, ouverts dans un nouvel onglet.
- Assistance : WhatsApp (+243, message prérempli) et e-mail.
- Espace client, partie « Apparence » : thème clair/sombre, 4 couleurs, réinitialisation. **Enregistré sur l'appareil seulement** (pas synchronisé entre appareils).
- Guide VENSORA (personnage officiel) : une apparition unique sur l'accueil, fermable, jamais répétée après fermeture.

## Non activé (affiché comme tel sur le site)
- Connexion, inscription, achats/commandes, favoris, profil et photo, notifications : demandent un service de comptes (base de données + authentification, par exemple Supabase). Les pages existent, les champs sont bloqués.
- Pages légales : en cours de rédaction, non indexées. Il faut les informations du propriétaire.
- Poses du personnage « présentation », « explication », « orientation », « assistance » : images à fournir (voir plus bas).

## Contenu du dossier
- `index.html`, `divisions/`, `boutique/`, `produit.html` (modèle de fiche), `a-propos/`, `assistance/`, `espace-client/`, `connexion/`, `inscription/`, `mentions-legales/`, `confidentialite/`, `conditions/`, `remboursement/`, `404.html`.
- `products.json` : tous les produits. `config.js` : numéro WhatsApp et e-mail.
- `style.css` (design, thèmes), `script.js` (boutique), `prefs.js` (préférences), `guide.js` (guide).
- `assets/` : logo (`logo.webp` clair, `logo-dark.webp` sombre), `img/` (images des divisions et de l'accueil), `perso/` (personnage), icônes.
- `_redirects`, `_headers` : réglages Cloudflare Pages. `sitemap.xml`, `robots.txt`.
- `tools/generate.py` : régénère toutes les pages HTML et `sitemap.xml`. Il écrase les modifications faites à la main dans ces pages : modifiez le script, pas les pages, puis lancez `python3 tools/generate.py`.

## Ajouter un produit
1. Dans `products.json`, copiez un bloc `{ ... }` dans la liste `products` (séparés par une virgule).
2. Remplissez `slug` (minuscules, tirets, ne jamais le changer ensuite), `name`, `division` (`ebooks`, `formations`, `marketing-digital`, `creation-video`, `ia-automatisation`, `logiciels-applications`), `category`, `description`, `benefits`, `format`, `price` (nombre), `currency`, `keywords`, `cover`, `chariow_url` (lien Chariow du produit, commençant par `https://`).
3. `cover` : image `.webp` dans `assets/produits/` (800 px, moins de 60 Ko), écrite `/assets/produits/nom.webp`.
4. `status` : `brouillon` (invisible), `publie` (visible et achetable), `indisponible` (visible, achat bloqué).
5. Ajoutez `https://…/boutique/slug` au `sitemap.xml` pour le référencement.

## Activer une division
Dans `tools/generate.py`, ajoutez son identifiant à `OPERATIONAL`, puis relancez le script.

## Personnage : ajouter ou remplacer une pose
Déposez l'image (WebP, fond transparent, même personnage et même tenue) dans `assets/perso/`, puis dans `assets/perso/poses.json` renseignez `fichier` et passez `statut` à `disponible`. Les poses `assistance` (page Assistance) et `explication` (page Espace client) s'afficheront alors automatiquement, une fois par visiteur. L'image maître est `assets/perso/vensora-master.webp`.

## Publier sur Cloudflare Pages
1. Sur dash.cloudflare.com : **Workers & Pages → Create → Pages → Upload assets**.
2. Nommez le projet (ex. `vensora-v3-test`), envoyez `vensora-site-v3.zip` sans le dézipper, puis **Deploy**.
3. Vérifiez sur l'adresse `https://vensora-v3-test.pages.dev` (liste de contrôle ci-dessous).
4. Pour mettre à jour `vensora.pages.dev` (lié à GitHub) : remplacez les fichiers du dépôt par le contenu du ZIP (dézippé, à la racine) et validez le commit ; Cloudflare redéploie seul.
5. Si l'adresse finale diffère de `vensora.pages.dev`, mettez à jour `sitemap.xml`, `robots.txt` et les balises de partage (adresse écrite en dur dans `tools/generate.py`, variable `BASE`).

## À vérifier après publication (non testable en local)
- `/boutique/` s'ouvre sans erreur et `/boutique/nom-du-produit` affiche la fiche (règle `_redirects`).
- Un lien direct vers une page inconnue affiche la page 404.
- Aucune erreur en console (les en-têtes de sécurité `_headers` sont appliqués par Cloudflare).
- Temps de chargement sur un vrai réseau mobile.
