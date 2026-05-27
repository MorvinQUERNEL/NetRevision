export interface GlossaryTerm {
  id: string
  term: string
  definition: string
  category: string
}

export const glossaryTerms: GlossaryTerm[] = [
  // HTML (11 termes)
  { id: 'gl_1', term: 'HTML', definition: 'HyperText Markup Language — langage de balisage standard pour structurer le contenu des pages web. La version actuelle est HTML5.', category: 'HTML' },
  { id: 'gl_2', term: 'Balise sémantique', definition: 'Balise HTML qui donne du sens au contenu qu\'elle contient (<header>, <nav>, <main>, <article>, <section>, <footer>), améliorant le SEO et l\'accessibilité.', category: 'HTML' },
  { id: 'gl_3', term: 'Attribut', definition: 'Information supplémentaire ajoutée à une balise HTML pour modifier son comportement ou fournir des métadonnées. Exemple : class, id, href, src, alt.', category: 'HTML' },
  { id: 'gl_4', term: 'Formulaire', definition: 'Élément HTML (<form>) permettant de collecter des données utilisateur via des champs de saisie (<input>, <select>, <textarea>) et de les envoyer au serveur.', category: 'HTML' },
  { id: 'gl_5', term: 'DOM', definition: 'Document Object Model — représentation arborescente d\'un document HTML en mémoire que JavaScript peut interroger et manipuler dynamiquement.', category: 'HTML' },
  { id: 'gl_6', term: 'Accessibilité (a11y)', definition: 'Pratique de conception rendant les sites web utilisables par tous, y compris les personnes en situation de handicap. Inclut les attributs ARIA, le texte alternatif, la navigation au clavier.', category: 'HTML' },
  { id: 'gl_7', term: 'Viewport', definition: 'La zone visible de la page web dans le navigateur. La balise meta viewport contrôle la mise à l\'échelle sur les appareils mobiles.', category: 'HTML' },
  { id: 'gl_8', term: 'Encodage UTF-8', definition: 'Standard d\'encodage de caractères universel supportant la quasi-totalité des langues et symboles. Déclaré avec <meta charset="UTF-8">.', category: 'HTML' },
  { id: 'gl_9', term: 'SEO', definition: 'Search Engine Optimization — ensemble de techniques pour améliorer le positionnement d\'un site dans les résultats des moteurs de recherche.', category: 'HTML' },
  { id: 'gl_10', term: 'Élément block vs inline', definition: 'Un élément block (div, p, h1) prend toute la largeur et crée un retour à la ligne. Un élément inline (span, a, strong) n\'occupe que l\'espace de son contenu.', category: 'HTML' },
  { id: 'gl_11', term: 'Favicon', definition: 'Petite icône affichée dans l\'onglet du navigateur et les favoris. Définie avec <link rel="icon" href="favicon.ico">.', category: 'HTML' },

  // CSS (11 termes)
  { id: 'gl_12', term: 'CSS', definition: 'Cascading Style Sheets — langage de feuilles de style utilisé pour décrire la présentation d\'un document HTML (couleurs, mises en page, typographies, animations).', category: 'CSS' },
  { id: 'gl_13', term: 'Box Model', definition: 'Modèle de boîte CSS où chaque élément est une boîte composée de content (contenu), padding (marge intérieure), border (bordure) et margin (marge extérieure).', category: 'CSS' },
  { id: 'gl_14', term: 'Flexbox', definition: 'Module de mise en page CSS unidimensionnel (ligne ou colonne) pour aligner et distribuer l\'espace entre les éléments d\'un conteneur. Activé avec display: flex.', category: 'CSS' },
  { id: 'gl_15', term: 'CSS Grid', definition: 'Module de mise en page CSS bidimensionnel permettant de créer des grilles complexes avec des lignes et des colonnes. Activé avec display: grid.', category: 'CSS' },
  { id: 'gl_16', term: 'Responsive Design', definition: 'Approche de conception web qui adapte l\'affichage d\'un site à toutes les tailles d\'écran (mobile, tablette, desktop) via les media queries, Flexbox et Grid.', category: 'CSS' },
  { id: 'gl_17', term: 'Media Query', definition: 'Règle CSS (@media) qui applique des styles conditionnellement selon les caractéristiques du support (largeur d\'écran, orientation, résolution).', category: 'CSS' },
  { id: 'gl_18', term: 'Spécificité', definition: 'Système de priorité CSS déterminant quel style s\'applique en cas de conflit. Ordre croissant : élément (0,0,1) < classe (0,1,0) < id (1,0,0) < inline style.', category: 'CSS' },
  { id: 'gl_19', term: 'SCSS/Sass', definition: 'Préprocesseur CSS ajoutant des fonctionnalités avancées : variables ($), imbrication, mixins, fonctions, héritage (@extend). Compilé en CSS standard.', category: 'CSS' },
  { id: 'gl_20', term: 'Mixin', definition: 'Bloc de code SCSS réutilisable défini avec @mixin et inclus avec @include. Peut accepter des paramètres pour générer du CSS dynamiquement.', category: 'CSS' },
  { id: 'gl_21', term: 'Mobile First', definition: 'Approche de développement consistant à concevoir d\'abord pour les petits écrans puis à ajouter des styles pour les écrans plus grands via min-width.', category: 'CSS' },
  { id: 'gl_22', term: 'Transition CSS', definition: 'Animation douce entre deux états d\'une propriété CSS. Définie avec transition: propriété durée timing. Exemple : transition: color 0.3s ease.', category: 'CSS' },

  // JavaScript (12 termes)
  { id: 'gl_23', term: 'JavaScript', definition: 'Langage de programmation interprété, dynamiquement typé, multi-paradigme (fonctionnel, objet, événementiel). Exécuté côté client (navigateur) et côté serveur (Node.js).', category: 'JavaScript' },
  { id: 'gl_24', term: 'Callback', definition: 'Fonction passée en argument à une autre fonction, qui sera appelée ultérieurement (souvent de manière asynchrone). Ex : addEventListener("click", callback).', category: 'JavaScript' },
  { id: 'gl_25', term: 'Promise', definition: 'Objet représentant le résultat futur d\'une opération asynchrone. Trois états : pending, fulfilled, rejected. Chaînable avec .then() et .catch().', category: 'JavaScript' },
  { id: 'gl_26', term: 'Async/Await', definition: 'Syntaxe moderne pour gérer l\'asynchrone. async déclare une fonction asynchrone, await suspend l\'exécution jusqu\'à la résolution d\'une promesse.', category: 'JavaScript' },
  { id: 'gl_27', term: 'Closure', definition: 'Fonction qui conserve l\'accès aux variables de sa portée parente même après que celle-ci ait terminé son exécution. Fondamentale pour l\'encapsulation en JavaScript.', category: 'JavaScript' },
  { id: 'gl_28', term: 'Hoisting', definition: 'Comportement JavaScript où les déclarations de variables (var) et fonctions sont "remontées" en haut de leur portée lors de la compilation. let et const ne sont pas hoistés de la même façon.', category: 'JavaScript' },
  { id: 'gl_29', term: 'Arrow Function', definition: 'Syntaxe concise pour les fonctions : (params) => expression. Ne possède pas son propre this (hérite du contexte parent). Introduite en ES6.', category: 'JavaScript' },
  { id: 'gl_30', term: 'Template Literal', definition: 'Chaîne de caractères délimitée par des backticks (`) permettant l\'interpolation de variables ${variable} et les chaînes multi-lignes.', category: 'JavaScript' },
  { id: 'gl_31', term: 'Destructuring', definition: 'Syntaxe pour extraire des valeurs d\'un objet ou tableau dans des variables distinctes. Objet : const {a, b} = obj. Tableau : const [x, y] = arr.', category: 'JavaScript' },
  { id: 'gl_32', term: 'Spread Operator', definition: 'Opérateur (...) qui étale les éléments d\'un itérable. Utile pour copier des tableaux/objets, fusionner des collections, ou passer des arguments.', category: 'JavaScript' },
  { id: 'gl_33', term: 'Fetch API', definition: 'API native du navigateur pour effectuer des requêtes HTTP. Retourne une promesse. Remplace XMLHttpRequest. Syntaxe : fetch(url, options).', category: 'JavaScript' },
  { id: 'gl_34', term: 'Module ES6', definition: 'Système de modularisation natif de JavaScript. export expose des fonctions/variables, import les utilise. Chaque fichier est un module avec sa propre portée.', category: 'JavaScript' },

  // PHP (11 termes)
  { id: 'gl_35', term: 'PHP', definition: 'PHP: Hypertext Preprocessor — langage de script côté serveur pour le développement web dynamique. Interprété, typé dynamiquement, avec support de la POO.', category: 'PHP' },
  { id: 'gl_36', term: 'PDO', definition: 'PHP Data Objects — couche d\'abstraction fournissant une interface uniforme pour accéder à différentes bases de données (MySQL, PostgreSQL, SQLite). Supporte les requêtes préparées.', category: 'PHP' },
  { id: 'gl_37', term: 'Composer', definition: 'Gestionnaire de dépendances PHP. Installe les bibliothèques depuis packagist.org, gère les versions et l\'autoloading PSR-4 via composer.json.', category: 'PHP' },
  { id: 'gl_38', term: 'Namespace', definition: 'Mécanisme d\'organisation du code PHP en groupes logiques pour éviter les conflits de noms entre classes, fonctions et constantes de différentes bibliothèques.', category: 'PHP' },
  { id: 'gl_39', term: 'Trait', definition: 'Mécanisme PHP de réutilisation de code horizontale permettant de partager des méthodes entre classes indépendantes, contournant la limitation de l\'héritage simple.', category: 'PHP' },
  { id: 'gl_40', term: 'Session', definition: 'Mécanisme pour stocker des données utilisateur côté serveur entre les requêtes HTTP. Initiée avec session_start(), données dans $_SESSION.', category: 'PHP' },
  { id: 'gl_41', term: 'Injection SQL', definition: 'Attaque exploitant les entrées utilisateur non sécurisées dans les requêtes SQL. Prévenue par les requêtes préparées (paramètres liés) via PDO.', category: 'PHP' },
  { id: 'gl_42', term: 'XSS', definition: 'Cross-Site Scripting — attaque injectant du code JavaScript malveillant dans une page web. Prévenue par l\'échappement des sorties avec htmlspecialchars().', category: 'PHP' },
  { id: 'gl_43', term: 'Autoloading', definition: 'Chargement automatique des fichiers de classes PHP sans require/include explicite. Composer génère un autoloader PSR-4 mappant les namespaces aux répertoires.', category: 'PHP' },
  { id: 'gl_44', term: 'Interface (PHP)', definition: 'Contrat définissant les méthodes qu\'une classe doit implémenter, sans fournir de code. Permet le polymorphisme et le découplage. Déclarée avec interface, utilisée avec implements.', category: 'PHP' },
  { id: 'gl_45', term: 'Classe abstraite', definition: 'Classe qui ne peut pas être instanciée directement. Sert de modèle contenant des méthodes concrètes et des méthodes abstraites que les classes enfants doivent implémenter.', category: 'PHP' },

  // SQL (11 termes)
  { id: 'gl_46', term: 'SQL', definition: 'Structured Query Language — langage standard pour créer, interroger, modifier et administrer les bases de données relationnelles (MySQL, PostgreSQL, SQLite).', category: 'SQL' },
  { id: 'gl_47', term: 'Clé primaire', definition: 'Colonne (ou combinaison) identifiant de manière unique chaque ligne d\'une table. Non nulle, unique, souvent auto-incrémentée. Contrainte PRIMARY KEY.', category: 'SQL' },
  { id: 'gl_48', term: 'Clé étrangère', definition: 'Colonne référençant la clé primaire d\'une autre table, créant une relation et garantissant l\'intégrité référentielle. Contrainte FOREIGN KEY.', category: 'SQL' },
  { id: 'gl_49', term: 'JOIN', definition: 'Opération SQL combinant les lignes de deux tables selon une condition. Types : INNER JOIN (correspondances), LEFT/RIGHT JOIN (toutes les lignes d\'un côté), CROSS JOIN (produit cartésien).', category: 'SQL' },
  { id: 'gl_50', term: 'Index', definition: 'Structure de données accélérant les recherches dans une table au prix d\'un coût en espace et en performances d\'écriture. Créé avec CREATE INDEX.', category: 'SQL' },
  { id: 'gl_51', term: 'Transaction', definition: 'Ensemble d\'opérations SQL exécutées comme une unité atomique. BEGIN pour démarrer, COMMIT pour valider, ROLLBACK pour annuler. Garantit les propriétés ACID.', category: 'SQL' },
  { id: 'gl_52', term: 'Normalisation', definition: 'Processus d\'organisation des tables pour réduire la redondance des données. Formes normales : 1NF (valeurs atomiques), 2NF (dépendance totale), 3NF (pas de dépendance transitive).', category: 'SQL' },
  { id: 'gl_53', term: 'Vue (VIEW)', definition: 'Requête SQL enregistrée comme une table virtuelle. Ne stocke pas de données, mais exécute la requête à chaque accès. Simplifie les requêtes complexes.', category: 'SQL' },
  { id: 'gl_54', term: 'ACID', definition: 'Propriétés des transactions : Atomicité (tout ou rien), Cohérence (données valides), Isolation (transactions indépendantes), Durabilité (persistance après commit).', category: 'SQL' },
  { id: 'gl_55', term: 'Merise', definition: 'Méthode française de conception de systèmes d\'information. Modélise les données via le MCD (conceptuel), le MLD (logique) et le MPD (physique).', category: 'SQL' },
  { id: 'gl_56', term: 'Requête préparée', definition: 'Requête SQL dont la structure est compilée une fois et les paramètres sont liés séparément. Empêche les injections SQL et améliore les performances sur les requêtes répétées.', category: 'SQL' },

  // Symfony (12 termes)
  { id: 'gl_57', term: 'Symfony', definition: 'Framework PHP open source pour le développement d\'applications web professionnelles. Basé sur le pattern MVC, composé de bundles et de composants réutilisables.', category: 'Symfony' },
  { id: 'gl_58', term: 'Bundle', definition: 'Module ou plugin Symfony regroupant du code, des templates et des configurations pour une fonctionnalité spécifique. Ex : SecurityBundle, TwigBundle, DoctrineBundle.', category: 'Symfony' },
  { id: 'gl_59', term: 'Doctrine', definition: 'ORM (Object-Relational Mapping) de Symfony qui mappe les classes PHP aux tables de la base de données, permettant de manipuler les données comme des objets.', category: 'Symfony' },
  { id: 'gl_60', term: 'Twig', definition: 'Moteur de templates de Symfony. Syntaxe : {{ }} (affichage), {% %} (logique), {# #} (commentaires). Auto-escaping activé par défaut pour la sécurité.', category: 'Symfony' },
  { id: 'gl_61', term: 'Entity', definition: 'Classe PHP représentant une table de la base de données dans Doctrine. Ses propriétés correspondent aux colonnes, annotées avec les attributs ORM.', category: 'Symfony' },
  { id: 'gl_62', term: 'Repository', definition: 'Classe Doctrine contenant les méthodes de requête pour une entité (findAll, findBy, findOneBy, QueryBuilder). Sépare la logique d\'accès aux données.', category: 'Symfony' },
  { id: 'gl_63', term: 'Migration', definition: 'Fichier PHP décrivant les modifications du schéma de la base de données (CREATE, ALTER, DROP). Permet de versionner et reproduire l\'évolution de la BDD.', category: 'Symfony' },
  { id: 'gl_64', term: 'FormType', definition: 'Classe Symfony définissant la structure d\'un formulaire (champs, types, options, validations). Utilisée par le contrôleur et rendue par Twig.', category: 'Symfony' },
  { id: 'gl_65', term: 'Autowiring', definition: 'Fonctionnalité Symfony qui résout automatiquement les dépendances d\'un service en analysant les types des paramètres du constructeur.', category: 'Symfony' },
  { id: 'gl_66', term: 'Voter', definition: 'Composant de sécurité Symfony pour l\'autorisation fine. Un Voter décide si un utilisateur peut effectuer une action spécifique sur un objet donné.', category: 'Symfony' },
  { id: 'gl_67', term: 'Firewall', definition: 'Dans Symfony Security, un firewall définit une zone de l\'application avec ses propres règles d\'authentification (login, api, admin, etc.).', category: 'Symfony' },
  { id: 'gl_68', term: 'CSRF Token', definition: 'Cross-Site Request Forgery Token — jeton unique inclus dans les formulaires Symfony pour vérifier que la requête provient bien du site et pas d\'un site tiers malveillant.', category: 'Symfony' },

  // Docker (11 termes)
  { id: 'gl_69', term: 'Docker', definition: 'Plateforme de conteneurisation permettant d\'empaqueter une application avec ses dépendances dans un conteneur léger, portable et reproductible.', category: 'Docker' },
  { id: 'gl_70', term: 'Conteneur', definition: 'Instance en cours d\'exécution d\'une image Docker. Isolé du système hôte, léger (partage le noyau), éphémère par défaut. Créé avec docker run.', category: 'Docker' },
  { id: 'gl_71', term: 'Image Docker', definition: 'Modèle en lecture seule contenant le système de fichiers, les dépendances et la configuration d\'une application. Construite à partir d\'un Dockerfile.', category: 'Docker' },
  { id: 'gl_72', term: 'Dockerfile', definition: 'Fichier texte contenant les instructions séquentielles pour construire une image Docker : FROM, COPY, RUN, WORKDIR, EXPOSE, CMD, ENTRYPOINT.', category: 'Docker' },
  { id: 'gl_73', term: 'Docker Compose', definition: 'Outil pour définir et exécuter des applications multi-conteneurs via un fichier docker-compose.yml décrivant les services, réseaux et volumes.', category: 'Docker' },
  { id: 'gl_74', term: 'Volume', definition: 'Mécanisme de persistance des données Docker. Les données d\'un volume survivent à la suppression du conteneur. Trois types : named, bind mount, tmpfs.', category: 'Docker' },
  { id: 'gl_75', term: 'Registry', definition: 'Dépôt d\'images Docker. Docker Hub est le registry public par défaut. On peut aussi héberger un registry privé pour les images internes.', category: 'Docker' },
  { id: 'gl_76', term: 'Layer', definition: 'Couche en lecture seule d\'une image Docker. Chaque instruction du Dockerfile crée une couche. Les couches sont mises en cache pour accélérer les builds.', category: 'Docker' },
  { id: 'gl_77', term: 'Network Docker', definition: 'Réseau virtuel permettant aux conteneurs de communiquer entre eux. Types : bridge (défaut), host, overlay, none. Les services compose partagent un réseau.', category: 'Docker' },
  { id: 'gl_78', term: 'Orchestration', definition: 'Gestion automatisée de conteneurs en production : déploiement, mise à l\'échelle, haute disponibilité. Outils : Docker Swarm, Kubernetes.', category: 'Docker' },
  { id: 'gl_79', term: 'Multi-stage Build', definition: 'Technique Dockerfile utilisant plusieurs FROM pour séparer la phase de build de la phase d\'exécution, réduisant la taille de l\'image finale.', category: 'Docker' },

  // Git (11 termes)
  { id: 'gl_80', term: 'Git', definition: 'Système de contrôle de version distribué créé par Linus Torvalds. Chaque développeur possède une copie complète de l\'historique du projet.', category: 'Git' },
  { id: 'gl_81', term: 'Commit', definition: 'Instantané (snapshot) de l\'état du projet à un moment donné. Identifié par un hash SHA-1 unique. Contient un message décrivant les changements.', category: 'Git' },
  { id: 'gl_82', term: 'Branche', definition: 'Pointeur mobile vers un commit. Permet de développer des fonctionnalités en parallèle sans affecter la branche principale (main/master).', category: 'Git' },
  { id: 'gl_83', term: 'Merge', definition: 'Opération fusionnant les changements d\'une branche dans une autre. Crée un commit de fusion. Peut générer des conflits à résoudre manuellement.', category: 'Git' },
  { id: 'gl_84', term: 'Rebase', definition: 'Opération réappliquant les commits d\'une branche sur une autre base, créant un historique linéaire. Réécrit l\'historique : ne pas utiliser sur des branches partagées.', category: 'Git' },
  { id: 'gl_85', term: 'Staging Area', definition: 'Zone intermédiaire (index) entre le répertoire de travail et le repository. Les fichiers ajoutés avec git add sont dans le staging, prêts à être commités.', category: 'Git' },
  { id: 'gl_86', term: 'Remote', definition: 'Dépôt distant (GitHub, GitLab, Bitbucket) synchronisé avec le dépôt local via push (envoyer) et pull/fetch (récupérer). Conventionnellement nommé "origin".', category: 'Git' },
  { id: 'gl_87', term: 'Pull Request', definition: 'Demande formelle pour fusionner une branche dans une autre sur une plateforme Git. Permet la revue de code, la discussion et les vérifications automatiques (CI).', category: 'Git' },
  { id: 'gl_88', term: 'Stash', definition: 'Stockage temporaire des modifications en cours sans commit. git stash sauvegarde, git stash pop restaure. Utile pour changer de branche rapidement.', category: 'Git' },
  { id: 'gl_89', term: 'Tag', definition: 'Marqueur permanent pointant vers un commit spécifique, généralement utilisé pour les versions de release (v1.0.0, v2.1.3). Créé avec git tag.', category: 'Git' },
  { id: 'gl_90', term: 'Conflit', definition: 'Situation où Git ne peut pas fusionner automatiquement deux modifications sur les mêmes lignes. Marqué avec <<<<<<, ====== et >>>>>> dans le fichier.', category: 'Git' },

  // General (12 termes)
  { id: 'gl_91', term: 'API', definition: 'Application Programming Interface — ensemble de définitions et protocoles permettant à des logiciels de communiquer entre eux. Les API web utilisent HTTP/HTTPS.', category: 'General' },
  { id: 'gl_92', term: 'REST', definition: 'Representational State Transfer — style d\'architecture pour les API web basé sur les méthodes HTTP, les URL comme ressources, le format JSON et l\'absence d\'état (stateless).', category: 'General' },
  { id: 'gl_93', term: 'MVC', definition: 'Model-View-Controller — pattern architectural séparant les données (Model), l\'affichage (View) et la logique de traitement (Controller) pour une meilleure maintenabilité.', category: 'General' },
  { id: 'gl_94', term: 'CI/CD', definition: 'Continuous Integration / Continuous Deployment — pratiques automatisant les tests (CI) et le déploiement (CD) du code à chaque modification.', category: 'General' },
  { id: 'gl_95', term: 'Framework', definition: 'Ensemble structuré de bibliothèques, outils et conventions fournissant un cadre de développement. Exemples : Symfony (PHP), React (JS), Bootstrap (CSS).', category: 'General' },
  { id: 'gl_96', term: 'ORM', definition: 'Object-Relational Mapping — technique de programmation qui fait correspondre les objets d\'un langage orienté objet aux tables d\'une base de données relationnelle.', category: 'General' },
  { id: 'gl_97', term: 'JSON', definition: 'JavaScript Object Notation — format de données léger et lisible utilisé pour l\'échange de données entre client et serveur. Basé sur les paires clé-valeur.', category: 'General' },
  { id: 'gl_98', term: 'HTTP/HTTPS', definition: 'HyperText Transfer Protocol (Secure) — protocole de communication client-serveur du web. HTTPS ajoute le chiffrement TLS/SSL pour la sécurité des échanges.', category: 'General' },
  { id: 'gl_99', term: 'JWT', definition: 'JSON Web Token — standard d\'authentification stateless encodant des informations (claims) dans un token signé. Composé de trois parties : Header, Payload, Signature.', category: 'General' },
  { id: 'gl_100', term: 'CRUD', definition: 'Create, Read, Update, Delete — les quatre opérations de base sur les données, correspondant aux méthodes HTTP POST, GET, PUT/PATCH, DELETE.', category: 'General' },
  { id: 'gl_101', term: 'Responsive', definition: 'Conception web qui adapte automatiquement l\'affichage à toutes les tailles d\'écran grâce aux media queries CSS, Flexbox, Grid et aux images flexibles.', category: 'General' },
  { id: 'gl_102', term: 'Déploiement', definition: 'Processus de mise en production d\'une application : transfert du code, installation des dépendances, configuration du serveur, migration de la base de données.', category: 'General' }
]
