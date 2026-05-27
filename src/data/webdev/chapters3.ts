import type { Chapter } from '../chapters'

export const chapters: Chapter[] = [
  {
    id: 216,
    slug: 'bootstrap-mise-en-page',
    title: 'Bootstrap : Mise en Page',
    subtitle: 'Maitriser le systeme de grille, les conteneurs, les breakpoints et les classes utilitaires de Bootstrap',
    icon: 'LayoutGrid',
    color: '#06b6d4',
    duration: '45 min',
    level: 'Intermediaire',
    videoId: 'lGk5GJlW0Pc',
    sections: [
      {
        title: 'Introduction a Bootstrap et installation',
        content: `Bootstrap est le framework CSS le plus utilise au monde. Cree par Twitter en 2011, il fournit un ensemble de composants et d'utilitaires qui accelerent considerablement le developpement frontend.

### Pourquoi Bootstrap ?

| Avantage | Description |
|----------|-------------|
| **Rapidite** | Composants prets a l'emploi, pas besoin de tout coder from scratch |
| **Responsive** | Grille 12 colonnes adaptative integree |
| **Coherence** | Design uniforme sur tous les navigateurs |
| **Documentation** | Excellente doc officielle avec exemples |
| **Communaute** | Milliers de themes, extensions et tutoriels |

### Installation via CDN

La methode la plus rapide pour demarrer :

\`\`\`html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mon projet Bootstrap</title>
  <!-- CSS Bootstrap -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
        rel="stylesheet">
</head>
<body>
  <h1 class="text-center mt-5">Hello Bootstrap !</h1>

  <!-- JS Bootstrap (Bundle inclut Popper.js) -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js">
  </script>
</body>
</html>
\`\`\`

### Installation via npm (projets modernes)

Pour les projets avec un bundler (Vite, Webpack) :

\`\`\`bash
# Installer Bootstrap
npm install bootstrap

# Optionnel : installer Sass pour personnaliser les variables
npm install sass
\`\`\`

\`\`\`javascript
// main.js — importer Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
\`\`\`

### Personnalisation avec Sass

Bootstrap est entierement personnalisable via les variables Sass :

\`\`\`scss
// custom.scss — surcharger AVANT l'import Bootstrap
$primary: #0d6efd;
$secondary: #6c757d;
$font-family-base: 'Inter', sans-serif;
$border-radius: 0.5rem;
$enable-rounded: true;

// Importer Bootstrap apres les surcharges
@import "bootstrap/scss/bootstrap";
\`\`\`

> **Bonne pratique :** Utilisez toujours la meta viewport \`width=device-width, initial-scale=1\` dans le \`<head>\`. Sans elle, le responsive ne fonctionnera pas correctement sur mobile.`
      },
      {
        title: 'Le systeme de grille 12 colonnes',
        content: `Le coeur de Bootstrap est son systeme de grille flexible base sur Flexbox. Il divise l'espace en **12 colonnes** que vous repartissez selon vos besoins.

### Structure de base

La grille suit toujours la hierarchie : **container > row > col**.

\`\`\`html
<div class="container">
  <div class="row">
    <div class="col-6">Moitie gauche</div>
    <div class="col-6">Moitie droite</div>
  </div>
</div>
\`\`\`

### Classes de colonnes

| Classe | Largeur | Exemple |
|--------|---------|---------|
| \`col\` | Automatique (equitable) | 3 \`col\` = 3 x 33% |
| \`col-6\` | 6/12 = 50% | Moitie de l'ecran |
| \`col-4\` | 4/12 = 33.33% | Un tiers |
| \`col-3\` | 3/12 = 25% | Un quart |
| \`col-8\` | 8/12 = 66.67% | Deux tiers |
| \`col-12\` | 12/12 = 100% | Pleine largeur |

### Mise en page classique (sidebar + contenu)

\`\`\`html
<div class="container">
  <div class="row">
    <!-- Sidebar -->
    <div class="col-3">
      <nav>
        <ul class="list-group">
          <li class="list-group-item">Accueil</li>
          <li class="list-group-item">Articles</li>
          <li class="list-group-item">Contact</li>
        </ul>
      </nav>
    </div>
    <!-- Contenu principal -->
    <div class="col-9">
      <h2>Bienvenue sur mon site</h2>
      <p>Contenu principal ici...</p>
    </div>
  </div>
</div>
\`\`\`

### Colonnes auto et offset

\`\`\`html
<!-- Colonnes automatiques -->
<div class="row">
  <div class="col">Auto 1</div>
  <div class="col">Auto 2</div>
  <div class="col">Auto 3</div>
  <!-- Chaque col = 33.33% -->
</div>

<!-- Offset : decaler une colonne -->
<div class="row">
  <div class="col-4 offset-4">Centre (4 cols, decale de 4)</div>
</div>

<!-- Ordre des colonnes -->
<div class="row">
  <div class="col order-3">Affiche 3e</div>
  <div class="col order-1">Affiche 1er</div>
  <div class="col order-2">Affiche 2e</div>
</div>
\`\`\`

### Gouttiere (gutter)

Les gutters controlent l'espacement entre les colonnes :

\`\`\`html
<!-- Gutter horizontal de 5 (3rem) -->
<div class="row gx-5">
  <div class="col-6">Colonne 1</div>
  <div class="col-6">Colonne 2</div>
</div>

<!-- Gutter vertical -->
<div class="row gy-3">
  <div class="col-6">Colonne 1</div>
  <div class="col-6">Colonne 2</div>
</div>

<!-- Pas de gutter -->
<div class="row g-0">
  <div class="col-6">Bord a bord</div>
  <div class="col-6">Bord a bord</div>
</div>
\`\`\`

> **Regle d'or :** Les colonnes d'une rangee doivent toujours totaliser 12 (ou moins). Si le total depasse 12, les colonnes excedentaires passent a la ligne suivante.`
      },
      {
        title: 'Conteneurs et breakpoints',
        content: `Les conteneurs definissent la largeur maximale du contenu, et les breakpoints permettent d'adapter la mise en page selon la taille de l'ecran.

### Les 3 types de conteneurs

\`\`\`html
<!-- Container standard : largeur max selon le breakpoint -->
<div class="container">
  Largeur max : 540px (sm), 720px (md), 960px (lg), 1140px (xl), 1320px (xxl)
</div>

<!-- Container fluid : toujours 100% de largeur -->
<div class="container-fluid">
  Prend toute la largeur disponible
</div>

<!-- Container responsive : fluid jusqu'a un breakpoint -->
<div class="container-lg">
  100% jusqu'a lg, puis largeur fixe
</div>
\`\`\`

### Breakpoints Bootstrap 5

| Breakpoint | Classe | Min-width | Usage typique |
|------------|--------|-----------|---------------|
| **xs** | *(defaut)* | < 576px | Telephone portrait |
| **sm** | \`-sm-\` | >= 576px | Telephone paysage |
| **md** | \`-md-\` | >= 768px | Tablette |
| **lg** | \`-lg-\` | >= 992px | Desktop |
| **xl** | \`-xl-\` | >= 1200px | Grand ecran |
| **xxl** | \`-xxl-\` | >= 1400px | Tres grand ecran |

### Grille responsive

Le vrai pouvoir de Bootstrap : combiner les breakpoints avec la grille.

\`\`\`html
<div class="container">
  <div class="row">
    <!--
      - Mobile (xs) : 12 cols = pleine largeur (empile)
      - Tablette (md) : 6 cols = 2 par ligne
      - Desktop (lg) : 4 cols = 3 par ligne
    -->
    <div class="col-12 col-md-6 col-lg-4">Carte 1</div>
    <div class="col-12 col-md-6 col-lg-4">Carte 2</div>
    <div class="col-12 col-md-6 col-lg-4">Carte 3</div>
  </div>
</div>
\`\`\`

### Layout complet responsive

\`\`\`html
<div class="container">
  <!-- Header pleine largeur -->
  <div class="row">
    <div class="col-12">
      <header class="bg-dark text-white p-3">
        <h1>Mon Site</h1>
      </header>
    </div>
  </div>

  <!-- Contenu : sidebar cachee sur mobile -->
  <div class="row mt-3">
    <!-- Sidebar : invisible sur mobile, 3 cols sur desktop -->
    <div class="col-lg-3 d-none d-lg-block">
      <aside class="bg-light p-3">
        <h5>Menu</h5>
        <ul class="list-unstyled">
          <li>Lien 1</li>
          <li>Lien 2</li>
        </ul>
      </aside>
    </div>
    <!-- Contenu principal : 12 cols mobile, 9 cols desktop -->
    <div class="col-12 col-lg-9">
      <main class="p-3">
        <h2>Contenu principal</h2>
        <p>Adapte automatiquement selon l'ecran.</p>
      </main>
    </div>
  </div>
</div>
\`\`\`

### Classes de visibilite responsive

| Classe | Effet |
|--------|-------|
| \`d-none\` | Cache sur tous les ecrans |
| \`d-block\` | Affiche sur tous les ecrans |
| \`d-none d-md-block\` | Cache sur mobile, visible a partir de md |
| \`d-md-none\` | Cache a partir de md |
| \`d-lg-flex\` | Display flex a partir de lg |

> **Conseil :** Concevez toujours en **mobile-first**. Definissez le layout mobile par defaut (sans prefixe de breakpoint), puis ajoutez les breakpoints superieurs (\`-md-\`, \`-lg-\`) pour les ecrans plus grands.`
      },
      {
        title: 'Classes utilitaires essentielles',
        content: `Bootstrap fournit des centaines de classes utilitaires pour eviter d'ecrire du CSS custom. Elles couvrent l'espacement, les couleurs, le texte, les flexbox et bien plus.

### Espacement (margin et padding)

La syntaxe suit le pattern : \`{propriete}{cote}-{taille}\`

| Propriete | Description |
|-----------|-------------|
| \`m\` | Margin |
| \`p\` | Padding |
| \`t\` | Top |
| \`b\` | Bottom |
| \`s\` | Start (gauche en LTR) |
| \`e\` | End (droite en LTR) |
| \`x\` | Horizontal (gauche + droite) |
| \`y\` | Vertical (haut + bas) |

Les tailles vont de **0** a **5** (+ \`auto\`) :

\`\`\`html
<div class="mt-3">Margin top de 1rem</div>
<div class="px-4">Padding horizontal de 1.5rem</div>
<div class="mb-0">Pas de margin bottom</div>
<div class="p-5">Padding de 3rem partout</div>
<div class="mx-auto" style="width: 200px">Centre horizontalement</div>
\`\`\`

### Couleurs

\`\`\`html
<!-- Couleurs de texte -->
<p class="text-primary">Texte bleu primary</p>
<p class="text-danger">Texte rouge danger</p>
<p class="text-success">Texte vert success</p>
<p class="text-warning">Texte jaune warning</p>
<p class="text-muted">Texte gris attenue</p>

<!-- Couleurs de fond -->
<div class="bg-primary text-white p-3">Fond bleu</div>
<div class="bg-dark text-white p-3">Fond sombre</div>
<div class="bg-light text-dark p-3">Fond clair</div>
\`\`\`

### Texte

\`\`\`html
<!-- Alignement -->
<p class="text-start">Aligne a gauche</p>
<p class="text-center">Centre</p>
<p class="text-end">Aligne a droite</p>

<!-- Taille et style -->
<p class="fs-1">Tres grand texte</p>
<p class="fs-6">Petit texte</p>
<p class="fw-bold">Texte gras</p>
<p class="fst-italic">Texte italique</p>
<p class="text-uppercase">En majuscules</p>
<p class="text-truncate" style="max-width: 150px">Texte tres long tronque...</p>
\`\`\`

### Flexbox

Bootstrap expose toutes les proprietes Flexbox en classes utilitaires :

\`\`\`html
<!-- Conteneur flex -->
<div class="d-flex justify-content-between align-items-center">
  <span>Gauche</span>
  <span>Droite</span>
</div>

<!-- Centrage parfait -->
<div class="d-flex justify-content-center align-items-center"
     style="height: 200px">
  <p>Centre verticalement et horizontalement</p>
</div>

<!-- Direction et wrap -->
<div class="d-flex flex-column">Empile verticalement</div>
<div class="d-flex flex-wrap">Retour a la ligne si necessaire</div>

<!-- Gap (espacement entre elements flex) -->
<div class="d-flex gap-3">
  <div>Element 1</div>
  <div>Element 2</div>
  <div>Element 3</div>
</div>
\`\`\`

### Bordures et arrondis

\`\`\`html
<div class="border">Bordure standard</div>
<div class="border border-primary">Bordure bleue</div>
<div class="border-top">Bordure en haut uniquement</div>
<div class="rounded">Coins arrondis</div>
<div class="rounded-circle">Cercle parfait</div>
<div class="rounded-pill">Forme pilule</div>
<div class="shadow">Ombre portee</div>
<div class="shadow-lg">Grande ombre</div>
\`\`\`

### Tableau recapitulatif des classes les plus utilisees

| Categorie | Classes courantes |
|-----------|-------------------|
| **Espacement** | \`m-3\`, \`p-2\`, \`mt-4\`, \`px-5\`, \`mx-auto\` |
| **Couleur** | \`text-primary\`, \`bg-dark\`, \`text-white\` |
| **Texte** | \`text-center\`, \`fw-bold\`, \`fs-4\` |
| **Flexbox** | \`d-flex\`, \`justify-content-center\`, \`align-items-center\` |
| **Display** | \`d-none\`, \`d-block\`, \`d-inline-block\` |
| **Taille** | \`w-100\`, \`h-auto\`, \`mw-100\` |
| **Position** | \`position-relative\`, \`fixed-top\`, \`sticky-top\` |

> **Astuce :** Combinez les classes utilitaires avec les breakpoints. Par exemple, \`text-center text-lg-start\` centre le texte sur mobile mais l'aligne a gauche sur desktop.`
      }
    ]
  },
  {
    id: 217,
    slug: 'bootstrap-composants',
    title: 'Bootstrap : Composants',
    subtitle: 'Utiliser les composants Bootstrap : navbar, cards, modals, formulaires et carousel',
    icon: 'Component',
    color: '#06b6d4',
    duration: '45 min',
    level: 'Intermediaire',
    videoId: 'XCoto7B7cuk',
    sections: [
      {
        title: 'Navbar responsive',
        content: `La navbar est le composant le plus utilise de Bootstrap. Elle gere automatiquement le menu hamburger sur mobile et offre de nombreuses options de personnalisation.

### Navbar de base

\`\`\`html
<nav class="navbar navbar-expand-lg navbar-dark bg-dark">
  <div class="container">
    <!-- Logo / Marque -->
    <a class="navbar-brand" href="#">MonSite</a>

    <!-- Bouton hamburger (visible sur mobile) -->
    <button class="navbar-toggler" type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav">
      <span class="navbar-toggler-icon"></span>
    </button>

    <!-- Liens (collapses sur mobile) -->
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav me-auto">
        <li class="nav-item">
          <a class="nav-link active" href="#">Accueil</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Services</a>
        </li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#"
             data-bs-toggle="dropdown">
            Plus
          </a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="#">Blog</a></li>
            <li><a class="dropdown-item" href="#">FAQ</a></li>
            <li><hr class="dropdown-divider"></li>
            <li><a class="dropdown-item" href="#">Contact</a></li>
          </ul>
        </li>
      </ul>

      <!-- Formulaire de recherche -->
      <form class="d-flex">
        <input class="form-control me-2" type="search"
               placeholder="Rechercher...">
        <button class="btn btn-outline-light" type="submit">
          Rechercher
        </button>
      </form>
    </div>
  </div>
</nav>
\`\`\`

### Variantes de navbar

| Classe | Effet |
|--------|-------|
| \`navbar-dark bg-dark\` | Texte clair sur fond sombre |
| \`navbar-light bg-light\` | Texte sombre sur fond clair |
| \`navbar-expand-md\` | Collapse a partir de md (768px) |
| \`fixed-top\` | Fixee en haut (attention au padding body) |
| \`sticky-top\` | Collante en haut au scroll |

### Navbar avec logo image

\`\`\`html
<nav class="navbar navbar-expand-lg bg-white shadow-sm">
  <div class="container">
    <a class="navbar-brand d-flex align-items-center" href="#">
      <img src="logo.png" alt="Logo" height="40" class="me-2">
      <span class="fw-bold">MonSite</span>
    </a>
    <!-- ... -->
  </div>
</nav>
\`\`\`

> **Point important :** Si vous utilisez \`fixed-top\`, ajoutez un \`padding-top\` au body (environ 56px) pour eviter que le contenu soit cache derriere la navbar.`
      },
      {
        title: 'Cards et mise en page',
        content: `Les cards sont des conteneurs flexibles qui servent a afficher des articles, des produits, des profils ou tout autre bloc de contenu structure.

### Card de base

\`\`\`html
<div class="card" style="width: 18rem;">
  <img src="image.jpg" class="card-img-top" alt="Description">
  <div class="card-body">
    <h5 class="card-title">Titre de la carte</h5>
    <p class="card-text">
      Description courte du contenu de cette carte.
    </p>
    <a href="#" class="btn btn-primary">En savoir plus</a>
  </div>
</div>
\`\`\`

### Card avec header, footer et liste

\`\`\`html
<div class="card">
  <div class="card-header bg-primary text-white">
    <h5 class="mb-0">Offre Premium</h5>
  </div>
  <div class="card-body">
    <h2 class="card-title">29,99 EUR/mois</h2>
    <p class="card-text">Acces complet a toutes les formations.</p>
  </div>
  <ul class="list-group list-group-flush">
    <li class="list-group-item">87 chapitres</li>
    <li class="list-group-item">Quiz illimites</li>
    <li class="list-group-item">Certificat de completion</li>
  </ul>
  <div class="card-footer text-center">
    <button class="btn btn-primary w-100">S'abonner</button>
  </div>
</div>
\`\`\`

### Grille de cards responsive

\`\`\`html
<div class="container">
  <div class="row g-4">
    <!-- 1 colonne mobile, 2 tablette, 3 desktop -->
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <img src="html.jpg" class="card-img-top" alt="HTML">
        <div class="card-body">
          <h5 class="card-title">HTML5</h5>
          <p class="card-text">Les bases du web.</p>
        </div>
        <div class="card-footer">
          <small class="text-muted">12 chapitres</small>
        </div>
      </div>
    </div>
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <img src="css.jpg" class="card-img-top" alt="CSS">
        <div class="card-body">
          <h5 class="card-title">CSS3</h5>
          <p class="card-text">Le style et le design.</p>
        </div>
        <div class="card-footer">
          <small class="text-muted">10 chapitres</small>
        </div>
      </div>
    </div>
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <img src="js.jpg" class="card-img-top" alt="JavaScript">
        <div class="card-body">
          <h5 class="card-title">JavaScript</h5>
          <p class="card-text">L'interactivite.</p>
        </div>
        <div class="card-footer">
          <small class="text-muted">15 chapitres</small>
        </div>
      </div>
    </div>
  </div>
</div>
\`\`\`

> **Astuce :** Utilisez \`h-100\` sur les cards dans une grille pour qu'elles aient toutes la meme hauteur, quelle que soit la longueur du contenu.`
      },
      {
        title: 'Modals et formulaires',
        content: `Les modals sont des fenetres surgissantes (pop-up) qui focalisent l'attention de l'utilisateur. Les formulaires Bootstrap offrent un style coherent et des options de validation.

### Modal de base

\`\`\`html
<!-- Bouton declencheur -->
<button class="btn btn-primary" data-bs-toggle="modal"
        data-bs-target="#maModal">
  Ouvrir la modal
</button>

<!-- Structure de la modal -->
<div class="modal fade" id="maModal" tabindex="-1">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">Confirmation</h5>
        <button class="btn-close" data-bs-dismiss="modal"></button>
      </div>
      <div class="modal-body">
        <p>Etes-vous sur de vouloir continuer ?</p>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary"
                data-bs-dismiss="modal">Annuler</button>
        <button class="btn btn-primary">Confirmer</button>
      </div>
    </div>
  </div>
</div>
\`\`\`

### Tailles de modal

\`\`\`html
<!-- Petite -->
<div class="modal-dialog modal-sm">...</div>
<!-- Grande -->
<div class="modal-dialog modal-lg">...</div>
<!-- Tres grande -->
<div class="modal-dialog modal-xl">...</div>
<!-- Plein ecran -->
<div class="modal-dialog modal-fullscreen">...</div>
<!-- Centree verticalement -->
<div class="modal-dialog modal-dialog-centered">...</div>
\`\`\`

### Formulaire complet

\`\`\`html
<form>
  <!-- Champ texte -->
  <div class="mb-3">
    <label for="nom" class="form-label">Nom complet</label>
    <input type="text" class="form-control" id="nom"
           placeholder="Jean Dupont" required>
  </div>

  <!-- Email -->
  <div class="mb-3">
    <label for="email" class="form-label">Adresse email</label>
    <input type="email" class="form-control" id="email"
           placeholder="jean@exemple.fr">
    <div class="form-text">
      Nous ne partagerons jamais votre email.
    </div>
  </div>

  <!-- Select -->
  <div class="mb-3">
    <label for="formation" class="form-label">Formation</label>
    <select class="form-select" id="formation">
      <option selected>Choisir une formation...</option>
      <option value="reseaux">Reseaux / CCNA</option>
      <option value="devops">Admin Systeme et DevOps</option>
      <option value="webdev">Developpeur Web</option>
    </select>
  </div>

  <!-- Textarea -->
  <div class="mb-3">
    <label for="message" class="form-label">Message</label>
    <textarea class="form-control" id="message" rows="4"></textarea>
  </div>

  <!-- Checkbox -->
  <div class="mb-3 form-check">
    <input type="checkbox" class="form-check-input" id="cgu">
    <label class="form-check-label" for="cgu">
      J'accepte les CGU
    </label>
  </div>

  <!-- Radio -->
  <div class="mb-3">
    <div class="form-check">
      <input class="form-check-input" type="radio"
             name="niveau" id="debutant">
      <label class="form-check-label" for="debutant">
        Debutant
      </label>
    </div>
    <div class="form-check">
      <input class="form-check-input" type="radio"
             name="niveau" id="avance">
      <label class="form-check-label" for="avance">
        Avance
      </label>
    </div>
  </div>

  <button type="submit" class="btn btn-primary">Envoyer</button>
</form>
\`\`\`

### Validation de formulaire

\`\`\`html
<form class="needs-validation" novalidate>
  <div class="mb-3">
    <label for="pseudo" class="form-label">Pseudo</label>
    <input type="text" class="form-control" id="pseudo"
           required minlength="3">
    <div class="valid-feedback">Parfait !</div>
    <div class="invalid-feedback">
      Le pseudo doit faire au moins 3 caracteres.
    </div>
  </div>
  <button type="submit" class="btn btn-primary">Valider</button>
</form>

<script>
// Activer la validation Bootstrap
document.querySelectorAll('.needs-validation').forEach(form => {
  form.addEventListener('submit', event => {
    if (!form.checkValidity()) {
      event.preventDefault()
      event.stopPropagation()
    }
    form.classList.add('was-validated')
  })
})
</script>
\`\`\`

> **Securite :** La validation Bootstrap est purement visuelle (cote client). Vous devez TOUJOURS valider les donnees cote serveur aussi (PHP, Node.js, etc.) pour empecher les soumissions malveillantes.`
      },
      {
        title: 'Carousel, alertes et boutons',
        content: `Bootstrap propose de nombreux autres composants interactifs. Voici les plus courants en complement de la navbar, des cards et des modals.

### Carousel (diaporama)

\`\`\`html
<div id="monCarousel" class="carousel slide" data-bs-ride="carousel">
  <!-- Indicateurs -->
  <div class="carousel-indicators">
    <button data-bs-target="#monCarousel" data-bs-slide-to="0"
            class="active"></button>
    <button data-bs-target="#monCarousel" data-bs-slide-to="1"></button>
    <button data-bs-target="#monCarousel" data-bs-slide-to="2"></button>
  </div>

  <!-- Slides -->
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="slide1.jpg" class="d-block w-100" alt="Slide 1">
      <div class="carousel-caption">
        <h5>Premiere slide</h5>
        <p>Description de la premiere image.</p>
      </div>
    </div>
    <div class="carousel-item">
      <img src="slide2.jpg" class="d-block w-100" alt="Slide 2">
      <div class="carousel-caption">
        <h5>Deuxieme slide</h5>
        <p>Description de la deuxieme image.</p>
      </div>
    </div>
    <div class="carousel-item">
      <img src="slide3.jpg" class="d-block w-100" alt="Slide 3">
    </div>
  </div>

  <!-- Fleches de navigation -->
  <button class="carousel-control-prev" data-bs-target="#monCarousel"
          data-bs-slide="prev">
    <span class="carousel-control-prev-icon"></span>
  </button>
  <button class="carousel-control-next" data-bs-target="#monCarousel"
          data-bs-slide="next">
    <span class="carousel-control-next-icon"></span>
  </button>
</div>
\`\`\`

### Alertes

\`\`\`html
<!-- Alerte simple -->
<div class="alert alert-success" role="alert">
  Inscription reussie ! Bienvenue sur la plateforme.
</div>

<!-- Alerte avec lien -->
<div class="alert alert-warning" role="alert">
  Attention : votre abonnement expire dans
  <a href="#" class="alert-link">3 jours</a>.
</div>

<!-- Alerte avec bouton fermer -->
<div class="alert alert-danger alert-dismissible fade show" role="alert">
  <strong>Erreur !</strong> Impossible de sauvegarder vos modifications.
  <button class="btn-close" data-bs-dismiss="alert"></button>
</div>

<!-- Alerte riche (icone + contenu) -->
<div class="alert alert-info d-flex align-items-center" role="alert">
  <svg class="me-2" width="24" height="24"><!-- icone --></svg>
  <div>
    <h5 class="alert-heading">Information</h5>
    <p class="mb-0">Le prochain examen est prevu pour lundi.</p>
  </div>
</div>
\`\`\`

### Boutons

\`\`\`html
<!-- Variantes de couleur -->
<button class="btn btn-primary">Primary</button>
<button class="btn btn-secondary">Secondary</button>
<button class="btn btn-success">Success</button>
<button class="btn btn-danger">Danger</button>
<button class="btn btn-warning">Warning</button>
<button class="btn btn-info">Info</button>

<!-- Boutons outline (transparents) -->
<button class="btn btn-outline-primary">Primary</button>
<button class="btn btn-outline-danger">Danger</button>

<!-- Tailles -->
<button class="btn btn-primary btn-lg">Grand</button>
<button class="btn btn-primary btn-sm">Petit</button>

<!-- Bouton pleine largeur -->
<button class="btn btn-primary w-100">Pleine largeur</button>

<!-- Groupe de boutons -->
<div class="btn-group">
  <button class="btn btn-primary">Gauche</button>
  <button class="btn btn-primary">Centre</button>
  <button class="btn btn-primary">Droite</button>
</div>

<!-- Bouton avec spinner (chargement) -->
<button class="btn btn-primary" disabled>
  <span class="spinner-border spinner-border-sm me-2"></span>
  Chargement...
</button>
\`\`\`

### Badges et tooltips

\`\`\`html
<!-- Badges -->
<h2>Notifications <span class="badge bg-danger">4</span></h2>
<span class="badge rounded-pill bg-success">En ligne</span>
<span class="badge rounded-pill bg-warning text-dark">En attente</span>

<!-- Tooltip (necessite initialisation JS) -->
<button class="btn btn-secondary"
        data-bs-toggle="tooltip"
        data-bs-placement="top"
        title="Ceci est un tooltip">
  Survolez-moi
</button>

<script>
// Initialiser tous les tooltips
const tooltipList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
tooltipList.forEach(el => new bootstrap.Tooltip(el))
</script>
\`\`\`

> **Performance :** N'incluez que les composants JavaScript dont vous avez besoin. Si vous n'utilisez pas les modals ni les tooltips, vous pouvez importer uniquement les modules necessaires pour reduire la taille du bundle.`
      }
    ]
  },
  {
    id: 218,
    slug: 'introduction-figma',
    title: 'Introduction a Figma',
    subtitle: 'Decouvrir l\'interface de Figma, les frames, les composants, le prototypage et l\'export',
    icon: 'Figma',
    color: '#06b6d4',
    duration: '45 min',
    level: 'Debutant',
    videoId: 'oBcbcmYfSLk',
    sections: [
      {
        title: 'Decouverte de l\'interface Figma',
        content: `Figma est un outil de design collaboratif en ligne utilise par la majorite des equipes produit et design. Contrairement a Photoshop ou Sketch, Figma fonctionne directement dans le navigateur et permet le travail en temps reel a plusieurs.

### Pourquoi Figma pour un developpeur ?

| Raison | Explication |
|--------|-------------|
| **Gratuit** | Le plan gratuit suffit pour les projets personnels et l'apprentissage |
| **Collaboration** | Partage de lien, commentaires, travail en temps reel |
| **Dev mode** | Inspection du design : dimensions, couleurs, CSS, espacements |
| **Prototypage** | Simuler la navigation sans ecrire de code |
| **Composants** | Systeme de design reutilisable (comme les composants React) |

### L'interface principale

\`\`\`
+----------------------------------------------------------+
|  Toolbar (outils)                                         |
+--------+----------------------------------+---------------+
|        |                                  |               |
| Layers |         Canvas                   |  Properties   |
| panel  |      (zone de travail)           |    panel      |
|        |                                  |               |
|        |    +---------------+             |  Fill         |
|        |    |   Frame       |             |  Stroke       |
|        |    |               |             |  Effects      |
|        |    +---------------+             |  Layout       |
|        |                                  |               |
+--------+----------------------------------+---------------+
|  Status bar                                               |
+-----------------------------------------------------------+
\`\`\`

### Les panneaux principaux

**Panneau de gauche (Layers)** :
- Arborescence des calques et des frames
- Organisation hierarchique (comme le DOM HTML)
- Groupes, frames et composants

**Canvas (centre)** :
- Zone de travail infinie
- Zoom avec Ctrl/Cmd + molette
- Deplacement avec Espace + clic

**Panneau de droite (Properties)** :
- Proprietes de l'element selectionne
- Remplissage (fill), contour (stroke), effets (ombre, flou)
- Alignement et distribution

### Raccourcis essentiels

| Raccourci | Action |
|-----------|--------|
| \`V\` | Outil de selection |
| \`F\` | Creer une frame |
| \`R\` | Rectangle |
| \`O\` | Ellipse |
| \`T\` | Texte |
| \`Ctrl/Cmd + D\` | Dupliquer |
| \`Ctrl/Cmd + G\` | Grouper |
| \`Ctrl/Cmd + Shift + H\` | Afficher/masquer |
| \`Ctrl/Cmd + Alt + G\` | Mettre dans une frame |

> **Conseil :** Creez un compte Figma gratuit sur figma.com et suivez ce chapitre en pratiquant directement. L'apprentissage par la pratique est le plus efficace pour un outil visuel.`
      },
      {
        title: 'Frames, groupes et Auto Layout',
        content: `Les frames sont l'element fondamental de Figma. Elles fonctionnent comme des conteneurs, similaires aux \`<div>\` en HTML, et permettent d'organiser le design de maniere structuree.

### Frame vs Groupe

| Caracteristique | Frame | Groupe |
|-----------------|-------|--------|
| **Dimensions propres** | Oui (width/height independants) | Non (dimensions = enfants) |
| **Clip content** | Peut masquer le depassement | Non |
| **Auto Layout** | Oui | Non |
| **Constraints** | Oui (responsive) | Non |
| **Background** | Peut avoir un fond | Non |
| **Utilisation** | Conteneurs, pages, composants | Regroupement temporaire |

### Creer une frame

\`\`\`
Methode 1 : Touche F puis dessiner sur le canvas
Methode 2 : Selectionner un preset dans le panneau droit :
  - Desktop : 1440 x 900
  - MacBook : 1512 x 982
  - iPhone 15 : 393 x 852
  - iPad : 820 x 1180
\`\`\`

### Auto Layout — Le Flexbox de Figma

Auto Layout est l'equivalent du Flexbox CSS dans Figma. Il gere automatiquement l'espacement et l'alignement des elements enfants.

\`\`\`
Auto Layout = Flexbox CSS

Direction    -> flex-direction (row / column)
Spacing      -> gap
Padding      -> padding
Alignment    -> align-items / justify-content
Fill         -> flex: 1 (l'element prend tout l'espace dispo)
Hug          -> width: fit-content (s'adapte au contenu)
Fixed        -> width: 200px (taille fixe)
\`\`\`

### Creer un bouton avec Auto Layout

1. Creer un texte "Cliquer ici"
2. Selectionner le texte puis \`Shift + A\` (ajouter Auto Layout)
3. Dans le panneau droit, regler :
   - Horizontal padding : 24px
   - Vertical padding : 12px
   - Fill color : bleu (#0d6efd)
   - Text color : blanc
   - Border radius : 8px

Le bouton s'adapte automatiquement au texte. Si vous changez "Cliquer ici" en "Envoyer", la taille s'ajuste.

### Creer une carte avec Auto Layout

1. Creer une frame (300 x auto)
2. Activer Auto Layout (\`Shift + A\`), direction : vertical
3. Ajouter les elements enfants :
   - Image (300 x 200, fill container horizontalement)
   - Titre (texte, 18px, bold)
   - Description (texte, 14px, couleur grise)
   - Bouton (Auto Layout horizontal, comme ci-dessus)
4. Regler le spacing entre elements : 16px
5. Ajouter du padding : 0 en haut (image bord a bord), 16px en bas et sur les cotes

### Constraints (responsive)

Les constraints definissent comment un element reagit quand sa frame parente change de taille :

| Constraint | Comportement |
|------------|--------------|
| **Left** | Reste a gauche, distance fixe |
| **Right** | Reste a droite, distance fixe |
| **Left + Right** | S'etire horizontalement |
| **Center** | Reste centre |
| **Scale** | Se redimensionne proportionnellement |

> **Correspondance CSS :** Les constraints de Figma correspondent aux proprietes CSS de positionnement. "Left + Right" equivaut a \`left: 0; right: 0;\` en CSS. "Center" equivaut a \`margin: 0 auto;\`. Penser en termes CSS aide a bien configurer Figma.`
      },
      {
        title: 'Composants et variantes',
        content: `Les composants Figma sont des elements reutilisables, exactement comme les composants React. Vous definissez un composant principal (Main Component) et creez des instances que vous placez dans vos designs.

### Creer un composant

1. Selectionner un element (frame, groupe, ou element)
2. \`Ctrl/Cmd + Alt + K\` ou clic droit puis "Create Component"
3. L'element devient violet (losange) = composant principal
4. Copier-coller cree des **instances** (liees au composant principal)

### Main Component vs Instance

\`\`\`
Main Component (composant principal)
  - Modification propage a TOUTES les instances
  - Icone : losange plein violet

Instance (copie liee)
  - Herite des proprietes du Main Component
  - Peut surcharger : texte, couleurs, images
  - Icone : losange vide violet
\`\`\`

### Variantes

Les variantes permettent d'avoir plusieurs etats d'un meme composant (comme les props en React).

**Exemple : bouton avec variantes**

1. Creer le composant bouton
2. Clic droit puis "Add Variant"
3. Definir les proprietes :

\`\`\`
Bouton
  - Type : Primary | Secondary | Danger
  - Size : Small | Medium | Large
  - State : Default | Hover | Disabled
\`\`\`

Chaque combinaison (Primary/Medium/Default, Danger/Small/Hover, etc.) est une variante du composant. En utilisant une instance, on choisit la combinaison voulue dans le panneau de proprietes.

### Component Properties (proprietes de composant)

Depuis Figma 2023, on peut definir des proprietes directement sur les composants :

| Type de propriete | Usage | Equivalent React |
|-------------------|-------|------------------|
| **Text** | Changer le texte d'une instance | \`children\` ou \`label\` |
| **Boolean** | Afficher/masquer un element | \`showIcon && <Icon />\` |
| **Instance swap** | Changer un sous-composant (icone) | \`icon: <ArrowRight />\` |
| **Variant** | Changer de variante | \`variant="primary"\` |

### Organiser ses composants

\`\`\`
Design System (page Figma)
  Fondations
    - Couleurs (swatches)
    - Typographie (echelle de texte)
    - Espacement (grille de spacing)
  Atoms (composants de base)
    - Bouton
    - Input
    - Badge
    - Avatar
  Molecules (combinaisons)
    - Card
    - Search bar
    - Nav item
  Organisms (sections)
    - Navbar
    - Hero section
    - Footer
\`\`\`

Cette organisation suit le **Atomic Design** de Brad Frost, une methodologie largement adoptee dans l'industrie.

> **Astuce :** Nommez vos composants avec des slashs pour creer des categories automatiques. Par exemple, \`Button/Primary\`, \`Button/Secondary\` apparaitront dans un dossier "Button" dans la bibliotheque de composants.`
      },
      {
        title: 'Prototypage et export',
        content: `Le prototypage Figma permet de simuler la navigation et les interactions d'une application sans ecrire une seule ligne de code. L'export fournit les assets necessaires au developpement.

### Creer un prototype

1. Passer en mode **Prototype** (onglet en haut du panneau droit)
2. Selectionner un element (bouton, lien, card)
3. Glisser le noeud bleu vers la frame de destination
4. Configurer l'interaction :

| Parametre | Options |
|-----------|---------|
| **Trigger** | On click, On hover, On drag, After delay |
| **Action** | Navigate to, Open overlay, Back, Scroll to |
| **Animation** | Instant, Dissolve, Smart animate, Slide in/out |
| **Duration** | 150ms (micro), 300ms (standard), 500ms (lent) |
| **Easing** | Ease in, Ease out, Ease in and out, Linear |

### Exemple de flow de navigation

\`\`\`
[Page Accueil]
    |
    +-- Clic "Connexion" --> [Page Login]
    |                            |
    |                            +-- Clic "Se connecter" --> [Dashboard]
    |                            +-- Clic "Inscription" --> [Page Register]
    |
    +-- Clic "Formation" --> [Page Formation]
    |                            |
    |                            +-- Clic "Chapitre 1" --> [Page Cours]
    |
    +-- Clic menu hamburger --> [Overlay Menu]
                                     |
                                     +-- Clic "Fermer" --> Back
\`\`\`

### Smart Animate

Smart Animate detecte automatiquement les elements communs entre deux frames et les anime en douceur (position, taille, opacite, rotation). Pour que ca fonctionne :

- Les elements doivent avoir le **meme nom** dans les deux frames
- Changez la position, taille ou opacite entre les frames
- Figma interpole automatiquement

### Partager et presenter

\`\`\`
1. Clic sur le bouton "Present" (triangle en haut a droite)
   -> Ouvre le prototype en plein ecran

2. Partager le lien du prototype :
   -> Share -> "Anyone with the link" -> "can view"
   -> Copiez le lien et envoyez-le au client

3. Commentaires :
   -> Les reviewers peuvent cliquer sur le prototype
   -> Laisser des commentaires avec C ou l'icone commentaire
\`\`\`

### Export des assets pour le developpement

**Exporter des images/icones :**

1. Selectionner l'element
2. Dans le panneau droit, section "Export"
3. Cliquer "+"
4. Choisir le format :

| Format | Usage |
|--------|-------|
| **PNG** | Images avec transparence, screenshots |
| **JPG** | Photos, images sans transparence |
| **SVG** | Icones, logos, illustrations vectorielles |
| **PDF** | Documents, presentations |

5. Choisir le multiplicateur (1x, 2x, 3x pour retina)
6. Cliquer "Export"

### Dev Mode (inspection)

Le Dev Mode de Figma affiche les informations techniques :

\`\`\`css
/* Element selectionne — CSS genere par Figma */
width: 300px;
height: 200px;
border-radius: 8px;
background: #0d6efd;
padding: 16px 24px;
display: flex;
flex-direction: column;
gap: 12px;
box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
\`\`\`

Les developpeurs peuvent inspecter les dimensions exactes, les couleurs, les polices et meme copier le CSS genere directement.

> **Workflow recommande :** Le designer cree les maquettes dans Figma avec des composants bien nommes, le developpeur active le Dev Mode pour recuperer les specs exactes (couleurs, tailles, espacements) et les exporte en CSS ou en code React.`
      }
    ]
  },
  {
    id: 219,
    slug: 'outils-developpement',
    title: 'Les Outils de Developpement',
    subtitle: 'Maitriser les DevTools Chrome : inspecteur, console, debugger, onglet reseau et performance',
    icon: 'Wrench',
    color: '#06b6d4',
    duration: '45 min',
    level: 'Intermediaire',
    videoId: 'mMxN-lpJ14M',
    sections: [
      {
        title: 'Ouvrir et naviguer dans les DevTools',
        content: `Les DevTools (Developer Tools) de Chrome sont l'outil indispensable de tout developpeur web. Ils permettent d'inspecter le HTML, de debugger le JavaScript, d'analyser les requetes reseau et de mesurer les performances.

### Ouvrir les DevTools

| Methode | Raccourci |
|---------|-----------|
| **Menu** | Clic droit puis "Inspecter" |
| **Raccourci clavier** | \`F12\` ou \`Ctrl/Cmd + Shift + I\` |
| **Console directe** | \`Ctrl/Cmd + Shift + J\` |
| **Elements direct** | \`Ctrl/Cmd + Shift + C\` (mode selection) |

### Les onglets principaux

\`\`\`
+----------------------------------------------------------+
| Elements | Console | Sources | Network | Performance |...|
+----------------------------------------------------------+
|                                                          |
|  Contenu de l'onglet selectionne                        |
|                                                          |
+----------------------------------------------------------+
|  Panneau secondaire (Styles, Computed, etc.)            |
+----------------------------------------------------------+
\`\`\`

| Onglet | Fonction |
|--------|----------|
| **Elements** | Inspecter et modifier le HTML/CSS en direct |
| **Console** | Executer du JavaScript, voir les logs et erreurs |
| **Sources** | Debugger le JavaScript (breakpoints, step through) |
| **Network** | Voir toutes les requetes HTTP (API, images, CSS, JS) |
| **Performance** | Mesurer le temps de chargement et le rendering |
| **Application** | LocalStorage, SessionStorage, cookies, Service Workers |
| **Lighthouse** | Audit automatise (performance, SEO, accessibilite) |

### Personnaliser les DevTools

\`\`\`
- Position : clic sur les 3 points puis Dock side (bas, droite, fenetre separee)
- Theme sombre : Settings > Preferences > Theme > Dark
- Raccourci : Ctrl/Cmd + Shift + P ouvre la Command palette (comme VS Code)
\`\`\`

### Mode responsive (Device Toolbar)

\`\`\`
Raccourci : Ctrl/Cmd + Shift + M

Permet de simuler :
- iPhone, iPad, Galaxy, Pixel (presets)
- Taille personnalisee (largeur x hauteur)
- Orientation (portrait/paysage)
- Throttling reseau (3G lent, 4G)
- Device Pixel Ratio (2x, 3x pour retina)
\`\`\`

> **Astuce :** Utilisez le raccourci \`Ctrl/Cmd + Shift + C\` pour activer le mode selection. Survolez n'importe quel element de la page pour voir instantanement son HTML, ses dimensions et ses styles CSS.`
      },
      {
        title: 'Onglet Elements : inspecter HTML et CSS',
        content: `L'onglet Elements est le plus utilise au quotidien. Il affiche l'arborescence DOM de la page et permet de modifier le HTML et le CSS en temps reel.

### Inspecter un element

1. \`Ctrl/Cmd + Shift + C\` puis cliquer sur l'element
2. Le HTML est surligne dans le panneau DOM
3. Les styles CSS apparaissent dans le panneau Styles

### Modifier le HTML en direct

\`\`\`
Methodes :
1. Double-clic sur un element pour editer le texte
2. Clic droit puis "Edit as HTML" pour modifier le HTML brut
3. Clic droit puis "Delete element" pour supprimer
4. Drag and Drop pour deplacer un element dans l'arborescence
5. Clic droit puis "Add attribute" pour ajouter un attribut
\`\`\`

### Panneau Styles (CSS)

Le panneau Styles montre tous les styles appliques a l'element selectionne, dans l'ordre de specificite :

\`\`\`
+------------------------------------------+
| element.style { }          (inline)      |
+------------------------------------------+
| .card-title {              (classe)      |
|   font-size: 18px;                       |
|   font-weight: bold;                     |
|   color: #333;  <-- cliquer pour editer  |
| }                                        |
+------------------------------------------+
| h5 {                       (balise)      |
|   font-size: 1.25rem;  <-- barre=ecrase |
| }                                        |
+------------------------------------------+
| user agent stylesheet      (navigateur)  |
|   display: block;                        |
|   margin-block: 0.83em;                  |
+------------------------------------------+
\`\`\`

### Modifier le CSS en direct

\`\`\`
Actions possibles dans le panneau Styles :
- Cliquer sur une valeur pour la modifier (le changement est immediat)
- Decocher la checkbox pour desactiver une propriete
- Cliquer sur "+" (en haut) pour ajouter une nouvelle regle
- Cliquer dans element.style pour ajouter du CSS inline
- Cliquer sur un carre de couleur pour ouvrir le color picker
\`\`\`

### Box Model

Le panneau Computed (ou le schema au bas de Styles) affiche le Box Model :

\`\`\`
        +--- margin -----------------------+
        |  +--- border -----------------+  |
        |  |  +--- padding ---------+   |  |
        |  |  |                     |   |  |
        |  |  |     CONTENT         |   |  |
        |  |  |   (width x height)  |   |  |
        |  |  |                     |   |  |
        |  |  +---------------------+   |  |
        |  +----------------------------+  |
        +----------------------------------+
\`\`\`

Chaque valeur (margin, border, padding, content) est cliquable et modifiable directement.

### Pseudo-classes et Media Queries

\`\`\`
Forcer un etat :
1. Selectionner l'element
2. Cliquer ":hov" dans le panneau Styles
3. Cocher :hover, :active, :focus ou :visited
   Les styles de cet etat s'affichent

Media Queries :
- En mode responsive, les barres colorees en haut montrent les breakpoints
- Cliquer sur une barre pour basculer a cette taille d'ecran
\`\`\`

> **Rappel :** Toutes les modifications dans les DevTools sont temporaires. Un rechargement de la page annule tout. Pour persister les changements, modifiez le code source. Les DevTools servent a experimenter rapidement avant de coder.`
      },
      {
        title: 'Console et debugger JavaScript',
        content: `La console et le debugger sont les outils principaux pour detecter et corriger les erreurs JavaScript.

### La Console

La console affiche les messages de log, les erreurs et permet d'executer du JavaScript interactivement.

\`\`\`javascript
// Types de messages
console.log('Information standard')       // texte normal
console.warn('Attention !')               // icone jaune
console.error('Erreur critique !')        // icone rouge
console.info('Information')               // icone info
console.table([                           // affichage tableau
  { nom: 'Alice', age: 25 },
  { nom: 'Bob', age: 30 }
])
console.group('Groupe')                   // grouper des logs
console.log('Log 1')
console.log('Log 2')
console.groupEnd()

// Mesurer le temps d'execution
console.time('fetch')
await fetch('/api/data')
console.timeEnd('fetch')  // fetch: 234ms

// Assertions (log seulement si faux)
console.assert(score > 0, 'Le score ne peut pas etre negatif')

// Vider la console
console.clear()
\`\`\`

### Executer du JS dans la console

\`\`\`javascript
// Selectionner un element (comme querySelector)
$('.navbar')          // premier element .navbar
$$('.card')           // tous les elements .card (array)
$0                    // dernier element inspecte dans Elements
$1                    // avant-dernier element inspecte

// Modifier la page en direct
document.title = 'Titre modifie !'
document.body.style.background = 'red'

// Monitorer les evenements
monitorEvents(document.body, 'click')
// Affiche chaque clic avec les details de l'evenement
unmonitorEvents(document.body)
\`\`\`

### Debugger avec breakpoints

Le debugger permet d'arreter l'execution du code a un point precis pour examiner les variables.

**Methode 1 : via le code**

\`\`\`javascript
function calculerTotal(items) {
  let total = 0
  for (const item of items) {
    debugger  // l'execution s'arrete ici
    total += item.prix * item.quantite
  }
  return total
}
\`\`\`

**Methode 2 : via l'onglet Sources**

1. Ouvrir l'onglet **Sources**
2. Trouver le fichier JS dans l'arborescence
3. Cliquer sur le numero de ligne pour poser un breakpoint (point bleu)
4. Quand le code atteint cette ligne, l'execution se met en pause

### Controles du debugger

| Bouton | Raccourci | Action |
|--------|-----------|--------|
| Resume | \`F8\` | Continuer jusqu'au prochain breakpoint |
| Step Over | \`F10\` | Executer la ligne suivante (sans entrer dans les fonctions) |
| Step Into | \`F11\` | Entrer dans la fonction appelee |
| Step Out | \`Shift + F11\` | Sortir de la fonction actuelle |

### Panneau Scope et Watch

En pause sur un breakpoint :

\`\`\`
Scope :
  Local
    total: 150
    item: { nom: "Clavier", prix: 75, quantite: 2 }
    items: Array(3)
  Closure
    discount: 0.1
  Global
    window: Window

Watch :
  total > 100       -> true
  item.prix * 2     -> 150
  items.length      -> 3
\`\`\`

### Breakpoints conditionnels

Clic droit sur un breakpoint puis "Edit breakpoint" :

\`\`\`javascript
// S'arreter seulement quand item.prix > 100
item.prix > 100

// S'arreter seulement au 5e passage
i === 5
\`\`\`

> **Bonne pratique :** Privilegiez les breakpoints dans les DevTools plutot que les \`console.log\` dans le code. Les breakpoints sont plus puissants (inspection de toutes les variables, call stack) et ne polluent pas le code source. Pensez aussi a supprimer tous les \`console.log\` avant de deployer en production.`
      },
      {
        title: 'Onglets Network et Performance',
        content: `L'onglet Network permet de voir toutes les requetes HTTP de la page. L'onglet Performance mesure le temps de rendu et identifie les goulots d'etranglement.

### Onglet Network

Ouvrir l'onglet Network puis recharger la page (\`Ctrl/Cmd + Shift + R\` pour un hard reload sans cache).

\`\`\`
+--------------------------------------------------------------+
| Filter: [All] [Fetch/XHR] [JS] [CSS] [Img] [Media] [Font]   |
+--------------------------------------------------------------+
| Name          | Status | Type    | Size   | Time   | Waterfall|
+---------------+--------+---------+--------+--------+----------+
| index.html    | 200    | document| 3.2 KB | 45ms   | ====     |
| style.css     | 200    | css     | 12 KB  | 23ms   |  ===     |
| app.js        | 200    | script  | 156 KB | 89ms   |   ====== |
| logo.png      | 200    | png     | 45 KB  | 67ms   |   =====  |
| /api/users    | 200    | fetch   | 2.1 KB | 234ms  |     ==== |
| /api/data     | 500    | fetch   | 0.5 KB | 1.2s   |      ====|
+--------------------------------------------------------------+
| 42 requests | 1.2 MB transferred | DOMContentLoaded: 456ms   |
+--------------------------------------------------------------+
\`\`\`

### Inspecter une requete API

Cliquer sur une requete pour voir les details :

\`\`\`
Headers :
  Request URL: https://api.exemple.fr/api/users
  Request Method: GET
  Status Code: 200 OK
  Content-Type: application/json
  Authorization: Bearer eyJhbGciOi...

Preview : (reponse JSON formatee)
  {
    "users": [
      { "id": 1, "name": "Alice" },
      { "id": 2, "name": "Bob" }
    ]
  }

Timing :
  DNS Lookup: 5ms
  Connection: 12ms
  SSL: 8ms
  Waiting (TTFB): 189ms
  Content Download: 20ms
\`\`\`

### Simuler des conditions reseau

\`\`\`
Dropdown "No throttling" -> choisir :
- Fast 3G (562 kbps, 1.6s latence)
- Slow 3G (500 kbps, 2s latence)
- Offline (aucune connexion)
- Custom -> definir upload, download et latence

Utile pour tester :
- Le chargement sur mobile avec connexion lente
- Le comportement hors-ligne (PWA, Service Worker)
- Les timeouts et les etats de chargement
\`\`\`

### Onglet Performance

L'onglet Performance enregistre une timeline detaillee du chargement et du rendu de la page.

\`\`\`
1. Ouvrir l'onglet Performance
2. Cliquer sur le bouton d'enregistrement (ou Ctrl/Cmd + Shift + E)
3. Interagir avec la page (scroll, clics, navigation)
4. Arreter l'enregistrement
5. Analyser la timeline

Couleurs de la Main thread :
  Bleu   = Parsing HTML
  Jaune  = JavaScript
  Violet = Layout / Recalcul des styles
  Vert   = Painting / Compositing
\`\`\`

### Lighthouse (audit automatise)

\`\`\`
1. Onglet Lighthouse
2. Choisir les categories :
   - Performance (score /100)
   - Accessibility
   - Best Practices
   - SEO
   - PWA
3. Choisir : Mobile ou Desktop
4. "Analyze page load"

Resultats exemple :
  Performance:    92/100
  Accessibility:  88/100
  Best Practices: 95/100
  SEO:            100/100

Recommandations :
  - Serve images in next-gen formats (WebP)
  - Reduce unused JavaScript
  - Avoid enormous network payloads
\`\`\`

### Onglet Application

\`\`\`
Stockage :
  localStorage    -> cles/valeurs persistantes
  sessionStorage  -> cles/valeurs de session
  Cookies         -> cookies du domaine
  IndexedDB       -> base de donnees locale
  Cache Storage   -> caches du Service Worker

Utile pour :
- Verifier le contenu du localStorage (JWT, preferences)
- Supprimer les cookies pour tester la deconnexion
- Inspecter le Service Worker (PWA)
\`\`\`

> **Conseil pro :** Prenez l'habitude de verifier l'onglet Network apres chaque modification d'appel API. Verifiez le status code (200, 401, 404, 500), le body de la requete et la reponse. C'est le moyen le plus rapide de debugger les problemes API.`
      }
    ]
  },
  {
    id: 220,
    slug: 'attributs-data',
    title: 'Utilisation des Attributs Data',
    subtitle: 'Maitriser les attributs data-*, l\'API dataset, la delegation d\'evenements et les composants dynamiques',
    icon: 'Database',
    color: '#06b6d4',
    duration: '30 min',
    level: 'Intermediaire',
    videoId: 'YnUA5Srm_gw',
    sections: [
      {
        title: 'Les attributs data-* en HTML',
        content: `Les attributs \`data-*\` permettent de stocker des donnees personnalisees directement dans les elements HTML. Ils constituent un pont entre le HTML et le JavaScript, sans avoir besoin de variables globales ni de requetes supplementaires.

### Syntaxe de base

\`\`\`html
<!-- Syntaxe : data-{nom}="valeur" -->
<div data-user-id="42" data-role="admin" data-active="true">
  Utilisateur
</div>

<button data-action="delete" data-item-id="15">
  Supprimer
</button>

<article data-category="javascript"
         data-difficulty="intermediaire"
         data-reading-time="8">
  <h2>Les closures en JavaScript</h2>
</article>
\`\`\`

### Regles de nommage

| Regle | Exemple valide | Exemple invalide |
|-------|---------------|-----------------|
| Prefixe obligatoire \`data-\` | \`data-id\` | \`id-custom\` |
| Minuscules uniquement | \`data-user-name\` | \`data-userName\` |
| Pas de majuscules | \`data-item-count\` | \`data-itemCount\` |
| Tirets pour separer | \`data-created-at\` | \`data-created_at\` |
| Pas de caracteres speciaux | \`data-ref\` | \`data-ref#1\` |

### Cas d'usage courants

\`\`\`html
<!-- 1. Identifier des elements pour le JS -->
<div data-modal="confirmation">...</div>
<button data-toggle="modal" data-target="confirmation">Ouvrir</button>

<!-- 2. Stocker des metadonnees -->
<tr data-product-id="456" data-price="29.99" data-stock="12">
  <td>Clavier mecanique</td>
  <td>29,99 EUR</td>
</tr>

<!-- 3. Configuration de composants -->
<div data-carousel="true" data-interval="5000" data-loop="true">
  <img src="slide1.jpg" alt="Slide 1">
  <img src="slide2.jpg" alt="Slide 2">
</div>

<!-- 4. Filtrage et tri -->
<div class="product" data-category="electronique" data-price="599">
  MacBook Air
</div>
<div class="product" data-category="accessoire" data-price="29">
  Souris sans fil
</div>

<!-- 5. Internationalisation -->
<span data-i18n="welcome">Bienvenue</span>
<span data-i18n="logout">Deconnexion</span>
\`\`\`

### Attributs data vs classes CSS vs id

| Methode | Usage recommande |
|---------|-----------------|
| **\`class\`** | Styles CSS et selection de groupe |
| **\`id\`** | Identification unique d'un element |
| **\`data-*\`** | Stockage de donnees pour le JavaScript |

> **Bonne pratique :** N'utilisez pas les classes CSS pour stocker des donnees (\`class="price-29"\` est une mauvaise pratique). Les attributs \`data-*\` sont faits pour ca. Inversement, n'utilisez pas \`data-*\` pour du style, c'est le role des classes.`
      },
      {
        title: 'L\'API dataset en JavaScript',
        content: `L'API \`dataset\` est la maniere native de lire et manipuler les attributs \`data-*\` en JavaScript. Elle convertit automatiquement les noms avec tirets en camelCase.

### Conversion des noms

\`\`\`
HTML                        JavaScript (dataset)
data-id                     element.dataset.id
data-user-name              element.dataset.userName
data-item-count             element.dataset.itemCount
data-created-at             element.dataset.createdAt
data-is-active              element.dataset.isActive
\`\`\`

### Lire des attributs data

\`\`\`javascript
const article = document.querySelector('article')

// Methode 1 : API dataset (recommandee)
const category = article.dataset.category       // "javascript"
const difficulty = article.dataset.difficulty    // "intermediaire"
const readingTime = article.dataset.readingTime  // "8" (string !)

// Methode 2 : getAttribute (ancienne)
const category2 = article.getAttribute('data-category')  // "javascript"

// ATTENTION : dataset retourne toujours des strings !
console.log(typeof readingTime)  // "string"
const time = parseInt(readingTime)  // 8 (number)
const isActive = article.dataset.isActive === 'true'  // boolean
\`\`\`

### Modifier et supprimer des attributs data

\`\`\`javascript
const card = document.querySelector('.card')

// Ecrire / modifier
card.dataset.status = 'completed'
// resultat : <div class="card" data-status="completed">

card.dataset.lastUpdate = '2026-04-02'
// ajoute data-last-update="2026-04-02"

// Supprimer
delete card.dataset.status
// l'attribut data-status est retire du HTML

// Verifier l'existence
if ('userId' in card.dataset) {
  console.log('userId existe :', card.dataset.userId)
}

// Lister tous les attributs data
for (const [key, value] of Object.entries(card.dataset)) {
  console.log(key, '=', value)
}
\`\`\`

### Exemple pratique : liste de taches

\`\`\`html
<ul id="tasks">
  <li data-task-id="1" data-completed="false" data-priority="high">
    Finir le projet
    <button data-action="toggle">Terminer</button>
    <button data-action="delete">Supprimer</button>
  </li>
  <li data-task-id="2" data-completed="true" data-priority="low">
    Envoyer l'email
    <button data-action="toggle">Terminer</button>
    <button data-action="delete">Supprimer</button>
  </li>
</ul>
\`\`\`

\`\`\`javascript
// Lire les taches et leurs etats
const tasks = document.querySelectorAll('#tasks li')

tasks.forEach(task => {
  const id = task.dataset.taskId
  const completed = task.dataset.completed === 'true'
  const priority = task.dataset.priority

  console.log('Tache #' + id + ' : completed=' + completed +
    ', priority=' + priority)

  // Style conditionnel selon les data attributes
  if (completed) {
    task.style.textDecoration = 'line-through'
    task.style.opacity = '0.6'
  }
  if (priority === 'high') {
    task.style.borderLeft = '4px solid red'
  }
})
\`\`\`

### Selectionner par attribut data en CSS et JS

\`\`\`css
/* CSS : selectionner par attribut data */
[data-priority="high"] {
  border-left: 4px solid #ef4444;
  font-weight: bold;
}

[data-completed="true"] {
  text-decoration: line-through;
  opacity: 0.6;
}

[data-theme="dark"] {
  background: #080b1a;
  color: #e2e8f0;
}
\`\`\`

\`\`\`javascript
// JS : selectionner par attribut data
const highPriority = document.querySelectorAll('[data-priority="high"]')
const completedTasks = document.querySelectorAll('[data-completed="true"]')
const deleteButtons = document.querySelectorAll('[data-action="delete"]')
\`\`\`

> **Performance :** L'API \`dataset\` est rapide pour quelques attributs, mais pour stocker de grandes quantites de donnees structurees, preferez une \`Map\` ou un objet JavaScript en memoire. Les \`data-*\` sont faits pour de petites valeurs (IDs, etats, configurations).`
      },
      {
        title: 'Delegation d\'evenements et composants dynamiques',
        content: `La delegation d'evenements est un pattern essentiel qui exploite les attributs \`data-*\` pour gerer efficacement les clics sur des elements dynamiques (ajoutes apres le chargement de la page).

### Probleme : evenements sur elements dynamiques

\`\`\`javascript
// PROBLEME : cet event listener ne fonctionne PAS
// sur les boutons ajoutes dynamiquement
document.querySelectorAll('.btn-delete').forEach(btn => {
  btn.addEventListener('click', () => {
    // Ne capture pas les boutons ajoutes plus tard
  })
})

// Ajouter un bouton dynamiquement
const newBtn = document.createElement('button')
newBtn.className = 'btn-delete'
newBtn.textContent = 'Supprimer'
container.appendChild(newBtn)
// Ce bouton n'a PAS l'event listener !
\`\`\`

### Solution : delegation d'evenements

\`\`\`javascript
// SOLUTION : ecouter sur le parent, filtrer avec data-*
document.getElementById('tasks').addEventListener('click', (e) => {
  const button = e.target.closest('[data-action]')
  if (!button) return

  const action = button.dataset.action
  const taskItem = button.closest('[data-task-id]')
  const taskId = taskItem.dataset.taskId

  switch (action) {
    case 'toggle':
      const isCompleted = taskItem.dataset.completed === 'true'
      taskItem.dataset.completed = String(!isCompleted)
      taskItem.style.textDecoration = !isCompleted
        ? 'line-through' : 'none'
      break

    case 'delete':
      if (confirm('Supprimer cette tache ?')) {
        taskItem.remove()
      }
      break

    case 'edit':
      const currentText = taskItem.firstChild.textContent.trim()
      const newText = prompt('Nouveau texte :', currentText)
      if (newText) taskItem.firstChild.textContent = newText
      break
  }
})
\`\`\`

### Avantages de la delegation

| Aspect | Sans delegation | Avec delegation |
|--------|----------------|-----------------|
| **Event listeners** | 1 par bouton (N listeners) | 1 seul sur le parent |
| **Elements dynamiques** | Ne fonctionne pas | Fonctionne automatiquement |
| **Performance** | Degrade avec beaucoup d'elements | Constante |
| **Memoire** | N references | 1 reference |

### Construire un composant dynamique complet

\`\`\`html
<div id="app">
  <div class="filters">
    <button data-filter="all" class="active">Toutes</button>
    <button data-filter="active">Actives</button>
    <button data-filter="completed">Terminees</button>
  </div>

  <form id="add-task">
    <input type="text" id="task-input"
           placeholder="Nouvelle tache..." required>
    <select id="task-priority">
      <option value="low">Basse</option>
      <option value="medium">Moyenne</option>
      <option value="high">Haute</option>
    </select>
    <button type="submit">Ajouter</button>
  </form>

  <ul id="task-list"></ul>
  <p id="task-count"></p>
</div>
\`\`\`

\`\`\`javascript
let taskIdCounter = 0

// Ajouter une tache
document.getElementById('add-task').addEventListener('submit', (e) => {
  e.preventDefault()
  const input = document.getElementById('task-input')
  const priority = document.getElementById('task-priority').value
  const text = input.value.trim()

  if (!text) return

  taskIdCounter++
  const li = document.createElement('li')
  li.dataset.taskId = String(taskIdCounter)
  li.dataset.completed = 'false'
  li.dataset.priority = priority

  const span = document.createElement('span')
  span.className = 'task-text'
  span.textContent = text

  const toggleBtn = document.createElement('button')
  toggleBtn.dataset.action = 'toggle'
  toggleBtn.textContent = 'Terminer'

  const deleteBtn = document.createElement('button')
  deleteBtn.dataset.action = 'delete'
  deleteBtn.textContent = 'Supprimer'

  li.appendChild(span)
  li.appendChild(toggleBtn)
  li.appendChild(deleteBtn)

  document.getElementById('task-list').appendChild(li)
  input.value = ''
  updateCount()
})

// Delegation pour les actions
document.getElementById('task-list').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]')
  if (!btn) return

  const li = btn.closest('[data-task-id]')
  const action = btn.dataset.action

  if (action === 'toggle') {
    const completed = li.dataset.completed !== 'true'
    li.dataset.completed = String(completed)
    btn.textContent = completed ? 'Reactiver' : 'Terminer'
  } else if (action === 'delete') {
    li.remove()
  }
  updateCount()
})

// Delegation pour les filtres
document.querySelector('.filters').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-filter]')
  if (!btn) return

  document.querySelectorAll('[data-filter]').forEach(b =>
    b.classList.remove('active'))
  btn.classList.add('active')

  const filter = btn.dataset.filter
  document.querySelectorAll('#task-list li').forEach(li => {
    const completed = li.dataset.completed === 'true'
    const show = filter === 'all'
      || (filter === 'active' && !completed)
      || (filter === 'completed' && completed)
    li.style.display = show ? '' : 'none'
  })
})

function updateCount() {
  const total = document.querySelectorAll('#task-list li').length
  const done = document.querySelectorAll(
    '[data-completed="true"]').length
  document.getElementById('task-count').textContent =
    done + '/' + total + ' tache(s) terminee(s)'
}
\`\`\`

> **Transition vers React :** Ce pattern de delegation d'evenements avec \`data-*\` est exactement ce que React automatise avec son systeme d'evenements synthetiques et le state management. Comprendre ce mecanisme en vanilla JS aide a mieux apprehender pourquoi React est si populaire.`
      }
    ]
  },
  {
    id: 221,
    slug: 'introduction-react',
    title: 'Introduction a React',
    subtitle: 'Decouvrir les composants React, le JSX, les props, le state et les hooks useState/useEffect',
    icon: 'Atom',
    color: '#06b6d4',
    duration: '60 min',
    level: 'Avance',
    videoId: '_n_UVPKC_AE',
    sections: [
      {
        title: 'Pourquoi React et premier projet',
        content: `React est une bibliotheque JavaScript creee par Meta (Facebook) pour construire des interfaces utilisateur. C'est la technologie frontend la plus utilisee au monde, avec des millions de sites en production.

### Pourquoi React ?

| Probleme du vanilla JS | Solution React |
|------------------------|----------------|
| Manipulation manuelle du DOM (lent, verbeux) | Virtual DOM (rapide, declaratif) |
| Synchronisation donnees / interface difficile | State reactif, re-rendu automatique |
| Code spaghetti sur les gros projets | Composants reutilisables et isoles |
| Pas de structure imposee | Architecture composants + hooks |
| Event listeners a gerer manuellement | Evenements synthetiques automatiques |

### Creer un projet React avec Vite

\`\`\`bash
# Creer un nouveau projet React + TypeScript
npm create vite@latest mon-app -- --template react-ts

# Se deplacer dans le dossier
cd mon-app

# Installer les dependances
npm install

# Lancer le serveur de developpement
npm run dev
# -> http://localhost:5173
\`\`\`

### Structure du projet

\`\`\`
mon-app/
  public/              # Fichiers statiques
    vite.svg
  src/
    main.tsx           # Point d'entree (monte l'app dans le DOM)
    App.tsx            # Composant racine
    App.css            # Styles du composant App
    index.css          # Styles globaux
    assets/            # Images, fonts...
  index.html           # Page HTML (SPA entry point)
  package.json
  tsconfig.json
  vite.config.ts
\`\`\`

### Le point d'entree (main.tsx)

\`\`\`tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Monte le composant App dans la div #root du index.html
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
\`\`\`

### Premier composant

\`\`\`tsx
// App.tsx
function App() {
  return (
    <div>
      <h1>Bienvenue sur mon app React !</h1>
      <p>Mon premier composant fonctionne.</p>
    </div>
  )
}

export default App
\`\`\`

### React vs frameworks concurrents

| Critere | React | Vue.js | Angular |
|---------|-------|--------|---------|
| **Type** | Bibliotheque | Framework progressif | Framework complet |
| **Createur** | Meta (Facebook) | Evan You | Google |
| **Langage** | JSX + JS/TS | Templates + JS/TS | TypeScript |
| **Courbe** | Moyenne | Douce | Raide |
| **Ecosysteme** | Immense (npm) | Grand | Integre |
| **Emploi** | Tres demande | Demande | Demande (entreprises) |

> **Conseil d'apprentissage :** React se maitrise en comprenant trois concepts fondamentaux : les **composants**, le **state** et les **props**. Tout le reste (hooks, context, routing) s'appuie sur ces trois piliers. Prenez le temps de bien les assimiler avant d'aller plus loin.`
      },
      {
        title: 'JSX et composants fonctionnels',
        content: `Le JSX (JavaScript XML) est une extension syntaxique qui permet d'ecrire du HTML directement dans le JavaScript. C'est la marque de fabrique de React.

### JSX : du HTML dans le JavaScript

\`\`\`tsx
// Ceci est du JSX — PAS du HTML pur
const element = <h1 className="titre">Bonjour React !</h1>

// En realite, le JSX est compile en appels JavaScript :
const element2 = React.createElement('h1',
  { className: 'titre' },
  'Bonjour React !'
)
// Les deux lignes produisent le meme resultat
\`\`\`

### Differences JSX vs HTML

| HTML | JSX | Raison |
|------|-----|--------|
| \`class="..."\` | \`className="..."\` | \`class\` est un mot reserve en JS |
| \`for="..."\` | \`htmlFor="..."\` | \`for\` est un mot reserve en JS |
| \`onclick="..."\` | \`onClick={...}\` | camelCase + fonction JS |
| \`style="color: red"\` | \`style={{ color: 'red' }}\` | Objet JS, pas string |
| \`tabindex="0"\` | \`tabIndex={0}\` | camelCase |

### Expressions JavaScript dans le JSX

\`\`\`tsx
function Greeting() {
  const name = 'Morvin'
  const hour = new Date().getHours()
  const isAfternoon = hour >= 12

  return (
    <div>
      {/* Variable */}
      <h1>Bonjour {name} !</h1>

      {/* Expression */}
      <p>Il est {hour}h — {isAfternoon ? 'Bon apres-midi' : 'Bonjour'}</p>

      {/* Calcul */}
      <p>2 + 2 = {2 + 2}</p>

      {/* Appel de fonction */}
      <p>Nom en majuscules : {name.toUpperCase()}</p>

      {/* Rendu conditionnel */}
      {isAfternoon && <p>N'oubliez pas la pause cafe !</p>}
    </div>
  )
}
\`\`\`

### Composants fonctionnels

Un composant React est une fonction qui retourne du JSX. Convention : nom en **PascalCase**.

\`\`\`tsx
// Composant simple
function Header() {
  return (
    <header style={{ background: '#080b1a', color: 'white', padding: '16px' }}>
      <h1>NetRevision</h1>
      <nav>
        <a href="/" style={{ color: '#00e5a0', marginRight: '16px' }}>
          Accueil
        </a>
        <a href="/cours" style={{ color: '#00e5a0' }}>Cours</a>
      </nav>
    </header>
  )
}

// Composant avec logique
function UserStatus() {
  const isLoggedIn = true
  const username = 'Morvin'

  if (!isLoggedIn) {
    return <p>Veuillez vous connecter.</p>
  }

  return (
    <div>
      <p>Connecte en tant que <strong>{username}</strong></p>
      <button>Deconnexion</button>
    </div>
  )
}

// Composition : utiliser des composants dans d'autres composants
function App() {
  return (
    <div>
      <Header />
      <main>
        <UserStatus />
        <p>Contenu de la page...</p>
      </main>
    </div>
  )
}
\`\`\`

### Listes et key

\`\`\`tsx
function CourseList() {
  const courses = [
    { id: 1, title: 'HTML5', level: 'Debutant' },
    { id: 2, title: 'CSS3', level: 'Debutant' },
    { id: 3, title: 'JavaScript', level: 'Intermediaire' },
    { id: 4, title: 'React', level: 'Avance' },
  ]

  return (
    <ul>
      {courses.map(course => (
        <li key={course.id}>
          <strong>{course.title}</strong> — {course.level}
        </li>
      ))}
    </ul>
  )
}
\`\`\`

> **Regle absolue :** Chaque element d'une liste \`.map()\` doit avoir une prop \`key\` unique et stable. Utilisez un \`id\` de la base de donnees, jamais l'index du tableau (\`key={index}\` cause des bugs lors des reordonnancements).`
      },
      {
        title: 'Props : passer des donnees entre composants',
        content: `Les props (properties) sont le mecanisme pour passer des donnees d'un composant parent vers un composant enfant. Elles fonctionnent comme les attributs HTML mais avec des valeurs JavaScript.

### Props de base

\`\`\`tsx
// Composant enfant qui recoit des props
function ChapterCard({ title, duration, level, color }: {
  title: string
  duration: string
  level: string
  color: string
}) {
  return (
    <div style={{
      border: '1px solid #1e293b',
      padding: '16px',
      borderLeft: '4px solid ' + color
    }}>
      <h3>{title}</h3>
      <p>Duree : {duration}</p>
      <span style={{
        background: color,
        color: 'white',
        padding: '4px 8px',
        fontSize: '12px'
      }}>
        {level}
      </span>
    </div>
  )
}

// Composant parent qui passe les props
function App() {
  return (
    <div>
      <ChapterCard
        title="Les Bases de HTML"
        duration="45 min"
        level="Debutant"
        color="#00e5a0"
      />
      <ChapterCard
        title="Introduction a React"
        duration="60 min"
        level="Avance"
        color="#06b6d4"
      />
    </div>
  )
}
\`\`\`

### Props avec TypeScript (interface)

\`\`\`tsx
// Definir un type pour les props
interface ChapterCardProps {
  title: string
  subtitle: string
  duration: string
  level: 'Debutant' | 'Intermediaire' | 'Avance'
  color: string
  isCompleted?: boolean  // optionnel (?)
  onStart?: () => void   // fonction optionnelle
}

function ChapterCard({
  title,
  subtitle,
  duration,
  level,
  color,
  isCompleted = false,  // valeur par defaut
  onStart
}: ChapterCardProps) {
  return (
    <div style={{ opacity: isCompleted ? 0.6 : 1 }}>
      <h3>{title}</h3>
      <p>{subtitle}</p>
      <p>{duration} — {level}</p>
      {isCompleted && <span>Termine !</span>}
      {onStart && (
        <button onClick={onStart}>Commencer</button>
      )}
    </div>
  )
}
\`\`\`

### Children : contenu entre les balises

\`\`\`tsx
// Composant qui accepte des enfants
function Card({ children, title }: {
  children: React.ReactNode
  title: string
}) {
  return (
    <div style={{
      border: '1px solid #1e293b',
      padding: '24px',
      background: '#0f1328'
    }}>
      <h2 style={{ color: '#00e5a0' }}>{title}</h2>
      <div>{children}</div>
    </div>
  )
}

// Utilisation : le contenu entre les balises = children
function App() {
  return (
    <Card title="Mon cours">
      <p>Ce paragraphe est passe via children.</p>
      <button>Commencer le cours</button>
    </Card>
  )
}
\`\`\`

### Props : regles importantes

\`\`\`tsx
// 1. Les props sont en LECTURE SEULE (immutables)
function Bad({ title }: { title: string }) {
  // title = 'Nouveau titre'  // ERREUR ! Ne JAMAIS modifier une prop
  return <h1>{title}</h1>
}

// 2. Le flux de donnees est DESCENDANT (parent vers enfant)
//    Un enfant ne peut pas modifier les props du parent
//    Pour communiquer vers le haut : passer une fonction en prop

function Parent() {
  const handleClick = (id: number) => {
    console.log('Element clique :', id)
  }

  return <Child onClick={handleClick} />
}

function Child({ onClick }: { onClick: (id: number) => void }) {
  return <button onClick={() => onClick(42)}>Cliquer</button>
}
\`\`\`

> **Analogie :** Les props en React sont comme les parametres d'une fonction. Le parent "appelle" le composant enfant en lui passant des arguments (props). L'enfant utilise ces valeurs mais ne peut pas les modifier — il doit en demander la modification au parent via un callback.`
      },
      {
        title: 'State et hooks useState / useEffect',
        content: `Le state (etat) est ce qui rend React dynamique. Contrairement aux props (donnees venant du parent), le state est une donnee locale au composant qui peut changer au cours du temps. Quand le state change, React re-rend automatiquement le composant.

### useState : gerer le state local

\`\`\`tsx
import { useState } from 'react'

function Counter() {
  // useState retourne [valeur, fonctionDeModification]
  const [count, setCount] = useState(0)
  //      ^          ^                ^
  //   valeur    setter         valeur initiale

  return (
    <div>
      <p>Compteur : {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count - 1)}>-1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}
\`\`\`

### Plusieurs states dans un composant

\`\`\`tsx
function QuizQuestion() {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [score, setScore] = useState(0)

  const correctAnswer = 2
  const answers = ['TCP', 'HTTP', 'DNS', 'FTP']

  const handleSubmit = () => {
    setIsSubmitted(true)
    if (selectedAnswer === correctAnswer) {
      setScore(prev => prev + 10)
    }
  }

  return (
    <div>
      <h3>Quel protocole traduit les noms de domaine ?</h3>
      {answers.map((answer, index) => (
        <button
          key={index}
          onClick={() => !isSubmitted && setSelectedAnswer(index)}
          style={{
            display: 'block',
            margin: '8px 0',
            padding: '8px 16px',
            background: isSubmitted
              ? index === correctAnswer ? '#10b981' : '#ef4444'
              : selectedAnswer === index ? '#3b82f6' : '#1e293b',
            color: 'white',
            border: 'none',
            cursor: isSubmitted ? 'default' : 'pointer'
          }}
        >
          {answer}
        </button>
      ))}
      {!isSubmitted && selectedAnswer !== null && (
        <button onClick={handleSubmit}>Valider</button>
      )}
      {isSubmitted && (
        <p>
          {selectedAnswer === correctAnswer ? 'Correct !' : 'Incorrect.'}
        </p>
      )}
      <p>Score : {score} points</p>
    </div>
  )
}
\`\`\`

### useEffect : effets de bord

\`useEffect\` execute du code apres le rendu du composant. Il sert a faire des appels API, des abonnements, des timers, ou toute action qui n'est pas du rendu pur.

\`\`\`tsx
import { useState, useEffect } from 'react'

function UserProfile({ userId }: { userId: number }) {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  // useEffect avec dependance [userId]
  // Se declenche au montage ET quand userId change
  useEffect(() => {
    setLoading(true)
    fetch('/api/users/' + userId)
      .then(res => res.json())
      .then(data => {
        setUser(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Erreur:', err)
        setLoading(false)
      })
  }, [userId])  // tableau de dependances

  if (loading) return <p>Chargement...</p>
  if (!user) return <p>Utilisateur introuvable.</p>

  return (
    <div>
      <h2>{user.firstName} {user.lastName}</h2>
      <p>Email : {user.email}</p>
      <p>Points : {user.totalPoints}</p>
    </div>
  )
}
\`\`\`

### Regles du tableau de dependances

\`\`\`tsx
// 1. [] vide : execute UNE SEULE fois (au montage)
useEffect(() => {
  console.log('Composant monte !')
}, [])

// 2. [dep1, dep2] : execute quand dep1 OU dep2 change
useEffect(() => {
  console.log('userId ou lang a change')
}, [userId, lang])

// 3. Pas de tableau : execute A CHAQUE rendu (rarement voulu)
useEffect(() => {
  console.log('Rendu effectue')
})

// 4. Fonction de nettoyage (cleanup)
useEffect(() => {
  const timer = setInterval(() => {
    console.log('tick')
  }, 1000)

  // Retourner une fonction = cleanup (au demontage ou avant re-execution)
  return () => clearInterval(timer)
}, [])
\`\`\`

### Resume des hooks

| Hook | Fonction | Quand l'utiliser |
|------|----------|------------------|
| \`useState\` | Gerer une valeur reactive locale | Donnees qui changent (formulaires, toggles, compteurs) |
| \`useEffect\` | Executer un effet de bord | Appels API, timers, abonnements, DOM direct |

> **Regle des hooks :** Les hooks ne peuvent etre appeles qu'au **niveau superieur** d'un composant fonctionnel (pas dans une condition, une boucle ou une fonction imbriquee). C'est une contrainte technique de React pour garantir l'ordre des hooks entre les rendus.`
      }
    ]
  },
  {
    id: 222,
    slug: 'react-router',
    title: 'React Router',
    subtitle: 'Gerer la navigation dans une application React avec les routes, les parametres et les routes protegees',
    icon: 'Route',
    color: '#06b6d4',
    duration: '45 min',
    level: 'Avance',
    videoId: 'uhc4Fj2vvu0',
    sections: [
      {
        title: 'Installation et configuration de base',
        content: `React Router est la bibliotheque standard pour gerer la navigation dans les applications React. Elle transforme une Single Page Application (SPA) en une application multi-pages avec des URLs propres, sans rechargement de page.

### Pourquoi React Router ?

| Sans React Router | Avec React Router |
|-------------------|-------------------|
| Une seule URL (/) | URLs propres (/cours, /quiz, /profil) |
| Pas de bouton retour fonctionnel | Navigation navigateur standard |
| Pas de partage de lien vers une page | Chaque page a son URL |
| Gestion manuelle de l'affichage | Rendu automatique selon l'URL |

### Installation

\`\`\`bash
npm install react-router-dom
\`\`\`

### Configuration de base

\`\`\`tsx
// main.tsx
import { BrowserRouter } from 'react-router-dom'
import App from './App'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
\`\`\`

\`\`\`tsx
// App.tsx
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Courses from './pages/Courses'
import Quiz from './pages/Quiz'
import NotFound from './pages/NotFound'

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cours" element={<Courses />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  )
}
\`\`\`

### Navigation avec Link et NavLink

\`\`\`tsx
import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav style={{ display: 'flex', gap: '16px', padding: '16px' }}>
      {/* Link : navigation sans rechargement */}
      <Link to="/">Accueil</Link>
      <Link to="/cours">Cours</Link>

      {/* NavLink : comme Link mais avec classe "active" automatique */}
      <NavLink
        to="/cours"
        style={({ isActive }) => ({
          color: isActive ? '#00e5a0' : '#94a3b8',
          fontWeight: isActive ? 'bold' : 'normal'
        })}
      >
        Cours
      </NavLink>

      {/* JAMAIS utiliser <a href="..."> pour la navigation interne ! */}
      {/* <a href="/cours"> recharge TOUTE la page (mauvais en SPA) */}
    </nav>
  )
}
\`\`\`

### Navigation programmatique

\`\`\`tsx
import { useNavigate } from 'react-router-dom'

function LoginForm() {
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const success = await login(email, password)

    if (success) {
      navigate('/dashboard')       // Redirection apres login
      // navigate('/dashboard', { replace: true })  // Sans historique
      // navigate(-1)  // Retour a la page precedente
    }
  }

  return <form onSubmit={handleSubmit}>...</form>
}
\`\`\`

> **Regle SPA :** Dans une application React, utilisez TOUJOURS \`<Link>\` ou \`<NavLink>\` pour la navigation interne. N'utilisez \`<a href="...">\` que pour les liens externes (vers d'autres sites). Sinon, chaque clic rechargera toute l'application.`
      },
      {
        title: 'Routes dynamiques et parametres',
        content: `Les routes dynamiques permettent de creer des pages dont le contenu depend d'un parametre dans l'URL (identifiant, slug, numero de page...).

### Parametres d'URL (:param)

\`\`\`tsx
// App.tsx — definition de la route dynamique
<Routes>
  <Route path="/cours" element={<CourseList />} />
  <Route path="/cours/:slug" element={<CourseDetail />} />
  <Route path="/quiz/:slug" element={<QuizPage />} />
  <Route path="/profil/:userId" element={<UserProfile />} />
</Routes>
\`\`\`

\`\`\`tsx
// CourseDetail.tsx — recuperer le parametre
import { useParams } from 'react-router-dom'

function CourseDetail() {
  const { slug } = useParams<{ slug: string }>()
  // URL /cours/introduction-react donne slug = "introduction-react"

  // Chercher le chapitre correspondant
  const chapter = chapters.find(c => c.slug === slug)

  if (!chapter) {
    return <p>Chapitre introuvable.</p>
  }

  return (
    <div>
      <h1>{chapter.title}</h1>
      <p>{chapter.subtitle}</p>
      {chapter.sections.map((section, i) => (
        <section key={i}>
          <h2>{section.title}</h2>
          <div>{section.content}</div>
        </section>
      ))}
    </div>
  )
}
\`\`\`

### Query parameters (parametres de recherche)

\`\`\`tsx
import { useSearchParams } from 'react-router-dom'

function CourseList() {
  const [searchParams, setSearchParams] = useSearchParams()

  // Lire : /cours?programme=3&niveau=avance
  const programme = searchParams.get('programme')  // "3"
  const niveau = searchParams.get('niveau')        // "avance"

  // Modifier les query params
  const filterByProgramme = (num: string) => {
    setSearchParams({ programme: num })
    // URL devient /cours?programme=3
  }

  return (
    <div>
      <div>
        <button onClick={() => filterByProgramme('1')}>Programme 1</button>
        <button onClick={() => filterByProgramme('2')}>Programme 2</button>
        <button onClick={() => filterByProgramme('3')}>Programme 3</button>
      </div>
      <ul>
        {chapters
          .filter(c => !programme || c.programme === Number(programme))
          .map(c => (
            <li key={c.id}>
              <Link to={'/cours/' + c.slug}>{c.title}</Link>
            </li>
          ))
        }
      </ul>
    </div>
  )
}
\`\`\`

### useLocation : acceder a l'URL courante

\`\`\`tsx
import { useLocation } from 'react-router-dom'

function Breadcrumb() {
  const location = useLocation()
  // location.pathname  -> "/cours/introduction-react"
  // location.search    -> "?lang=fr"
  // location.hash      -> "#section-2"
  // location.state     -> donnees passees via navigate

  const segments = location.pathname.split('/').filter(Boolean)

  return (
    <nav>
      <Link to="/">Accueil</Link>
      {segments.map((segment, i) => (
        <span key={i}>
          {' > '}
          <Link to={'/' + segments.slice(0, i + 1).join('/')}>
            {segment}
          </Link>
        </span>
      ))}
    </nav>
  )
}
\`\`\`

### Passer des donnees entre pages

\`\`\`tsx
// Envoyer des donnees via navigate state
navigate('/resultat', {
  state: { score: 85, totalQuestions: 10, timeSpent: 120 }
})

// Recevoir les donnees
function ResultPage() {
  const location = useLocation()
  const { score, totalQuestions, timeSpent } = location.state || {}

  return (
    <div>
      <h1>Resultat : {score}/{totalQuestions}</h1>
      <p>Temps : {timeSpent} secondes</p>
    </div>
  )
}
\`\`\`

> **Attention :** Les donnees passees via \`state\` ne sont pas dans l'URL et disparaissent si l'utilisateur copie-colle le lien. Pour les donnees qui doivent etre partageables par URL, utilisez les parametres d'URL (\`:param\`) ou les query parameters (\`?key=value\`).`
      },
      {
        title: 'Routes imbriquees et Outlet',
        content: `Les routes imbriquees (nested routes) permettent de creer des layouts partages et des sous-pages. C'est un pattern essentiel pour les applications avec sidebar, tabs ou sections.

### Concept : Layout + Outlet

\`\`\`tsx
// Le composant parent definit le layout commun
// <Outlet /> est le "slot" ou les sous-routes s'affichent

import { NavLink, Outlet } from 'react-router-dom'

function DashboardLayout() {
  return (
    <div style={{ display: 'flex' }}>
      {/* Sidebar commune a toutes les sous-pages */}
      <aside style={{
        width: '250px',
        background: '#0f1328',
        padding: '16px'
      }}>
        <h3>Dashboard</h3>
        <nav>
          <NavLink to="/dashboard" end>Accueil</NavLink>
          <NavLink to="/dashboard/progression">Progression</NavLink>
          <NavLink to="/dashboard/badges">Badges</NavLink>
          <NavLink to="/dashboard/notes">Notes</NavLink>
        </nav>
      </aside>

      {/* Contenu : change selon la sous-route */}
      <main style={{ flex: 1, padding: '24px' }}>
        <Outlet />
      </main>
    </div>
  )
}
\`\`\`

### Definir les routes imbriquees

\`\`\`tsx
// App.tsx
import { Outlet } from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {/* Routes imbriquees sous /dashboard */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="progression" element={<Progression />} />
        <Route path="badges" element={<Badges />} />
        <Route path="notes" element={<Notes />} />
      </Route>

      {/* Routes imbriquees sous /:formation */}
      <Route path="/:formation" element={<FormationLayout />}>
        <Route index element={<FormationHome />} />
        <Route path="cours/:slug" element={<Course />} />
        <Route path="quiz/:slug" element={<QuizPage />} />
        <Route path="examen/:examNum" element={<Exam />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
\`\`\`

### Route index

La route \`index\` est la sous-route par defaut (quand le chemin correspond exactement au parent).

\`\`\`tsx
<Route path="/dashboard" element={<DashboardLayout />}>
  {/* /dashboard affiche DashboardHome dans <Outlet /> */}
  <Route index element={<DashboardHome />} />

  {/* /dashboard/progression affiche Progression dans <Outlet /> */}
  <Route path="progression" element={<Progression />} />
</Route>
\`\`\`

### Layout multi-niveau

\`\`\`tsx
// 3 niveaux de layout imbriques
<Routes>
  {/* Niveau 1 : Layout global (navbar + footer) */}
  <Route element={<MainLayout />}>
    <Route path="/" element={<Home />} />
    <Route path="/blog" element={<Blog />} />

    {/* Niveau 2 : Layout formation (sidebar programmes) */}
    <Route path="/:formation" element={<FormationLayout />}>
      <Route index element={<FormationHome />} />

      {/* Niveau 3 : Layout cours (nav chapitres) */}
      <Route path="cours" element={<CoursLayout />}>
        <Route path=":slug" element={<Course />} />
      </Route>

      <Route path="quiz/:slug" element={<Quiz />} />
    </Route>
  </Route>
</Routes>

// MainLayout.tsx
function MainLayout() {
  return (
    <>
      <Navbar />
      <Outlet />  {/* FormationLayout ou Home s'affiche ici */}
      <Footer />
    </>
  )
}

// FormationLayout.tsx
function FormationLayout() {
  const { formation } = useParams()
  return (
    <div>
      <h2>Formation : {formation}</h2>
      <Outlet />  {/* Course ou Quiz s'affiche ici */}
    </div>
  )
}
\`\`\`

> **Pattern NetRevision :** L'architecture de NetRevision utilise exactement ce pattern. \`FormationLayout\` valide la formation depuis l'URL, synchronise le store Zustand et applique les couleurs d'accent. Toutes les sous-routes (cours, quiz, examen) heritent de ce layout.`
      },
      {
        title: 'Routes protegees et authentification',
        content: `Les routes protegees empechent l'acces a certaines pages sans authentification. C'est un pattern indispensable pour toute application avec un systeme de connexion.

### Le composant ProtectedRoute

\`\`\`tsx
import { Navigate, Outlet } from 'react-router-dom'

interface ProtectedRouteProps {
  isAuthenticated: boolean
  redirectTo?: string
  children?: React.ReactNode
}

function ProtectedRoute({
  isAuthenticated,
  redirectTo = '/login',
  children
}: ProtectedRouteProps) {
  if (!isAuthenticated) {
    // Redirige vers la page de login
    return <Navigate to={redirectTo} replace />
  }

  // Affiche le contenu protege ou l'Outlet pour les routes imbriquees
  return children ? <>{children}</> : <Outlet />
}
\`\`\`

### Utilisation dans les routes

\`\`\`tsx
function App() {
  const { isAuthenticated } = useAuthStore()

  return (
    <Routes>
      {/* Routes publiques */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/blog" element={<Blog />} />

      {/* Routes protegees — methode 1 : wrapper */}
      <Route path="/dashboard" element={
        <ProtectedRoute isAuthenticated={isAuthenticated}>
          <Dashboard />
        </ProtectedRoute>
      } />

      {/* Routes protegees — methode 2 : layout route (recommande) */}
      <Route element={
        <ProtectedRoute isAuthenticated={isAuthenticated} />
      }>
        <Route path="/profil" element={<Profile />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/badges" element={<Badges />} />
        <Route path="/:formation" element={<FormationLayout />}>
          <Route index element={<FormationHome />} />
          <Route path="quiz/:slug" element={<Quiz />} />
          <Route path="examen/:examNum" element={<Exam />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
\`\`\`

### Rediriger vers la page demandee apres login

\`\`\`tsx
// ProtectedRoute ameliore : sauvegarder l'URL demandee
function ProtectedRoute({
  isAuthenticated
}: {
  isAuthenticated: boolean
}) {
  const location = useLocation()

  if (!isAuthenticated) {
    // Passe l'URL actuelle dans le state pour y revenir apres login
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return <Outlet />
}

// Login : revenir a la page demandee
function Login() {
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogin = async () => {
    const success = await login(email, password)
    if (success) {
      // Revenir a la page demandee, ou /dashboard par defaut
      const from = location.state?.from?.pathname || '/dashboard'
      navigate(from, { replace: true })
    }
  }
  // ...
}
\`\`\`

### Protection par role (admin)

\`\`\`tsx
function AdminRoute() {
  const { user, isAuthenticated } = useAuthStore()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (!user?.roles?.includes('ROLE_ADMIN')) {
    return <Navigate to="/dashboard" replace />
  }

  return <Outlet />
}

// Utilisation
<Routes>
  {/* Routes admin protegees */}
  <Route element={<AdminRoute />}>
    <Route path="/admin" element={<AdminDashboard />} />
    <Route path="/admin/users" element={<UserManagement />} />
  </Route>
</Routes>
\`\`\`

### Loading state (chargement de l'auth)

\`\`\`tsx
function ProtectedRoute({ isAuthenticated, isLoading }: {
  isAuthenticated: boolean
  isLoading: boolean
}) {
  // Attendre que la verification JWT soit terminee
  if (isLoading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh'
      }}>
        <p>Chargement...</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}
\`\`\`

> **Securite :** La protection des routes cote client est une protection **UX** (experience utilisateur), pas une protection securitaire. N'importe qui peut contourner les verifications JavaScript. La vraie securite est cote serveur : l'API doit TOUJOURS verifier le JWT et les permissions avant de retourner des donnees sensibles.`
      }
    ]
  }
]
