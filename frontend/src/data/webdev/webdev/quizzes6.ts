export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

export const quizzes: Record<number, QuizQuestion[]> = {
  238: [
    {
      id: 'q238_1',
      question: 'Quelle commande Git initialise un nouveau dépôt local ?',
      options: ['git start', 'git init', 'git create', 'git new'],
      correct: 1,
      explanation: 'git init crée un nouveau dépôt Git dans le répertoire courant en initialisant le dossier .git qui contient tout l\'historique et la configuration du projet.'
    },
    {
      id: 'q238_2',
      question: 'Quelle est la différence entre git merge et git rebase ?',
      options: [
        'Il n\'y a aucune différence',
        'merge crée un commit de fusion, rebase réécrit l\'historique en déplaçant les commits',
        'rebase est plus rapide que merge',
        'merge supprime la branche source'
      ],
      correct: 1,
      explanation: 'git merge crée un commit de fusion qui préserve l\'historique des deux branches. git rebase déplace les commits d\'une branche sur l\'autre, créant un historique linéaire mais réécrivant les commits.'
    },
    {
      id: 'q238_3',
      question: 'Quelle commande permet de voir l\'état des fichiers modifiés, ajoutés ou supprimés ?',
      options: ['git log', 'git status', 'git diff', 'git show'],
      correct: 1,
      explanation: 'git status affiche l\'état du répertoire de travail : fichiers modifiés, ajoutés au staging (index), non suivis, etc.'
    },
    {
      id: 'q238_4',
      question: 'Comment créer une nouvelle branche et basculer dessus en une seule commande ?',
      options: [
        'git branch -new feature',
        'git checkout -b feature',
        'git create feature',
        'git switch feature --new'
      ],
      correct: 1,
      explanation: 'git checkout -b feature crée la branche "feature" et bascule dessus immédiatement. Depuis Git 2.23, on peut aussi utiliser git switch -c feature.'
    },
    {
      id: 'q238_5',
      question: 'Que fait git stash ?',
      options: [
        'Il supprime les modifications non commitées',
        'Il met de côté temporairement les modifications en cours sans les commiter',
        'Il annule le dernier commit',
        'Il fusionne deux branches'
      ],
      correct: 1,
      explanation: 'git stash sauvegarde les modifications en cours dans une pile temporaire et restaure le répertoire de travail propre. git stash pop les restaure plus tard.'
    },
    {
      id: 'q238_6',
      question: 'Quel fichier permet d\'ignorer certains fichiers du suivi Git ?',
      options: ['.gitconfig', '.gitignore', '.gitexclude', '.gitrules'],
      correct: 1,
      explanation: '.gitignore contient les motifs de fichiers et répertoires à exclure du suivi Git (node_modules/, .env.local, vendor/, etc.).'
    },
    {
      id: 'q238_7',
      question: 'Quelle commande envoie les commits locaux vers le dépôt distant ?',
      options: ['git send', 'git push', 'git upload', 'git sync'],
      correct: 1,
      explanation: 'git push envoie les commits locaux vers le dépôt distant (origin par défaut). git push origin main envoie la branche main vers le remote origin.'
    },
    {
      id: 'q238_8',
      question: 'Comment résoudre un conflit de merge dans Git ?',
      options: [
        'Git résout automatiquement tous les conflits',
        'On édite manuellement les fichiers conflictuels, on supprime les marqueurs de conflit, puis on fait git add et git commit',
        'On supprime la branche en conflit',
        'On utilise git resolve'
      ],
      correct: 1,
      explanation: 'Git marque les conflits avec <<<<<<< HEAD, =======, >>>>>>> branch. Le développeur doit éditer le fichier pour choisir le bon code, puis faire git add et git commit pour finaliser.'
    },
    {
      id: 'q238_9',
      question: 'Qu\'est-ce qu\'une Pull Request (PR) sur GitHub ?',
      options: [
        'Une commande Git pour télécharger du code',
        'Une demande de fusion d\'une branche dans une autre, avec revue de code',
        'Une sauvegarde automatique du dépôt',
        'Un outil de déploiement'
      ],
      correct: 1,
      explanation: 'Une Pull Request est une fonctionnalité de GitHub (pas de Git) qui permet de proposer des modifications, les discuter avec l\'équipe et les fusionner après revue de code.'
    },
    {
      id: 'q238_10',
      question: 'Que fait la commande git log --oneline --graph ?',
      options: [
        'Elle affiche uniquement le dernier commit',
        'Elle affiche l\'historique condensé avec un graphe ASCII des branches',
        'Elle supprime les commits de merge',
        'Elle exporte l\'historique en fichier texte'
      ],
      correct: 1,
      explanation: '--oneline affiche chaque commit sur une seule ligne (hash court + message). --graph ajoute un graphe ASCII montrant les branches et les merges visuellement.'
    }
  ],

  239: [
    {
      id: 'q239_1',
      question: 'Qu\'est-ce qu\'un conteneur Docker ?',
      options: [
        'Une machine virtuelle complète',
        'Un processus isolé qui partage le noyau de l\'hôte et contient une application avec ses dépendances',
        'Un serveur physique',
        'Un fichier de configuration'
      ],
      correct: 1,
      explanation: 'Un conteneur est un processus isolé (pas une VM) qui utilise le noyau du système hôte. Il embarque l\'application et ses dépendances, garantissant un comportement identique partout.'
    },
    {
      id: 'q239_2',
      question: 'Quelle est la différence entre une image Docker et un conteneur ?',
      options: [
        'Il n\'y a aucune différence',
        'Une image est un modèle en lecture seule, un conteneur est une instance en exécution de cette image',
        'Un conteneur est plus léger qu\'une image',
        'Une image ne peut créer qu\'un seul conteneur'
      ],
      correct: 1,
      explanation: 'Une image Docker est un blueprint immuable (couches en lecture seule). Un conteneur est une instance en cours d\'exécution de cette image avec une couche en écriture supplémentaire.'
    },
    {
      id: 'q239_3',
      question: 'Quelle instruction Dockerfile définit l\'image de base ?',
      options: ['BASE', 'FROM', 'IMAGE', 'USE'],
      correct: 1,
      explanation: 'FROM est toujours la première instruction d\'un Dockerfile. Elle définit l\'image de base à partir de laquelle construire. Exemple : FROM php:8.3-fpm.'
    },
    {
      id: 'q239_4',
      question: 'Quelle instruction Dockerfile permet de copier des fichiers depuis l\'hôte vers l\'image ?',
      options: ['MOVE', 'COPY', 'ADD', 'COPY et ADD'],
      correct: 3,
      explanation: 'COPY et ADD copient des fichiers dans l\'image. COPY est recommandé pour les copies simples. ADD a des fonctionnalités supplémentaires (extraction d\'archives, URLs) mais est moins prévisible.'
    },
    {
      id: 'q239_5',
      question: 'Que fait l\'instruction EXPOSE 8080 dans un Dockerfile ?',
      options: [
        'Elle ouvre le port 8080 sur le réseau externe',
        'Elle documente que le conteneur écoute sur le port 8080, sans le publier réellement',
        'Elle bloque le port 8080',
        'Elle redirige le port 8080 vers le port 80'
      ],
      correct: 1,
      explanation: 'EXPOSE est purement documentaire. Il indique aux utilisateurs que le conteneur écoute sur ce port. Pour publier réellement le port, il faut utiliser -p lors du docker run.'
    },
    {
      id: 'q239_6',
      question: 'Quelle commande construit une image Docker à partir d\'un Dockerfile ?',
      options: [
        'docker create -t monimage .',
        'docker build -t monimage .',
        'docker make -t monimage .',
        'docker compile -t monimage .'
      ],
      correct: 1,
      explanation: 'docker build -t monimage . construit une image à partir du Dockerfile dans le répertoire courant (.) et la tague avec le nom "monimage".'
    },
    {
      id: 'q239_7',
      question: 'Qu\'est-ce qu\'un volume Docker ?',
      options: [
        'Un espace disque supplémentaire sur l\'hôte',
        'Un mécanisme de persistance des données qui survit à la suppression du conteneur',
        'Un réseau virtuel entre conteneurs',
        'Un fichier de configuration'
      ],
      correct: 1,
      explanation: 'Les volumes permettent de persister les données au-delà du cycle de vie d\'un conteneur. Sans volume, les données sont perdues quand le conteneur est supprimé.'
    },
    {
      id: 'q239_8',
      question: 'Quelle est la différence entre CMD et ENTRYPOINT dans un Dockerfile ?',
      options: [
        'Ils sont strictement identiques',
        'CMD définit la commande par défaut (remplaçable), ENTRYPOINT définit le processus principal (non remplaçable facilement)',
        'ENTRYPOINT est exécuté avant CMD',
        'CMD ne fonctionne qu\'avec des scripts shell'
      ],
      correct: 1,
      explanation: 'ENTRYPOINT définit l\'exécutable principal du conteneur. CMD fournit les arguments par défaut. CMD peut être remplacé via docker run, ENTRYPOINT reste fixe (sauf avec --entrypoint).'
    },
    {
      id: 'q239_9',
      question: 'Quelle instruction Dockerfile définit le répertoire de travail par défaut ?',
      options: ['DIR', 'WORKDIR', 'CD', 'CHDIR'],
      correct: 1,
      explanation: 'WORKDIR /app définit le répertoire de travail pour les instructions suivantes (RUN, COPY, CMD, etc.). Si le répertoire n\'existe pas, il est créé automatiquement.'
    },
    {
      id: 'q239_10',
      question: 'Pourquoi est-il recommandé de combiner les commandes RUN avec && dans un Dockerfile ?',
      options: [
        'Pour que le script s\'exécute plus vite',
        'Pour réduire le nombre de couches (layers) dans l\'image finale',
        'Pour éviter les erreurs de syntaxe',
        'C\'est obligatoire sinon le build échoue'
      ],
      correct: 1,
      explanation: 'Chaque instruction RUN crée une nouvelle couche dans l\'image. Combiner les commandes avec && (ex: RUN apt update && apt install -y curl && rm -rf /var/lib/apt/lists/*) réduit le nombre de couches et la taille de l\'image.'
    }
  ],

  240: [
    {
      id: 'q240_1',
      question: 'Quel est le rôle principal de Docker Compose ?',
      options: [
        'Construire des images Docker plus rapidement',
        'Définir et gérer des applications multi-conteneurs avec un fichier YAML',
        'Déployer des conteneurs en production',
        'Sauvegarder les volumes Docker'
      ],
      correct: 1,
      explanation: 'Docker Compose permet de définir plusieurs services (conteneurs), réseaux et volumes dans un fichier docker-compose.yml, puis de les démarrer ensemble avec une seule commande.'
    },
    {
      id: 'q240_2',
      question: 'Quelle commande démarre tous les services définis dans docker-compose.yml en arrière-plan ?',
      options: [
        'docker-compose start',
        'docker-compose up -d',
        'docker-compose run --background',
        'docker-compose launch -d'
      ],
      correct: 1,
      explanation: 'docker-compose up -d démarre tous les services définis dans le fichier. Le flag -d (detached) les lance en arrière-plan. Sans -d, les logs s\'affichent dans le terminal.'
    },
    {
      id: 'q240_3',
      question: 'Comment définir une variable d\'environnement pour un service dans docker-compose.yml ?',
      options: [
        'vars: [DB_HOST=localhost]',
        'environment: - DB_HOST=localhost (ou via env_file)',
        'env: DB_HOST=localhost',
        'config: DB_HOST=localhost'
      ],
      correct: 1,
      explanation: 'La clé environment accepte des variables en format liste (- DB_HOST=localhost) ou dictionnaire (DB_HOST: localhost). env_file permet de charger les variables depuis un fichier .env.'
    },
    {
      id: 'q240_4',
      question: 'Quel est le rôle de la clé "depends_on" dans docker-compose.yml ?',
      options: [
        'Elle installe des dépendances dans le conteneur',
        'Elle définit l\'ordre de démarrage des services',
        'Elle crée des liens réseau entre services',
        'Elle partage des volumes entre services'
      ],
      correct: 1,
      explanation: 'depends_on définit les dépendances entre services. Docker Compose démarre les services dans le bon ordre, mais n\'attend pas que le service dépendant soit "prêt" (healthcheck nécessaire pour cela).'
    },
    {
      id: 'q240_5',
      question: 'Comment les services communiquent-ils entre eux dans un réseau Docker Compose ?',
      options: [
        'Via leur adresse IP uniquement',
        'Via le nom du service comme nom d\'hôte DNS',
        'Ils ne peuvent pas communiquer',
        'Via des fichiers partagés'
      ],
      correct: 1,
      explanation: 'Docker Compose crée un réseau par défaut et les services peuvent se joindre via leur nom de service. Exemple : le service "app" peut accéder à "db" via l\'hôte "db" (mysql:host=db).'
    },
    {
      id: 'q240_6',
      question: 'Quel fichier est automatiquement chargé par Docker Compose pour les variables d\'environnement ?',
      options: ['config.env', '.env', 'docker.env', 'environment.conf'],
      correct: 1,
      explanation: 'Docker Compose charge automatiquement le fichier .env situé à côté du docker-compose.yml. Les variables peuvent être référencées dans le compose avec ${VARIABLE}.'
    },
    {
      id: 'q240_7',
      question: 'Quelle commande permet de voir les logs de tous les services Docker Compose ?',
      options: [
        'docker-compose output',
        'docker-compose logs',
        'docker-compose show-logs',
        'docker-compose debug'
      ],
      correct: 1,
      explanation: 'docker-compose logs affiche les logs de tous les services. docker-compose logs -f suit les logs en temps réel. docker-compose logs service_name filtre par service.'
    },
    {
      id: 'q240_8',
      question: 'Comment monter un volume nommé dans docker-compose.yml ?',
      options: [
        'mount: db_data:/var/lib/mysql',
        'volumes: - db_data:/var/lib/mysql (avec déclaration dans la section volumes:)',
        'disk: db_data:/var/lib/mysql',
        'storage: db_data:/var/lib/mysql'
      ],
      correct: 1,
      explanation: 'On déclare le volume dans la section volumes du service (- db_data:/var/lib/mysql) ET dans la section volumes: globale du fichier pour créer un volume nommé persistant.'
    },
    {
      id: 'q240_9',
      question: 'Quelle commande arrête et supprime tous les conteneurs, réseaux et volumes créés par Docker Compose ?',
      options: [
        'docker-compose stop',
        'docker-compose down -v',
        'docker-compose destroy',
        'docker-compose remove --all'
      ],
      correct: 1,
      explanation: 'docker-compose down arrête et supprime les conteneurs et réseaux. Le flag -v supprime aussi les volumes nommés. Sans -v, les volumes sont préservés.'
    },
    {
      id: 'q240_10',
      question: 'Comment exposer un port d\'un service Docker Compose vers l\'hôte ?',
      options: [
        'expose: "8080:80"',
        'ports: - "8080:80"',
        'publish: "8080:80"',
        'forward: "8080:80"'
      ],
      correct: 1,
      explanation: 'La clé ports avec le format "hôte:conteneur" publie le port du conteneur sur l\'hôte. "8080:80" rend le port 80 du conteneur accessible sur le port 8080 de l\'hôte.'
    }
  ],

  241: [
    {
      id: 'q241_1',
      question: 'Que signifie MVC ?',
      options: [
        'Main View Component',
        'Model View Controller',
        'Module Version Control',
        'Managed Virtual Container'
      ],
      correct: 1,
      explanation: 'MVC signifie Model View Controller. C\'est un patron d\'architecture qui sépare l\'application en trois couches : les données (Model), l\'affichage (View) et la logique de traitement (Controller).'
    },
    {
      id: 'q241_2',
      question: 'Quel est le rôle du Modèle dans le pattern MVC ?',
      options: [
        'Afficher les données à l\'utilisateur',
        'Gérer les données, la logique métier et l\'accès à la base de données',
        'Recevoir les requêtes HTTP',
        'Router les URLs vers les bons contrôleurs'
      ],
      correct: 1,
      explanation: 'Le Modèle gère les données de l\'application, la logique métier et les interactions avec la base de données. Il est indépendant de l\'interface utilisateur.'
    },
    {
      id: 'q241_3',
      question: 'Quel est le rôle du Contrôleur dans le pattern MVC ?',
      options: [
        'Afficher le HTML',
        'Stocker les données en base',
        'Recevoir les requêtes, interagir avec le Modèle et choisir la Vue à afficher',
        'Gérer les styles CSS'
      ],
      correct: 2,
      explanation: 'Le Contrôleur est l\'intermédiaire : il reçoit la requête utilisateur, appelle le Modèle pour traiter les données, puis sélectionne la Vue appropriée pour la réponse.'
    },
    {
      id: 'q241_4',
      question: 'Pourquoi le principe de séparation des responsabilités (Separation of Concerns) est-il important ?',
      options: [
        'Il rend le code plus court',
        'Il permet de modifier une couche sans affecter les autres, facilitant maintenance et tests',
        'Il est obligatoire pour utiliser PHP',
        'Il accélère l\'exécution du code'
      ],
      correct: 1,
      explanation: 'La séparation des responsabilités permet de modifier l\'interface sans toucher à la logique métier, de changer de base de données sans réécrire les vues, et de tester chaque couche indépendamment.'
    },
    {
      id: 'q241_5',
      question: 'Dans Symfony, quel composant joue le rôle de "Vue" dans le pattern MVC ?',
      options: ['Les entités Doctrine', 'Les templates Twig', 'Les contrôleurs', 'Les services'],
      correct: 1,
      explanation: 'Les templates Twig sont la couche Vue de Symfony. Ils sont responsables de l\'affichage et reçoivent des données du contrôleur sans contenir de logique métier.'
    },
    {
      id: 'q241_6',
      question: 'Quel anti-pattern consiste à mettre toute la logique métier dans le contrôleur ?',
      options: [
        'Thin Model',
        'Fat Controller (ou God Controller)',
        'Lazy Loading',
        'Spaghetti Code'
      ],
      correct: 1,
      explanation: 'Le Fat Controller concentre trop de logique dans le contrôleur, le rendant difficile à maintenir et tester. La bonne pratique est de déléguer la logique métier à des services.'
    },
    {
      id: 'q241_7',
      question: 'Comment Symfony applique-t-il le principe de séparation des responsabilités au-delà du MVC classique ?',
      options: [
        'Il n\'applique aucun principe supplémentaire',
        'Via les services, l\'injection de dépendances et les événements qui découplent les composants',
        'En regroupant tout le code dans un seul fichier',
        'En utilisant uniquement des fonctions globales'
      ],
      correct: 1,
      explanation: 'Symfony va au-delà du MVC avec des services (logique métier), l\'injection de dépendances (couplage faible), les événements (découplage) et les Voters (autorisation), chacun ayant une responsabilité claire.'
    },
    {
      id: 'q241_8',
      question: 'Quel est le rôle de la Vue dans le pattern MVC ?',
      options: [
        'Exécuter les requêtes SQL',
        'Présenter les données à l\'utilisateur sous forme d\'interface',
        'Valider les données du formulaire',
        'Gérer l\'authentification'
      ],
      correct: 1,
      explanation: 'La Vue est responsable de la présentation des données. Elle reçoit les données du Contrôleur et les affiche à l\'utilisateur (HTML, JSON, XML, etc.) sans contenir de logique métier.'
    },
    {
      id: 'q241_9',
      question: 'Quel principe SOLID est le plus lié au pattern MVC ?',
      options: [
        'Open/Closed Principle',
        'Single Responsibility Principle (SRP)',
        'Liskov Substitution Principle',
        'Dependency Inversion Principle'
      ],
      correct: 1,
      explanation: 'Le SRP (principe de responsabilité unique) stipule qu\'une classe ne doit avoir qu\'une seule raison de changer. MVC applique ce principe en séparant données, logique et affichage.'
    },
    {
      id: 'q241_10',
      question: 'Pourquoi ne devrait-on jamais écrire de requêtes SQL directement dans un contrôleur Symfony ?',
      options: [
        'Ce n\'est pas techniquement possible',
        'Cela viole la séparation des responsabilités : le contrôleur ne devrait pas connaître les détails de la base de données',
        'Les requêtes SQL sont plus lentes dans un contrôleur',
        'Symfony interdit les requêtes SQL'
      ],
      correct: 1,
      explanation: 'Les requêtes SQL dans le contrôleur violent le SRP et le pattern MVC. La logique d\'accès aux données doit être dans les repositories (Modèle), permettant la réutilisation et les tests.'
    }
  ],

  242: [
    {
      id: 'q242_1',
      question: 'Que signifie REST dans le contexte des API ?',
      options: [
        'Remote Execution and State Transfer',
        'Representational State Transfer',
        'Request-Event-State-Transfer',
        'Resource Extraction and Storage Technology'
      ],
      correct: 1,
      explanation: 'REST (Representational State Transfer) est un style d\'architecture pour les API web, basé sur les méthodes HTTP, les URLs comme identifiants de ressources et les représentations (JSON, XML).'
    },
    {
      id: 'q242_2',
      question: 'Quelle méthode HTTP est utilisée pour créer une nouvelle ressource dans une API REST ?',
      options: ['GET', 'PUT', 'POST', 'PATCH'],
      correct: 2,
      explanation: 'POST est utilisé pour créer une nouvelle ressource. GET lit, PUT remplace entièrement, PATCH modifie partiellement, DELETE supprime.'
    },
    {
      id: 'q242_3',
      question: 'Quel code de statut HTTP indique qu\'une ressource a été créée avec succès ?',
      options: ['200 OK', '201 Created', '204 No Content', '301 Moved'],
      correct: 1,
      explanation: '201 Created indique que la requête a réussi et qu\'une nouvelle ressource a été créée. L\'en-tête Location contient généralement l\'URL de la nouvelle ressource.'
    },
    {
      id: 'q242_4',
      question: 'Qu\'est-ce que Postman dans le contexte du développement d\'API ?',
      options: [
        'Un framework de développement d\'API',
        'Un outil graphique pour tester et documenter les API en envoyant des requêtes HTTP',
        'Un serveur d\'API',
        'Un format de données comme JSON'
      ],
      correct: 1,
      explanation: 'Postman est un outil permettant de construire, tester et documenter des API. Il permet d\'envoyer des requêtes HTTP (GET, POST, etc.) avec des headers, body et paramètres personnalisés.'
    },
    {
      id: 'q242_5',
      question: 'Quelle est la convention REST correcte pour l\'URL qui retourne la liste des utilisateurs ?',
      options: [
        'GET /getUsers',
        'GET /api/users',
        'POST /api/listUsers',
        'GET /api/user/all'
      ],
      correct: 1,
      explanation: 'En REST, les URLs utilisent des noms au pluriel pour les collections (/users) et les méthodes HTTP définissent l\'action. GET /api/users retourne la liste, GET /api/users/42 retourne un utilisateur.'
    },
    {
      id: 'q242_6',
      question: 'Qu\'est-ce que la spécification OpenAPI (anciennement Swagger) ?',
      options: [
        'Un langage de programmation pour les API',
        'Un standard de description d\'API REST (endpoints, paramètres, réponses) au format YAML/JSON',
        'Un outil de test de performance',
        'Un protocole réseau'
      ],
      correct: 1,
      explanation: 'OpenAPI est un standard pour décrire les API REST de manière lisible par les machines et les humains. Il permet de générer de la documentation interactive, des SDK et des mocks.'
    },
    {
      id: 'q242_7',
      question: 'Quelle est la différence entre PUT et PATCH dans une API REST ?',
      options: [
        'Ils sont identiques',
        'PUT remplace entièrement la ressource, PATCH modifie partiellement',
        'PATCH est plus rapide',
        'PUT ne peut modifier que les champs texte'
      ],
      correct: 1,
      explanation: 'PUT remplace la totalité de la ressource (tous les champs doivent être fournis). PATCH ne modifie que les champs spécifiés dans le corps de la requête.'
    },
    {
      id: 'q242_8',
      question: 'Quel code de statut HTTP indique que la requête est invalide (données mal formées) ?',
      options: ['401 Unauthorized', '403 Forbidden', '400 Bad Request', '404 Not Found'],
      correct: 2,
      explanation: '400 Bad Request signifie que le serveur ne peut pas traiter la requête car elle est mal formée (JSON invalide, champs manquants, données de validation échouées).'
    },
    {
      id: 'q242_9',
      question: 'Que signifie le terme "stateless" dans le contexte REST ?',
      options: [
        'L\'API ne stocke pas de données',
        'Chaque requête contient toutes les informations nécessaires, le serveur ne conserve pas d\'état de session',
        'L\'API n\'a pas de routes',
        'Le serveur ne renvoie pas de réponse'
      ],
      correct: 1,
      explanation: 'REST est stateless : le serveur ne conserve pas de session entre les requêtes. Chaque requête doit contenir toutes les informations (token d\'authentification, paramètres) nécessaires à son traitement.'
    },
    {
      id: 'q242_10',
      question: 'Comment structurer les réponses d\'erreur dans une API REST de manière professionnelle ?',
      options: [
        'Retourner un simple texte "Erreur"',
        'Retourner un objet JSON avec un code d\'erreur, un message lisible et éventuellement des détails de validation',
        'Retourner toujours un code 200 avec un champ "error"',
        'Ne pas retourner de corps dans les réponses d\'erreur'
      ],
      correct: 1,
      explanation: 'Les bonnes pratiques recommandent de retourner un JSON structuré : {"code": 422, "message": "Validation failed", "errors": [{"field": "email", "message": "Email invalide"}]} avec le code HTTP approprié.'
    }
  ],

  243: [
    {
      id: 'q243_1',
      question: 'Qu\'est-ce que PHPUnit ?',
      options: [
        'Un framework PHP complet',
        'Le framework de tests unitaires standard pour PHP',
        'Un outil de déploiement PHP',
        'Un IDE pour PHP'
      ],
      correct: 1,
      explanation: 'PHPUnit est le framework de tests unitaires de référence pour PHP. Il permet d\'écrire des tests automatisés pour vérifier le comportement de fonctions, méthodes et classes.'
    },
    {
      id: 'q243_2',
      question: 'Que signifie TDD (Test-Driven Development) ?',
      options: [
        'Tester après le développement',
        'Écrire les tests avant le code, puis coder pour faire passer les tests',
        'Tester uniquement en production',
        'Développer sans tests'
      ],
      correct: 1,
      explanation: 'Le TDD suit le cycle Rouge-Vert-Refactor : 1) écrire un test qui échoue (rouge), 2) écrire le minimum de code pour le faire passer (vert), 3) refactorer en gardant les tests verts.'
    },
    {
      id: 'q243_3',
      question: 'Quelle méthode PHPUnit vérifie qu\'une valeur est égale à une valeur attendue ?',
      options: [
        '$this->assertSame()',
        '$this->assertEquals()',
        '$this->check()',
        '$this->verify()'
      ],
      correct: 1,
      explanation: 'assertEquals() vérifie l\'égalité avec une comparaison lâche (==). assertSame() vérifie avec une comparaison stricte (===, même type). Les deux sont des assertions PHPUnit.'
    },
    {
      id: 'q243_4',
      question: 'Quelle est la différence entre un test unitaire et un test fonctionnel ?',
      options: [
        'Il n\'y a aucune différence',
        'Un test unitaire teste une unité isolée (fonction/classe), un test fonctionnel teste un parcours complet (requête-réponse)',
        'Les tests fonctionnels sont plus rapides',
        'Les tests unitaires ne fonctionnent qu\'en PHP'
      ],
      correct: 1,
      explanation: 'Un test unitaire vérifie une méthode ou classe de manière isolée (avec des mocks). Un test fonctionnel simule une requête HTTP complète et vérifie la réponse, testant l\'intégration des composants.'
    },
    {
      id: 'q243_5',
      question: 'Comment nommer une méthode de test dans PHPUnit ?',
      options: [
        'Avec le préfixe "check_"',
        'Avec le préfixe "test" ou l\'attribut #[Test]',
        'Avec le suffixe "_test"',
        'Avec le préfixe "verify_"'
      ],
      correct: 1,
      explanation: 'Les méthodes de test doivent commencer par "test" (testCalculTotal) ou être annotées avec l\'attribut #[Test]. La classe doit étendre TestCase.'
    },
    {
      id: 'q243_6',
      question: 'Qu\'est-ce qu\'un mock (objet simulé) dans le contexte des tests ?',
      options: [
        'Un test qui échoue volontairement',
        'Un objet factice qui simule le comportement d\'une dépendance pour isoler le code testé',
        'Un outil de performance',
        'Un type de base de données de test'
      ],
      correct: 1,
      explanation: 'Un mock remplace une dépendance réelle (base de données, API externe) par un objet contrôlé. Cela permet de tester une classe de manière isolée, sans dépendre de services externes.'
    },
    {
      id: 'q243_7',
      question: 'Quelle commande lance les tests PHPUnit dans un projet Symfony ?',
      options: [
        'php bin/console test',
        'php bin/phpunit ou php vendor/bin/phpunit',
        'phpunit run',
        'symfony test:run'
      ],
      correct: 1,
      explanation: 'php bin/phpunit (installé par le Symfony PHPUnit Bridge) ou php vendor/bin/phpunit (installation standard via Composer) lance l\'exécution de tous les tests du projet.'
    },
    {
      id: 'q243_8',
      question: 'Comment tester qu\'une méthode lève une exception spécifique en PHPUnit ?',
      options: [
        'try { $method(); } catch { pass; }',
        '$this->expectException(InvalidArgumentException::class)',
        '$this->assertThrows(InvalidArgumentException::class)',
        '$this->catchException(InvalidArgumentException::class)'
      ],
      correct: 1,
      explanation: 'expectException() est appelée avant le code qui doit lever l\'exception. PHPUnit vérifie que l\'exception est bien levée avec la bonne classe. Si non, le test échoue.'
    },
    {
      id: 'q243_9',
      question: 'Qu\'est-ce que le code coverage (couverture de code) ?',
      options: [
        'Le nombre de fichiers dans le projet',
        'Le pourcentage de code source exécuté lors de l\'exécution des tests',
        'Le nombre de tests écrits',
        'Le temps d\'exécution des tests'
      ],
      correct: 1,
      explanation: 'La couverture de code mesure le pourcentage de lignes (ou branches) de code exécutées par les tests. 100% ne garantit pas l\'absence de bugs, mais une faible couverture signale des zones non testées.'
    },
    {
      id: 'q243_10',
      question: 'Dans le cycle TDD, que fait-on après avoir écrit un test qui passe (vert) ?',
      options: [
        'On écrit le prochain test immédiatement',
        'On refactore le code en s\'assurant que les tests restent verts',
        'On supprime le test',
        'On passe en production'
      ],
      correct: 1,
      explanation: 'Après le vert, l\'étape "Refactor" consiste à améliorer la qualité du code (nommage, duplication, structure) tout en vérifiant que tous les tests continuent de passer.'
    }
  ],

  244: [
    {
      id: 'q244_1',
      question: 'Quel serveur web est le plus couramment utilisé avec PHP-FPM en production ?',
      options: ['Apache uniquement', 'Nginx', 'IIS', 'Tomcat'],
      correct: 1,
      explanation: 'Nginx est le serveur web le plus utilisé avec PHP-FPM (FastCGI Process Manager). Il sert les fichiers statiques directement et transmet les requêtes PHP à PHP-FPM via FastCGI.'
    },
    {
      id: 'q244_2',
      question: 'Que fait un certificat SSL/TLS sur un site web ?',
      options: [
        'Il accélère le chargement des pages',
        'Il chiffre les communications entre le navigateur et le serveur (HTTPS)',
        'Il protège contre les virus',
        'Il compresse les fichiers'
      ],
      correct: 1,
      explanation: 'Un certificat SSL/TLS active le protocole HTTPS, chiffrant les données échangées entre le client et le serveur. Let\'s Encrypt fournit des certificats gratuits avec renouvellement automatique.'
    },
    {
      id: 'q244_3',
      question: 'Que signifie CI/CD ?',
      options: [
        'Code Integration / Code Delivery',
        'Continuous Integration / Continuous Deployment (ou Delivery)',
        'Central Infrastructure / Cloud Deployment',
        'Complete Implementation / Complete Documentation'
      ],
      correct: 1,
      explanation: 'CI (Continuous Integration) : les commits sont automatiquement testés et fusionnés. CD (Continuous Deployment/Delivery) : le code validé est automatiquement déployé en production ou préparé pour le déploiement.'
    },
    {
      id: 'q244_4',
      question: 'Quelle commande Symfony bascule l\'application en mode production ?',
      options: [
        'php bin/console prod:enable',
        'APP_ENV=prod dans le fichier .env.local',
        'php bin/console set:env prod',
        'symfony switch:prod'
      ],
      correct: 1,
      explanation: 'On définit APP_ENV=prod dans .env.local sur le serveur. En production, il faut aussi vider le cache (cache:clear --env=prod) et installer les dépendances sans les dev (composer install --no-dev).'
    },
    {
      id: 'q244_5',
      question: 'Quel outil permet d\'obtenir un certificat SSL gratuit et de le renouveler automatiquement ?',
      options: ['OpenSSL', 'Let\'s Encrypt (Certbot)', 'SSL-Manager', 'FreeSSL'],
      correct: 1,
      explanation: 'Let\'s Encrypt est une autorité de certification gratuite. Certbot est l\'outil qui automatise l\'obtention et le renouvellement des certificats. La commande certbot --nginx configure tout automatiquement.'
    },
    {
      id: 'q244_6',
      question: 'Quel est le rôle d\'un reverse proxy Nginx ?',
      options: [
        'Héberger des bases de données',
        'Recevoir les requêtes et les transmettre aux services backend (PHP-FPM, Node.js, etc.)',
        'Compiler le code PHP',
        'Gérer les utilisateurs du système'
      ],
      correct: 1,
      explanation: 'Un reverse proxy reçoit les requêtes externes sur les ports 80/443, gère le SSL, la compression, le cache statique, puis transmet les requêtes dynamiques au service backend approprié.'
    },
    {
      id: 'q244_7',
      question: 'Dans un pipeline CI/CD avec GitHub Actions, où définit-on les étapes du pipeline ?',
      options: [
        'Dans le fichier README.md',
        'Dans un fichier YAML dans .github/workflows/',
        'Dans le fichier composer.json',
        'Dans les paramètres du repository uniquement'
      ],
      correct: 1,
      explanation: 'Les workflows GitHub Actions sont définis dans des fichiers YAML dans .github/workflows/. Chaque fichier décrit les événements déclencheurs (push, PR) et les jobs/étapes à exécuter.'
    },
    {
      id: 'q244_8',
      question: 'Quelle commande permet de vérifier la configuration Nginx avant de la recharger ?',
      options: [
        'nginx -t',
        'nginx --check',
        'nginx -v',
        'nginx --validate'
      ],
      correct: 0,
      explanation: 'nginx -t teste la syntaxe des fichiers de configuration et vérifie leur validité sans redémarrer le serveur. C\'est une étape indispensable avant tout rechargement avec nginx -s reload.'
    },
    {
      id: 'q244_9',
      question: 'Quel outil de monitoring permet de surveiller les logs et l\'état d\'une application en production ?',
      options: [
        'PHPUnit',
        'Des outils comme Prometheus + Grafana, ou des services comme Sentry pour les erreurs',
        'Composer',
        'Doctrine'
      ],
      correct: 1,
      explanation: 'En production, on utilise des outils de monitoring : Prometheus/Grafana pour les métriques, Sentry pour le suivi d\'erreurs, ELK Stack ou Loki pour les logs centralisés.'
    },
    {
      id: 'q244_10',
      question: 'Pourquoi est-il important de ne pas exposer le fichier .env en production ?',
      options: [
        'Il ralentit le serveur',
        'Il contient les secrets (clés API, mots de passe BDD, APP_SECRET) qui compromettraient la sécurité',
        'Il empêche le cache de fonctionner',
        'Il est trop volumineux'
      ],
      correct: 1,
      explanation: 'Le fichier .env contient des informations sensibles (DATABASE_URL, APP_SECRET, clés API). S\'il est accessible publiquement, un attaquant peut compromettre la base de données et toute l\'application.'
    }
  ]
}
