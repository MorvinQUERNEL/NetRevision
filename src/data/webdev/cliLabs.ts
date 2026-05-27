export interface WebDevLabObjective {
  id: string
  description: string
  command: string
}

export interface WebDevLabScenario {
  id: number
  slug: string
  title: string
  description: string
  difficulty: 'debutant' | 'intermediaire' | 'avance' | 'expert'
  chapterSlug: string
  points: number
  objectives: WebDevLabObjective[]
  hints: string[]
}

export const cliLabs: WebDevLabScenario[] = [
  // ============================================================
  // PROGRAMME 1 - Fondamentaux du Web (5 labs)
  // ============================================================
  {
    id: 1,
    slug: 'structure-html-projet',
    title: 'Créer une arborescence de projet HTML',
    description:
      'Apprenez à structurer un projet web en créant les dossiers et fichiers nécessaires avec les commandes de base du terminal. Vous allez mettre en place une architecture propre pour un site statique.',
    difficulty: 'debutant',
    chapterSlug: 'html-bases',
    points: 10,
    objectives: [
      {
        id: '1-1',
        description: 'Créer le dossier racine du projet',
        command: 'mkdir -p mon-site-web',
      },
      {
        id: '1-2',
        description: 'Créer les sous-dossiers pour les assets',
        command: 'mkdir -p mon-site-web/css mon-site-web/js mon-site-web/img',
      },
      {
        id: '1-3',
        description: 'Créer le fichier HTML principal',
        command: 'touch mon-site-web/index.html',
      },
      {
        id: '1-4',
        description: 'Créer les fichiers CSS et JavaScript',
        command: 'touch mon-site-web/css/style.css mon-site-web/js/app.js',
      },
      {
        id: '1-5',
        description: "Vérifier l'arborescence créée",
        command: 'find mon-site-web -type f | sort',
      },
    ],
    hints: [
      "L'option -p de mkdir permet de créer des dossiers parents manquants.",
      'La commande touch crée un fichier vide ou met à jour sa date de modification.',
      'Utilisez find avec -type f pour lister uniquement les fichiers (pas les dossiers).',
    ],
  },
  {
    id: 2,
    slug: 'serveur-developpement',
    title: 'Lancer un serveur de développement local',
    description:
      'Démarrez un serveur HTTP local pour visualiser vos pages web pendant le développement. Vous utiliserez npx serve et curl pour tester les réponses du serveur.',
    difficulty: 'debutant',
    chapterSlug: 'html-bases',
    points: 10,
    objectives: [
      {
        id: '2-1',
        description: 'Vérifier que Node.js est installé',
        command: 'node --version',
      },
      {
        id: '2-2',
        description: 'Lancer un serveur de développement avec npx serve',
        command: 'npx serve mon-site-web -p 3000 &',
      },
      {
        id: '2-3',
        description: 'Tester la réponse du serveur avec curl',
        command: 'curl -I http://localhost:3000',
      },
      {
        id: '2-4',
        description: 'Récupérer le contenu de la page index',
        command: 'curl http://localhost:3000',
      },
    ],
    hints: [
      "Le & à la fin d'une commande la lance en arrière-plan.",
      "curl -I n'affiche que les en-têtes HTTP, sans le corps de la réponse.",
      'Le port 3000 est conventionnel pour le développement, mais vous pouvez en choisir un autre.',
    ],
  },
  {
    id: 3,
    slug: 'validation-html-linter',
    title: 'Valider le HTML avec un linter',
    description:
      "Installez et utilisez htmlhint pour détecter les erreurs dans vos fichiers HTML. Un linter vous aide à écrire du code conforme aux standards et à repérer les problèmes avant qu'ils n'arrivent en production.",
    difficulty: 'intermediaire',
    chapterSlug: 'html-avance',
    points: 20,
    objectives: [
      {
        id: '3-1',
        description: "Installer htmlhint en tant qu'outil global",
        command: 'npm install -g htmlhint',
      },
      {
        id: '3-2',
        description: 'Vérifier la version installée',
        command: 'htmlhint --version',
      },
      {
        id: '3-3',
        description: 'Lancer la validation sur le fichier index.html',
        command: 'htmlhint mon-site-web/index.html',
      },
      {
        id: '3-4',
        description: 'Créer un fichier de configuration personnalisé',
        command: 'echo \'{"tagname-lowercase": true, "attr-lowercase": true, "doctype-first": true}\' > mon-site-web/.htmlhintrc',
      },
      {
        id: '3-5',
        description: 'Relancer la validation avec la configuration',
        command: 'htmlhint --config mon-site-web/.htmlhintrc mon-site-web/index.html',
      },
    ],
    hints: [
      "L'option -g de npm install installe le paquet de manière globale, accessible depuis n'importe quel dossier.",
      'Le fichier .htmlhintrc contient les règles de validation au format JSON.',
      'htmlhint retourne un code de sortie 0 si aucune erreur, 1 sinon.',
      'Vous pouvez aussi utiliser npx htmlhint sans installation globale.',
    ],
  },
  {
    id: 4,
    slug: 'structure-css-projet',
    title: 'Organiser les fichiers CSS avec une méthodologie',
    description:
      "Mettez en place une structure CSS modulaire en séparant les fichiers par responsabilité : reset, variables, layout, composants. C'est la base d'un CSS maintenable sur un projet professionnel.",
    difficulty: 'intermediaire',
    chapterSlug: 'css-bases',
    points: 20,
    objectives: [
      {
        id: '4-1',
        description: 'Créer les sous-dossiers CSS',
        command: 'mkdir -p mon-site-web/css/base mon-site-web/css/components mon-site-web/css/layout',
      },
      {
        id: '4-2',
        description: 'Créer les fichiers CSS modulaires',
        command: 'touch mon-site-web/css/base/reset.css mon-site-web/css/base/variables.css mon-site-web/css/layout/header.css mon-site-web/css/layout/footer.css mon-site-web/css/components/buttons.css mon-site-web/css/components/cards.css',
      },
      {
        id: '4-3',
        description: 'Créer le fichier CSS principal qui importe les modules',
        command: "printf '@import \"base/reset.css\";\\n@import \"base/variables.css\";\\n@import \"layout/header.css\";\\n@import \"layout/footer.css\";\\n@import \"components/buttons.css\";\\n@import \"components/cards.css\";\\n' > mon-site-web/css/style.css",
      },
      {
        id: '4-4',
        description: "Vérifier l'arborescence CSS",
        command: 'find mon-site-web/css -name "*.css" | sort',
      },
    ],
    hints: [
      'La directive @import CSS permet de découper le code en fichiers séparés.',
      'En production, on utilise un bundler pour fusionner les fichiers et éviter les requêtes multiples.',
      'La méthodologie ITCSS (Inverted Triangle CSS) recommande cet ordre : settings, tools, generic, elements, objects, components, utilities.',
    ],
  },
  {
    id: 5,
    slug: 'media-queries-responsive',
    title: 'Inspecter le responsive avec les outils CLI',
    description:
      'Utilisez les commandes curl et les outils en ligne de commande pour tester le comportement responsive de votre site en simulant différents User-Agent et en vérifiant les balises viewport.',
    difficulty: 'intermediaire',
    chapterSlug: 'css-responsive',
    points: 20,
    objectives: [
      {
        id: '5-1',
        description: "Vérifier la présence de la balise viewport dans l'HTML",
        command: 'grep -i "viewport" mon-site-web/index.html',
      },
      {
        id: '5-2',
        description: 'Simuler une requête depuis un navigateur mobile',
        command: 'curl -A "Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X)" http://localhost:3000',
      },
      {
        id: '5-3',
        description: 'Rechercher les media queries dans les fichiers CSS',
        command: 'grep -r "@media" mon-site-web/css/',
      },
      {
        id: '5-4',
        description: 'Compter le nombre de breakpoints utilisés',
        command: 'grep -r "@media" mon-site-web/css/ | wc -l',
      },
    ],
    hints: [
      "L'option -A de curl permet de définir un User-Agent personnalisé.",
      'grep -r effectue une recherche récursive dans tous les fichiers du dossier.',
      'La balise <meta name="viewport"> est indispensable pour le responsive.',
      'wc -l compte le nombre de lignes retournées par la commande précédente.',
    ],
  },

  // ============================================================
  // PROGRAMME 2 - JavaScript (5 labs)
  // ============================================================
  {
    id: 6,
    slug: 'nodejs-execution',
    title: 'Exécuter du JavaScript avec Node.js',
    description:
      'Découvrez comment exécuter du JavaScript en dehors du navigateur grâce à Node.js. Vous allez créer un script, le lancer depuis le terminal et comprendre la boucle REPL.',
    difficulty: 'debutant',
    chapterSlug: 'javascript-bases',
    points: 10,
    objectives: [
      {
        id: '6-1',
        description: 'Vérifier la version de Node.js installée',
        command: 'node --version',
      },
      {
        id: '6-2',
        description: 'Créer un fichier JavaScript de test',
        command: "echo 'const message = \"Bonjour depuis Node.js\"; console.log(message); console.log(process.version);' > test-node.js",
      },
      {
        id: '6-3',
        description: 'Exécuter le script avec Node.js',
        command: 'node test-node.js',
      },
      {
        id: '6-4',
        description: 'Évaluer une expression directement depuis le terminal',
        command: 'node -e "console.log(Array.from({length: 5}, (_, i) => i * 2))"',
      },
    ],
    hints: [
      "Node.js utilise le moteur V8 de Chrome pour exécuter du JavaScript côté serveur.",
      "L'option -e permet d'exécuter du code JavaScript en une seule ligne.",
      "L'objet process est disponible uniquement dans Node.js, pas dans le navigateur.",
    ],
  },
  {
    id: 7,
    slug: 'npm-init-install',
    title: 'Initialiser un projet avec npm',
    description:
      "Apprenez à créer un fichier package.json, à installer des dépendances et à comprendre le fonctionnement de npm. C'est le gestionnaire de paquets indispensable pour tout projet JavaScript.",
    difficulty: 'debutant',
    chapterSlug: 'javascript-es6',
    points: 10,
    objectives: [
      {
        id: '7-1',
        description: 'Initialiser un nouveau projet npm',
        command: 'npm init -y',
      },
      {
        id: '7-2',
        description: 'Installer une dépendance (lodash)',
        command: 'npm install lodash',
      },
      {
        id: '7-3',
        description: 'Vérifier le contenu du package.json',
        command: 'cat package.json',
      },
      {
        id: '7-4',
        description: 'Lister les paquets installés',
        command: 'npm list --depth=0',
      },
      {
        id: '7-5',
        description: 'Installer une dépendance de développement',
        command: 'npm install --save-dev eslint',
      },
    ],
    hints: [
      "L'option -y de npm init accepte toutes les valeurs par défaut.",
      '--save-dev installe le paquet en dépendance de développement (devDependencies).',
      'Le dossier node_modules contient les fichiers des paquets installés et ne doit jamais être commité.',
      'npm list --depth=0 montre uniquement les dépendances directes.',
    ],
  },
  {
    id: 8,
    slug: 'debug-console-methods',
    title: 'Déboguer avec les méthodes console',
    description:
      "Maîtrisez les différentes méthodes de l'objet console pour déboguer efficacement. Au-delà de console.log, il existe des outils puissants comme console.table, console.time et console.trace.",
    difficulty: 'intermediaire',
    chapterSlug: 'javascript-dom',
    points: 20,
    objectives: [
      {
        id: '8-1',
        description: 'Créer un script de débogage avec les méthodes console',
        command: "printf 'const utilisateurs = [{nom: \"Alice\", age: 30}, {nom: \"Bob\", age: 25}];\\nconsole.table(utilisateurs);\\nconsole.time(\"boucle\");\\nfor (let i = 0; i < 1000000; i++) {}\\nconsole.timeEnd(\"boucle\");\\nconsole.group(\"Détails\");\\nconsole.log(\"Nombre:\", utilisateurs.length);\\nconsole.warn(\"Attention: données de test\");\\nconsole.groupEnd();\\n' > debug-demo.js",
      },
      {
        id: '8-2',
        description: 'Exécuter le script de débogage',
        command: 'node debug-demo.js',
      },
      {
        id: '8-3',
        description: "Utiliser l'inspecteur Node.js pour déboguer",
        command: 'node --inspect-brk debug-demo.js &',
      },
      {
        id: '8-4',
        description: 'Rediriger la sortie standard vers un fichier de log',
        command: 'node debug-demo.js > debug.log 2>&1 && cat debug.log',
      },
    ],
    hints: [
      'console.table affiche les données sous forme de tableau dans le terminal.',
      'console.time / console.timeEnd mesurent le temps écoulé entre deux appels.',
      "2>&1 redirige la sortie d'erreur vers la sortie standard.",
      "--inspect-brk lance le débogueur intégré et s'arrête à la première ligne.",
    ],
  },
  {
    id: 9,
    slug: 'modules-es6',
    title: 'Créer une structure de modules ES6',
    description:
      "Organisez votre code JavaScript en modules avec les imports et exports ES6. Vous allez créer un projet structuré avec des fichiers séparés par responsabilité et configurer Node.js pour utiliser les modules ESM.",
    difficulty: 'intermediaire',
    chapterSlug: 'javascript-es6',
    points: 20,
    objectives: [
      {
        id: '9-1',
        description: 'Créer le dossier du projet modulaire',
        command: 'mkdir -p projet-modules/src/utils projet-modules/src/models',
      },
      {
        id: '9-2',
        description: 'Initialiser le projet avec le type module',
        command: 'cd projet-modules && npm init -y && node -e "const pkg = require(\'./package.json\'); pkg.type = \'module\'; require(\'fs\').writeFileSync(\'package.json\', JSON.stringify(pkg, null, 2))"',
      },
      {
        id: '9-3',
        description: "Créer un module utilitaire d'aide",
        command: "printf 'export const capitaliser = (str) => str.charAt(0).toUpperCase() + str.slice(1);\\nexport const formaterDate = (date) => new Intl.DateTimeFormat(\"fr-FR\").format(date);\\n' > projet-modules/src/utils/helpers.js",
      },
      {
        id: '9-4',
        description: "Créer le fichier principal qui importe les modules",
        command: "printf 'import { capitaliser, formaterDate } from \"./utils/helpers.js\";\\nconsole.log(capitaliser(\"bonjour\"));\\nconsole.log(formaterDate(new Date()));\\n' > projet-modules/src/index.js",
      },
      {
        id: '9-5',
        description: "Exécuter le point d'entrée du projet",
        command: 'node projet-modules/src/index.js',
      },
    ],
    hints: [
      'Le champ "type": "module" dans package.json active les imports ESM natifs.',
      "Les extensions .js sont obligatoires dans les imports Node.js en mode ESM.",
      "export permet de rendre une fonction ou variable accessible depuis d'autres fichiers.",
      "import { ... } from permet d'importer des exports nommés.",
    ],
  },
  {
    id: 10,
    slug: 'fetch-api-curl',
    title: "Interroger une API publique avec curl",
    description:
      "Utilisez curl pour envoyer des requêtes HTTP vers une API REST publique. Vous apprendrez à manipuler les méthodes GET et POST, les en-têtes et le format JSON depuis le terminal.",
    difficulty: 'intermediaire',
    chapterSlug: 'javascript-async',
    points: 20,
    objectives: [
      {
        id: '10-1',
        description: "Envoyer une requête GET vers l'API JSONPlaceholder",
        command: 'curl -s https://jsonplaceholder.typicode.com/posts/1',
      },
      {
        id: '10-2',
        description: "Récupérer uniquement les en-têtes de la réponse",
        command: 'curl -s -I https://jsonplaceholder.typicode.com/posts/1',
      },
      {
        id: '10-3',
        description: "Envoyer une requête POST avec un corps JSON",
        command: 'curl -s -X POST https://jsonplaceholder.typicode.com/posts -H "Content-Type: application/json" -d \'{"title": "Mon article", "body": "Contenu de test", "userId": 1}\'',
      },
      {
        id: '10-4',
        description: "Formater la réponse JSON avec jq ou python",
        command: 'curl -s https://jsonplaceholder.typicode.com/posts/1 | python3 -m json.tool',
      },
    ],
    hints: [
      "L'option -s de curl active le mode silencieux (pas de barre de progression).",
      "-X POST spécifie la méthode HTTP à utiliser.",
      "-H ajoute un en-tête personnalisé à la requête.",
      "python3 -m json.tool formate le JSON en sortie lisible si jq n'est pas installé.",
    ],
  },

  // ============================================================
  // PROGRAMME 3 - Frontend Frameworks (5 labs)
  // ============================================================
  {
    id: 11,
    slug: 'bootstrap-npm',
    title: 'Installer et configurer Bootstrap via npm',
    description:
      "Intégrez Bootstrap dans un projet web en utilisant npm plutôt qu'un CDN. Vous apprendrez à installer le framework CSS, à importer uniquement les composants nécessaires et à personnaliser les variables Sass.",
    difficulty: 'intermediaire',
    chapterSlug: 'frontend-bootstrap',
    points: 20,
    objectives: [
      {
        id: '11-1',
        description: 'Créer et initialiser un nouveau projet',
        command: 'mkdir projet-bootstrap && cd projet-bootstrap && npm init -y',
      },
      {
        id: '11-2',
        description: 'Installer Bootstrap et ses dépendances',
        command: 'cd projet-bootstrap && npm install bootstrap @popperjs/core',
      },
      {
        id: '11-3',
        description: 'Installer Sass pour la personnalisation',
        command: 'cd projet-bootstrap && npm install --save-dev sass',
      },
      {
        id: '11-4',
        description: 'Vérifier les versions installées',
        command: 'cd projet-bootstrap && npm list bootstrap @popperjs/core sass --depth=0',
      },
      {
        id: '11-5',
        description: 'Créer un fichier Sass personnalisé qui importe Bootstrap',
        command: "printf '// Surcharge des variables Bootstrap\\n\\$primary: #0d6efd;\\n\\$font-family-base: \"Inter\", sans-serif;\\n\\n// Import Bootstrap\\n@import \"../node_modules/bootstrap/scss/bootstrap\";\\n' > projet-bootstrap/src/custom.scss",
      },
    ],
    hints: [
      "Bootstrap nécessite @popperjs/core pour les composants avec positionnement (dropdowns, tooltips).",
      "Sass permet de personnaliser Bootstrap en surchargeant les variables AVANT l'import.",
      "En production, importez uniquement les modules Bootstrap dont vous avez besoin.",
      "Le fichier custom.scss doit être compilé avec sass : npx sass src/custom.scss dist/style.css",
    ],
  },
  {
    id: 12,
    slug: 'react-create-project',
    title: 'Initialiser un projet React',
    description:
      "Créez un projet React complet avec la commande create-react-app. Vous explorerez l'arborescence générée, lancerez le serveur de développement et comprendrez la structure d'un projet React.",
    difficulty: 'intermediaire',
    chapterSlug: 'frontend-react-bases',
    points: 20,
    objectives: [
      {
        id: '12-1',
        description: 'Créer un nouveau projet React',
        command: 'npx create-react-app mon-app-react',
      },
      {
        id: '12-2',
        description: "Explorer l'arborescence du projet",
        command: 'ls -la mon-app-react/src/',
      },
      {
        id: '12-3',
        description: 'Vérifier le contenu du package.json',
        command: 'cat mon-app-react/package.json | python3 -m json.tool',
      },
      {
        id: '12-4',
        description: 'Lancer le serveur de développement',
        command: 'cd mon-app-react && npm start &',
      },
      {
        id: '12-5',
        description: 'Vérifier que le serveur répond',
        command: 'curl -s -o /dev/null -w "%{http_code}" http://localhost:3000',
      },
    ],
    hints: [
      'npx exécute un paquet npm sans installation globale.',
      "Le serveur de développement React inclut le rechargement à chaud (hot reload).",
      "Le code source de l'application se trouve dans le dossier src/.",
      'Le fichier public/index.html est le point d\'entrée HTML contenant le <div id="root">.',
    ],
  },
  {
    id: 13,
    slug: 'react-router-setup',
    title: 'Installer et configurer React Router',
    description:
      "Ajoutez la navigation côté client à votre application React avec React Router. Vous installerez le paquet, vérifierez sa compatibilité et créerez les fichiers de base pour le routing.",
    difficulty: 'avance',
    chapterSlug: 'frontend-react-avance',
    points: 30,
    objectives: [
      {
        id: '13-1',
        description: 'Installer React Router DOM',
        command: 'cd mon-app-react && npm install react-router-dom',
      },
      {
        id: '13-2',
        description: 'Vérifier la version installée',
        command: 'cd mon-app-react && npm list react-router-dom',
      },
      {
        id: '13-3',
        description: 'Créer le dossier pour les pages',
        command: 'mkdir -p mon-app-react/src/pages',
      },
      {
        id: '13-4',
        description: 'Créer les composants de pages',
        command: "printf 'import React from \"react\";\\nconst Accueil = () => <div><h1>Accueil</h1></div>;\\nexport default Accueil;\\n' > mon-app-react/src/pages/Accueil.jsx && printf 'import React from \"react\";\\nconst Contact = () => <div><h1>Contact</h1></div>;\\nexport default Contact;\\n' > mon-app-react/src/pages/Contact.jsx",
      },
      {
        id: '13-5',
        description: 'Vérifier que les fichiers de pages sont créés',
        command: 'ls -la mon-app-react/src/pages/',
      },
    ],
    hints: [
      'React Router v6+ utilise <BrowserRouter>, <Routes> et <Route> au lieu de Switch.',
      "Le composant <Link> remplace les balises <a> pour la navigation sans rechargement de page.",
      "Chaque page est un composant React classique exporté par défaut.",
      'Vous pouvez utiliser useNavigate() pour la navigation programmatique.',
    ],
  },
  {
    id: 14,
    slug: 'react-build-production',
    title: 'Compiler un projet React pour la production',
    description:
      "Préparez votre application React pour le déploiement en production. Vous allez builder le projet, analyser la taille des fichiers générés et vérifier le contenu du dossier de build.",
    difficulty: 'avance',
    chapterSlug: 'frontend-react-avance',
    points: 30,
    objectives: [
      {
        id: '14-1',
        description: 'Lancer le build de production',
        command: 'cd mon-app-react && npm run build',
      },
      {
        id: '14-2',
        description: "Lister les fichiers générés dans le dossier build",
        command: 'ls -la mon-app-react/build/static/js/',
      },
      {
        id: '14-3',
        description: 'Analyser la taille totale du build',
        command: 'du -sh mon-app-react/build/',
      },
      {
        id: '14-4',
        description: 'Servir le build localement pour vérification',
        command: 'npx serve -s mon-app-react/build -p 5000 &',
      },
      {
        id: '14-5',
        description: 'Tester que le build de production fonctionne',
        command: 'curl -s -o /dev/null -w "%{http_code}" http://localhost:5000',
      },
    ],
    hints: [
      'npm run build crée une version optimisée dans le dossier build/.',
      'Les fichiers JavaScript sont minifiés et contiennent un hash dans le nom pour le cache-busting.',
      "L'option -s de serve active le mode Single Page Application (redirige toutes les routes vers index.html).",
      'du -sh affiche la taille totale en format lisible.',
    ],
  },
  {
    id: 15,
    slug: 'devtools-cli-debug',
    title: 'Déboguer avec les outils CLI du navigateur',
    description:
      "Utilisez les outils en ligne de commande pour inspecter les performances, détecter les problèmes et auditer votre application React. Vous apprendrez à utiliser Lighthouse en mode CLI et à analyser les bundles.",
    difficulty: 'avance',
    chapterSlug: 'frontend-optimisation',
    points: 30,
    objectives: [
      {
        id: '15-1',
        description: 'Installer Lighthouse en mode CLI',
        command: 'npm install -g lighthouse',
      },
      {
        id: '15-2',
        description: 'Lancer un audit Lighthouse sur le build de production',
        command: 'lighthouse http://localhost:5000 --output=json --output-path=./audit.json --chrome-flags="--headless --no-sandbox"',
      },
      {
        id: '15-3',
        description: 'Installer source-map-explorer pour analyser le bundle',
        command: 'cd mon-app-react && npm install --save-dev source-map-explorer',
      },
      {
        id: '15-4',
        description: 'Analyser la taille des dépendances dans le bundle',
        command: 'cd mon-app-react && npx source-map-explorer build/static/js/main.*.js --json > bundle-report.json',
      },
    ],
    hints: [
      "Lighthouse évalue les performances, l'accessibilité, les bonnes pratiques et le SEO.",
      "--chrome-flags=\"--headless\" permet de lancer l'audit sans ouvrir de fenêtre.",
      "source-map-explorer utilise les source maps pour détailler le poids de chaque dépendance.",
      "Un score Lighthouse supérieur à 90 est considéré comme bon.",
    ],
  },

  // ============================================================
  // PROGRAMME 4 - PHP & Bases de données (5 labs)
  // ============================================================
  {
    id: 16,
    slug: 'php-serveur-builtin',
    title: 'Démarrer un serveur PHP intégré',
    description:
      "Utilisez le serveur web intégré de PHP pour développer sans Apache ni Nginx. C'est l'outil idéal pour le développement local rapide et les tests.",
    difficulty: 'debutant',
    chapterSlug: 'php-bases',
    points: 10,
    objectives: [
      {
        id: '16-1',
        description: 'Vérifier la version de PHP installée',
        command: 'php --version',
      },
      {
        id: '16-2',
        description: 'Créer un dossier et un fichier PHP de test',
        command: "mkdir -p projet-php/public && echo '<?php phpinfo();' > projet-php/public/index.php",
      },
      {
        id: '16-3',
        description: 'Lancer le serveur PHP intégré',
        command: 'php -S localhost:8000 -t projet-php/public &',
      },
      {
        id: '16-4',
        description: 'Tester la réponse du serveur',
        command: 'curl -s http://localhost:8000 | head -5',
      },
      {
        id: '16-5',
        description: 'Lister les modules PHP installés',
        command: 'php -m',
      },
    ],
    hints: [
      "L'option -S de php lance le serveur intégré (S majuscule).",
      "-t définit le dossier racine du serveur (document root).",
      "phpinfo() affiche toute la configuration PHP active.",
      'Ce serveur ne doit JAMAIS être utilisé en production.',
    ],
  },
  {
    id: 17,
    slug: 'mysql-creation-bdd',
    title: 'Créer une base de données MySQL et ses tables',
    description:
      "Connectez-vous à MySQL depuis le terminal, créez une base de données et définissez vos premières tables. Vous apprendrez les commandes SQL fondamentales pour la gestion de base de données.",
    difficulty: 'intermediaire',
    chapterSlug: 'php-mysql',
    points: 20,
    objectives: [
      {
        id: '17-1',
        description: 'Se connecter à MySQL',
        command: 'mysql -u root -p',
      },
      {
        id: '17-2',
        description: 'Créer la base de données',
        command: 'mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS blog_dev CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"',
      },
      {
        id: '17-3',
        description: 'Créer la table des articles',
        command: 'mysql -u root -p blog_dev -e "CREATE TABLE IF NOT EXISTS articles (id INT AUTO_INCREMENT PRIMARY KEY, titre VARCHAR(255) NOT NULL, contenu TEXT, auteur VARCHAR(100), date_creation DATETIME DEFAULT CURRENT_TIMESTAMP);"',
      },
      {
        id: '17-4',
        description: 'Vérifier la structure de la table',
        command: 'mysql -u root -p blog_dev -e "DESCRIBE articles;"',
      },
    ],
    hints: [
      "utf8mb4 est l'encodage recommandé pour supporter tous les caractères Unicode.",
      "L'option -e permet d'exécuter une requête SQL sans entrer dans le client interactif.",
      "AUTO_INCREMENT génère automatiquement un identifiant unique pour chaque nouvelle ligne.",
      'DATETIME DEFAULT CURRENT_TIMESTAMP insère automatiquement la date de création.',
    ],
  },
  {
    id: 18,
    slug: 'sql-requetes-crud',
    title: 'Exécuter des requêtes SQL (CRUD)',
    description:
      "Pratiquez les quatre opérations fondamentales SQL : Create, Read, Update, Delete. Vous insérerez des données, les consulterez avec des filtres et les modifierez depuis le terminal.",
    difficulty: 'intermediaire',
    chapterSlug: 'php-mysql',
    points: 20,
    objectives: [
      {
        id: '18-1',
        description: 'Insérer des articles dans la table',
        command: "mysql -u root -p blog_dev -e \"INSERT INTO articles (titre, contenu, auteur) VALUES ('Introduction au PHP', 'PHP est un langage serveur...', 'Alice'), ('Les bases de MySQL', 'MySQL est un SGBD relationnel...', 'Bob'), ('CSS Grid Layout', 'Le CSS Grid permet...', 'Alice');\"",
      },
      {
        id: '18-2',
        description: 'Sélectionner tous les articles',
        command: 'mysql -u root -p blog_dev -e "SELECT * FROM articles;"',
      },
      {
        id: '18-3',
        description: "Filtrer les articles d'un auteur spécifique",
        command: "mysql -u root -p blog_dev -e \"SELECT titre, date_creation FROM articles WHERE auteur = 'Alice' ORDER BY date_creation DESC;\"",
      },
      {
        id: '18-4',
        description: "Mettre à jour le titre d'un article",
        command: "mysql -u root -p blog_dev -e \"UPDATE articles SET titre = 'Introduction complète au PHP 8' WHERE id = 1;\"",
      },
      {
        id: '18-5',
        description: 'Supprimer un article par son identifiant',
        command: 'mysql -u root -p blog_dev -e "DELETE FROM articles WHERE id = 3;"',
      },
    ],
    hints: [
      'INSERT INTO permet d\'insérer plusieurs lignes en une seule requête avec des tuples séparés par des virgules.',
      "WHERE est indispensable pour UPDATE et DELETE, sinon TOUTES les lignes sont affectées.",
      'ORDER BY ... DESC trie les résultats par ordre décroissant.',
      "Toujours faire un SELECT avant un DELETE pour vérifier quelles lignes seront supprimées.",
    ],
  },
  {
    id: 19,
    slug: 'composer-setup',
    title: 'Configurer un projet PHP avec Composer',
    description:
      "Initialisez un projet PHP professionnel avec Composer, le gestionnaire de dépendances standard de l'écosystème PHP. Vous configurerez l'autoloading PSR-4 et installerez vos premières dépendances.",
    difficulty: 'avance',
    chapterSlug: 'php-poo',
    points: 30,
    objectives: [
      {
        id: '19-1',
        description: 'Vérifier la version de Composer installée',
        command: 'composer --version',
      },
      {
        id: '19-2',
        description: 'Initialiser un nouveau projet Composer',
        command: 'mkdir projet-php-pro && cd projet-php-pro && composer init --name="morvin/blog-api" --description="API pour un blog PHP" --type=project --no-interaction',
      },
      {
        id: '19-3',
        description: "Configurer l'autoloading PSR-4",
        command: 'cd projet-php-pro && composer require --dev phpunit/phpunit && composer dump-autoload',
      },
      {
        id: '19-4',
        description: 'Créer la structure de dossiers du projet',
        command: 'mkdir -p projet-php-pro/src/Controller projet-php-pro/src/Model projet-php-pro/src/Repository projet-php-pro/tests',
      },
      {
        id: '19-5',
        description: 'Vérifier la configuration du projet',
        command: 'cd projet-php-pro && composer validate',
      },
    ],
    hints: [
      "Composer gère les dépendances PHP comme npm gère celles de JavaScript.",
      "PSR-4 est le standard d'autoloading : le namespace correspond à l'arborescence des dossiers.",
      'composer dump-autoload régénère les fichiers d\'autoloading après modification du composer.json.',
      'composer validate vérifie que le composer.json est syntaxiquement correct.',
    ],
  },
  {
    id: 20,
    slug: 'pdo-connexion',
    title: 'Configurer une connexion PDO',
    description:
      'Créez un script PHP qui se connecte à MySQL via PDO (PHP Data Objects). PDO est la méthode recommandée pour interagir avec les bases de données en PHP, offrant sécurité et portabilité.',
    difficulty: 'avance',
    chapterSlug: 'php-mysql',
    points: 30,
    objectives: [
      {
        id: '20-1',
        description: 'Vérifier que le module PDO est installé',
        command: 'php -m | grep -i pdo',
      },
      {
        id: '20-2',
        description: 'Créer le fichier de configuration de la base de données',
        command: "printf '<?php\\nreturn [\\n    \"host\" => \"localhost\",\\n    \"dbname\" => \"blog_dev\",\\n    \"user\" => \"root\",\\n    \"password\" => \"\",\\n    \"charset\" => \"utf8mb4\"\\n];\\n' > projet-php-pro/src/config/database.php",
      },
      {
        id: '20-3',
        description: 'Créer la classe de connexion PDO',
        command: "mkdir -p projet-php-pro/src/config && printf '<?php\\nnamespace App\\\\Config;\\n\\nclass Database {\\n    private static ?\\\\PDO \\$instance = null;\\n\\n    public static function getConnection(): \\\\PDO {\\n        if (self::\\$instance === null) {\\n            \\$config = require __DIR__ . \"/database.php\";\\n            \\$dsn = \"mysql:host={\\$config[\\\"host\\\"]};dbname={\\$config[\\\"dbname\\\"]};charset={\\$config[\\\"charset\\\"]}\";\\n            self::\\$instance = new \\\\PDO(\\$dsn, \\$config[\"user\"], \\$config[\"password\"], [\\n                \\\\PDO::ATTR_ERRMODE => \\\\PDO::ERRMODE_EXCEPTION,\\n                \\\\PDO::ATTR_DEFAULT_FETCH_MODE => \\\\PDO::FETCH_ASSOC\\n            ]);\\n        }\\n        return self::\\$instance;\\n    }\\n}\\n' > projet-php-pro/src/Config/Database.php",
      },
      {
        id: '20-4',
        description: 'Tester la connexion avec un script',
        command: "printf '<?php\\nrequire_once __DIR__ . \"/vendor/autoload.php\";\\nuse App\\\\Config\\\\Database;\\ntry {\\n    \\$pdo = Database::getConnection();\\n    echo \"Connexion réussie !\\\\n\";\\n} catch (\\\\PDOException \\$e) {\\n    echo \"Erreur : \" . \\$e->getMessage() . \"\\\\n\";\\n}\\n' > projet-php-pro/test-connexion.php && cd projet-php-pro && php test-connexion.php",
      },
    ],
    hints: [
      "PDO::ERRMODE_EXCEPTION lève des exceptions en cas d'erreur SQL, plutôt que de retourner silencieusement false.",
      "PDO::FETCH_ASSOC retourne les résultats sous forme de tableau associatif.",
      "Le pattern Singleton (instance unique) évite d'ouvrir plusieurs connexions inutiles.",
      "Ne stockez jamais les identifiants de base de données directement dans le code en production, utilisez des variables d'environnement.",
    ],
  },

  // ============================================================
  // PROGRAMME 5 - Symfony (5 labs)
  // ============================================================
  {
    id: 21,
    slug: 'symfony-creation-projet',
    title: 'Créer un projet Symfony',
    description:
      "Initialisez un projet Symfony complet avec Composer. Vous explorerez l'arborescence générée, comprendrez le rôle de chaque dossier et lancerez le serveur de développement Symfony.",
    difficulty: 'intermediaire',
    chapterSlug: 'symfony-introduction',
    points: 20,
    objectives: [
      {
        id: '21-1',
        description: "Vérifier les prérequis Symfony",
        command: 'php -v && composer --version',
      },
      {
        id: '21-2',
        description: "Créer un nouveau projet Symfony (version webapp)",
        command: 'composer create-project symfony/skeleton mon-projet-symfony',
      },
      {
        id: '21-3',
        description: "Installer le pack webapp pour une application complète",
        command: 'cd mon-projet-symfony && composer require webapp',
      },
      {
        id: '21-4',
        description: "Explorer l'arborescence du projet",
        command: 'ls -la mon-projet-symfony/src/',
      },
      {
        id: '21-5',
        description: "Lancer le serveur de développement Symfony",
        command: 'cd mon-projet-symfony && symfony server:start -d',
      },
    ],
    hints: [
      "symfony/skeleton crée un projet minimal, le pack webapp ajoute Twig, ORM, Mailer, etc.",
      "Le dossier src/ contient le code métier de l'application.",
      "L'option -d du serveur Symfony le lance en mode daemon (arrière-plan).",
      "Utilisez symfony server:stop pour arrêter le serveur.",
    ],
  },
  {
    id: 22,
    slug: 'symfony-entity-maker',
    title: "Générer une entité avec le MakerBundle",
    description:
      "Utilisez la commande make:entity pour générer une entité Doctrine avec ses propriétés, types et relations. Le MakerBundle accélère le développement en générant du code boilerplate.",
    difficulty: 'avance',
    chapterSlug: 'symfony-doctrine',
    points: 30,
    objectives: [
      {
        id: '22-1',
        description: "Vérifier que le MakerBundle est installé",
        command: 'cd mon-projet-symfony && composer show symfony/maker-bundle',
      },
      {
        id: '22-2',
        description: "Lister les commandes make disponibles",
        command: 'cd mon-projet-symfony && php bin/console list make',
      },
      {
        id: '22-3',
        description: "Générer l'entité Article",
        command: 'cd mon-projet-symfony && php bin/console make:entity Article --no-interaction',
      },
      {
        id: '22-4',
        description: "Vérifier que les fichiers ont été créés",
        command: 'ls -la mon-projet-symfony/src/Entity/Article.php mon-projet-symfony/src/Repository/ArticleRepository.php',
      },
      {
        id: '22-5',
        description: "Valider le mapping Doctrine",
        command: 'cd mon-projet-symfony && php bin/console doctrine:schema:validate',
      },
    ],
    hints: [
      "make:entity génère à la fois l'entité et son Repository.",
      "Chaque propriété ajoutée génère automatiquement les getter et setter.",
      "--no-interaction crée une entité vide que vous pouvez modifier manuellement.",
      "doctrine:schema:validate vérifie la cohérence entre les entités et le schéma de la base de données.",
    ],
  },
  {
    id: 23,
    slug: 'symfony-migration',
    title: 'Exécuter une migration de base de données',
    description:
      "Créez et exécutez une migration Doctrine pour synchroniser le schéma de la base de données avec vos entités. Les migrations permettent de versionner les changements de structure de la BDD.",
    difficulty: 'avance',
    chapterSlug: 'symfony-doctrine',
    points: 30,
    objectives: [
      {
        id: '23-1',
        description: "Configurer la connexion à la base de données dans le .env",
        command: "cd mon-projet-symfony && sed -i '' 's|DATABASE_URL=.*|DATABASE_URL=\"mysql://root:@127.0.0.1:3306/symfony_blog?serverVersion=8.0\"|' .env",
      },
      {
        id: '23-2',
        description: "Créer la base de données",
        command: 'cd mon-projet-symfony && php bin/console doctrine:database:create --if-not-exists',
      },
      {
        id: '23-3',
        description: "Générer la migration à partir des différences de schéma",
        command: 'cd mon-projet-symfony && php bin/console make:migration',
      },
      {
        id: '23-4',
        description: "Lister les migrations en attente",
        command: 'cd mon-projet-symfony && php bin/console doctrine:migrations:status',
      },
      {
        id: '23-5',
        description: "Exécuter les migrations",
        command: 'cd mon-projet-symfony && php bin/console doctrine:migrations:migrate --no-interaction',
      },
    ],
    hints: [
      "Les fichiers de migration sont stockés dans le dossier migrations/.",
      "Chaque migration contient une méthode up() (appliquer) et down() (annuler).",
      "--no-interaction évite la demande de confirmation en environnement de développement.",
      "Toujours vérifier le contenu de la migration générée avant de l'exécuter.",
    ],
  },
  {
    id: 24,
    slug: 'symfony-controller',
    title: 'Créer un contrôleur Symfony',
    description:
      "Générez un contrôleur avec le MakerBundle et configurez les routes. Vous apprendrez à créer des endpoints qui retournent des réponses HTML et JSON.",
    difficulty: 'avance',
    chapterSlug: 'symfony-controllers',
    points: 30,
    objectives: [
      {
        id: '24-1',
        description: "Générer un nouveau contrôleur",
        command: 'cd mon-projet-symfony && php bin/console make:controller ArticleController',
      },
      {
        id: '24-2',
        description: "Vérifier le fichier contrôleur généré",
        command: 'cat mon-projet-symfony/src/Controller/ArticleController.php',
      },
      {
        id: '24-3',
        description: "Lister toutes les routes définies",
        command: 'cd mon-projet-symfony && php bin/console debug:router',
      },
      {
        id: '24-4',
        description: "Vérifier les détails d'une route spécifique",
        command: 'cd mon-projet-symfony && php bin/console debug:router app_article_index 2>/dev/null || php bin/console debug:router --show-controllers',
      },
    ],
    hints: [
      "make:controller crée le contrôleur et le template Twig associé.",
      "Les routes sont définies par des attributs PHP 8 (#[Route(...)]) directement au-dessus des méthodes.",
      "debug:router liste toutes les routes enregistrées dans l'application.",
      "Un contrôleur Symfony doit rester mince : la logique métier va dans les services.",
    ],
  },
  {
    id: 25,
    slug: 'symfony-security',
    title: 'Installer et configurer le Security Bundle',
    description:
      "Mettez en place l'authentification dans votre projet Symfony. Vous installerez le bundle Security, créerez une entité User et configurerez un système de connexion complet.",
    difficulty: 'expert',
    chapterSlug: 'symfony-securite',
    points: 40,
    objectives: [
      {
        id: '25-1',
        description: "Installer le composant Security",
        command: 'cd mon-projet-symfony && composer require symfony/security-bundle',
      },
      {
        id: '25-2',
        description: "Générer l'entité User avec le MakerBundle",
        command: 'cd mon-projet-symfony && php bin/console make:user User --is-entity --identity-property-name=email --with-password --no-interaction',
      },
      {
        id: '25-3',
        description: "Créer le formulaire de connexion",
        command: 'cd mon-projet-symfony && php bin/console make:security:form-login --no-interaction',
      },
      {
        id: '25-4',
        description: "Générer et appliquer la migration pour la table User",
        command: 'cd mon-projet-symfony && php bin/console make:migration && php bin/console doctrine:migrations:migrate --no-interaction',
      },
      {
        id: '25-5',
        description: "Vérifier la configuration de sécurité",
        command: 'cat mon-projet-symfony/config/packages/security.yaml',
      },
    ],
    hints: [
      "make:user crée une entité User implémentant UserInterface avec le hachage du mot de passe.",
      "Symfony utilise bcrypt ou sodium pour hacher les mots de passe automatiquement.",
      "Le fichier security.yaml définit les firewalls, providers et access_control.",
      "N'oubliez pas de créer et exécuter la migration pour ajouter la table User en base de données.",
    ],
  },

  // ============================================================
  // PROGRAMME 6 - DevOps & Déploiement (5 labs)
  // ============================================================
  {
    id: 26,
    slug: 'git-init-commit',
    title: 'Initialiser un dépôt Git et premier commit',
    description:
      "Prenez en main Git, le système de versioning incontournable. Vous allez initialiser un dépôt, configurer votre identité, ajouter des fichiers et créer votre premier commit.",
    difficulty: 'debutant',
    chapterSlug: 'devops-git',
    points: 10,
    objectives: [
      {
        id: '26-1',
        description: "Initialiser un nouveau dépôt Git",
        command: 'cd mon-projet-symfony && git init',
      },
      {
        id: '26-2',
        description: "Créer un fichier .gitignore adapté à Symfony",
        command: "printf '/vendor/\\n/var/\\n/.env.local\\n/public/bundles/\\n/.idea/\\n/node_modules/\\n' > mon-projet-symfony/.gitignore",
      },
      {
        id: '26-3',
        description: "Ajouter tous les fichiers au staging",
        command: 'cd mon-projet-symfony && git add .',
      },
      {
        id: '26-4',
        description: "Créer le premier commit",
        command: 'cd mon-projet-symfony && git commit -m "feat: initialisation du projet Symfony"',
      },
      {
        id: '26-5',
        description: "Vérifier l'historique des commits",
        command: 'cd mon-projet-symfony && git log --oneline',
      },
    ],
    hints: [
      "git init crée un dossier .git qui contient tout l'historique du projet.",
      "Le .gitignore empêche le suivi de fichiers inutiles (vendor, .env.local, var).",
      "La convention Conventional Commits utilise des préfixes comme feat:, fix:, chore:.",
      "git log --oneline affiche un résumé compact de l'historique.",
    ],
  },
  {
    id: 27,
    slug: 'docker-build-image',
    title: 'Construire une image Docker',
    description:
      "Créez un Dockerfile pour containeriser une application PHP/Symfony et construisez l'image. Docker permet de garantir un environnement identique en développement et en production.",
    difficulty: 'avance',
    chapterSlug: 'devops-docker',
    points: 30,
    objectives: [
      {
        id: '27-1',
        description: "Vérifier la version de Docker installée",
        command: 'docker --version',
      },
      {
        id: '27-2',
        description: "Créer le Dockerfile pour le projet Symfony",
        command: "printf 'FROM php:8.3-fpm\\n\\nRUN apt-get update && apt-get install -y \\\\\\n    git unzip libpq-dev libicu-dev \\\\\\n    && docker-php-ext-install pdo pdo_mysql intl opcache\\n\\nCOPY --from=composer:latest /usr/bin/composer /usr/bin/composer\\n\\nWORKDIR /var/www/html\\n\\nCOPY . .\\n\\nRUN composer install --no-dev --optimize-autoloader\\n\\nEXPOSE 9000\\nCMD [\"php-fpm\"]\\n' > mon-projet-symfony/Dockerfile",
      },
      {
        id: '27-3',
        description: "Créer un fichier .dockerignore",
        command: "printf 'vendor/\\nvar/\\n.git/\\n.env.local\\nnode_modules/\\n.idea/\\n' > mon-projet-symfony/.dockerignore",
      },
      {
        id: '27-4',
        description: "Construire l'image Docker",
        command: 'cd mon-projet-symfony && docker build -t symfony-blog:latest .',
      },
      {
        id: '27-5',
        description: "Vérifier que l'image a été créée",
        command: 'docker images | grep symfony-blog',
      },
    ],
    hints: [
      "Le Dockerfile décrit les étapes pour construire l'image de manière reproductible.",
      ".dockerignore fonctionne comme .gitignore : il exclut des fichiers du contexte de build.",
      "Le multi-stage build avec COPY --from=composer évite d'installer Composer dans l'image finale.",
      "--no-dev dans composer install exclut les dépendances de développement en production.",
    ],
  },
  {
    id: 28,
    slug: 'docker-compose',
    title: 'Orchestrer les services avec Docker Compose',
    description:
      "Écrivez un fichier docker-compose.yml pour orchestrer plusieurs services (PHP, MySQL, Nginx). Docker Compose simplifie la gestion d'applications multi-conteneurs.",
    difficulty: 'expert',
    chapterSlug: 'devops-docker',
    points: 40,
    objectives: [
      {
        id: '28-1',
        description: "Vérifier la version de Docker Compose",
        command: 'docker compose version',
      },
      {
        id: '28-2',
        description: "Créer le fichier docker-compose.yml",
        command: "printf 'services:\\n  php:\\n    build: .\\n    volumes:\\n      - .:/var/www/html\\n    depends_on:\\n      - database\\n    networks:\\n      - symfony\\n\\n  nginx:\\n    image: nginx:alpine\\n    ports:\\n      - \"8080:80\"\\n    volumes:\\n      - .:/var/www/html\\n      - ./docker/nginx/default.conf:/etc/nginx/conf.d/default.conf\\n    depends_on:\\n      - php\\n    networks:\\n      - symfony\\n\\n  database:\\n    image: mysql:8.0\\n    environment:\\n      MYSQL_ROOT_PASSWORD: root\\n      MYSQL_DATABASE: symfony_blog\\n      MYSQL_USER: symfony\\n      MYSQL_PASSWORD: symfony_pass\\n    volumes:\\n      - db_data:/var/lib/mysql\\n    ports:\\n      - \"3307:3306\"\\n    networks:\\n      - symfony\\n\\nvolumes:\\n  db_data:\\n\\nnetworks:\\n  symfony:\\n' > mon-projet-symfony/docker-compose.yml",
      },
      {
        id: '28-3',
        description: "Créer la configuration Nginx",
        command: "mkdir -p mon-projet-symfony/docker/nginx && printf 'server {\\n    listen 80;\\n    server_name localhost;\\n    root /var/www/html/public;\\n\\n    location / {\\n        try_files \\$uri /index.php\\$is_args\\$args;\\n    }\\n\\n    location ~ ^/index\\.php(/|\\$) {\\n        fastcgi_pass php:9000;\\n        fastcgi_split_path_info ^(.+\\.php)(/.*)\\$;\\n        include fastcgi_params;\\n        fastcgi_param SCRIPT_FILENAME \\$realpath_root\\$fastcgi_script_name;\\n        fastcgi_param DOCUMENT_ROOT \\$realpath_root;\\n    }\\n}\\n' > mon-projet-symfony/docker/nginx/default.conf",
      },
      {
        id: '28-4',
        description: "Valider la syntaxe du docker-compose.yml",
        command: 'cd mon-projet-symfony && docker compose config --quiet && echo "Configuration valide"',
      },
      {
        id: '28-5',
        description: "Lancer tous les services",
        command: 'cd mon-projet-symfony && docker compose up -d',
      },
    ],
    hints: [
      "depends_on définit l'ordre de démarrage des services mais n'attend pas qu'ils soient prêts.",
      "Les volumes nommés (db_data) persistent les données même après suppression des conteneurs.",
      "Le port 3307 en local évite les conflits si MySQL tourne déjà sur le port 3306.",
      "docker compose config valide la syntaxe YAML et affiche la configuration finale.",
    ],
  },
  {
    id: 29,
    slug: 'phpunit-tests',
    title: 'Exécuter des tests avec PHPUnit',
    description:
      'Configurez et lancez des tests unitaires et fonctionnels avec PHPUnit dans Symfony. Les tests automatisés garantissent la fiabilité du code et facilitent les refactorisations.',
    difficulty: 'avance',
    chapterSlug: 'devops-tests',
    points: 30,
    objectives: [
      {
        id: '29-1',
        description: "Installer PHPUnit via le pack de test Symfony",
        command: 'cd mon-projet-symfony && composer require --dev symfony/test-pack',
      },
      {
        id: '29-2',
        description: "Générer un test unitaire",
        command: 'cd mon-projet-symfony && php bin/console make:test TestCase ArticleTest',
      },
      {
        id: '29-3',
        description: "Lancer tous les tests",
        command: 'cd mon-projet-symfony && php bin/phpunit',
      },
      {
        id: '29-4',
        description: "Lancer les tests avec le rapport de couverture en texte",
        command: 'cd mon-projet-symfony && php bin/phpunit --coverage-text 2>/dev/null || php bin/phpunit --testdox',
      },
      {
        id: '29-5',
        description: "Lancer un fichier de test spécifique",
        command: 'cd mon-projet-symfony && php bin/phpunit tests/ArticleTest.php',
      },
    ],
    hints: [
      'symfony/test-pack installe PHPUnit et les outils de test spécifiques à Symfony.',
      "make:test génère un squelette de test avec les assertions de base.",
      "--testdox affiche les résultats sous forme de documentation lisible.",
      "La couverture de code nécessite l'extension Xdebug ou PCOV.",
    ],
  },
  {
    id: 30,
    slug: 'nginx-symfony-config',
    title: 'Configurer Nginx pour un projet Symfony',
    description:
      "Écrivez et testez une configuration Nginx optimisée pour Symfony. Vous apprendrez à configurer le virtual host, le routage vers index.php et les réglages de sécurité de base.",
    difficulty: 'expert',
    chapterSlug: 'devops-deploiement',
    points: 40,
    objectives: [
      {
        id: '30-1',
        description: "Vérifier la version de Nginx installée",
        command: 'nginx -v',
      },
      {
        id: '30-2',
        description: "Créer le fichier de configuration du virtual host",
        command: "printf 'server {\\n    listen 80;\\n    server_name monsite.local;\\n    root /var/www/mon-projet-symfony/public;\\n\\n    location / {\\n        try_files \\$uri /index.php\\$is_args\\$args;\\n    }\\n\\n    location ~ ^/index\\.php(/|\\$) {\\n        fastcgi_pass unix:/run/php/php8.3-fpm.sock;\\n        fastcgi_split_path_info ^(.+\\.php)(/.*)\\$;\\n        include fastcgi_params;\\n        fastcgi_param SCRIPT_FILENAME \\$realpath_root\\$fastcgi_script_name;\\n        fastcgi_param DOCUMENT_ROOT \\$realpath_root;\\n        internal;\\n    }\\n\\n    location ~ \\.php\\$ {\\n        return 404;\\n    }\\n\\n    error_log /var/log/nginx/symfony_error.log;\\n    access_log /var/log/nginx/symfony_access.log;\\n}\\n' > /tmp/symfony-nginx.conf",
      },
      {
        id: '30-3',
        description: "Tester la syntaxe de la configuration Nginx",
        command: 'nginx -t -c /tmp/symfony-nginx.conf 2>&1 || echo "Utilisez : sudo nginx -t pour tester la config globale"',
      },
      {
        id: '30-4',
        description: "Ajouter le nom de domaine local dans /etc/hosts",
        command: 'echo "127.0.0.1 monsite.local" | sudo tee -a /etc/hosts',
      },
      {
        id: '30-5',
        description: "Recharger la configuration Nginx",
        command: 'sudo nginx -s reload',
      },
    ],
    hints: [
      "La directive internal sur le location index.php empêche l'accès direct au fichier PHP.",
      "Le bloc location ~ \\.php$ { return 404; } bloque l'exécution de tout autre fichier PHP que index.php.",
      "try_files redirige toutes les requêtes vers le front controller Symfony (index.php).",
      "nginx -t teste la syntaxe de la configuration sans redémarrer le serveur.",
    ],
  },
]
