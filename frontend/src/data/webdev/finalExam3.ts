export interface ExamQuestion {
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

export const finalExamQuestions: ExamQuestion[] = [
  {
    id: 'ex3_1',
    question: 'Quel est le rôle principal de Bootstrap ?',
    options: ['Un langage de programmation backend', 'Un framework CSS pour créer des interfaces responsives rapidement', 'Un outil de gestion de base de données', 'Un compilateur JavaScript'],
    correct: 1,
    explanation: 'Bootstrap est un framework CSS front-end open source qui fournit des composants prêts à l\'emploi et un système de grille responsive.'
  },
  {
    id: 'ex3_2',
    question: 'Combien de colonnes contient le système de grille Bootstrap ?',
    options: ['8', '10', '12', '16'],
    correct: 2,
    explanation: 'Bootstrap utilise un système de grille à 12 colonnes. Les classes col-* permettent de définir combien de colonnes un élément occupe.'
  },
  {
    id: 'ex3_3',
    question: 'Quelle classe Bootstrap crée un conteneur à largeur fixe centrée ?',
    options: ['.wrapper', '.container', '.box', '.layout'],
    correct: 1,
    explanation: 'La classe .container crée un conteneur centré avec une largeur maximale qui s\'adapte aux breakpoints. .container-fluid prend toute la largeur.'
  },
  {
    id: 'ex3_4',
    question: 'Quelle classe Bootstrap masque un élément sur mobile uniquement ?',
    options: ['.hidden-mobile', '.d-none .d-md-block', '.invisible-sm', '.hide-xs'],
    correct: 1,
    explanation: 'La combinaison .d-none .d-md-block masque l\'élément par défaut (mobile) et l\'affiche à partir du breakpoint md (768px et plus).'
  },
  {
    id: 'ex3_5',
    question: 'Qu\'est-ce que Figma ?',
    options: ['Un éditeur de code', 'Un outil de design d\'interface collaboratif', 'Un framework CSS', 'Un gestionnaire de versions'],
    correct: 1,
    explanation: 'Figma est un outil de design UI/UX collaboratif basé sur le navigateur, permettant de créer des maquettes, prototypes et systèmes de design.'
  },
  {
    id: 'ex3_6',
    question: 'Quel concept Figma permet de réutiliser des éléments de design ?',
    options: ['Frames', 'Components', 'Layers', 'Styles'],
    correct: 1,
    explanation: 'Les Components dans Figma sont des éléments réutilisables. Modifier le composant maître met à jour toutes ses instances automatiquement.'
  },
  {
    id: 'ex3_7',
    question: 'Qu\'est-ce que React ?',
    options: ['Un framework CSS', 'Une bibliothèque JavaScript pour construire des interfaces utilisateur', 'Un serveur web', 'Un langage de programmation'],
    correct: 1,
    explanation: 'React est une bibliothèque JavaScript créée par Meta (Facebook) pour construire des interfaces utilisateur basées sur des composants réutilisables.'
  },
  {
    id: 'ex3_8',
    question: 'Qu\'est-ce que JSX en React ?',
    options: ['Un nouveau langage de programmation', 'Une extension syntaxique qui permet d\'écrire du HTML dans JavaScript', 'Un format de données', 'Un outil de compilation'],
    correct: 1,
    explanation: 'JSX est une extension syntaxique de JavaScript qui permet d\'écrire du code ressemblant à du HTML directement dans les fichiers JavaScript. Il est compilé par Babel.'
  },
  {
    id: 'ex3_9',
    question: 'Comment créer un composant fonctionnel React ?',
    options: ['class App extends React.Component {}', 'function App() { return <div/> }', 'new Component("App")', 'React.create("App")'],
    correct: 1,
    explanation: 'Un composant fonctionnel est une fonction JavaScript qui retourne du JSX. C\'est la méthode recommandée depuis React 16.8 avec les hooks.'
  },
  {
    id: 'ex3_10',
    question: 'Quel hook React gère l\'état local d\'un composant ?',
    options: ['useEffect', 'useState', 'useContext', 'useReducer'],
    correct: 1,
    explanation: 'useState retourne une paire [valeur, setter]. Il permet de déclarer et mettre à jour une variable d\'état dans un composant fonctionnel.'
  },
  {
    id: 'ex3_11',
    question: 'Que fait le hook useEffect en React ?',
    options: ['Gère l\'état local', 'Exécute des effets de bord après le rendu', 'Crée un contexte', 'Optimise les performances'],
    correct: 1,
    explanation: 'useEffect exécute du code après le rendu du composant : appels API, abonnements, manipulation du DOM, etc. Il remplace les lifecycle methods des classes.'
  },
  {
    id: 'ex3_12',
    question: 'Comment passer des données d\'un composant parent à un enfant en React ?',
    options: ['Avec des variables globales', 'Via les props', 'Par le DOM', 'Avec localStorage'],
    correct: 1,
    explanation: 'Les props (propriétés) sont le mécanisme principal pour passer des données d\'un composant parent vers un composant enfant en React.'
  },
  {
    id: 'ex3_13',
    question: 'Quel composant React Router définit une route ?',
    options: ['<Link>', '<Route>', '<Switch>', '<Navigate>'],
    correct: 1,
    explanation: 'Le composant <Route> associe un chemin URL à un composant à afficher. Il est défini avec les props path et element (React Router v6).'
  },
  {
    id: 'ex3_14',
    question: 'Comment créer un lien de navigation avec React Router ?',
    options: ['<a href="/page">', '<Link to="/page">', '<NavLink url="/page">', '<Router link="/page">'],
    correct: 1,
    explanation: '<Link to="/page"> crée un lien de navigation côté client sans rechargement de page. <NavLink> ajoute la gestion de la classe active.'
  },
  {
    id: 'ex3_15',
    question: 'Quelle classe Bootstrap crée un bouton principal bleu ?',
    options: ['.btn-default', '.btn-primary', '.btn-main', '.btn-blue'],
    correct: 1,
    explanation: 'La classe .btn-primary applique le style de bouton principal de Bootstrap (bleu par défaut). Elle doit être combinée avec .btn.'
  },
  {
    id: 'ex3_16',
    question: 'Qu\'est-ce que le Virtual DOM en React ?',
    options: ['Le DOM réel du navigateur', 'Une copie légère du DOM en mémoire pour optimiser les mises à jour', 'Un plugin navigateur', 'Un framework de test'],
    correct: 1,
    explanation: 'Le Virtual DOM est une représentation JavaScript légère du DOM réel. React compare les versions (diffing) et ne met à jour que les éléments modifiés.'
  },
  {
    id: 'ex3_17',
    question: 'Quelle est la fonction du composant <BrowserRouter> ?',
    options: ['Afficher une page 404', 'Fournir le contexte de routage à l\'application', 'Créer des liens', 'Gérer les formulaires'],
    correct: 1,
    explanation: '<BrowserRouter> enveloppe l\'application et fournit le contexte de routage basé sur l\'API History du navigateur.'
  },
  {
    id: 'ex3_18',
    question: 'Quelle fonctionnalité Figma permet de tester les interactions ?',
    options: ['Inspect mode', 'Prototype mode', 'Design mode', 'Dev mode'],
    correct: 1,
    explanation: 'Le mode Prototype de Figma permet de créer des interactions (clics, transitions, animations) et de les tester dans un aperçu interactif.'
  },
  {
    id: 'ex3_19',
    question: 'Comment rendre une liste d\'éléments en React ?',
    options: ['Avec une boucle for dans le JSX', 'Avec la méthode map() sur un tableau', 'Avec document.createElement en boucle', 'Avec la directive v-for'],
    correct: 1,
    explanation: 'En React, on utilise map() pour transformer un tableau de données en tableau d\'éléments JSX. Chaque élément doit avoir une prop key unique.'
  },
  {
    id: 'ex3_20',
    question: 'Pourquoi la prop key est-elle importante dans les listes React ?',
    options: ['Pour le style CSS', 'Pour aider React à identifier les éléments modifiés, ajoutés ou supprimés', 'Pour l\'accessibilité', 'Pour le SEO'],
    correct: 1,
    explanation: 'La prop key permet à React d\'identifier chaque élément de la liste de manière unique, optimisant ainsi le processus de réconciliation du Virtual DOM.'
  },
  {
    id: 'ex3_21',
    question: 'Quel breakpoint Bootstrap correspond aux tablettes ?',
    options: ['xs (< 576px)', 'sm (>= 576px)', 'md (>= 768px)', 'lg (>= 992px)'],
    correct: 2,
    explanation: 'Le breakpoint md (medium) à 768px correspond aux tablettes en orientation portrait. sm est pour les grands mobiles, lg pour les desktops.'
  },
  {
    id: 'ex3_22',
    question: 'Quel hook React Router permet d\'accéder aux paramètres d\'URL ?',
    options: ['useLocation', 'useParams', 'useHistory', 'useRoute'],
    correct: 1,
    explanation: 'useParams() retourne un objet contenant les paramètres dynamiques de l\'URL définis dans le path de la Route (ex: /user/:id).'
  },
  {
    id: 'ex3_23',
    question: 'Qu\'est-ce que le lifting state up en React ?',
    options: ['Supprimer l\'état', 'Remonter l\'état partagé au composant parent commun', 'Stocker l\'état dans le localStorage', 'Utiliser une base de données'],
    correct: 1,
    explanation: 'Le lifting state up consiste à déplacer l\'état partagé par plusieurs composants vers leur plus proche ancêtre commun, qui le distribue via les props.'
  },
  {
    id: 'ex3_24',
    question: 'Quelle classe Bootstrap aligne le texte au centre ?',
    options: ['.align-center', '.text-center', '.center', '.text-middle'],
    correct: 1,
    explanation: 'La classe utilitaire .text-center centre le texte horizontalement dans son conteneur. Bootstrap fournit aussi .text-start et .text-end.'
  },
  {
    id: 'ex3_25',
    question: 'Comment gérer un formulaire contrôlé en React ?',
    options: ['Avec document.forms', 'En liant la valeur de l\'input à un state avec onChange', 'Avec un plugin tiers obligatoire', 'En utilisant jQuery'],
    correct: 1,
    explanation: 'Un formulaire contrôlé lie la valeur de chaque input à un state via value={state} et met à jour le state via onChange={handler}.'
  },
  {
    id: 'ex3_26',
    question: 'Qu\'est-ce que l\'Auto Layout dans Figma ?',
    options: ['Un outil de génération de code', 'Un système de mise en page automatique similaire à Flexbox', 'Un plugin de design', 'Un mode d\'animation'],
    correct: 1,
    explanation: 'L\'Auto Layout dans Figma fonctionne comme Flexbox : il organise automatiquement les éléments enfants avec espacement, padding et direction configurables.'
  },
  {
    id: 'ex3_27',
    question: 'Quel composant React Router v6 remplace <Switch> ?',
    options: ['<Router>', '<Routes>', '<Outlet>', '<Navigate>'],
    correct: 1,
    explanation: 'Dans React Router v6, <Routes> remplace <Switch>. Il rend exclusivement la première <Route> correspondante et supporte le matching relatif.'
  },
  {
    id: 'ex3_28',
    question: 'Quelle classe Bootstrap crée un composant carte (card) ?',
    options: ['.panel', '.card', '.box', '.widget'],
    correct: 1,
    explanation: 'La classe .card crée un conteneur flexible avec bordure, padding et sections (card-body, card-header, card-footer).'
  },
  {
    id: 'ex3_29',
    question: 'Comment conditionner l\'affichage d\'un élément en React ?',
    options: ['Avec ng-if', 'Avec l\'opérateur ternaire ou && dans le JSX', 'Avec display:none en CSS uniquement', 'Avec v-show'],
    correct: 1,
    explanation: 'En React, le rendu conditionnel utilise des expressions JavaScript dans le JSX : {condition && <Element/>} ou {condition ? <A/> : <B/>}.'
  },
  {
    id: 'ex3_30',
    question: 'Que fait le hook useNavigate de React Router ?',
    options: ['Affiche la page 404', 'Permet la navigation programmatique', 'Crée un lien', 'Redirige automatiquement'],
    correct: 1,
    explanation: 'useNavigate() retourne une fonction qui permet de naviguer programmatiquement vers une route, par exemple après la soumission d\'un formulaire.'
  },
  {
    id: 'ex3_31',
    question: 'Comment intégrer Bootstrap dans un projet React ?',
    options: ['Uniquement via CDN', 'npm install bootstrap puis import dans index.js', 'Il n\'est pas compatible avec React', 'Avec un plugin PHP'],
    correct: 1,
    explanation: 'On installe Bootstrap via npm (npm install bootstrap) puis on l\'importe dans le fichier d\'entrée : import "bootstrap/dist/css/bootstrap.min.css".'
  },
  {
    id: 'ex3_32',
    question: 'Qu\'est-ce qu\'un composant variant dans Figma ?',
    options: ['Un composant animé', 'Différentes versions d\'un même composant (états, tailles)', 'Un composant caché', 'Un composant en cours de développement'],
    correct: 1,
    explanation: 'Les variants permettent de regrouper plusieurs versions d\'un composant (ex: bouton primaire/secondaire, petit/grand, actif/inactif) dans un seul composant.'
  },
  {
    id: 'ex3_33',
    question: 'Quel est le rôle du composant <Outlet> dans React Router ?',
    options: ['Créer un lien', 'Afficher le composant de la route enfant imbriquée', 'Rediriger l\'utilisateur', 'Gérer les erreurs 404'],
    correct: 1,
    explanation: '<Outlet/> sert de placeholder dans un layout parent pour afficher le contenu des routes enfants imbriquées (nested routes).'
  },
  {
    id: 'ex3_34',
    question: 'Quelle classe Bootstrap rend une image responsive ?',
    options: ['.img-responsive', '.img-fluid', '.responsive-img', '.img-auto'],
    correct: 1,
    explanation: 'La classe .img-fluid applique max-width: 100% et height: auto, rendant l\'image responsive sans dépasser son conteneur.'
  },
  {
    id: 'ex3_35',
    question: 'Que sont les React Fragments ?',
    options: ['Des morceaux de code réutilisables', 'Des wrappers invisibles pour grouper des éléments sans noeud DOM supplémentaire', 'Des composants cassés', 'Des tests unitaires'],
    correct: 1,
    explanation: 'Les Fragments (<></> ou <React.Fragment>) permettent de retourner plusieurs éléments sans ajouter de div wrapper dans le DOM.'
  },
  {
    id: 'ex3_36',
    question: 'Quel outil permet d\'initialiser un projet React rapidement ?',
    options: ['npm init', 'npx create-react-app ou Vite', 'npm install react', 'react-cli new'],
    correct: 1,
    explanation: 'create-react-app (CRA) et Vite sont les outils les plus courants pour initialiser un projet React avec toute la configuration préconfigurée.'
  },
  {
    id: 'ex3_37',
    question: 'Quelle propriété Bootstrap contrôle les marges ?',
    options: ['.p-*', '.m-*', '.gap-*', '.space-*'],
    correct: 1,
    explanation: 'Les classes .m-* (margin) et .p-* (padding) de Bootstrap utilisent une échelle de 0 à 5 et des suffixes directionnels (t, b, s, e, x, y).'
  },
  {
    id: 'ex3_38',
    question: 'Comment créer un contexte React ?',
    options: ['new Context()', 'React.createContext()', 'useContext()', 'Context.create()'],
    correct: 1,
    explanation: 'React.createContext() crée un objet Context avec un Provider et un Consumer. useContext() est le hook pour consommer la valeur du contexte.'
  },
  {
    id: 'ex3_39',
    question: 'Quel est l\'avantage du mode Dev Mode de Figma ?',
    options: ['Créer des animations', 'Fournir aux développeurs les specs CSS, dimensions et assets du design', 'Générer du code React automatiquement', 'Tester les performances'],
    correct: 1,
    explanation: 'Le Dev Mode de Figma permet aux développeurs d\'inspecter les designs et d\'extraire les propriétés CSS, les dimensions, les couleurs et les assets.'
  },
  {
    id: 'ex3_40',
    question: 'Que fait React.memo() ?',
    options: ['Sauvegarde des données', 'Mémorise un composant pour éviter les re-rendus inutiles', 'Crée un mémo dans le code', 'Enregistre l\'état'],
    correct: 1,
    explanation: 'React.memo() est un HOC (Higher Order Component) qui empêche le re-rendu d\'un composant si ses props n\'ont pas changé (comparaison superficielle).'
  },
  {
    id: 'ex3_41',
    question: 'Quelle classe Bootstrap crée un composant navbar ?',
    options: ['.navigation', '.navbar', '.header-nav', '.nav-bar'],
    correct: 1,
    explanation: 'La classe .navbar crée une barre de navigation responsive. Elle se combine avec .navbar-expand-* pour le breakpoint de collapse.'
  },
  {
    id: 'ex3_42',
    question: 'Qu\'est-ce que le prop drilling en React ?',
    options: ['Un outil de test', 'Passer des props à travers plusieurs niveaux de composants intermédiaires', 'Supprimer des props', 'Un pattern de design'],
    correct: 1,
    explanation: 'Le prop drilling est le problème de devoir passer des props à travers de nombreux composants intermédiaires. Le Context API ou Redux le résout.'
  },
  {
    id: 'ex3_43',
    question: 'Comment protéger une route en React Router ?',
    options: ['Avec un mot de passe dans l\'URL', 'En créant un composant wrapper qui vérifie l\'authentification', 'Avec .htaccess', 'C\'est impossible côté client'],
    correct: 1,
    explanation: 'On crée un composant ProtectedRoute qui vérifie si l\'utilisateur est authentifié et redirige vers la page de login sinon via <Navigate>.'
  },
  {
    id: 'ex3_44',
    question: 'Quelle classe Bootstrap crée une alerte de succès ?',
    options: ['.alert-success', '.msg-success', '.notification-ok', '.success-box'],
    correct: 0,
    explanation: 'La classe .alert-success combinée avec .alert crée un message d\'alerte vert indiquant un succès. Bootstrap propose aussi danger, warning, info, etc.'
  },
  {
    id: 'ex3_45',
    question: 'Quel est le rôle du fichier package.json dans un projet React ?',
    options: ['Contenir le code source', 'Lister les dépendances, scripts et métadonnées du projet', 'Configurer le serveur', 'Stocker les variables d\'environnement'],
    correct: 1,
    explanation: 'package.json est le fichier central d\'un projet Node.js/React. Il liste les dépendances, les scripts (start, build), la version et les métadonnées.'
  },
  {
    id: 'ex3_46',
    question: 'Qu\'est-ce qu\'un Custom Hook en React ?',
    options: ['Un hook fourni par React', 'Une fonction réutilisable commençant par use qui utilise d\'autres hooks', 'Un composant spécial', 'Un plugin tiers'],
    correct: 1,
    explanation: 'Un Custom Hook est une fonction JavaScript commençant par "use" qui encapsule une logique réutilisable utilisant d\'autres hooks React.'
  },
  {
    id: 'ex3_47',
    question: 'Quel système de design Figma permet de partager des styles globaux ?',
    options: ['Components', 'Styles (couleurs, textes, effets)', 'Frames', 'Pages'],
    correct: 1,
    explanation: 'Les Styles de Figma (couleurs, typographies, effets, grilles) sont des propriétés réutilisables partagées dans tout le projet de design.'
  },
  {
    id: 'ex3_48',
    question: 'Comment gérer les erreurs de rendu en React ?',
    options: ['Avec try/catch dans le JSX', 'Avec un Error Boundary (composant classe)', 'Les erreurs de rendu n\'existent pas', 'Avec un plugin externe uniquement'],
    correct: 1,
    explanation: 'Les Error Boundaries sont des composants classe qui capturent les erreurs JavaScript dans leur arbre de composants enfants et affichent une UI de secours.'
  },
  {
    id: 'ex3_49',
    question: 'Quelle classe Bootstrap crée un système de grille Flex ?',
    options: ['.grid', '.row', '.flex-container', '.columns'],
    correct: 1,
    explanation: 'La classe .row crée un conteneur Flexbox qui abrite les colonnes .col-*. Elle ajoute des marges négatives pour compenser le padding des colonnes.'
  },
  {
    id: 'ex3_50',
    question: 'Quel outil React permet d\'inspecter les composants et leur état ?',
    options: ['Chrome DevTools standard', 'React Developer Tools (extension navigateur)', 'Figma Dev Mode', 'Postman'],
    correct: 1,
    explanation: 'React Developer Tools est une extension navigateur qui permet d\'inspecter l\'arbre des composants, leurs props, leur state et les hooks.'
  }
]
