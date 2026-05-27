import type { Chapter } from '../chapters'

export const chapters: Chapter[] = [
  {
    id: 200,
    slug: 'introduction-developpement-web',
    title: 'Introduction au Developpement Web',
    subtitle: 'Comprendre les fondements du web moderne et le fonctionnement client-serveur',
    icon: 'Globe',
    color: '#8b5cf6',
    duration: '45 min',
    level: 'Debutant',
    videoId: 'lNAHaN7hBVw',
    sections: [
      {
        title: 'Qu\'est-ce que le Web ?',
        content: `Le **World Wide Web** (WWW), souvent abrege en "Web", est un systeme d'information mondial base sur Internet. Il a ete invente en 1989 par **Tim Berners-Lee** au CERN (Organisation europeenne pour la recherche nucleaire) en Suisse. Le Web repose sur trois piliers fondamentaux :

1. **HTML** (HyperText Markup Language) — le langage de structuration des pages
2. **HTTP** (HyperText Transfer Protocol) — le protocole de communication
3. **URL** (Uniform Resource Locator) — le systeme d'adressage des ressources

### Internet vs Web

Il est important de ne pas confondre **Internet** et le **Web** :

| Concept | Definition | Exemples |
|---------|-----------|----------|
| **Internet** | Reseau physique mondial interconnectant des millions d'ordinateurs | Cables sous-marins, routeurs, serveurs DNS |
| **Web** | Service fonctionnant au-dessus d'Internet, base sur HTTP et HTML | Sites web, applications web, pages HTML |

Internet existait avant le Web (annees 1960 avec ARPANET). Le Web n'est qu'un des services utilisant Internet, au meme titre que l'email (SMTP), le transfert de fichiers (FTP) ou la messagerie instantanee.

### Les navigateurs web

Un **navigateur** (browser) est un logiciel client qui permet de consulter des pages web. Les principaux navigateurs modernes sont :

- **Google Chrome** — moteur de rendu Blink, moteur JavaScript V8
- **Mozilla Firefox** — moteur Gecko, moteur JavaScript SpiderMonkey
- **Safari** — moteur WebKit (Apple)
- **Microsoft Edge** — base sur Chromium (comme Chrome)

Le navigateur joue plusieurs roles essentiels :
- **Envoi de requetes HTTP** au serveur
- **Reception et interpretation du HTML**
- **Application des styles CSS**
- **Execution du JavaScript**
- **Rendu graphique** de la page a l'ecran

### Les outils de developpement

Chaque navigateur moderne integre des **DevTools** (outils de developpement) accessibles via \`F12\` ou \`Ctrl+Shift+I\` :

- **Elements** — inspection et modification du DOM en temps reel
- **Console** — execution de JavaScript et affichage des erreurs
- **Network** — surveillance des requetes HTTP (temps, taille, statut)
- **Sources** — debogage du JavaScript avec points d'arret
- **Application** — gestion du localStorage, cookies, Service Workers

> **Conseil pratique :** Prenez l'habitude d'ouvrir les DevTools des que vous developpez. La console est votre meilleur allie pour comprendre les erreurs et tester du code en direct.`
      },
      {
        title: 'Le modele Client-Serveur',
        content: `Le Web fonctionne selon une architecture **client-serveur**. Ce modele definit deux roles distincts dans la communication :

### Le client

Le **client** est le logiciel qui initie la communication. Dans le contexte du Web, c'est generalement un navigateur. Le client :

1. Envoie une **requete** au serveur (ex: "donne-moi la page d'accueil")
2. Attend la **reponse** du serveur
3. **Interprete** et **affiche** le contenu recu

### Le serveur

Le **serveur** est une machine (ou un logiciel) qui ecoute en permanence les requetes entrantes et y repond. Un serveur web :

1. **Ecoute** sur un port (generalement 80 pour HTTP, 443 pour HTTPS)
2. **Recoit** la requete du client
3. **Traite** la requete (lecture de fichier, execution de code, requete BDD...)
4. **Envoie** la reponse au client

### Schema d'une communication web

\`\`\`
┌──────────┐                          ┌──────────┐
│  CLIENT  │  ──── Requete HTTP ────> │ SERVEUR  │
│(Navigateur)│                        │  (Nginx,  │
│          │  <─── Reponse HTTP ───── │  Apache)  │
└──────────┘                          └──────────┘
     │                                      │
  Affiche                              Traite la
  la page                             requete et
  HTML/CSS/JS                          renvoie le
                                       contenu
\`\`\`

### Les serveurs web les plus utilises

| Serveur | Description | Part de marche |
|---------|------------|----------------|
| **Nginx** | Leger, performant, reverse proxy | ~34% |
| **Apache** | Le plus ancien, modulaire (.htaccess) | ~30% |
| **Cloudflare** | CDN + reverse proxy | ~22% |
| **Node.js** | JavaScript cote serveur (Express, Fastify) | En croissance |

### Sites statiques vs dynamiques

Un **site statique** renvoie toujours le meme fichier HTML pour une URL donnee. Le serveur se contente de lire le fichier et de l'envoyer.

Un **site dynamique** genere le HTML a la volee en fonction de la requete (utilisateur connecte, parametres, BDD...). Technologies courantes :

\`\`\`
Sites statiques : HTML + CSS + JS (fichiers fixes)
Sites dynamiques : PHP, Python, Node.js, Ruby... (generation cote serveur)
SPA (Single Page App) : React, Vue, Angular (generation cote client)
\`\`\`

### Hebergement web

Pour mettre un site en ligne, il faut un **hebergeur** :

- **Hebergement mutualise** — plusieurs sites sur un meme serveur (OVH, Hostinger)
- **VPS** (Virtual Private Server) — serveur virtuel dedie (plus de controle)
- **Serveur dedie** — machine physique entiere
- **Cloud** — AWS, Google Cloud, Azure (scalable, paiement a l'usage)
- **Plateformes PaaS** — Vercel, Netlify, Heroku (deploiement simplifie)

> **A retenir :** Le modele client-serveur est la base de toute communication web. Chaque fois que vous tapez une URL dans votre navigateur, une requete est envoyee a un serveur qui vous renvoie le contenu demande.`
      },
      {
        title: 'Le protocole HTTP',
        content: `**HTTP** (HyperText Transfer Protocol) est le protocole de communication utilise par le Web. Il definit comment les messages sont formates et transmis entre le client et le serveur.

### Structure d'une requete HTTP

Une requete HTTP est composee de plusieurs elements :

\`\`\`
GET /index.html HTTP/1.1
Host: www.example.com
User-Agent: Mozilla/5.0
Accept: text/html
Accept-Language: fr-FR
Connection: keep-alive
\`\`\`

- **Methode** : l'action demandee (GET, POST, PUT, DELETE...)
- **Chemin** : la ressource demandee (/index.html)
- **Version HTTP** : HTTP/1.1, HTTP/2 ou HTTP/3
- **En-tetes (headers)** : informations supplementaires

### Les methodes HTTP principales

| Methode | Description | Exemple d'utilisation |
|---------|------------|----------------------|
| **GET** | Recuperer une ressource | Charger une page, une image |
| **POST** | Envoyer des donnees au serveur | Soumettre un formulaire |
| **PUT** | Remplacer une ressource existante | Modifier un profil utilisateur |
| **PATCH** | Modifier partiellement une ressource | Changer un seul champ |
| **DELETE** | Supprimer une ressource | Supprimer un article |
| **HEAD** | Comme GET mais sans le corps | Verifier si une page existe |
| **OPTIONS** | Demander les methodes supportees | Preflight CORS |

### Structure d'une reponse HTTP

\`\`\`
HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8
Content-Length: 1234
Date: Mon, 01 Apr 2026 10:30:00 GMT

<!DOCTYPE html>
<html>
  <head><title>Ma Page</title></head>
  <body><h1>Bonjour !</h1></body>
</html>
\`\`\`

### Les codes de statut HTTP

Les codes sont regroupes par centaines :

| Plage | Categorie | Exemples courants |
|-------|----------|-------------------|
| **1xx** | Information | 100 Continue |
| **2xx** | Succes | 200 OK, 201 Created, 204 No Content |
| **3xx** | Redirection | 301 Moved Permanently, 302 Found, 304 Not Modified |
| **4xx** | Erreur client | 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found |
| **5xx** | Erreur serveur | 500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable |

### HTTPS et la securite

**HTTPS** (HTTP Secure) est la version securisee de HTTP. Il ajoute une couche de chiffrement **TLS** (Transport Layer Security) :

1. Le client contacte le serveur en HTTPS
2. Le serveur envoie son **certificat SSL/TLS**
3. Le client verifie le certificat (autorite de certification)
4. Une **cle de session** est echangee (chiffrement asymetrique puis symetrique)
5. Les donnees transitent de maniere **chiffree**

\`\`\`
HTTP  → http://example.com   (port 80)  — donnees en clair
HTTPS → https://example.com  (port 443) — donnees chiffrees
\`\`\`

> **Regle d'or :** En 2026, **tout site web doit utiliser HTTPS**. Les navigateurs affichent un avertissement "Non securise" pour les sites HTTP. Des certificats gratuits sont disponibles via **Let's Encrypt**.`
      },
      {
        title: 'Les URLs et les noms de domaine',
        content: `Une **URL** (Uniform Resource Locator) est l'adresse complete d'une ressource sur le Web. Comprendre sa structure est essentiel pour tout developpeur web.

### Anatomie d'une URL

\`\`\`
https://www.example.com:443/blog/article?id=42&lang=fr#section2
└─┬──┘ └─┬─┘└────┬────┘└┬─┘└─────┬────┘└─────┬──────┘└───┬───┘
schema  sous   domaine  port   chemin    parametres   fragment
        domaine                          (query string)  (ancre)
\`\`\`

| Partie | Description | Exemple |
|--------|------------|---------|
| **Schema** | Protocole utilise | https://, http://, ftp:// |
| **Sous-domaine** | Prefixe optionnel | www, api, blog |
| **Domaine** | Nom du site | example.com |
| **Port** | Port du serveur (optionnel si standard) | :443, :8080 |
| **Chemin** | Ressource demandee | /blog/article |
| **Query string** | Parametres cle=valeur | ?id=42&lang=fr |
| **Fragment** | Ancre dans la page (cote client) | #section2 |

### Le systeme DNS

Le **DNS** (Domain Name System) traduit les noms de domaine en adresses IP :

\`\`\`
www.example.com  →  DNS  →  93.184.216.34
(nom lisible)            (adresse IP du serveur)
\`\`\`

La resolution DNS suit une hierarchie :
1. **Cache local** du navigateur
2. **Cache du systeme** d'exploitation
3. **Serveur DNS recursif** du FAI (ou 8.8.8.8 de Google)
4. **Serveurs racine** (13 dans le monde)
5. **Serveurs TLD** (.com, .fr, .org)
6. **Serveur autoritaire** du domaine

### Les noms de domaine

Un nom de domaine se compose de plusieurs niveaux :

\`\`\`
blog.example.com
└─┬┘ └──┬───┘└┬┘
 3e     2e    1er
niveau  niveau niveau (TLD)
\`\`\`

Les **TLD** (Top-Level Domains) les plus courants :
- **.com** — commercial (le plus repandu)
- **.fr** — France
- **.org** — organisations
- **.dev** — developpeurs (HTTPS obligatoire)
- **.io** — startups tech

### Les chemins relatifs et absolus

En HTML, on reference des ressources via des chemins :

\`\`\`html
<!-- Chemin absolu (URL complete) -->
<a href="https://example.com/page">Lien externe</a>

<!-- Chemin relatif a la racine du site -->
<a href="/about">A propos</a>

<!-- Chemin relatif au fichier courant -->
<a href="contact.html">Contact</a>
<a href="../images/photo.jpg">Image dans le dossier parent</a>
\`\`\`

### L'editeur de code

Pour developper des sites web, un **editeur de code** est indispensable. **Visual Studio Code** (VS Code) est le plus populaire :

- **Gratuit** et open-source (Microsoft)
- **Extensions** : Live Server, Prettier, ESLint, Emmet
- **Terminal integre** pour executer des commandes
- **IntelliSense** : autocompletion intelligente
- **Raccourcis essentiels** :
  - \`Ctrl+S\` — sauvegarder
  - \`Ctrl+Shift+P\` — palette de commandes
  - \`Alt+Shift+F\` — formater le code
  - \`Ctrl+D\` — selectionner l'occurrence suivante
  - \`Ctrl+/\` — commenter/decommenter

> **Premier exercice :** Installez VS Code, creez un fichier \`index.html\`, tapez \`!\` puis \`Tab\` (raccourci Emmet) pour generer la structure HTML de base. Ouvrez le fichier dans votre navigateur pour voir le resultat.`
      }
    ]
  },
  {
    id: 201,
    slug: 'html-structure-semantique',
    title: 'HTML : Structure et Semantique',
    subtitle: 'Maitriser les balises HTML5 et la structure semantique des pages web',
    icon: 'FileCode',
    color: '#8b5cf6',
    duration: '60 min',
    level: 'Debutant',
    videoId: 'oEAuNzWXRjM',
    sections: [
      {
        title: 'Les bases du HTML',
        content: `**HTML** (HyperText Markup Language) est le langage de balisage utilise pour structurer le contenu des pages web. Ce n'est pas un langage de programmation : il ne contient ni boucles, ni conditions. Il definit la **structure** et le **sens** du contenu.

### Structure minimale d'une page HTML

\`\`\`html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ma Premiere Page</title>
</head>
<body>
  <h1>Bienvenue sur mon site</h1>
  <p>Ceci est un paragraphe.</p>
</body>
</html>
\`\`\`

Chaque element a un role precis :

| Element | Role |
|---------|------|
| \`<!DOCTYPE html>\` | Declare le document comme HTML5 |
| \`<html lang="fr">\` | Element racine, langue du document |
| \`<head>\` | Metadonnees (non affichees directement) |
| \`<meta charset="UTF-8">\` | Encodage des caracteres (accents, emojis...) |
| \`<meta name="viewport">\` | Adaptation mobile (responsive) |
| \`<title>\` | Titre de l'onglet du navigateur |
| \`<body>\` | Contenu visible de la page |

### Les balises HTML

Une balise HTML s'ecrit avec des chevrons. La plupart ont une balise ouvrante et fermante :

\`\`\`html
<!-- Balise avec contenu (ouvrante + fermante) -->
<p>Ceci est un paragraphe</p>
<strong>Texte en gras</strong>
<a href="https://example.com">Un lien</a>

<!-- Balise auto-fermante (pas de contenu) -->
<br>
<hr>
<img src="photo.jpg" alt="Description">
<input type="text" placeholder="Votre nom">
\`\`\`

### Les attributs

Les attributs ajoutent des informations supplementaires aux balises :

\`\`\`html
<a href="https://example.com" target="_blank" rel="noopener">
  Lien externe
</a>

<img src="images/logo.png" alt="Logo de l'entreprise" width="200" height="100">

<input type="email" id="email" name="email" required placeholder="votre@email.com">
\`\`\`

**Attributs globaux** (utilisables sur toutes les balises) :
- \`id\` — identifiant unique dans la page
- \`class\` — classe(s) CSS pour le style
- \`style\` — styles CSS inline (a eviter)
- \`title\` — infobulle au survol
- \`data-*\` — attributs personnalises
- \`hidden\` — masque l'element
- \`lang\` — langue du contenu

### Les titres (headings)

HTML propose 6 niveaux de titres, de \`<h1>\` (le plus important) a \`<h6>\` (le moins important) :

\`\`\`html
<h1>Titre principal (1 seul par page)</h1>
<h2>Sous-titre de section</h2>
<h3>Sous-sous-titre</h3>
<h4>Titre de niveau 4</h4>
<h5>Titre de niveau 5</h5>
<h6>Titre de niveau 6</h6>
\`\`\`

> **Regle SEO :** Un seul \`<h1>\` par page, et les niveaux doivent etre hierarchiques (pas de \`<h3>\` sans \`<h2>\` avant). Les moteurs de recherche utilisent la hierarchie des titres pour comprendre la structure du contenu.`
      },
      {
        title: 'Les elements de contenu',
        content: `HTML propose de nombreuses balises pour structurer differents types de contenu. Voici les elements les plus utilises au quotidien.

### Paragraphes et mise en forme du texte

\`\`\`html
<p>Un paragraphe de texte simple.</p>

<p>
  Texte avec <strong>mise en gras</strong> et <em>mise en italique</em>.
  Un <mark>surlignage</mark> et du <code>code inline</code>.
  Un <abbr title="HyperText Markup Language">HTML</abbr> avec une abbreviation.
</p>

<!-- Retour a la ligne sans nouveau paragraphe -->
<p>Premiere ligne<br>Deuxieme ligne</p>

<!-- Ligne de separation horizontale -->
<hr>

<!-- Texte preformate (conserve les espaces et retours a la ligne) -->
<pre>
  Texte    avec   des   espaces
  conserves exactement.
</pre>

<!-- Citation -->
<blockquote cite="https://source.com">
  <p>La simplicite est la sophistication supreme.</p>
  <footer>— Leonard de Vinci</footer>
</blockquote>
\`\`\`

### Les listes

\`\`\`html
<!-- Liste non ordonnee (puces) -->
<ul>
  <li>HTML — Structure</li>
  <li>CSS — Presentation</li>
  <li>JavaScript — Interaction</li>
</ul>

<!-- Liste ordonnee (numerotee) -->
<ol>
  <li>Creer le fichier HTML</li>
  <li>Ajouter le CSS</li>
  <li>Ajouter le JavaScript</li>
</ol>

<!-- Liste de definition -->
<dl>
  <dt>HTML</dt>
  <dd>Langage de balisage pour structurer les pages web</dd>
  <dt>CSS</dt>
  <dd>Langage de feuilles de style pour la presentation</dd>
</dl>

<!-- Listes imbriquees -->
<ul>
  <li>Frontend
    <ul>
      <li>HTML</li>
      <li>CSS</li>
      <li>JavaScript</li>
    </ul>
  </li>
  <li>Backend
    <ul>
      <li>PHP</li>
      <li>Python</li>
      <li>Node.js</li>
    </ul>
  </li>
</ul>
\`\`\`

### Les liens hypertextes

Le lien est l'element fondamental du Web (le "Hyper" dans HTML) :

\`\`\`html
<!-- Lien interne -->
<a href="/contact">Page de contact</a>

<!-- Lien externe (nouvel onglet) -->
<a href="https://example.com" target="_blank" rel="noopener noreferrer">
  Site externe
</a>

<!-- Lien email -->
<a href="mailto:contact@example.com">Envoyer un email</a>

<!-- Lien telephone -->
<a href="tel:+33612345678">Appeler</a>

<!-- Lien vers une ancre dans la page -->
<a href="#section2">Aller a la section 2</a>
<h2 id="section2">Section 2</h2>

<!-- Lien de telechargement -->
<a href="/fichiers/cv.pdf" download>Telecharger le CV</a>
\`\`\`

### Les images

\`\`\`html
<!-- Image simple -->
<img src="photo.jpg" alt="Description de l'image" width="600" height="400">

<!-- Image responsive avec srcset -->
<img
  src="photo-800.jpg"
  srcset="photo-400.jpg 400w, photo-800.jpg 800w, photo-1200.jpg 1200w"
  sizes="(max-width: 600px) 400px, 800px"
  alt="Photo responsive"
>

<!-- Figure avec legende -->
<figure>
  <img src="graphique.png" alt="Evolution du trafic web">
  <figcaption>Figure 1 : Evolution du trafic web entre 2020 et 2026</figcaption>
</figure>
\`\`\`

> **Accessibilite :** L'attribut \`alt\` est **obligatoire** sur chaque image. Il decrit le contenu de l'image pour les lecteurs d'ecran et s'affiche si l'image ne charge pas. Un \`alt\` vide (\`alt=""\`) est reserve aux images purement decoratives.`
      },
      {
        title: 'Les tableaux HTML',
        content: `Les tableaux servent a presenter des **donnees tabulaires** (pas pour la mise en page — c'est le role du CSS). Voici la structure complete d'un tableau HTML.

### Structure d'un tableau

\`\`\`html
<table>
  <caption>Liste des langages web</caption>
  <thead>
    <tr>
      <th scope="col">Langage</th>
      <th scope="col">Type</th>
      <th scope="col">Utilisation</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>HTML</td>
      <td>Balisage</td>
      <td>Structure des pages</td>
    </tr>
    <tr>
      <td>CSS</td>
      <td>Style</td>
      <td>Presentation visuelle</td>
    </tr>
    <tr>
      <td>JavaScript</td>
      <td>Programmation</td>
      <td>Interactivite</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td colspan="3">3 langages fondamentaux du web</td>
    </tr>
  </tfoot>
</table>
\`\`\`

| Element | Role |
|---------|------|
| \`<table>\` | Conteneur du tableau |
| \`<caption>\` | Titre descriptif du tableau |
| \`<thead>\` | En-tete du tableau |
| \`<tbody>\` | Corps du tableau (donnees) |
| \`<tfoot>\` | Pied du tableau (totaux, resume) |
| \`<tr>\` | Ligne du tableau (table row) |
| \`<th>\` | Cellule d'en-tete (table header) — en gras par defaut |
| \`<td>\` | Cellule de donnees (table data) |

### Fusion de cellules

\`\`\`html
<table>
  <tr>
    <th colspan="2">Frontend</th>  <!-- Fusionne 2 colonnes -->
    <th>Backend</th>
  </tr>
  <tr>
    <td>HTML</td>
    <td>CSS</td>
    <td rowspan="2">PHP</td>  <!-- Fusionne 2 lignes -->
  </tr>
  <tr>
    <td>JavaScript</td>
    <td>TypeScript</td>
  </tr>
</table>
\`\`\`

- \`colspan="n"\` — fusionne **n colonnes** horizontalement
- \`rowspan="n"\` — fusionne **n lignes** verticalement

### L'attribut scope pour l'accessibilite

\`\`\`html
<th scope="col">Nom</th>   <!-- En-tete de colonne -->
<th scope="row">Total</th> <!-- En-tete de ligne -->
\`\`\`

L'attribut \`scope\` aide les lecteurs d'ecran a associer les en-tetes aux donnees correspondantes. C'est une bonne pratique d'accessibilite.

### Bonnes pratiques pour les tableaux

1. **Toujours ajouter un \`<caption>\`** — decrit le contenu du tableau
2. **Utiliser \`<thead>\`, \`<tbody>\`, \`<tfoot>\`** — structure semantique
3. **Attribut \`scope\` sur les \`<th>\`** — accessibilite
4. **Ne JAMAIS utiliser de tableaux pour la mise en page** — utiliser CSS Grid ou Flexbox
5. **Limiter la largeur** — les tableaux larges sont difficiles a lire sur mobile

> **Point historique :** Avant CSS, les developpeurs utilisaient des tableaux imbriques pour creer des mises en page. Cette technique est obsolete depuis plus de 15 ans. Aujourd'hui, les tableaux sont reserves exclusivement a l'affichage de donnees tabulaires.`
      },
      {
        title: 'HTML5 semantique',
        content: `Le **HTML semantique** consiste a utiliser les bonnes balises pour decrire le **sens** du contenu, et pas seulement son apparence. HTML5 a introduit de nombreuses balises semantiques qui remplacent l'abus de \`<div>\`.

### Pourquoi le HTML semantique ?

\`\`\`html
<!-- MAUVAIS : tout en div (pas de sens) -->
<div class="header">
  <div class="nav">...</div>
</div>
<div class="content">
  <div class="article">...</div>
  <div class="sidebar">...</div>
</div>
<div class="footer">...</div>

<!-- BON : balises semantiques (sens clair) -->
<header>
  <nav>...</nav>
</header>
<main>
  <article>...</article>
  <aside>...</aside>
</main>
<footer>...</footer>
\`\`\`

Avantages du HTML semantique :
- **SEO** — les moteurs de recherche comprennent mieux la structure
- **Accessibilite** — les lecteurs d'ecran naviguent par regions semantiques
- **Maintenabilite** — le code est plus lisible et comprehensible
- **Performance** — les navigateurs optimisent le rendu des elements semantiques

### Les balises de structure

\`\`\`html
<header>
  <!-- En-tete de page ou de section -->
  <h1>Mon Site Web</h1>
  <nav>
    <ul>
      <li><a href="/">Accueil</a></li>
      <li><a href="/about">A propos</a></li>
      <li><a href="/contact">Contact</a></li>
    </ul>
  </nav>
</header>

<main>
  <!-- Contenu principal (1 seul par page) -->

  <section>
    <!-- Section thematique avec un titre -->
    <h2>Nos services</h2>
    <p>Description des services...</p>
  </section>

  <article>
    <!-- Contenu autonome (article de blog, commentaire, widget) -->
    <h2>Titre de l'article</h2>
    <p>Contenu de l'article...</p>
    <footer>Publie le 1er avril 2026</footer>
  </article>

  <aside>
    <!-- Contenu complementaire (sidebar, publicite, liens) -->
    <h3>Articles recents</h3>
    <ul>
      <li><a href="/post1">Article 1</a></li>
      <li><a href="/post2">Article 2</a></li>
    </ul>
  </aside>
</main>

<footer>
  <!-- Pied de page -->
  <p>&copy; 2026 Mon Site. Tous droits reserves.</p>
  <nav>
    <a href="/mentions-legales">Mentions legales</a>
    <a href="/cgv">CGV</a>
  </nav>
</footer>
\`\`\`

### Balises semantiques de contenu

| Balise | Usage | Exemple |
|--------|-------|---------|
| \`<article>\` | Contenu autonome redistribuable | Article de blog, commentaire |
| \`<section>\` | Regroupement thematique avec titre | Section "Services", "Equipe" |
| \`<aside>\` | Contenu tangentiel | Sidebar, encart publicitaire |
| \`<nav>\` | Bloc de navigation | Menu principal, breadcrumb |
| \`<header>\` | En-tete de page ou de section | Logo + navigation |
| \`<footer>\` | Pied de page ou de section | Copyright, liens legaux |
| \`<main>\` | Contenu principal unique | Corps de la page |
| \`<figure>\` | Illustration avec legende | Image, graphique, code |
| \`<figcaption>\` | Legende d'une figure | Description de l'image |
| \`<details>\` | Contenu repliable | FAQ, accordeon |
| \`<summary>\` | Resume d'un \`<details>\` | Titre de la question |
| \`<time>\` | Date/heure | Date de publication |
| \`<address>\` | Coordonnees de contact | Email, adresse physique |

### Exemple : page complete semantique

\`\`\`html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Blog - Mon Site</title>
</head>
<body>
  <header>
    <h1>Mon Blog Tech</h1>
    <nav aria-label="Navigation principale">
      <ul>
        <li><a href="/">Accueil</a></li>
        <li><a href="/blog">Blog</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <article>
      <header>
        <h2>Introduction au HTML5</h2>
        <time datetime="2026-04-01">1er avril 2026</time>
      </header>
      <p>Le HTML5 a revolutionne le developpement web...</p>
      <footer>
        <address>Par <a href="mailto:auteur@example.com">L'auteur</a></address>
      </footer>
    </article>

    <aside>
      <details>
        <summary>Qu'est-ce que le HTML semantique ?</summary>
        <p>Le HTML semantique utilise des balises qui decrivent le sens du contenu...</p>
      </details>
    </aside>
  </main>

  <footer>
    <p>&copy; 2026 Mon Blog Tech</p>
  </footer>
</body>
</html>
\`\`\`

> **Regle d'or :** Posez-vous toujours la question : "cette balise decrit-elle le **sens** de mon contenu ?" Si vous utilisez un \`<div>\` ou un \`<span>\`, c'est probablement qu'une balise semantique plus appropriee existe.`
      }
    ]
  },
  {
    id: 202,
    slug: 'html-formulaires-multimedia',
    title: 'HTML : Formulaires et Multimedia',
    subtitle: 'Creer des formulaires interactifs et integrer du contenu multimedia',
    icon: 'Layout',
    color: '#8b5cf6',
    duration: '45 min',
    level: 'Debutant',
    videoId: 'IUEYhh4c1us',
    sections: [
      {
        title: 'Les formulaires HTML',
        content: `Les formulaires sont le principal moyen d'interaction entre l'utilisateur et le site web. Ils permettent de collecter des donnees : inscription, connexion, recherche, paiement, etc.

### Structure d'un formulaire

\`\`\`html
<form action="/api/inscription" method="POST">
  <label for="nom">Nom :</label>
  <input type="text" id="nom" name="nom" required>

  <label for="email">Email :</label>
  <input type="email" id="email" name="email" required>

  <label for="message">Message :</label>
  <textarea id="message" name="message" rows="5" cols="40"></textarea>

  <button type="submit">Envoyer</button>
</form>
\`\`\`

| Attribut | Role |
|----------|------|
| \`action\` | URL ou les donnees sont envoyees |
| \`method\` | Methode HTTP : GET (parametres dans l'URL) ou POST (dans le corps) |
| \`enctype\` | Encodage : \`application/x-www-form-urlencoded\` (defaut) ou \`multipart/form-data\` (fichiers) |
| \`novalidate\` | Desactive la validation HTML native |

### L'element \`<label>\`

Le \`<label>\` est **indispensable** pour l'accessibilite. Il associe un texte descriptif a un champ :

\`\`\`html
<!-- Methode 1 : attribut "for" pointe vers l'id du champ -->
<label for="email">Adresse email :</label>
<input type="email" id="email" name="email">

<!-- Methode 2 : le champ est enfant du label -->
<label>
  Adresse email :
  <input type="email" name="email">
</label>
\`\`\`

Cliquer sur le label met automatiquement le focus sur le champ associe. Les lecteurs d'ecran lisent le label quand l'utilisateur navigue vers le champ.

### Les types d'input

HTML5 a introduit de nombreux types d'input specialises :

| Type | Rendu | Validation native |
|------|-------|-------------------|
| \`text\` | Champ texte libre | Aucune |
| \`email\` | Champ email | Verifie le format email |
| \`password\` | Masque les caracteres | Aucune |
| \`number\` | Champ numerique (+/-) | min, max, step |
| \`tel\` | Clavier telephone (mobile) | Aucune |
| \`url\` | Champ URL | Verifie le format URL |
| \`date\` | Selecteur de date | Format date valide |
| \`time\` | Selecteur d'heure | Format heure valide |
| \`datetime-local\` | Date + heure | Date et heure valides |
| \`color\` | Selecteur de couleur | Code hexadecimal |
| \`range\` | Curseur (slider) | min, max, step |
| \`file\` | Upload de fichier | accept (types MIME) |
| \`checkbox\` | Case a cocher | checked |
| \`radio\` | Bouton radio (choix unique) | Meme \`name\` pour grouper |
| \`hidden\` | Champ invisible | Envoie une valeur cachee |
| \`search\` | Champ de recherche | Bouton "effacer" natif |

\`\`\`html
<input type="number" min="0" max="100" step="5" value="50">
<input type="date" min="2026-01-01" max="2026-12-31">
<input type="range" min="0" max="100" value="75">
<input type="color" value="#8b5cf6">
<input type="file" accept="image/*,.pdf" multiple>
\`\`\`

> **Astuce mobile :** Utiliser le bon type d'input affiche le **clavier adapte** sur smartphone. Par exemple, \`type="tel"\` affiche un pave numerique, \`type="email"\` ajoute le \`@\` et le \`.com\` au clavier.`
      },
      {
        title: 'Validation et elements de formulaire avances',
        content: `HTML5 offre une validation native cote client, sans JavaScript. C'est la premiere ligne de defense avant la validation cote serveur (qui reste **obligatoire**).

### Attributs de validation

\`\`\`html
<!-- Champ obligatoire -->
<input type="text" name="nom" required>

<!-- Longueur min/max -->
<input type="text" name="pseudo" minlength="3" maxlength="20">

<!-- Pattern regex -->
<input type="text" name="code_postal" pattern="[0-9]{5}"
       title="5 chiffres exactement">

<!-- Valeur numerique avec bornes -->
<input type="number" name="age" min="18" max="120">

<!-- Placeholder (texte indicatif) -->
<input type="email" name="email" placeholder="votre@email.com">
\`\`\`

### Messages d'erreur personnalises

\`\`\`html
<form>
  <label for="mdp">Mot de passe :</label>
  <input type="password" id="mdp" name="mdp"
         required minlength="8"
         pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}"
         title="Minimum 8 caracteres, 1 majuscule, 1 minuscule, 1 chiffre">

  <button type="submit">Valider</button>
</form>
\`\`\`

Le navigateur affiche automatiquement un message d'erreur si la validation echoue. L'attribut \`title\` permet de personnaliser ce message.

### Select, datalist et textarea

\`\`\`html
<!-- Liste deroulante -->
<label for="pays">Pays :</label>
<select id="pays" name="pays">
  <option value="">-- Choisir --</option>
  <optgroup label="Europe">
    <option value="fr">France</option>
    <option value="de">Allemagne</option>
    <option value="es">Espagne</option>
  </optgroup>
  <optgroup label="Amerique">
    <option value="us">Etats-Unis</option>
    <option value="ca">Canada</option>
  </optgroup>
</select>

<!-- Datalist : autocompletion -->
<label for="langage">Langage prefere :</label>
<input list="langages" id="langage" name="langage">
<datalist id="langages">
  <option value="JavaScript">
  <option value="Python">
  <option value="PHP">
  <option value="TypeScript">
  <option value="Go">
</datalist>

<!-- Zone de texte multiligne -->
<label for="bio">Biographie :</label>
<textarea id="bio" name="bio" rows="4" cols="50"
          maxlength="500" placeholder="Parlez-nous de vous..."></textarea>
\`\`\`

### Groupement avec fieldset et legend

\`\`\`html
<form>
  <fieldset>
    <legend>Informations personnelles</legend>
    <label for="prenom">Prenom :</label>
    <input type="text" id="prenom" name="prenom" required>

    <label for="nom">Nom :</label>
    <input type="text" id="nom" name="nom" required>
  </fieldset>

  <fieldset>
    <legend>Preferences</legend>
    <label>
      <input type="checkbox" name="newsletter" value="oui">
      Recevoir la newsletter
    </label>

    <p>Frequence :</p>
    <label><input type="radio" name="freq" value="quotidien"> Quotidien</label>
    <label><input type="radio" name="freq" value="hebdo"> Hebdomadaire</label>
    <label><input type="radio" name="freq" value="mensuel"> Mensuel</label>
  </fieldset>

  <button type="submit">S'inscrire</button>
  <button type="reset">Reinitialiser</button>
</form>
\`\`\`

### Les pseudo-classes CSS de validation

\`\`\`css
/* Champ valide */
input:valid {
  border-color: green;
}

/* Champ invalide */
input:invalid {
  border-color: red;
}

/* Champ obligatoire */
input:required {
  border-left: 3px solid orange;
}

/* Champ en focus */
input:focus {
  outline: 2px solid #8b5cf6;
}
\`\`\`

> **Securite :** La validation HTML est **contournable** (l'utilisateur peut modifier le HTML via les DevTools). La validation cote serveur est donc **toujours obligatoire**. La validation HTML ameliore l'experience utilisateur, mais ne remplace jamais la validation backend.`
      },
      {
        title: 'Multimedia : audio, video et integration',
        content: `HTML5 a introduit des elements natifs pour integrer de l'audio, de la video et d'autres contenus riches sans plugins externes (adieu Flash !).

### L'element \`<video>\`

\`\`\`html
<!-- Video simple -->
<video src="video.mp4" controls width="640" height="360">
  Votre navigateur ne supporte pas la balise video.
</video>

<!-- Video avec plusieurs sources (compatibilite) -->
<video controls width="640" height="360" poster="preview.jpg">
  <source src="video.webm" type="video/webm">
  <source src="video.mp4" type="video/mp4">
  <track src="sous-titres-fr.vtt" kind="subtitles" srclang="fr" label="Francais">
  <track src="sous-titres-en.vtt" kind="subtitles" srclang="en" label="English">
  <p>Votre navigateur ne supporte pas la video HTML5.
     <a href="video.mp4">Telecharger la video</a>.</p>
</video>
\`\`\`

| Attribut | Description |
|----------|------------|
| \`controls\` | Affiche les controles (play, pause, volume) |
| \`autoplay\` | Lecture automatique (souvent bloque par le navigateur) |
| \`muted\` | Son coupe par defaut (necessaire pour autoplay) |
| \`loop\` | Lecture en boucle |
| \`poster\` | Image affichee avant la lecture |
| \`preload\` | \`none\`, \`metadata\`, \`auto\` — chargement anticipe |
| \`playsinline\` | Lecture inline sur iOS (pas en plein ecran) |

### L'element \`<audio>\`

\`\`\`html
<audio controls>
  <source src="podcast.mp3" type="audio/mpeg">
  <source src="podcast.ogg" type="audio/ogg">
  Votre navigateur ne supporte pas l'audio HTML5.
</audio>
\`\`\`

Les attributs sont similaires a \`<video>\` : \`controls\`, \`autoplay\`, \`muted\`, \`loop\`, \`preload\`.

### Integration de contenu externe avec \`<iframe>\`

\`\`\`html
<!-- Video YouTube -->
<iframe
  width="560" height="315"
  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
  title="Titre de la video"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
  allowfullscreen
></iframe>

<!-- Google Maps -->
<iframe
  src="https://www.google.com/maps/embed?pb=..."
  width="600" height="450"
  style="border: 0"
  allowfullscreen
  loading="lazy"
></iframe>
\`\`\`

### L'element \`<canvas>\`

\`<canvas>\` fournit une surface de dessin 2D (ou 3D avec WebGL) programmable en JavaScript :

\`\`\`html
<canvas id="monCanvas" width="400" height="300">
  Votre navigateur ne supporte pas canvas.
</canvas>

<script>
  const canvas = document.getElementById('monCanvas');
  const ctx = canvas.getContext('2d');

  // Dessiner un rectangle
  ctx.fillStyle = '#8b5cf6';
  ctx.fillRect(50, 50, 200, 100);

  // Dessiner un cercle
  ctx.beginPath();
  ctx.arc(300, 150, 40, 0, Math.PI * 2);
  ctx.fillStyle = '#00e5a0';
  ctx.fill();

  // Ecrire du texte
  ctx.font = '20px Arial';
  ctx.fillStyle = 'white';
  ctx.fillText('Hello Canvas !', 60, 110);
</script>
\`\`\`

### L'element \`<svg>\` (graphiques vectoriels)

SVG permet de creer des graphiques vectoriels scalables directement dans le HTML :

\`\`\`html
<svg width="200" height="200" viewBox="0 0 200 200">
  <!-- Cercle -->
  <circle cx="100" cy="100" r="80" fill="#8b5cf6" stroke="#fff" stroke-width="2"/>

  <!-- Rectangle -->
  <rect x="60" y="60" width="80" height="80" fill="#00e5a0" rx="10"/>

  <!-- Texte -->
  <text x="100" y="105" text-anchor="middle" fill="white" font-size="16">SVG</text>
</svg>
\`\`\`

**SVG vs Canvas :**

| Critere | SVG | Canvas |
|---------|-----|--------|
| Type | Vectoriel (XML) | Bitmap (pixels) |
| Scalabilite | Parfaite (pas de pixelisation) | Perte de qualite au zoom |
| Interaction | Chaque element est dans le DOM (cliquable) | Un seul element, gestion manuelle |
| Performance | Bien pour peu d'objets | Bien pour beaucoup d'objets (jeux) |
| SEO | Indexable par les moteurs | Non indexable |

> **En pratique :** Utilisez SVG pour les icones, logos et illustrations. Utilisez Canvas pour les jeux, les visualisations de donnees en temps reel et les animations complexes avec beaucoup de particules.`
      },
      {
        title: 'Meta-donnees et bonnes pratiques HTML',
        content: `Le \`<head>\` d'un document HTML contient les **meta-donnees** qui ne sont pas affichees mais sont essentielles pour le SEO, le partage social, l'accessibilite et le bon fonctionnement du site.

### Les meta-donnees essentielles

\`\`\`html
<head>
  <!-- Encodage des caracteres -->
  <meta charset="UTF-8">

  <!-- Responsive design -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- Titre de la page (SEO : 50-60 caracteres max) -->
  <title>Introduction au HTML5 | MonSite</title>

  <!-- Description pour les moteurs de recherche (150-160 caracteres) -->
  <meta name="description" content="Apprenez les bases du HTML5 : structure,
    balises semantiques, formulaires et multimedia. Guide complet pour debutants.">

  <!-- Favicon -->
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">

  <!-- CSS -->
  <link rel="stylesheet" href="/css/style.css">

  <!-- Prefetch / Preload (performance) -->
  <link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preconnect" href="https://fonts.googleapis.com">
</head>
\`\`\`

### Open Graph (partage sur les reseaux sociaux)

Les balises **Open Graph** (OG) controlent l'apparence du lien quand il est partage sur Facebook, LinkedIn, Discord, etc. :

\`\`\`html
<meta property="og:title" content="Introduction au HTML5">
<meta property="og:description" content="Guide complet pour apprendre HTML5">
<meta property="og:image" content="https://monsite.com/images/og-html5.png">
<meta property="og:url" content="https://monsite.com/cours/html5">
<meta property="og:type" content="article">
<meta property="og:locale" content="fr_FR">
\`\`\`

### Twitter Cards

\`\`\`html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Introduction au HTML5">
<meta name="twitter:description" content="Guide complet pour apprendre HTML5">
<meta name="twitter:image" content="https://monsite.com/images/twitter-html5.png">
\`\`\`

### Accessibilite (a11y) — bonnes pratiques

L'accessibilite web garantit que **tout le monde** peut utiliser votre site, y compris les personnes en situation de handicap :

\`\`\`html
<!-- Langue du document -->
<html lang="fr">

<!-- Texte alternatif pour les images -->
<img src="graphique.png" alt="Graphique montrant la croissance du trafic web">

<!-- Labels pour les formulaires -->
<label for="email">Email :</label>
<input type="email" id="email">

<!-- Roles ARIA (quand le HTML semantique ne suffit pas) -->
<div role="alert">Erreur : veuillez remplir tous les champs.</div>

<!-- Navigation au clavier -->
<button tabindex="0">Cliquez ici</button>

<!-- Attribut aria-label pour les boutons sans texte -->
<button aria-label="Fermer le menu">
  <svg>...</svg>
</button>

<!-- Skip link (navigation au clavier) -->
<a href="#main-content" class="skip-link">Aller au contenu principal</a>
\`\`\`

### Les standards WCAG

Les **WCAG** (Web Content Accessibility Guidelines) definissent 4 principes :

1. **Perceptible** — le contenu peut etre percu (texte alt, sous-titres, contraste)
2. **Utilisable** — l'interface est navigable au clavier et avec un lecteur d'ecran
3. **Comprehensible** — le contenu et la navigation sont previsibles
4. **Robuste** — le contenu fonctionne avec differents agents utilisateurs

### Checklist HTML avant mise en production

- [ ] Validation W3C (\`https://validator.w3.org/\`)
- [ ] Un seul \`<h1>\` par page
- [ ] Tous les \`<img>\` ont un \`alt\`
- [ ] Tous les champs de formulaire ont un \`<label>\`
- [ ] Le \`<title>\` est unique et descriptif
- [ ] Le \`<meta description>\` est renseigne
- [ ] Les balises Open Graph sont presentes
- [ ] Le \`lang\` est defini sur \`<html>\`
- [ ] Le \`charset\` est UTF-8
- [ ] Le viewport est configure pour le responsive

> **Outil indispensable :** Utilisez le validateur W3C (\`https://validator.w3.org/\`) pour verifier que votre HTML est valide. Les erreurs de validation peuvent causer des problemes d'affichage, d'accessibilite et de SEO.`
      }
    ]
  },
  {
    id: 203,
    slug: 'css-fondamentaux',
    title: 'CSS : Fondamentaux et Selecteurs',
    subtitle: 'Maitriser les selecteurs CSS, le modele de boite et les proprietes essentielles',
    icon: 'Palette',
    color: '#8b5cf6',
    duration: '60 min',
    level: 'Debutant',
    videoId: 'o1Kt_lpHhts',
    sections: [
      {
        title: 'Introduction au CSS',
        content: `**CSS** (Cascading Style Sheets) est le langage qui definit la **presentation visuelle** des pages HTML. Sans CSS, une page web n'est qu'un document texte brut avec la mise en forme par defaut du navigateur.

### Les 3 manieres d'ajouter du CSS

\`\`\`html
<!-- 1. CSS inline (a eviter - mauvaise pratique) -->
<p style="color: red; font-size: 18px;">Texte rouge</p>

<!-- 2. CSS interne (dans le <head>) -->
<head>
  <style>
    p {
      color: blue;
      font-size: 16px;
    }
  </style>
</head>

<!-- 3. CSS externe (recommande) -->
<head>
  <link rel="stylesheet" href="styles.css">
</head>
\`\`\`

**Pourquoi le CSS externe est preferable :**
- **Separation des responsabilites** : HTML = structure, CSS = presentation
- **Reutilisabilite** : un seul fichier CSS pour plusieurs pages
- **Cache navigateur** : le CSS est mis en cache, accelerant le chargement
- **Maintenabilite** : un seul endroit pour modifier le style

### Syntaxe d'une regle CSS

\`\`\`css
/* Anatomie d'une regle CSS */
selecteur {
  propriete: valeur;
  autre-propriete: autre-valeur;
}

/* Exemple concret */
h1 {
  color: #333;
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1rem;
}
\`\`\`

| Element | Description |
|---------|------------|
| **Selecteur** | Cible les elements HTML a styler |
| **Propriete** | L'aspect visuel a modifier (color, font-size...) |
| **Valeur** | La valeur attribuee a la propriete |
| **Declaration** | Un couple propriete: valeur |
| **Bloc de declaration** | L'ensemble des declarations entre {} |

### Les unites CSS

| Type | Unites | Description |
|------|--------|------------|
| **Absolues** | \`px\` | Pixels (unite de base) |
| **Relatives (font)** | \`em\` | Relatif a la taille de police du parent |
| | \`rem\` | Relatif a la taille de police de \`<html>\` (recommande) |
| **Relatives (viewport)** | \`vw\` | 1% de la largeur du viewport |
| | \`vh\` | 1% de la hauteur du viewport |
| | \`vmin\` / \`vmax\` | 1% du plus petit/grand cote du viewport |
| **Pourcentage** | \`%\` | Relatif au parent |

\`\`\`css
/* Recommandation : utiliser rem pour les tailles de police */
html {
  font-size: 16px; /* 1rem = 16px */
}

h1 {
  font-size: 2rem;    /* 32px */
}

p {
  font-size: 1rem;    /* 16px */
  line-height: 1.6;   /* 1.6 x la taille de la police */
}

.container {
  max-width: 1200px;
  width: 90%;         /* 90% du parent */
  margin: 0 auto;     /* Centre horizontalement */
}
\`\`\`

### Les couleurs en CSS

\`\`\`css
/* Mot-cle */
color: red;
color: transparent;

/* Hexadecimal */
color: #ff0000;       /* Rouge */
color: #f00;          /* Raccourci (identique) */
color: #ff000080;     /* Rouge avec 50% d'opacite */

/* RGB / RGBA */
color: rgb(255, 0, 0);
color: rgba(255, 0, 0, 0.5);  /* 50% d'opacite */

/* HSL / HSLA (teinte, saturation, luminosite) */
color: hsl(0, 100%, 50%);     /* Rouge */
color: hsla(0, 100%, 50%, 0.5);

/* Syntaxe moderne (CSS Level 4) */
color: rgb(255 0 0 / 50%);
color: hsl(0 100% 50% / 50%);
\`\`\`

> **Conseil design :** Preferez **HSL** pour definir vos couleurs. Il est plus intuitif : ajustez la **teinte** (0-360), la **saturation** (0-100%) et la **luminosite** (0-100%) independamment. Pour creer des variations d'une couleur, gardez la meme teinte et modifiez la luminosite.`
      },
      {
        title: 'Les selecteurs CSS',
        content: `Les selecteurs permettent de **cibler** les elements HTML auxquels appliquer des styles. Maitriser les selecteurs est fondamental pour ecrire du CSS efficace.

### Selecteurs de base

\`\`\`css
/* Selecteur d'element (balise) */
p { color: gray; }
h1 { font-size: 2rem; }

/* Selecteur de classe (.) — le plus utilise */
.card { padding: 1rem; }
.btn-primary { background: #8b5cf6; }

/* Selecteur d'identifiant (#) — unique dans la page */
#header { position: fixed; }

/* Selecteur universel (*) */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
\`\`\`

### Selecteurs combinatoires

\`\`\`css
/* Descendant (espace) — TOUT element p a l'interieur de .article */
.article p { line-height: 1.8; }

/* Enfant direct (>) — seulement les enfants directs */
.nav > li { display: inline-block; }

/* Frere adjacent (+) — l'element juste apres */
h2 + p { font-weight: bold; }  /* Le 1er paragraphe apres un h2 */

/* Freres generaux (~) — tous les freres suivants */
h2 ~ p { margin-left: 1rem; }  /* Tous les p apres un h2 */
\`\`\`

### Selecteurs d'attributs

\`\`\`css
/* A un attribut */
[title] { cursor: help; }

/* Attribut avec une valeur exacte */
[type="email"] { border-color: blue; }

/* Attribut commencant par (^=) */
[href^="https"] { color: green; }

/* Attribut finissant par ($=) */
[href$=".pdf"] { color: red; }

/* Attribut contenant (*=) */
[class*="btn"] { cursor: pointer; }
\`\`\`

### Pseudo-classes

Les pseudo-classes ciblent un **etat** particulier d'un element :

\`\`\`css
/* Etat d'interaction */
a:hover { color: #8b5cf6; }        /* Survol */
a:active { color: #6d28d9; }       /* Clic en cours */
a:visited { color: gray; }         /* Lien deja visite */
input:focus { outline: 2px solid blue; }  /* En focus */

/* Etat de formulaire */
input:required { border-left: 3px solid orange; }
input:valid { border-color: green; }
input:invalid { border-color: red; }
input:disabled { opacity: 0.5; }
input:checked + label { font-weight: bold; }

/* Position dans le parent */
li:first-child { font-weight: bold; }
li:last-child { border-bottom: none; }
li:nth-child(2) { color: red; }     /* Le 2e enfant */
li:nth-child(odd) { background: #f0f0f0; }  /* Enfants impairs */
li:nth-child(even) { background: #e0e0e0; } /* Enfants pairs */
li:nth-child(3n) { color: blue; }   /* Tous les 3 enfants */

/* Negation */
p:not(.intro) { font-size: 0.9rem; }
input:not([type="submit"]) { width: 100%; }
\`\`\`

### Pseudo-elements

Les pseudo-elements ciblent une **partie** d'un element :

\`\`\`css
/* Premiere lettre / premiere ligne */
p::first-letter { font-size: 2em; float: left; }
p::first-line { font-weight: bold; }

/* Contenu avant / apres l'element */
.required::after {
  content: " *";
  color: red;
}

.external-link::after {
  content: " ↗";
}

/* Selection de texte */
::selection {
  background: #8b5cf6;
  color: white;
}

/* Placeholder des inputs */
::placeholder {
  color: #aaa;
  font-style: italic;
}
\`\`\`

### Groupement de selecteurs

\`\`\`css
/* Grouper avec une virgule */
h1, h2, h3 {
  font-family: 'Space Grotesk', sans-serif;
  color: #333;
}

/* Combiner les selecteurs (pas d'espace = meme element) */
p.intro { font-size: 1.2rem; }      /* <p class="intro"> */
input[type="text"].large { width: 100%; } /* <input type="text" class="large"> */
\`\`\`

> **Regle d'or :** Privilegiez les **classes** (\`.classe\`) comme selecteurs principaux. Evitez les selecteurs trop specifiques (\`#id\`, inline) et les selecteurs trop generiques (elements seuls). Les classes offrent le meilleur equilibre entre reutilisabilite et specificite.`
      },
      {
        title: 'Le modele de boite (Box Model)',
        content: `Le **modele de boite** (Box Model) est le concept le plus important du CSS. Chaque element HTML est rendu comme une boite rectangulaire composee de 4 zones.

### Les 4 zones du Box Model

\`\`\`
┌─────────────────────────────────────┐
│             MARGIN                  │  ← Espace exterieur
│  ┌──────────────────────────────┐   │
│  │          BORDER              │   │  ← Bordure
│  │  ┌───────────────────────┐   │   │
│  │  │       PADDING         │   │   │  ← Espace interieur
│  │  │  ┌────────────────┐   │   │   │
│  │  │  │    CONTENT     │   │   │   │  ← Contenu (texte, image...)
│  │  │  │                │   │   │   │
│  │  │  └────────────────┘   │   │   │
│  │  └───────────────────────┘   │   │
│  └──────────────────────────────┘   │
└─────────────────────────────────────┘
\`\`\`

\`\`\`css
.box {
  /* Contenu */
  width: 300px;
  height: 200px;

  /* Padding (espace interieur) */
  padding: 20px;           /* Les 4 cotes */
  padding: 10px 20px;      /* Vertical | Horizontal */
  padding: 10px 20px 15px; /* Haut | Horizontal | Bas */
  padding: 10px 20px 15px 25px; /* Haut | Droite | Bas | Gauche */

  /* Border */
  border: 2px solid #333;
  border-radius: 8px;      /* Coins arrondis */

  /* Margin (espace exterieur) */
  margin: 20px;
  margin: 0 auto;          /* Centre horizontalement */
}
\`\`\`

### box-sizing : content-box vs border-box

Par defaut, \`width\` et \`height\` definissent la taille du **contenu uniquement**. Le padding et la bordure s'ajoutent :

\`\`\`css
/* content-box (defaut) — PROBLEME */
.box {
  width: 300px;
  padding: 20px;
  border: 2px solid;
  /* Largeur totale = 300 + 20*2 + 2*2 = 344px ! */
}

/* border-box (recommande) — SOLUTION */
.box {
  box-sizing: border-box;
  width: 300px;
  padding: 20px;
  border: 2px solid;
  /* Largeur totale = 300px (padding et border inclus) */
}
\`\`\`

**Bonne pratique universelle :** appliquer \`border-box\` a tous les elements :

\`\`\`css
*, *::before, *::after {
  box-sizing: border-box;
}
\`\`\`

### La fusion des marges (Margin Collapsing)

Quand deux marges verticales se touchent, elles **fusionnent** (la plus grande gagne) :

\`\`\`css
h2 { margin-bottom: 20px; }
p  { margin-top: 15px; }
/* L'espace entre h2 et p sera 20px (pas 35px) */
\`\`\`

La fusion se produit dans 3 cas :
1. **Freres adjacents** — les marges verticales fusionnent
2. **Parent et premier/dernier enfant** — si pas de padding/border/contenu entre eux
3. **Elements vides** — les marges haut et bas fusionnent

### Proprietes de bordure

\`\`\`css
.box {
  /* Raccourci */
  border: 2px solid #333;

  /* Detaille */
  border-width: 2px;
  border-style: solid;   /* solid, dashed, dotted, double, groove, ridge */
  border-color: #333;

  /* Par cote */
  border-top: 3px solid red;
  border-bottom: 1px dashed #ccc;

  /* Coins arrondis */
  border-radius: 8px;          /* Tous les coins */
  border-radius: 50%;          /* Cercle parfait */
  border-radius: 8px 0 0 8px;  /* HG, HD, BD, BG */
}
\`\`\`

### Ombres

\`\`\`css
/* Ombre de boite */
.card {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  /* decalage-x | decalage-y | flou | couleur */

  box-shadow: 0 4px 6px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.06);
  /* Plusieurs ombres separees par des virgules */
}

/* Ombre de texte */
h1 {
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}
\`\`\`

> **A retenir :** Ajoutez \`box-sizing: border-box\` dans votre reset CSS. C'est la premiere chose a faire dans tout projet. Sans cela, les calculs de largeur deviennent un cauchemar quand on ajoute du padding ou des bordures.`
      },
      {
        title: 'La specificite et la cascade',
        content: `Le "C" de CSS signifie "Cascading" (en cascade). La **cascade** est le mecanisme qui determine quel style s'applique quand plusieurs regles ciblent le meme element.

### L'ordre de priorite (cascade)

Quand plusieurs regles s'appliquent, l'ordre de priorite est :

1. **\`!important\`** (a eviter au maximum)
2. **Styles inline** (\`style="..."\`)
3. **Specificite** du selecteur (voir calcul ci-dessous)
4. **Ordre d'apparition** dans le code (la derniere regle gagne)

### Calcul de la specificite

La specificite se calcule comme un triplet **(A, B, C)** :

| Composant | Valeur | Elements |
|-----------|--------|----------|
| **A** | Nombre d'**ID** | \`#header\`, \`#main\` |
| **B** | Nombre de **classes, attributs, pseudo-classes** | \`.card\`, \`[type="text"]\`, \`:hover\` |
| **C** | Nombre d'**elements et pseudo-elements** | \`p\`, \`h1\`, \`::before\` |

\`\`\`css
/* Specificite : (0, 0, 1) */
p { color: black; }

/* Specificite : (0, 1, 0) */
.text { color: blue; }

/* Specificite : (0, 1, 1) */
p.text { color: green; }

/* Specificite : (1, 0, 0) */
#main { color: red; }

/* Specificite : (1, 1, 1) */
#main .text p { color: purple; }

/* Specificite : (0, 2, 1) */
.container .card p { color: orange; }
\`\`\`

### Exemples de calcul

\`\`\`css
/* Qui gagne ? */

p { color: blue; }                /* (0,0,1) */
.intro { color: green; }          /* (0,1,0) — GAGNE */
/* La classe est plus specifique que l'element */

.card .title { color: blue; }     /* (0,2,0) */
#main .title { color: red; }      /* (1,1,0) — GAGNE */
/* L'ID est plus specifique que les classes */

.card { color: blue !important; } /* !important — GAGNE TOUJOURS */
#main { color: red; }             /* Perdu malgre l'ID */
\`\`\`

### L'heritage (Inheritance)

Certaines proprietes CSS sont **heritees** par les elements enfants, d'autres non :

\`\`\`css
/* Proprietes heritees (passees aux enfants) */
body {
  font-family: 'Work Sans', sans-serif;  /* Herite */
  color: #333;                            /* Herite */
  line-height: 1.6;                       /* Herite */
  font-size: 16px;                        /* Herite */
}

/* Proprietes NON heritees */
.parent {
  border: 1px solid red;   /* PAS herite */
  padding: 20px;            /* PAS herite */
  margin: 10px;             /* PAS herite */
  background: yellow;       /* PAS herite */
}
\`\`\`

Forcer l'heritage ou le reset :

\`\`\`css
.child {
  border: inherit;          /* Force l'heritage du parent */
  color: initial;           /* Reset a la valeur par defaut du navigateur */
  margin: unset;            /* inherit si heritable, initial sinon */
}
\`\`\`

### Les variables CSS (Custom Properties)

Les variables CSS permettent de centraliser les valeurs reutilisees :

\`\`\`css
:root {
  --color-primary: #8b5cf6;
  --color-secondary: #00e5a0;
  --font-heading: 'Space Grotesk', sans-serif;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 2rem;
  --border-radius: 8px;
}

.btn {
  background: var(--color-primary);
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--border-radius);
  font-family: var(--font-heading);
}

/* Valeur de fallback */
.card {
  color: var(--color-text, #333);  /* #333 si --color-text n'existe pas */
}
\`\`\`

> **Bonne pratique :** Definissez un **systeme de design** avec des variables CSS dans \`:root\`. Couleurs, espacements, tailles de police, border-radius — tout doit etre centralise. Cela facilite la maintenance et permet de changer le theme entier en modifiant quelques variables.`
      }
    ]
  },
  {
    id: 204,
    slug: 'css-positionnement-layout',
    title: 'CSS : Positionnement et Layout',
    subtitle: 'Maitriser le positionnement, display et Flexbox pour creer des mises en page modernes',
    icon: 'Layout',
    color: '#8b5cf6',
    duration: '60 min',
    level: 'Intermediaire',
    videoId: 'DPHgIIdrmFk',
    sections: [
      {
        title: 'Display et le flux normal',
        content: `Chaque element HTML a une valeur \`display\` par defaut qui determine comment il se comporte dans le **flux normal** du document (l'ordre naturel dans lequel les elements apparaissent).

### Elements block vs inline

\`\`\`css
/* Elements block (par defaut) */
/* Occupent toute la largeur disponible, retour a la ligne avant et apres */
div, p, h1-h6, ul, ol, li, table, form, header, footer, main, section, article

/* Elements inline (par defaut) */
/* Occupent seulement la place de leur contenu, pas de retour a la ligne */
span, a, strong, em, img, input, button, code, label
\`\`\`

| Propriete | Block | Inline |
|-----------|-------|--------|
| Largeur | 100% du parent | Largeur du contenu |
| Hauteur | Definie par le contenu | Definie par le contenu |
| Retour a la ligne | Avant et apres | Aucun |
| width/height | Fonctionne | **Ignore** |
| margin vertical | Fonctionne | **Ignore** |
| padding vertical | Fonctionne visuellement mais ne pousse pas les autres elements | |

### Les valeurs de display

\`\`\`css
.element {
  display: block;         /* Element block */
  display: inline;        /* Element inline */
  display: inline-block;  /* Inline mais accepte width/height/margin */
  display: none;          /* Masque completement (retire du flux) */
  display: flex;          /* Conteneur Flexbox */
  display: grid;          /* Conteneur Grid */
  display: contents;      /* L'element disparait, ses enfants remontent */
}
\`\`\`

### inline-block : le meilleur des deux mondes

\`\`\`css
/* inline-block : se comporte comme inline mais accepte les dimensions */
.badge {
  display: inline-block;
  padding: 4px 12px;
  background: #8b5cf6;
  color: white;
  width: 100px;        /* Fonctionne (contrairement a inline) */
  margin: 5px;         /* Fonctionne dans toutes les directions */
}
\`\`\`

### visibility vs display: none vs opacity

\`\`\`css
/* display: none — l'element est retire du flux (comme s'il n'existait pas) */
.hidden { display: none; }

/* visibility: hidden — l'element est invisible mais occupe toujours l'espace */
.invisible { visibility: hidden; }

/* opacity: 0 — l'element est transparent mais interactif (cliquable !) */
.transparent { opacity: 0; }
\`\`\`

| Propriete | Visible | Occupe l'espace | Interactif |
|-----------|---------|-----------------|------------|
| \`display: none\` | Non | Non | Non |
| \`visibility: hidden\` | Non | **Oui** | Non |
| \`opacity: 0\` | Non | **Oui** | **Oui** |

### Overflow : gerer le depassement

\`\`\`css
.container {
  width: 300px;
  height: 200px;

  overflow: visible;   /* Defaut : le contenu depasse */
  overflow: hidden;    /* Le contenu depassant est coupe */
  overflow: scroll;    /* Barres de defilement toujours visibles */
  overflow: auto;      /* Barres de defilement si necessaire */

  /* Axes independants */
  overflow-x: auto;    /* Defilement horizontal */
  overflow-y: hidden;  /* Pas de defilement vertical */
}
\`\`\`

> **Piege courant :** Un \`overflow: hidden\` sur un parent peut masquer un element enfant positionne en \`absolute\` qui depasse. Si un tooltip ou un dropdown est coupe, verifiez les \`overflow\` des parents.`
      },
      {
        title: 'Le positionnement CSS',
        content: `La propriete \`position\` permet de sortir un element du flux normal et de le placer precisement.

### Les 5 valeurs de position

\`\`\`css
.element {
  position: static;     /* Defaut : dans le flux normal */
  position: relative;   /* Decale par rapport a sa position normale */
  position: absolute;   /* Positionne par rapport au parent positionne */
  position: fixed;      /* Positionne par rapport au viewport */
  position: sticky;     /* Hybride relative/fixed */
}
\`\`\`

### position: relative

L'element reste dans le flux mais peut etre **decale** avec \`top\`, \`right\`, \`bottom\`, \`left\` :

\`\`\`css
.decale {
  position: relative;
  top: 10px;      /* Decale 10px vers le bas */
  left: 20px;     /* Decale 20px vers la droite */
  /* L'espace original est preserve dans le flux */
}
\`\`\`

Utilisation principale : servir de **reference** pour un enfant en \`position: absolute\`.

### position: absolute

L'element est **retire du flux** et positionne par rapport a son **ancetre positionne** le plus proche (un parent avec \`position: relative/absolute/fixed\`) :

\`\`\`css
.parent {
  position: relative;  /* Sert de reference */
  width: 400px;
  height: 300px;
}

.enfant {
  position: absolute;
  top: 0;
  right: 0;
  /* Se place dans le coin haut-droit du parent */
}

/* Centrer un element en absolute */
.centre {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
\`\`\`

### position: fixed

L'element est positionne par rapport au **viewport** (la fenetre du navigateur). Il ne bouge pas lors du scroll :

\`\`\`css
/* Navbar fixe en haut */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 60px;
  background: rgba(255, 255, 255, 0.95);
  z-index: 1000;
}

/* Bouton "retour en haut" fixe en bas a droite */
.back-to-top {
  position: fixed;
  bottom: 20px;
  right: 20px;
}

/* IMPORTANT : ajouter un padding-top au body pour compenser la navbar */
body {
  padding-top: 60px;
}
\`\`\`

### position: sticky

L'element se comporte comme \`relative\` jusqu'a un seuil de scroll, puis comme \`fixed\` :

\`\`\`css
/* En-tete de tableau qui reste visible au scroll */
thead th {
  position: sticky;
  top: 0;
  background: white;
  z-index: 10;
}

/* Sidebar qui colle au scroll */
.sidebar {
  position: sticky;
  top: 80px;   /* Colle a 80px du haut */
  height: fit-content;
}
\`\`\`

**Attention :** \`sticky\` ne fonctionne que si le parent a assez de hauteur pour permettre le scroll, et si aucun ancetre n'a \`overflow: hidden\`.

### z-index : la profondeur

\`z-index\` controle l'ordre d'empilement des elements positionnes (sauf \`static\`) :

\`\`\`css
.background { z-index: 1; }
.content    { z-index: 10; }
.modal      { z-index: 100; }
.tooltip    { z-index: 1000; }
.navbar     { z-index: 9999; }
\`\`\`

> **Convention :** Definissez une echelle de z-index dans vos variables CSS pour eviter les conflits. Par exemple : base (1), dropdown (100), modal (1000), tooltip (2000), navbar (9999).`
      },
      {
        title: 'Flexbox : les bases',
        content: `**Flexbox** (Flexible Box Layout) est le systeme de mise en page CSS le plus utilise en 2026. Il permet d'aligner et de distribuer les elements dans un conteneur de maniere flexible.

### Activer Flexbox

\`\`\`css
.container {
  display: flex;  /* Active Flexbox sur le conteneur */
}
\`\`\`

Cela cree deux types d'elements :
- Le **conteneur flex** (flex container) — l'element parent avec \`display: flex\`
- Les **items flex** (flex items) — les enfants directs du conteneur

### Les axes

Flexbox fonctionne selon deux axes :

\`\`\`
                     Axe principal (main axis)
                     ─────────────────────────>

                ┌──────┬──────┬──────┬──────┐
    Axe         │ Item │ Item │ Item │ Item │  |
    secondaire  │  1   │  2   │  3   │  4   │  |
    (cross axis)│      │      │      │      │  v
                └──────┴──────┴──────┴──────┘
\`\`\`

### Proprietes du conteneur

\`\`\`css
.container {
  display: flex;

  /* Direction de l'axe principal */
  flex-direction: row;            /* Defaut : gauche a droite */
  flex-direction: row-reverse;    /* Droite a gauche */
  flex-direction: column;         /* Haut en bas */
  flex-direction: column-reverse; /* Bas en haut */

  /* Retour a la ligne */
  flex-wrap: nowrap;    /* Defaut : tout sur une ligne */
  flex-wrap: wrap;      /* Retour a la ligne si necessaire */
  flex-wrap: wrap-reverse;

  /* Raccourci */
  flex-flow: row wrap;

  /* Alignement sur l'axe principal */
  justify-content: flex-start;    /* Defaut : debut */
  justify-content: flex-end;      /* Fin */
  justify-content: center;        /* Centre */
  justify-content: space-between; /* Espace egal entre les items */
  justify-content: space-around;  /* Espace egal autour des items */
  justify-content: space-evenly;  /* Espace identique partout */

  /* Alignement sur l'axe secondaire */
  align-items: stretch;    /* Defaut : etire sur toute la hauteur */
  align-items: flex-start; /* Debut de l'axe secondaire */
  align-items: flex-end;   /* Fin */
  align-items: center;     /* Centre */
  align-items: baseline;   /* Aligne sur la ligne de base du texte */

  /* Espacement entre les items (gap) */
  gap: 1rem;            /* Espace entre chaque item (ligne et colonne) */
  row-gap: 1rem;        /* Espace entre les lignes */
  column-gap: 2rem;     /* Espace entre les colonnes */
}
\`\`\`

### Proprietes des items flex

\`\`\`css
.item {
  /* Ordre d'affichage (defaut: 0) */
  order: 1;  /* Plus la valeur est haute, plus l'item est a la fin */

  /* Capacite de croissance */
  flex-grow: 1;  /* L'item prend l'espace restant */

  /* Capacite de retrecissement */
  flex-shrink: 0;  /* L'item ne retrecit pas */

  /* Taille de base avant distribution */
  flex-basis: 200px;  /* Remplace width en flex-direction: row */

  /* Raccourci (tres utilise) */
  flex: 1;          /* flex-grow: 1, flex-shrink: 1, flex-basis: 0% */
  flex: 0 0 200px;  /* Ne grandit pas, ne retrecit pas, 200px de base */

  /* Alignement individuel (surcharge align-items) */
  align-self: center;
  align-self: flex-end;
}
\`\`\`

### Patterns Flexbox courants

\`\`\`css
/* Centrer parfaitement un element */
.center-perfect {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

/* Navbar avec logo a gauche et liens a droite */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
}

/* Grille de cartes responsive */
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
.card {
  flex: 1 1 300px;  /* Grandit, retrecit, minimum 300px */
  max-width: 400px;
}

/* Footer pousse en bas (sticky footer) */
body {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
main {
  flex: 1;  /* Prend tout l'espace restant */
}
\`\`\`

> **Astuce :** Utilisez \`gap\` au lieu de \`margin\` pour l'espacement entre les items flex. \`gap\` est plus propre car il ne s'applique qu'entre les elements, pas sur les bords exterieurs.`
      },
      {
        title: 'CSS Grid : introduction',
        content: `**CSS Grid** est un systeme de mise en page bidimensionnel (lignes ET colonnes). Il est complementaire a Flexbox : utilisez Grid pour la **structure globale** de la page et Flexbox pour l'**alignement des composants**.

### Activer Grid

\`\`\`css
.grid-container {
  display: grid;

  /* Definir les colonnes */
  grid-template-columns: 200px 1fr 200px;  /* 3 colonnes */
  /* 200px | flexible | 200px */

  /* Definir les lignes */
  grid-template-rows: 80px 1fr 60px;  /* Header | Contenu | Footer */

  /* Espacement */
  gap: 1rem;
}
\`\`\`

### L'unite \`fr\` (fraction)

L'unite \`fr\` distribue l'espace disponible proportionnellement :

\`\`\`css
.grid {
  display: grid;

  /* 3 colonnes egales */
  grid-template-columns: 1fr 1fr 1fr;
  /* Raccourci : */
  grid-template-columns: repeat(3, 1fr);

  /* Colonne sidebar (250px) + contenu flexible */
  grid-template-columns: 250px 1fr;

  /* 2/3 + 1/3 */
  grid-template-columns: 2fr 1fr;
}
\`\`\`

### Placer les items sur la grille

\`\`\`css
.header {
  grid-column: 1 / -1;  /* De la 1ere a la derniere colonne */
  /* Equivalent : grid-column: 1 / 4 (si 3 colonnes) */
}

.sidebar {
  grid-column: 1;
  grid-row: 2 / 4;     /* Occupe les lignes 2 et 3 */
}

.content {
  grid-column: 2 / 4;  /* Occupe les colonnes 2 et 3 */
  grid-row: 2;
}
\`\`\`

### Grid template areas (nom de zones)

La methode la plus lisible pour definir une mise en page :

\`\`\`css
.page {
  display: grid;
  grid-template-columns: 250px 1fr;
  grid-template-rows: 80px 1fr 60px;
  grid-template-areas:
    "header header"
    "sidebar content"
    "footer footer";
  gap: 1rem;
  min-height: 100vh;
}

.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.content { grid-area: content; }
.footer  { grid-area: footer; }
\`\`\`

### Grille responsive avec auto-fit et minmax

\`\`\`css
/* Grille de cartes auto-responsive (sans media queries !) */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
/* Les cartes font minimum 280px et remplissent l'espace disponible.
   Le nombre de colonnes s'adapte automatiquement. */

/* Avec auto-fill (cree des colonnes vides si necessaire) */
.grid-fill {
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
}
\`\`\`

### Grid vs Flexbox : quand utiliser quoi ?

| Critere | Flexbox | Grid |
|---------|---------|------|
| **Dimensions** | 1D (ligne OU colonne) | 2D (lignes ET colonnes) |
| **Cas d'usage** | Composants, alignement | Mise en page globale |
| **Contenu vs layout** | S'adapte au contenu | Definit la structure |
| **Exemples** | Navbar, cartes, boutons | Page layout, galerie, dashboard |

\`\`\`css
/* En pratique, on combine souvent les deux */
.page {
  display: grid;  /* Layout global en Grid */
  grid-template-columns: 250px 1fr;
}

.navbar {
  display: flex;  /* Composant interne en Flexbox */
  justify-content: space-between;
  align-items: center;
}
\`\`\`

> **Regie pratique :** Si votre mise en page est principalement en **une dimension** (une ligne de navigation, une liste d'elements), utilisez **Flexbox**. Si votre mise en page necessite un controle sur **lignes ET colonnes** simultanement (page layout, dashboard), utilisez **Grid**.`
      }
    ]
  },
  {
    id: 205,
    slug: 'css-avance',
    title: 'Developpement Avance en CSS',
    subtitle: 'Animations, transitions, pseudo-elements et techniques CSS modernes',
    icon: 'Wand2',
    color: '#8b5cf6',
    duration: '45 min',
    level: 'Intermediaire',
    videoId: 'oehaD55ocOE',
    sections: [
      {
        title: 'Transitions CSS',
        content: `Les **transitions** CSS permettent d'animer le passage d'un etat a un autre de maniere fluide. Elles sont declenchees par un changement d'etat (hover, focus, ajout de classe, etc.).

### Syntaxe des transitions

\`\`\`css
.bouton {
  background: #8b5cf6;
  color: white;
  padding: 12px 24px;
  border: none;
  cursor: pointer;

  /* Transition detaillee */
  transition-property: background, transform;
  transition-duration: 0.3s;
  transition-timing-function: ease;
  transition-delay: 0s;

  /* Raccourci (recommande) */
  transition: background 0.3s ease, transform 0.2s ease;
}

.bouton:hover {
  background: #6d28d9;
  transform: translateY(-2px);
}
\`\`\`

### Les fonctions de timing

\`\`\`css
.element {
  /* Fonctions predefinies */
  transition-timing-function: ease;        /* Lent-rapide-lent (defaut) */
  transition-timing-function: linear;      /* Vitesse constante */
  transition-timing-function: ease-in;     /* Lent au debut */
  transition-timing-function: ease-out;    /* Lent a la fin */
  transition-timing-function: ease-in-out; /* Lent debut et fin */

  /* Courbe de Bezier personnalisee */
  transition-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  /* Effet "bounce" */
}
\`\`\`

### Proprietes animables

Toutes les proprietes ne sont pas animables. Les principales :

| Animables (performant) | Animables (moins performant) | Non animables |
|------------------------|------------------------------|---------------|
| \`transform\` | \`width\`, \`height\` | \`display\` |
| \`opacity\` | \`margin\`, \`padding\` | \`font-family\` |
| \`color\`, \`background-color\` | \`border-width\` | \`position\` |
| \`box-shadow\` | \`top\`, \`left\`, \`right\`, \`bottom\` | \`float\` |

> **Performance :** Privilegiez les transitions sur \`transform\` et \`opacity\`. Ces proprietes sont gerees par le GPU (composition) et ne declenchent pas de recalcul du layout.

### Exemples pratiques de transitions

\`\`\`css
/* Carte avec elevation au survol */
.card {
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}
.card:hover {
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
  transform: translateY(-4px);
}

/* Lien avec soulignement anime */
.link {
  position: relative;
  text-decoration: none;
  color: #8b5cf6;
}
.link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background: #8b5cf6;
  transition: width 0.3s ease;
}
.link:hover::after {
  width: 100%;
}

/* Input avec bordure animee au focus */
.input {
  border: 2px solid #ddd;
  outline: none;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}
.input:focus {
  border-color: #8b5cf6;
  box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.2);
}
\`\`\`

> **Astuce UX :** Une transition de **200-300ms** est ideale pour les interactions utilisateur. En dessous de 100ms, elle est a peine perceptible. Au-dessus de 500ms, elle donne une impression de lenteur.`
      },
      {
        title: 'Animations CSS (@keyframes)',
        content: `Les **animations** CSS permettent de creer des sequences d'etapes plus complexes que les transitions. Elles fonctionnent avec la regle \`@keyframes\` qui definit les etapes de l'animation.

### Syntaxe @keyframes

\`\`\`css
/* Definition de l'animation */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Application de l'animation */
.element {
  animation: fadeIn 0.5s ease forwards;
}
\`\`\`

### Proprietes d'animation detaillees

\`\`\`css
.element {
  animation-name: fadeIn;
  animation-duration: 0.5s;
  animation-timing-function: ease;
  animation-delay: 0.2s;
  animation-iteration-count: 1;      /* 1, 2, 3... ou infinite */
  animation-direction: normal;       /* normal, reverse, alternate */
  animation-fill-mode: forwards;     /* none, forwards, backwards, both */
  animation-play-state: running;     /* running ou paused */

  /* Raccourci */
  animation: fadeIn 0.5s ease 0.2s 1 normal forwards;
}
\`\`\`

| Propriete | Valeurs | Description |
|-----------|---------|------------|
| \`animation-fill-mode\` | \`forwards\` | L'element garde l'etat final apres l'animation |
| | \`backwards\` | L'element prend l'etat initial pendant le delay |
| | \`both\` | Combine forwards et backwards |
| \`animation-direction\` | \`alternate\` | Alterne entre normal et reverse a chaque iteration |
| \`animation-iteration-count\` | \`infinite\` | L'animation tourne en boucle |

### Animations multi-etapes

\`\`\`css
@keyframes bounce {
  0%   { transform: translateY(0); }
  25%  { transform: translateY(-30px); }
  50%  { transform: translateY(0); }
  75%  { transform: translateY(-15px); }
  100% { transform: translateY(0); }
}

@keyframes pulse {
  0%   { transform: scale(1); box-shadow: 0 0 0 0 rgba(139, 92, 246, 0.7); }
  70%  { transform: scale(1.05); box-shadow: 0 0 0 10px rgba(139, 92, 246, 0); }
  100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(139, 92, 246, 0); }
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

/* Loader tournant */
.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #ddd;
  border-top-color: #8b5cf6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
\`\`\`

### Animations d'apparition au scroll (avec IntersectionObserver)

\`\`\`css
/* CSS : les elements sont invisibles par defaut */
.animate-on-scroll {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.animate-on-scroll.visible {
  opacity: 1;
  transform: translateY(0);
}

/* Animation en cascade (delai progressif) */
.animate-on-scroll:nth-child(1) { transition-delay: 0.1s; }
.animate-on-scroll:nth-child(2) { transition-delay: 0.2s; }
.animate-on-scroll:nth-child(3) { transition-delay: 0.3s; }
\`\`\`

\`\`\`javascript
// JavaScript : detecter quand l'element entre dans le viewport
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.animate-on-scroll').forEach(el => {
  observer.observe(el);
});
\`\`\`

### Preference utilisateur : prefers-reduced-motion

Certains utilisateurs sont sensibles aux animations (epilepsie, vertiges). Respectez leur preference :

\`\`\`css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
\`\`\`

> **Bonne pratique :** Ajoutez toujours \`prefers-reduced-motion\` dans vos projets. C'est un critere d'accessibilite WCAG de niveau AAA et un signe de professionnalisme.`
      },
      {
        title: 'Pseudo-elements et techniques avancees',
        content: `Les **pseudo-elements** (\`::before\` et \`::after\`) sont des outils puissants pour ajouter du contenu decoratif sans modifier le HTML. Combines aux techniques CSS modernes, ils permettent de creer des effets visuels sophistiques.

### ::before et ::after

\`\`\`css
/* Un pseudo-element DOIT avoir la propriete 'content' */
.element::before {
  content: '';           /* Texte, image, compteur ou chaine vide */
  display: block;        /* Par defaut inline */
  /* ... autres proprietes CSS ... */
}

/* Exemples de content */
.element::before { content: '★ '; }          /* Texte */
.element::after  { content: ' →'; }          /* Texte */
.element::before { content: attr(data-label); }  /* Valeur d'attribut */
.element::before { content: url('icon.svg'); }    /* Image */
.element::before { content: counter(section); }   /* Compteur CSS */
\`\`\`

### Exemples pratiques de pseudo-elements

\`\`\`css
/* Badge "Nouveau" en coin */
.card {
  position: relative;
  overflow: hidden;
}
.card.new::before {
  content: 'NOUVEAU';
  position: absolute;
  top: 12px;
  right: -30px;
  background: #ef4444;
  color: white;
  padding: 4px 40px;
  font-size: 0.75rem;
  font-weight: bold;
  transform: rotate(45deg);
}

/* Guillemets decoratifs sur une citation */
blockquote::before {
  content: '\\201C';  /* Guillemet ouvrant Unicode */
  font-size: 4rem;
  color: #8b5cf6;
  line-height: 0;
  position: absolute;
  top: 20px;
  left: 10px;
}

/* Separateur decoratif */
.section-title::after {
  content: '';
  display: block;
  width: 60px;
  height: 3px;
  background: #8b5cf6;
  margin-top: 0.5rem;
}

/* Overlay sombre sur une image de fond */
.hero {
  position: relative;
  background: url('hero.jpg') center/cover;
}
.hero::before {
  content: '';
  position: absolute;
  inset: 0;  /* top: 0; right: 0; bottom: 0; left: 0 */
  background: rgba(0, 0, 0, 0.5);
}
.hero > * {
  position: relative;  /* Au-dessus de l'overlay */
  z-index: 1;
}
\`\`\`

### Les filtres CSS

\`\`\`css
.image {
  filter: blur(5px);            /* Flou */
  filter: brightness(1.2);      /* Luminosite */
  filter: contrast(1.5);        /* Contraste */
  filter: grayscale(100%);      /* Noir et blanc */
  filter: saturate(2);          /* Saturation */
  filter: sepia(50%);           /* Effet sepia */
  filter: hue-rotate(90deg);    /* Rotation de teinte */
  filter: drop-shadow(2px 2px 4px rgba(0,0,0,0.3));  /* Ombre naturelle */

  /* Combiner plusieurs filtres */
  filter: brightness(1.1) contrast(1.2) saturate(1.3);
}

/* Image N&B qui reprend ses couleurs au survol */
.image-hover {
  filter: grayscale(100%);
  transition: filter 0.3s ease;
}
.image-hover:hover {
  filter: grayscale(0%);
}
\`\`\`

### Les degrades CSS

\`\`\`css
/* Degrade lineaire */
.gradient-linear {
  background: linear-gradient(135deg, #8b5cf6, #00e5a0);
  background: linear-gradient(to right, #8b5cf6 0%, #6366f1 50%, #00e5a0 100%);
}

/* Degrade radial */
.gradient-radial {
  background: radial-gradient(circle, #8b5cf6, transparent);
}

/* Degrade conique */
.gradient-conic {
  background: conic-gradient(#8b5cf6, #6366f1, #00e5a0, #8b5cf6);
  border-radius: 50%;
}

/* Texte en degrade */
.gradient-text {
  background: linear-gradient(135deg, #8b5cf6, #00e5a0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
\`\`\`

### Clip-path : decouper des formes

\`\`\`css
/* Cercle */
.circle { clip-path: circle(50%); }

/* Polygone (triangle) */
.triangle { clip-path: polygon(50% 0%, 0% 100%, 100% 100%); }

/* Losange */
.diamond { clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%); }

/* Hexagone */
.hexagon { clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%); }
\`\`\`

> **Astuce :** Utilisez \`filter: drop-shadow()\` au lieu de \`box-shadow\` pour les elements avec \`clip-path\` ou les images PNG transparentes. \`drop-shadow\` suit la forme reelle de l'element, tandis que \`box-shadow\` s'applique toujours sur le rectangle.`
      },
      {
        title: 'Typographie et backgrounds',
        content: `La **typographie** et les **arriere-plans** sont deux piliers du design CSS. Une bonne maitrise de ces proprietes permet de creer des interfaces visuellement professionnelles.

### Proprietes typographiques

\`\`\`css
.text {
  /* Police */
  font-family: 'Space Grotesk', 'Work Sans', sans-serif;  /* Stack de polices */
  font-size: 1rem;
  font-weight: 400;       /* 100 a 900, ou normal/bold */
  font-style: italic;     /* normal, italic, oblique */
  font-variant: small-caps;

  /* Espacement */
  line-height: 1.6;       /* Interligne (sans unite = multiplicateur) */
  letter-spacing: 0.05em; /* Espacement entre lettres */
  word-spacing: 0.1em;    /* Espacement entre mots */

  /* Alignement */
  text-align: left;       /* left, right, center, justify */
  text-indent: 2rem;      /* Retrait de premiere ligne */

  /* Decoration */
  text-decoration: underline;      /* none, underline, line-through, overline */
  text-decoration-color: #8b5cf6;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;

  /* Transformation */
  text-transform: uppercase;  /* uppercase, lowercase, capitalize, none */

  /* Gestion du depassement de texte */
  overflow: hidden;
  text-overflow: ellipsis;   /* Ajoute "..." si le texte depasse */
  white-space: nowrap;       /* Empeche le retour a la ligne */
}
\`\`\`

### Charger des polices personnalisees

\`\`\`css
/* Methode 1 : Google Fonts (dans le HTML) */
/* <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700&display=swap" rel="stylesheet"> */

/* Methode 2 : @font-face (polices auto-hebergees) */
@font-face {
  font-family: 'SpaceGrotesk';
  src: url('/fonts/SpaceGrotesk-Regular.woff2') format('woff2'),
       url('/fonts/SpaceGrotesk-Regular.woff') format('woff');
  font-weight: 400;
  font-style: normal;
  font-display: swap;  /* Affiche le texte en fallback, puis swap */
}

@font-face {
  font-family: 'SpaceGrotesk';
  src: url('/fonts/SpaceGrotesk-Bold.woff2') format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
\`\`\`

**\`font-display\` :**
- \`swap\` — affiche le texte immediatement en police fallback, puis swap quand la police custom est chargee
- \`block\` — texte invisible jusqu'au chargement (FOIT — Flash of Invisible Text)
- \`fallback\` — court delai invisible, puis fallback, swap si la police charge vite
- \`optional\` — court delai, fallback, swap seulement si la police est deja en cache

### Proprietes d'arriere-plan

\`\`\`css
.hero {
  /* Image de fond */
  background-image: url('hero.jpg');
  background-size: cover;         /* cover, contain, 100% auto, etc. */
  background-position: center;    /* center, top left, 50% 25%, etc. */
  background-repeat: no-repeat;   /* no-repeat, repeat, repeat-x, repeat-y */
  background-attachment: fixed;   /* scroll (defaut), fixed (parallax), local */

  /* Raccourci */
  background: url('hero.jpg') center/cover no-repeat fixed;

  /* Couleur de fond (visible si l'image ne charge pas) */
  background-color: #1a1a2e;
}

/* Plusieurs arriere-plans (empiles) */
.multi-bg {
  background:
    linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),  /* Overlay sombre */
    url('hero.jpg') center/cover no-repeat;               /* Image de fond */
}

/* Pattern CSS pur */
.pattern {
  background-image:
    linear-gradient(30deg, #333 12%, transparent 12.5%),
    linear-gradient(150deg, #333 12%, transparent 12.5%);
  background-size: 20px 35px;
}
\`\`\`

### Truncation multi-ligne

\`\`\`css
/* Tronquer sur une ligne */
.truncate-1 {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Tronquer sur N lignes (methode standard) */
.truncate-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
\`\`\`

> **Performance :** Auto-hebergez vos polices en format \`woff2\` (meilleure compression) au lieu de les charger via Google Fonts. Cela evite une requete DNS supplementaire et ameliore le temps de chargement. N'oubliez pas \`font-display: swap\` pour eviter le FOIT.`
      }
    ]
  },
  {
    id: 206,
    slug: 'responsive-web-design',
    title: 'Responsive Web Design',
    subtitle: 'Concevoir des sites web adaptatifs pour tous les ecrans',
    icon: 'Smartphone',
    color: '#8b5cf6',
    duration: '45 min',
    level: 'Intermediaire',
    videoId: 'wu1Sk8iOPnE',
    sections: [
      {
        title: 'Principes du responsive design',
        content: `Le **Responsive Web Design** (RWD) est l'approche qui permet a un site web de s'adapter automatiquement a toutes les tailles d'ecran : smartphone, tablette, ordinateur portable, ecran large.

### Pourquoi le responsive est indispensable

En 2026, plus de **60% du trafic web** provient des appareils mobiles. Google utilise l'indexation **mobile-first** : la version mobile de votre site est celle qui est evaluee en premier pour le SEO.

### Le viewport meta tag

Sans cette balise, les navigateurs mobiles affichent la page a la resolution desktop (zoomee) :

\`\`\`html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
\`\`\`

| Propriete | Valeur | Description |
|-----------|--------|------------|
| \`width\` | \`device-width\` | Largeur = largeur de l'ecran |
| \`initial-scale\` | \`1.0\` | Pas de zoom initial |
| \`maximum-scale\` | \`5.0\` | Zoom max (ne pas mettre 1.0 — accessibilite !) |
| \`user-scalable\` | \`yes\` | Toujours laisser a yes (accessibilite) |

### L'approche Mobile-First

Le **mobile-first** consiste a ecrire le CSS pour mobile par defaut, puis a ajouter des styles pour les ecrans plus grands avec \`min-width\` :

\`\`\`css
/* Mobile (defaut — pas de media query) */
.container {
  padding: 1rem;
}

.card {
  width: 100%;
  margin-bottom: 1rem;
}

/* Tablette (a partir de 768px) */
@media (min-width: 768px) {
  .container {
    padding: 2rem;
    max-width: 768px;
    margin: 0 auto;
  }

  .cards {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
}

/* Desktop (a partir de 1024px) */
@media (min-width: 1024px) {
  .container {
    max-width: 1200px;
  }

  .cards {
    grid-template-columns: repeat(3, 1fr);
  }
}
\`\`\`

### Breakpoints recommandes

| Breakpoint | Taille | Appareils |
|------------|--------|-----------|
| **xs** | < 576px | Petits smartphones |
| **sm** | >= 576px | Smartphones paysage |
| **md** | >= 768px | Tablettes portrait |
| **lg** | >= 1024px | Tablettes paysage, petits laptops |
| **xl** | >= 1280px | Desktops |
| **2xl** | >= 1536px | Grands ecrans |

\`\`\`css
/* Variables CSS pour les breakpoints */
:root {
  --breakpoint-sm: 576px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
}
\`\`\`

### Les unites relatives pour le responsive

\`\`\`css
/* Utilisez des unites relatives, pas des pixels fixes */
.responsive-text {
  font-size: clamp(1rem, 2.5vw, 2rem);
  /* min: 1rem | prefere: 2.5% du viewport | max: 2rem */
}

.responsive-container {
  width: min(90%, 1200px);
  /* Le plus petit entre 90% du parent et 1200px */
}

.responsive-spacing {
  padding: clamp(1rem, 3vw, 3rem);
}
\`\`\`

> **Conseil mobile-first :** Commencez TOUJOURS par le design mobile. C'est plus facile d'ajouter des elements sur un grand ecran que d'en supprimer sur un petit. Le mobile vous force a prioriser le contenu essentiel.`
      },
      {
        title: 'Media queries avancees',
        content: `Les **media queries** sont la pierre angulaire du responsive design. Elles permettent d'appliquer des styles CSS selon les caracteristiques de l'appareil.

### Syntaxe des media queries

\`\`\`css
/* Syntaxe de base */
@media (min-width: 768px) {
  /* Styles appliques a partir de 768px */
}

/* Combinaison avec AND */
@media (min-width: 768px) and (max-width: 1023px) {
  /* Tablettes uniquement */
}

/* OU (virgule) */
@media (max-width: 767px), (orientation: portrait) {
  /* Mobile OU orientation portrait */
}

/* Negation */
@media not print {
  /* Tout sauf l'impression */
}
\`\`\`

### Syntaxe moderne (Media Queries Level 4)

\`\`\`css
/* Syntaxe de range (plus lisible) */
@media (width >= 768px) {
  /* A partir de 768px */
}

@media (768px <= width <= 1024px) {
  /* Entre 768px et 1024px */
}

@media (width < 576px) {
  /* En dessous de 576px */
}
\`\`\`

### Media queries de preference utilisateur

\`\`\`css
/* Mode sombre */
@media (prefers-color-scheme: dark) {
  :root {
    --bg-primary: #080b1a;
    --text-primary: #e2e8f0;
  }
}

@media (prefers-color-scheme: light) {
  :root {
    --bg-primary: #f8fafc;
    --text-primary: #0f172a;
  }
}

/* Reduction des animations */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}

/* Economie de donnees */
@media (prefers-reduced-data: reduce) {
  .hero { background-image: none; }
  video { display: none; }
}

/* Contraste eleve */
@media (prefers-contrast: more) {
  :root {
    --border: #000;
    --text-primary: #000;
  }
}
\`\`\`

### Media queries d'orientation et de resolution

\`\`\`css
/* Orientation */
@media (orientation: portrait) {
  /* Ecran plus haut que large */
}

@media (orientation: landscape) {
  /* Ecran plus large que haut */
}

/* Resolution (ecrans Retina / HiDPI) */
@media (min-resolution: 2dppx) {
  /* Ecran haute resolution (Retina) */
  .logo {
    background-image: url('logo@2x.png');
  }
}

/* Pointer (type de peripherique de pointage) */
@media (pointer: coarse) {
  /* Ecran tactile — augmenter la taille des cibles */
  button, a {
    min-height: 44px;
    min-width: 44px;
  }
}

@media (pointer: fine) {
  /* Souris — cibles normales */
}

/* Hover */
@media (hover: hover) {
  /* L'appareil supporte le survol (souris) */
  .card:hover { transform: scale(1.02); }
}

@media (hover: none) {
  /* Pas de survol (tactile) — pas d'effet hover */
}
\`\`\`

### Container queries (CSS moderne)

Les **container queries** permettent d'adapter le style d'un composant en fonction de la taille de son **conteneur** (et non du viewport) :

\`\`\`css
/* Definir un conteneur */
.card-wrapper {
  container-type: inline-size;
  container-name: card;
}

/* Styles selon la taille du conteneur */
@container card (min-width: 400px) {
  .card {
    display: flex;
    flex-direction: row;
  }
  .card-image {
    width: 40%;
  }
}

@container card (max-width: 399px) {
  .card {
    display: flex;
    flex-direction: column;
  }
  .card-image {
    width: 100%;
  }
}
\`\`\`

> **Container queries vs media queries :** Les media queries reagissent a la taille du **viewport** (la fenetre). Les container queries reagissent a la taille du **conteneur parent**. Les container queries sont ideales pour les composants reutilisables qui peuvent apparaitre dans des contextes de tailles differentes.`
      },
      {
        title: 'Images et medias responsives',
        content: `Les images representent souvent plus de **50% du poids** d'une page web. Les optimiser pour le responsive est crucial pour la performance et l'experience utilisateur.

### Images fluides (base)

\`\`\`css
/* Regle de base : les images ne depassent jamais leur conteneur */
img {
  max-width: 100%;
  height: auto;
  display: block;  /* Supprime l'espace sous l'image (inline par defaut) */
}
\`\`\`

### L'element \`<picture>\` (Art Direction)

L'element \`<picture>\` permet de servir des images differentes selon les conditions :

\`\`\`html
<picture>
  <!-- Mobile : image recadree (verticale) -->
  <source media="(max-width: 767px)" srcset="hero-mobile.webp" type="image/webp">
  <source media="(max-width: 767px)" srcset="hero-mobile.jpg">

  <!-- Desktop : image large (horizontale) -->
  <source media="(min-width: 768px)" srcset="hero-desktop.webp" type="image/webp">
  <source media="(min-width: 768px)" srcset="hero-desktop.jpg">

  <!-- Fallback -->
  <img src="hero-desktop.jpg" alt="Image hero" width="1200" height="600">
</picture>
\`\`\`

### srcset et sizes (Resolution Switching)

\`\`\`html
<!-- Le navigateur choisit la meilleure image selon l'ecran et le reseau -->
<img
  src="photo-800.jpg"
  srcset="
    photo-400.jpg 400w,
    photo-800.jpg 800w,
    photo-1200.jpg 1200w,
    photo-1600.jpg 1600w
  "
  sizes="
    (max-width: 576px) 100vw,
    (max-width: 1024px) 50vw,
    33vw
  "
  alt="Photo responsive"
  loading="lazy"
  decoding="async"
>
\`\`\`

- \`srcset\` : liste des images avec leur largeur en pixels (\`w\`)
- \`sizes\` : indique au navigateur la taille d'affichage de l'image selon le viewport
- Le navigateur choisit automatiquement la meilleure image (prend en compte la resolution de l'ecran)

### Formats d'image modernes

| Format | Compression | Transparence | Animation | Support |
|--------|------------|--------------|-----------|---------|
| **JPEG** | Bonne (lossy) | Non | Non | Universel |
| **PNG** | Moyenne (lossless) | Oui | Non | Universel |
| **WebP** | Excellente (lossy + lossless) | Oui | Oui | 97%+ |
| **AVIF** | Superieure (lossy + lossless) | Oui | Oui | 92%+ |
| **SVG** | Vectoriel | Oui | Oui | Universel |

\`\`\`html
<!-- Strategie recommandee : AVIF > WebP > JPEG/PNG -->
<picture>
  <source srcset="photo.avif" type="image/avif">
  <source srcset="photo.webp" type="image/webp">
  <img src="photo.jpg" alt="Photo" loading="lazy">
</picture>
\`\`\`

### Lazy loading natif

\`\`\`html
<!-- Les images sous le fold ne sont chargees que quand l'utilisateur scrolle -->
<img src="photo.jpg" alt="Photo" loading="lazy" decoding="async">

<!-- Les images au-dessus du fold (hero, logo) doivent se charger immediatement -->
<img src="hero.jpg" alt="Hero" loading="eager" fetchpriority="high">
\`\`\`

### Aspect ratio et object-fit

\`\`\`css
/* Forcer un ratio d'aspect */
.image-container {
  aspect-ratio: 16 / 9;    /* Ratio 16:9 */
  overflow: hidden;
}

/* object-fit : comment l'image s'adapte a son conteneur */
.image-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;       /* Remplit le conteneur (peut couper) */
  object-fit: contain;     /* S'adapte sans couper (peut laisser des bandes) */
  object-fit: fill;        /* Etire pour remplir (deforme) */
  object-position: center; /* Point d'ancrage du recadrage */
}

/* Exemple : galerie d'images uniformes */
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}
.gallery img {
  width: 100%;
  aspect-ratio: 1;         /* Carree */
  object-fit: cover;
  border-radius: 8px;
}
\`\`\`

### Video responsive

\`\`\`css
/* Video responsive (16:9) */
.video-container {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
}

.video-container iframe,
.video-container video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
\`\`\`

> **Optimisation critique :** Toujours specifier \`width\` et \`height\` (ou \`aspect-ratio\`) sur les images pour eviter le **CLS** (Cumulative Layout Shift). Sans dimensions, le navigateur ne sait pas quelle place reserver et la page "saute" quand l'image se charge.`
      },
      {
        title: 'Patterns responsive courants',
        content: `Voici les patterns de mise en page responsive les plus utilises en production. Ces techniques combinent Flexbox, Grid, media queries et les fonctions CSS modernes.

### Navigation responsive

\`\`\`css
/* Navbar : desktop en ligne, mobile en hamburger */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 1rem;
  height: 60px;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
  list-style: none;
}

.hamburger {
  display: none;
  cursor: pointer;
}

@media (max-width: 767px) {
  .hamburger {
    display: block;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 60px;
    left: 0;
    right: 0;
    flex-direction: column;
    background: var(--bg-primary);
    padding: 1rem;
  }

  .nav-links.open {
    display: flex;
  }
}
\`\`\`

### Layout Holy Grail (Header / Sidebar / Content / Footer)

\`\`\`css
.page {
  display: grid;
  min-height: 100vh;
  grid-template-rows: auto 1fr auto;
}

/* Mobile : une colonne */
.main-content {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  padding: 1rem;
}

/* Desktop : sidebar + content */
@media (min-width: 1024px) {
  .main-content {
    grid-template-columns: 250px 1fr;
    max-width: 1200px;
    margin: 0 auto;
  }
}
\`\`\`

### Grille auto-responsive (sans media query)

\`\`\`css
/* La solution la plus elegante pour une grille de cartes */
.auto-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 1.5rem;
}

/* min(100%, 300px) empeche le depassement sur petit ecran */
\`\`\`

### Typographie fluid (clamp)

\`\`\`css
:root {
  /* Tailles de texte fluides entre mobile et desktop */
  --text-xs: clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem);
  --text-sm: clamp(0.875rem, 0.8rem + 0.35vw, 1rem);
  --text-base: clamp(1rem, 0.9rem + 0.5vw, 1.125rem);
  --text-lg: clamp(1.125rem, 1rem + 0.6vw, 1.25rem);
  --text-xl: clamp(1.25rem, 1rem + 1.2vw, 1.75rem);
  --text-2xl: clamp(1.5rem, 1rem + 2.5vw, 2.5rem);
  --text-3xl: clamp(2rem, 1.2rem + 4vw, 3.5rem);
}

h1 { font-size: var(--text-3xl); }
h2 { font-size: var(--text-2xl); }
p  { font-size: var(--text-base); }
\`\`\`

### Tableaux responsives

\`\`\`css
/* Methode 1 : scroll horizontal */
.table-responsive {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

/* Methode 2 : empiler les cellules sur mobile */
@media (max-width: 767px) {
  table, thead, tbody, th, td, tr {
    display: block;
  }

  thead { display: none; }

  td {
    padding-left: 50%;
    position: relative;
  }

  td::before {
    content: attr(data-label);
    position: absolute;
    left: 1rem;
    font-weight: bold;
  }
}
\`\`\`

### Checklist responsive avant mise en production

- [ ] Le viewport meta tag est present
- [ ] Les images ont \`max-width: 100%; height: auto\`
- [ ] Les tailles de police utilisent \`rem\` ou \`clamp()\`
- [ ] Les breakpoints sont testes : 320px, 375px, 768px, 1024px, 1440px
- [ ] Les zones tactiles font au moins 44x44px sur mobile
- [ ] Le texte est lisible sans zoom (minimum 16px)
- [ ] Les formulaires sont utilisables sur mobile
- [ ] Les tableaux sont accessibles sur petit ecran
- [ ] \`prefers-reduced-motion\` est gere
- [ ] Le site est teste sur de vrais appareils (pas seulement les DevTools)

> **Outil indispensable :** Les DevTools de Chrome permettent de simuler differents appareils (Ctrl+Shift+M). Testez sur les appareils les plus populaires : iPhone SE (375px), iPhone 14 (390px), iPad (768px), et un desktop standard (1440px).`
      }
    ]
  },
  {
    id: 207,
    slug: 'scss-preprocesseur',
    title: 'SCSS : Le Preprocesseur CSS',
    subtitle: 'Ecrire du CSS plus puissant et maintenable avec SCSS/Sass',
    icon: 'Palette',
    color: '#8b5cf6',
    duration: '45 min',
    level: 'Intermediaire',
    videoId: 'L9rBBbga8ws',
    sections: [
      {
        title: 'Introduction a SCSS',
        content: `**SCSS** (Sassy CSS) est un **preprocesseur CSS** : un langage qui etend CSS avec des fonctionnalites de programmation (variables, boucles, conditions, fonctions) et qui se **compile** en CSS standard lisible par les navigateurs.

### Sass vs SCSS

Sass existe en deux syntaxes :

\`\`\`scss
// SCSS (Sassy CSS) — syntaxe recommandee
// Utilise les accolades et points-virgules comme CSS
.container {
  max-width: 1200px;
  .card {
    padding: 1rem;
  }
}

// Sass (syntaxe indentee) — plus ancienne
// Pas d'accolades ni de points-virgules
.container
  max-width: 1200px
  .card
    padding: 1rem
\`\`\`

**SCSS est prefere** car il est 100% compatible avec le CSS existant — tout fichier CSS valide est un fichier SCSS valide.

### Installation et compilation

\`\`\`bash
# Installation via npm
npm install -D sass

# Compilation manuelle
npx sass src/styles/main.scss dist/css/style.css

# Compilation avec surveillance (watch)
npx sass --watch src/styles/:dist/css/

# Avec Vite (aucune config necessaire)
npm install -D sass
# Puis importer directement dans le JS/TS :
# import './styles/main.scss'
\`\`\`

### Variables SCSS

\`\`\`scss
// Declaration des variables (commence par $)
$color-primary: #8b5cf6;
$color-secondary: #00e5a0;
$font-heading: 'Space Grotesk', sans-serif;
$font-body: 'Work Sans', sans-serif;
$spacing-sm: 0.5rem;
$spacing-md: 1rem;
$spacing-lg: 2rem;
$border-radius: 8px;
$breakpoint-md: 768px;
$breakpoint-lg: 1024px;

// Utilisation
.button {
  background: $color-primary;
  padding: $spacing-sm $spacing-md;
  border-radius: $border-radius;
  font-family: $font-heading;
}

h1 {
  font-family: $font-heading;
  color: $color-primary;
}
\`\`\`

### SCSS variables vs CSS custom properties

| Caracteristique | SCSS (\`$var\`) | CSS (\`--var\`) |
|-----------------|--------------|--------------|
| **Compilation** | Resolue au build (disparait du CSS) | Existe dans le CSS final |
| **Dynamique** | Non (valeur fixee au build) | Oui (modifiable en JS, media queries) |
| **Scope** | Blocs SCSS | Heritage CSS (cascade) |
| **Calculs** | Oui au build | \`calc()\` seulement |
| **Theme dynamique** | Non | Oui (toggle dark/light) |

\`\`\`scss
// Bonne pratique : combiner les deux
$color-primary-value: #8b5cf6;

:root {
  --color-primary: #{$color-primary-value};
  // #{} = interpolation SCSS dans CSS custom properties
}

.button {
  background: var(--color-primary);
  // Utilise la variable CSS pour permettre le theming dynamique
}
\`\`\`

> **Regle pratique :** Utilisez les variables SCSS (\`$\`) pour les valeurs statiques (breakpoints, z-index) et les CSS custom properties (\`--\`) pour les valeurs qui peuvent changer dynamiquement (couleurs du theme, mode dark/light).`
      },
      {
        title: 'Nesting et selecteurs avances',
        content: `Le **nesting** (imbrication) est la fonctionnalite la plus populaire de SCSS. Elle permet d'imbriquer les selecteurs pour refleter la structure HTML et eviter la repetition.

### Nesting basique

\`\`\`scss
// SCSS
.card {
  padding: 1.5rem;
  background: white;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);

  .card-header {
    font-size: 1.25rem;
    font-weight: bold;
    margin-bottom: 1rem;
  }

  .card-body {
    line-height: 1.6;
    color: #555;
  }

  .card-footer {
    border-top: 1px solid #eee;
    padding-top: 1rem;
    margin-top: 1rem;
  }
}

// CSS compile
.card { padding: 1.5rem; background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.card .card-header { font-size: 1.25rem; font-weight: bold; margin-bottom: 1rem; }
.card .card-body { line-height: 1.6; color: #555; }
.card .card-footer { border-top: 1px solid #eee; padding-top: 1rem; margin-top: 1rem; }
\`\`\`

### Le selecteur parent (&)

Le symbole \`&\` reference le selecteur parent :

\`\`\`scss
.button {
  background: $color-primary;
  color: white;
  transition: background 0.3s ease;

  // &:hover → .button:hover
  &:hover {
    background: darken($color-primary, 10%);
  }

  // &:active → .button:active
  &:active {
    transform: scale(0.98);
  }

  // &.large → .button.large (meme element)
  &.large {
    padding: 1rem 2rem;
    font-size: 1.2rem;
  }

  // &--variant → .button--variant (BEM modifier)
  &--primary {
    background: $color-primary;
  }

  &--secondary {
    background: $color-secondary;
  }

  // .parent & → .parent .button (inversion)
  .dark-theme & {
    background: lighten($color-primary, 20%);
  }
}
\`\`\`

### Nesting avec media queries

\`\`\`scss
.sidebar {
  width: 100%;
  padding: 1rem;

  @media (min-width: $breakpoint-md) {
    width: 250px;
    padding: 2rem;
  }

  @media (min-width: $breakpoint-lg) {
    width: 300px;
  }
}

// CSS compile :
// .sidebar { width: 100%; padding: 1rem; }
// @media (min-width: 768px) { .sidebar { width: 250px; padding: 2rem; } }
// @media (min-width: 1024px) { .sidebar { width: 300px; } }
\`\`\`

### Convention BEM avec SCSS

La methodologie **BEM** (Block Element Modifier) se combine parfaitement avec le nesting SCSS :

\`\`\`scss
// BEM : Block__Element--Modifier
.card {
  // Block
  padding: 1.5rem;
  background: white;

  // Element : card__title
  &__title {
    font-size: 1.25rem;
    font-weight: bold;
  }

  // Element : card__body
  &__body {
    line-height: 1.6;
  }

  // Element : card__image
  &__image {
    width: 100%;
    object-fit: cover;
  }

  // Modifier : card--featured
  &--featured {
    border: 2px solid $color-primary;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  }

  // Modifier : card--compact
  &--compact {
    padding: 0.75rem;

    .card__title {
      font-size: 1rem;
    }
  }
}
\`\`\`

> **Attention au sur-nesting :** Ne depassez jamais **3-4 niveaux** d'imbrication. Un nesting trop profond genere des selecteurs CSS longs et specifiques, difficiles a surcharger. Si votre nesting est trop profond, c'est un signe que votre composant devrait etre decoupe.`
      },
      {
        title: 'Mixins et fonctions',
        content: `Les **mixins** sont des blocs de CSS reutilisables qui peuvent accepter des parametres. Les **fonctions** retournent des valeurs. Ensemble, ils evitent la repetition et rendent le code SCSS DRY (Don't Repeat Yourself).

### Mixins basiques

\`\`\`scss
// Declaration d'un mixin
@mixin flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

// Utilisation
.hero {
  @include flex-center;
  min-height: 100vh;
}

.modal-overlay {
  @include flex-center;
  position: fixed;
  inset: 0;
}
\`\`\`

### Mixins avec parametres

\`\`\`scss
// Mixin avec parametres et valeurs par defaut
@mixin button($bg: $color-primary, $color: white, $padding: 0.75rem 1.5rem) {
  background: $bg;
  color: $color;
  padding: $padding;
  border: none;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.3s ease, transform 0.2s ease;

  &:hover {
    background: darken($bg, 10%);
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
}

// Utilisation
.btn-primary {
  @include button;  // Valeurs par defaut
}

.btn-secondary {
  @include button($color-secondary, #333);
}

.btn-danger {
  @include button(#ef4444);
}
\`\`\`

### Mixin pour les media queries

\`\`\`scss
// Mixin responsive
@mixin respond-to($breakpoint) {
  @if $breakpoint == 'sm' {
    @media (min-width: 576px) { @content; }
  } @else if $breakpoint == 'md' {
    @media (min-width: 768px) { @content; }
  } @else if $breakpoint == 'lg' {
    @media (min-width: 1024px) { @content; }
  } @else if $breakpoint == 'xl' {
    @media (min-width: 1280px) { @content; }
  }
}

// Utilisation
.container {
  padding: 1rem;

  @include respond-to('md') {
    padding: 2rem;
    max-width: 768px;
  }

  @include respond-to('lg') {
    max-width: 1200px;
  }
}
\`\`\`

### Mixin avec @content

\`@content\` permet de passer un bloc de CSS au mixin :

\`\`\`scss
@mixin on-hover {
  @media (hover: hover) {
    &:hover {
      @content;
    }
  }
}

.card {
  @include on-hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
  }
}
\`\`\`

### Fonctions SCSS

\`\`\`scss
// Fonctions natives utiles
$base: #8b5cf6;

.element {
  background: lighten($base, 20%);      // Eclaircit
  border-color: darken($base, 15%);     // Assombrit
  color: mix($base, white, 30%);        // Melange
  outline-color: rgba($base, 0.3);      // Ajoute de la transparence
  background: adjust-hue($base, 45deg); // Rotation de teinte
  color: complement($base);             // Couleur complementaire
}

// Fonction personnalisee
@function rem($pixels) {
  @return #{$pixels / 16}rem;
}

@function spacing($multiplier) {
  @return $multiplier * 0.25rem;
}

h1 {
  font-size: rem(32);     // 2rem
  margin-bottom: spacing(4); // 1rem
  padding: spacing(6);       // 1.5rem
}
\`\`\`

> **Difference mixin vs fonction :** Un mixin (\`@mixin\`) genere des **declarations CSS** (propriete: valeur). Une fonction (\`@function\`) retourne une **valeur** utilisable dans une declaration. Utilisez une fonction quand vous avez besoin d'un calcul, un mixin quand vous avez besoin d'un bloc de styles.`
      },
      {
        title: 'Partials, import et architecture',
        content: `Sur un projet reel, le CSS peut atteindre des milliers de lignes. SCSS permet de **decoupe** le code en fichiers modulaires (**partials**) et de les assembler avec \`@use\` et \`@forward\`.

### Les partials SCSS

Un **partial** est un fichier SCSS dont le nom commence par \`_\` (underscore). Il n'est pas compile en CSS seul — il doit etre importe dans un autre fichier.

\`\`\`
styles/
├── main.scss           # Point d'entree (compile en CSS)
├── _variables.scss     # Variables et tokens
├── _reset.scss         # Reset CSS
├── _mixins.scss        # Mixins reutilisables
├── _typography.scss    # Styles typographiques
├── _layout.scss        # Grilles et containers
├── _buttons.scss       # Composant bouton
├── _cards.scss         # Composant carte
├── _navbar.scss        # Composant navigation
├── _forms.scss         # Styles formulaires
├── _utilities.scss     # Classes utilitaires
└── _animations.scss    # Keyframes et transitions
\`\`\`

### @use (methode moderne, recommandee)

\`\`\`scss
// _variables.scss
$color-primary: #8b5cf6;
$color-secondary: #00e5a0;
$breakpoint-md: 768px;

// _mixins.scss
@use 'variables' as vars;

@mixin respond-to($bp) {
  @if $bp == 'md' {
    @media (min-width: vars.$breakpoint-md) { @content; }
  }
}

// main.scss
@use 'variables' as vars;
@use 'mixins';
@use 'reset';
@use 'typography';
@use 'layout';
@use 'buttons';
@use 'cards';
@use 'navbar';

.hero {
  background: vars.$color-primary;

  @include mixins.respond-to('md') {
    padding: 4rem;
  }
}
\`\`\`

### @forward (re-exportation)

\`@forward\` permet de creer un fichier "index" qui re-exporte plusieurs partials :

\`\`\`scss
// abstracts/_index.scss
@forward 'variables';
@forward 'mixins';
@forward 'functions';

// components/_index.scss
@forward 'buttons';
@forward 'cards';
@forward 'navbar';
@forward 'forms';

// main.scss
@use 'abstracts';
@use 'components';

.element {
  color: abstracts.$color-primary;
  @include abstracts.flex-center;
}
\`\`\`

### Architecture 7-1 (recommandee)

L'architecture **7-1** est un standard pour organiser les fichiers SCSS sur un projet professionnel :

\`\`\`
scss/
├── abstracts/          # Outils (pas de CSS genere)
│   ├── _variables.scss
│   ├── _mixins.scss
│   ├── _functions.scss
│   └── _index.scss
├── base/               # Fondations
│   ├── _reset.scss
│   ├── _typography.scss
│   └── _index.scss
├── components/         # Composants reutilisables
│   ├── _buttons.scss
│   ├── _cards.scss
│   ├── _forms.scss
│   └── _index.scss
├── layout/             # Structure de page
│   ├── _header.scss
│   ├── _footer.scss
│   ├── _sidebar.scss
│   ├── _grid.scss
│   └── _index.scss
├── pages/              # Styles specifiques a une page
│   ├── _home.scss
│   ├── _about.scss
│   └── _index.scss
├── themes/             # Themes (dark, light)
│   ├── _dark.scss
│   ├── _light.scss
│   └── _index.scss
├── vendors/            # CSS tiers
│   ├── _normalize.scss
│   └── _index.scss
└── main.scss           # Point d'entree unique
\`\`\`

### @extend et le placeholder

\`@extend\` permet de partager des styles entre selecteurs :

\`\`\`scss
// Placeholder (%) : ne genere PAS de CSS seul
%flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

.hero { @extend %flex-center; }
.modal { @extend %flex-center; }

// CSS compile :
// .hero, .modal { display: flex; justify-content: center; align-items: center; }
\`\`\`

**@extend vs @mixin :**
- \`@extend\` — fusionne les selecteurs (CSS plus compact, mais peut generer des selecteurs inattendus)
- \`@mixin\` — duplique le code (plus de CSS, mais plus previsible)

> **Recommandation :** Privilegiez les \`@mixin\` aux \`@extend\` dans la plupart des cas. Les \`@extend\` peuvent generer des selecteurs CSS surprenants et sont incompatibles avec les media queries. Reservez \`@extend\` aux patterns tres simples comme les placeholders de reset.`
      }
    ]
  }
]
