export interface ExamQuestion {
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

export const finalExamQuestions: ExamQuestion[] = [
  {
    id: 'ex6_1',
    question: 'Qu\'est-ce que Git ?',
    options: ['Un éditeur de code', 'Un système de contrôle de version distribué', 'Un langage de programmation', 'Un serveur web'],
    correct: 1,
    explanation: 'Git est un système de contrôle de version distribué qui permet de suivre les modifications du code, collaborer et gérer l\'historique d\'un projet.'
  },
  {
    id: 'ex6_2',
    question: 'Quelle commande Git initialise un nouveau dépôt ?',
    options: ['git create', 'git init', 'git new', 'git start'],
    correct: 1,
    explanation: 'git init crée un nouveau dépôt Git dans le répertoire courant en initialisant le dossier .git qui contient toute la configuration.'
  },
  {
    id: 'ex6_3',
    question: 'Quelle commande ajoute des fichiers à la zone de staging ?',
    options: ['git commit', 'git add', 'git stage', 'git push'],
    correct: 1,
    explanation: 'git add ajoute les fichiers modifiés à la zone de staging (index). git add . ajoute tous les fichiers modifiés du répertoire courant.'
  },
  {
    id: 'ex6_4',
    question: 'Qu\'est-ce que Docker ?',
    options: ['Un éditeur de code', 'Une plateforme de conteneurisation pour empaqueter et exécuter des applications', 'Un système d\'exploitation', 'Un framework JavaScript'],
    correct: 1,
    explanation: 'Docker permet de créer des conteneurs légers et portables qui encapsulent une application avec toutes ses dépendances.'
  },
  {
    id: 'ex6_5',
    question: 'Quel fichier Docker définit la construction d\'une image ?',
    options: ['docker-compose.yml', 'Dockerfile', 'docker.config', 'image.yml'],
    correct: 1,
    explanation: 'Le Dockerfile contient les instructions (FROM, COPY, RUN, CMD) pour construire une image Docker étape par étape.'
  },
  {
    id: 'ex6_6',
    question: 'Que signifie MVC ?',
    options: ['Model-View-Controller', 'Main-Virtual-Component', 'Module-Version-Control', 'Multi-View-Converter'],
    correct: 0,
    explanation: 'MVC (Model-View-Controller) sépare l\'application en trois couches : le Modèle (données), la Vue (affichage) et le Contrôleur (logique de traitement).'
  },
  {
    id: 'ex6_7',
    question: 'Qu\'est-ce qu\'une API REST ?',
    options: ['Un type de base de données', 'Une interface de programmation basée sur les principes REST utilisant HTTP', 'Un framework JavaScript', 'Un protocole de messagerie'],
    correct: 1,
    explanation: 'Une API REST utilise les méthodes HTTP (GET, POST, PUT, DELETE) pour effectuer des opérations CRUD sur des ressources, retournant généralement du JSON.'
  },
  {
    id: 'ex6_8',
    question: 'Quel code HTTP indique une création réussie ?',
    options: ['200', '201', '301', '404'],
    correct: 1,
    explanation: 'Le code 201 (Created) indique que la requête a réussi et qu\'une nouvelle ressource a été créée. 200 est un succès générique.'
  },
  {
    id: 'ex6_9',
    question: 'Quelle commande Git crée une nouvelle branche ?',
    options: ['git new-branch', 'git branch nom-branche', 'git create branch', 'git fork nom-branche'],
    correct: 1,
    explanation: 'git branch nom crée une nouvelle branche. git checkout -b nom ou git switch -c nom la crée et s\'y positionne directement.'
  },
  {
    id: 'ex6_10',
    question: 'Que fait docker-compose.yml ?',
    options: ['Définit une seule image Docker', 'Orchestre plusieurs conteneurs Docker avec leurs configurations', 'Configure le réseau Docker', 'Génère des Dockerfiles'],
    correct: 1,
    explanation: 'docker-compose.yml définit et orchestre plusieurs services (conteneurs) avec leurs images, volumes, ports et réseaux dans un seul fichier.'
  },
  {
    id: 'ex6_11',
    question: 'Qu\'est-ce qu\'un test unitaire ?',
    options: ['Un test de l\'interface utilisateur', 'Un test qui vérifie le comportement d\'une unité de code isolée (fonction, méthode)', 'Un test de performance', 'Un test d\'intégration'],
    correct: 1,
    explanation: 'Un test unitaire vérifie qu\'une unité de code (fonction, méthode, classe) fonctionne correctement de manière isolée, sans dépendances externes.'
  },
  {
    id: 'ex6_12',
    question: 'Quel outil PHP est utilisé pour les tests unitaires ?',
    options: ['Jest', 'PHPUnit', 'Mocha', 'Selenium'],
    correct: 1,
    explanation: 'PHPUnit est le framework de test standard pour PHP. Il fournit des assertions, des mocks et des outils de couverture de code.'
  },
  {
    id: 'ex6_13',
    question: 'Que fait la commande git merge ?',
    options: ['Supprime une branche', 'Fusionne une branche dans la branche courante', 'Crée une branche', 'Compare deux branches'],
    correct: 1,
    explanation: 'git merge intègre les changements d\'une branche source dans la branche courante. En cas de conflit, il faut les résoudre manuellement.'
  },
  {
    id: 'ex6_14',
    question: 'Quelle méthode HTTP est utilisée pour mettre à jour une ressource complète ?',
    options: ['POST', 'PATCH', 'PUT', 'UPDATE'],
    correct: 2,
    explanation: 'PUT remplace entièrement une ressource existante. PATCH modifie partiellement une ressource. POST crée une nouvelle ressource.'
  },
  {
    id: 'ex6_15',
    question: 'Quel est le rôle de Nginx dans un déploiement ?',
    options: ['Compiler le code', 'Servir de serveur web et reverse proxy', 'Gérer la base de données', 'Créer des conteneurs Docker'],
    correct: 1,
    explanation: 'Nginx est un serveur web performant qui sert les fichiers statiques, agit comme reverse proxy et gère le load balancing et le SSL.'
  },
  {
    id: 'ex6_16',
    question: 'Qu\'est-ce que le CI/CD ?',
    options: ['Code Integration / Code Deployment', 'Continuous Integration / Continuous Deployment — automatisation des tests et du déploiement', 'Container Integration / Container Delivery', 'Central Infrastructure / Cloud Distribution'],
    correct: 1,
    explanation: 'CI/CD automatise l\'intégration du code (tests automatiques à chaque commit) et le déploiement (mise en production automatique après validation).'
  },
  {
    id: 'ex6_17',
    question: 'Comment résoudre un conflit de merge dans Git ?',
    options: ['git resolve', 'Modifier manuellement les fichiers en conflit, puis git add et git commit', 'git fix-conflict', 'Supprimer la branche'],
    correct: 1,
    explanation: 'Git marque les conflits dans les fichiers avec <<<<<<, ====== et >>>>>>. Il faut choisir le code à garder, puis ajouter et commiter.'
  },
  {
    id: 'ex6_18',
    question: 'Quelle instruction Dockerfile définit l\'image de base ?',
    options: ['BASE', 'FROM', 'IMAGE', 'SOURCE'],
    correct: 1,
    explanation: 'FROM est toujours la première instruction d\'un Dockerfile. Elle définit l\'image de base sur laquelle construire (ex: FROM php:8.3-fpm).'
  },
  {
    id: 'ex6_19',
    question: 'Quel est l\'avantage principal de l\'architecture MVC ?',
    options: ['Les performances sont meilleures', 'La séparation des responsabilités facilite la maintenance et les tests', 'Le code est plus court', 'L\'application est plus sécurisée'],
    correct: 1,
    explanation: 'Le MVC sépare les données (Model), l\'affichage (View) et la logique (Controller), rendant le code plus maintenable, testable et organisé.'
  },
  {
    id: 'ex6_20',
    question: 'Qu\'est-ce qu\'un webhook ?',
    options: ['Un plugin web', 'Un callback HTTP automatique déclenché par un événement', 'Un type de cookie', 'Un framework de test'],
    correct: 1,
    explanation: 'Un webhook est une URL qui reçoit automatiquement des données HTTP POST quand un événement se produit (push Git, paiement Stripe, etc.).'
  },
  {
    id: 'ex6_21',
    question: 'Quelle commande Git envoie les commits locaux vers le dépôt distant ?',
    options: ['git send', 'git push', 'git upload', 'git sync'],
    correct: 1,
    explanation: 'git push envoie les commits locaux vers le dépôt distant (GitHub, GitLab, etc.). git push origin main pousse la branche main.'
  },
  {
    id: 'ex6_22',
    question: 'Que fait la commande docker build ?',
    options: ['Lance un conteneur', 'Construit une image Docker à partir d\'un Dockerfile', 'Télécharge une image', 'Supprime un conteneur'],
    correct: 1,
    explanation: 'docker build lit le Dockerfile et exécute chaque instruction pour créer une image Docker. Le flag -t permet de nommer l\'image.'
  },
  {
    id: 'ex6_23',
    question: 'Quel format de données est standard pour les API REST ?',
    options: ['XML uniquement', 'JSON', 'YAML', 'CSV'],
    correct: 1,
    explanation: 'JSON (JavaScript Object Notation) est le format standard des API REST modernes. Il est léger, lisible et facilement parsable par tous les langages.'
  },
  {
    id: 'ex6_24',
    question: 'Qu\'est-ce qu\'un test d\'intégration ?',
    options: ['Un test de l\'UI', 'Un test qui vérifie l\'interaction entre plusieurs composants/modules', 'Un test de performance', 'Un test de sécurité'],
    correct: 1,
    explanation: 'Un test d\'intégration vérifie que plusieurs composants fonctionnent correctement ensemble (ex: contrôleur + service + base de données).'
  },
  {
    id: 'ex6_25',
    question: 'Quelle commande Git récupère les changements distants sans les fusionner ?',
    options: ['git pull', 'git fetch', 'git download', 'git get'],
    correct: 1,
    explanation: 'git fetch télécharge les changements du dépôt distant sans les intégrer à la branche courante. git pull = fetch + merge.'
  },
  {
    id: 'ex6_26',
    question: 'Que fait l\'instruction EXPOSE dans un Dockerfile ?',
    options: ['Ouvre un port automatiquement', 'Documente le port sur lequel le conteneur écoute', 'Bloque un port', 'Configure le firewall'],
    correct: 1,
    explanation: 'EXPOSE documente le port utilisé par le conteneur. Il ne publie pas réellement le port ; il faut utiliser -p avec docker run pour cela.'
  },
  {
    id: 'ex6_27',
    question: 'Quel code HTTP signifie "Non autorisé" ?',
    options: ['400', '401', '403', '404'],
    correct: 1,
    explanation: '401 (Unauthorized) signifie que l\'authentification est requise. 403 (Forbidden) signifie authentifié mais sans les droits nécessaires.'
  },
  {
    id: 'ex6_28',
    question: 'Qu\'est-ce que le TDD (Test-Driven Development) ?',
    options: ['Tester après avoir codé', 'Écrire les tests AVANT le code de production', 'Tester uniquement en production', 'Développer sans tests'],
    correct: 1,
    explanation: 'Le TDD suit le cycle Red-Green-Refactor : écrire un test qui échoue, écrire le minimum de code pour le faire passer, puis refactoriser.'
  },
  {
    id: 'ex6_29',
    question: 'Qu\'est-ce qu\'une Pull Request (ou Merge Request) ?',
    options: ['Une commande Git', 'Une demande de révision de code avant intégration dans la branche principale', 'Un type de conflit Git', 'Un webhook'],
    correct: 1,
    explanation: 'Une Pull Request est une demande formelle pour fusionner une branche de fonctionnalité. Elle permet la revue de code et la discussion avant l\'intégration.'
  },
  {
    id: 'ex6_30',
    question: 'Quelle commande Docker liste les conteneurs en cours d\'exécution ?',
    options: ['docker list', 'docker ps', 'docker containers', 'docker show'],
    correct: 1,
    explanation: 'docker ps affiche les conteneurs actifs. docker ps -a affiche tous les conteneurs, y compris ceux arrêtés.'
  },
  {
    id: 'ex6_31',
    question: 'Que fait le fichier .gitignore ?',
    options: ['Supprime des fichiers du projet', 'Spécifie les fichiers et dossiers à exclure du suivi Git', 'Configure les permissions', 'Définit les branches'],
    correct: 1,
    explanation: '.gitignore liste les fichiers et répertoires que Git ne doit pas suivre (node_modules, .env, vendor, fichiers compilés, etc.).'
  },
  {
    id: 'ex6_32',
    question: 'Quel est le rôle d\'un volume Docker ?',
    options: ['Augmenter la mémoire', 'Persister les données au-delà du cycle de vie d\'un conteneur', 'Compresser les fichiers', 'Limiter l\'espace disque'],
    correct: 1,
    explanation: 'Les volumes Docker permettent de persister des données (base de données, uploads) même quand le conteneur est supprimé et recréé.'
  },
  {
    id: 'ex6_33',
    question: 'Quelle méthode HTTP est idempotente ?',
    options: ['POST', 'GET', 'CONNECT', 'Aucune'],
    correct: 1,
    explanation: 'GET est idempotent : appeler la même requête plusieurs fois produit toujours le même résultat sans effet de bord. PUT et DELETE le sont aussi.'
  },
  {
    id: 'ex6_34',
    question: 'Qu\'est-ce que GitHub Actions ?',
    options: ['Un éditeur de code', 'Un outil de CI/CD intégré à GitHub pour automatiser les workflows', 'Un réseau social', 'Un gestionnaire de paquets'],
    correct: 1,
    explanation: 'GitHub Actions permet de créer des workflows automatisés (tests, build, déploiement) déclenchés par des événements Git (push, pull request, etc.).'
  },
  {
    id: 'ex6_35',
    question: 'Quelle commande Git annule le dernier commit en gardant les modifications ?',
    options: ['git undo', 'git reset --soft HEAD~1', 'git revert HEAD', 'git delete last'],
    correct: 1,
    explanation: 'git reset --soft HEAD~1 annule le dernier commit en gardant les fichiers modifiés dans la zone de staging. --hard supprimerait aussi les modifications.'
  },
  {
    id: 'ex6_36',
    question: 'Quelle commande Docker Compose démarre les services en arrière-plan ?',
    options: ['docker-compose start', 'docker-compose up -d', 'docker-compose run', 'docker-compose launch'],
    correct: 1,
    explanation: 'docker-compose up -d démarre tous les services définis dans docker-compose.yml en mode détaché (arrière-plan). Sans -d, les logs s\'affichent en continu.'
  },
  {
    id: 'ex6_37',
    question: 'Qu\'est-ce que CORS dans le contexte des API ?',
    options: ['Un type de base de données', 'Cross-Origin Resource Sharing — mécanisme de sécurité pour les requêtes cross-origin', 'Un framework de test', 'Un protocole de chiffrement'],
    correct: 1,
    explanation: 'CORS contrôle quels domaines peuvent accéder à une API depuis un navigateur. Le serveur définit les origines autorisées via des en-têtes HTTP.'
  },
  {
    id: 'ex6_38',
    question: 'Comment écrire une assertion basique en PHPUnit ?',
    options: ['assert($a == $b)', '$this->assertEquals($expected, $actual)', 'PHPUnit::check($a, $b)', 'test($a === $b)'],
    correct: 1,
    explanation: 'PHPUnit fournit des méthodes d\'assertion comme assertEquals, assertTrue, assertNull, assertCount, etc. pour vérifier les résultats attendus.'
  },
  {
    id: 'ex6_39',
    question: 'Quel est le rôle du fichier .env dans un projet ?',
    options: ['Définir le style CSS', 'Stocker les variables d\'environnement (secrets, config) en dehors du code', 'Configurer Git', 'Définir les routes'],
    correct: 1,
    explanation: 'Le fichier .env stocke les variables d\'environnement (clés API, identifiants BDD, etc.) séparément du code source pour la sécurité et la portabilité.'
  },
  {
    id: 'ex6_40',
    question: 'Qu\'est-ce que le rate limiting dans une API ?',
    options: ['Limiter la taille des réponses', 'Limiter le nombre de requêtes qu\'un client peut effectuer par période', 'Limiter les types de données', 'Limiter les utilisateurs'],
    correct: 1,
    explanation: 'Le rate limiting protège l\'API contre les abus en limitant le nombre de requêtes par client sur une période donnée (ex: 100 requêtes par minute).'
  },
  {
    id: 'ex6_41',
    question: 'Quelle commande Git affiche l\'historique des commits ?',
    options: ['git history', 'git log', 'git commits', 'git timeline'],
    correct: 1,
    explanation: 'git log affiche l\'historique des commits avec hash, auteur, date et message. --oneline donne un format condensé.'
  },
  {
    id: 'ex6_42',
    question: 'Que fait l\'instruction CMD dans un Dockerfile ?',
    options: ['Installe une commande', 'Définit la commande par défaut exécutée au démarrage du conteneur', 'Exécute une commande pendant le build', 'Définit un alias'],
    correct: 1,
    explanation: 'CMD spécifie la commande par défaut exécutée quand le conteneur démarre. Il ne peut y avoir qu\'un seul CMD par Dockerfile.'
  },
  {
    id: 'ex6_43',
    question: 'Qu\'est-ce que JWT (JSON Web Token) ?',
    options: ['Un format de base de données', 'Un standard pour créer des tokens d\'authentification stateless encodés en JSON', 'Un framework JavaScript', 'Un type de cookie'],
    correct: 1,
    explanation: 'JWT est un standard ouvert (RFC 7519) pour transmettre des informations de manière sécurisée entre deux parties sous forme de token signé.'
  },
  {
    id: 'ex6_44',
    question: 'Quel est le rôle de la couche Model dans MVC ?',
    options: ['Afficher les données à l\'utilisateur', 'Gérer les données, la logique métier et les interactions avec la base de données', 'Router les requêtes', 'Gérer l\'authentification'],
    correct: 1,
    explanation: 'Le Model encapsule les données de l\'application et la logique métier. Il interagit avec la base de données et notifie les changements.'
  },
  {
    id: 'ex6_45',
    question: 'Quelle commande Git stocke temporairement des modifications ?',
    options: ['git save', 'git stash', 'git temp', 'git store'],
    correct: 1,
    explanation: 'git stash sauvegarde temporairement les modifications en cours sans les commiter. git stash pop les restaure. Utile pour changer de branche rapidement.'
  },
  {
    id: 'ex6_46',
    question: 'Comment sécuriser une API contre les injections ?',
    options: ['En utilisant uniquement GET', 'En validant et assainissant toutes les entrées utilisateur', 'En désactivant CORS', 'En limitant les requêtes'],
    correct: 1,
    explanation: 'La validation des entrées, les requêtes préparées (paramètres liés), l\'échappement et la sanitization des données protègent contre les injections SQL et XSS.'
  },
  {
    id: 'ex6_47',
    question: 'Qu\'est-ce qu\'un mock en tests unitaires ?',
    options: ['Un faux serveur', 'Un objet simulé qui remplace une dépendance réelle pour isoler le code testé', 'Un type de base de données', 'Un framework de test'],
    correct: 1,
    explanation: 'Un mock est un objet factice qui simule le comportement d\'une dépendance (service, API, BDD) pour tester une unité de code de manière isolée.'
  },
  {
    id: 'ex6_48',
    question: 'Que fait la commande docker exec ?',
    options: ['Crée un conteneur', 'Exécute une commande dans un conteneur en cours d\'exécution', 'Supprime un conteneur', 'Construit une image'],
    correct: 1,
    explanation: 'docker exec permet d\'exécuter une commande dans un conteneur actif. Ex: docker exec -it conteneur bash ouvre un terminal interactif dans le conteneur.'
  },
  {
    id: 'ex6_49',
    question: 'Qu\'est-ce que le déploiement blue-green ?',
    options: ['Un déploiement coloré', 'Une stratégie avec deux environnements identiques pour un basculement sans interruption', 'Un type de test', 'Un outil Docker'],
    correct: 1,
    explanation: 'Le déploiement blue-green maintient deux environnements identiques. Le trafic bascule de l\'ancien (blue) vers le nouveau (green) une fois validé, permettant un rollback instantané.'
  },
  {
    id: 'ex6_50',
    question: 'Quelle est la différence entre git rebase et git merge ?',
    options: ['Aucune différence', 'Rebase réécrit l\'historique en appliquant les commits un par un, merge crée un commit de fusion', 'Merge est plus rapide', 'Rebase est déprécié'],
    correct: 1,
    explanation: 'git merge crée un commit de fusion préservant l\'historique des branches. git rebase réapplique les commits sur la branche cible, créant un historique linéaire.'
  }
]
