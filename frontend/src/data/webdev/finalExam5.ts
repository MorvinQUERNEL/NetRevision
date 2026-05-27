export interface ExamQuestion {
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

export const finalExamQuestions: ExamQuestion[] = [
  {
    id: 'ex5_1',
    question: 'Qu\'est-ce que Symfony ?',
    options: ['Un CMS comme WordPress', 'Un framework PHP pour construire des applications web robustes', 'Un langage de programmation', 'Un serveur web'],
    correct: 1,
    explanation: 'Symfony est un framework PHP open source qui fournit un ensemble de composants réutilisables et une architecture MVC pour développer des applications web professionnelles.'
  },
  {
    id: 'ex5_2',
    question: 'Quel outil CLI installe et gère un projet Symfony ?',
    options: ['npm', 'composer', 'artisan', 'webpack'],
    correct: 1,
    explanation: 'Composer est le gestionnaire de dépendances PHP utilisé pour créer et gérer les projets Symfony (composer create-project symfony/skeleton).'
  },
  {
    id: 'ex5_3',
    question: 'Quel fichier Symfony définit les routes de l\'application ?',
    options: ['routes.php', 'config/routes.yaml ou les annotations/attributs dans les contrôleurs', 'web.config', 'routing.json'],
    correct: 1,
    explanation: 'Les routes peuvent être définies dans config/routes.yaml, en annotations PHP ou via les attributs #[Route] (recommandé depuis Symfony 6).'
  },
  {
    id: 'ex5_4',
    question: 'Quel attribut PHP définit une route dans un contrôleur Symfony ?',
    options: ['@Route', '#[Route("/chemin")]', '#[Path("/chemin")]', '@Mapping("/chemin")'],
    correct: 1,
    explanation: 'L\'attribut #[Route("/chemin")] (PHP 8) définit la route directement au-dessus de la méthode du contrôleur. Les annotations @Route sont dépréciées.'
  },
  {
    id: 'ex5_5',
    question: 'Qu\'est-ce que Twig dans Symfony ?',
    options: ['Un ORM', 'Un moteur de templates pour générer du HTML', 'Un composant de sécurité', 'Un gestionnaire de formulaires'],
    correct: 1,
    explanation: 'Twig est le moteur de templates de Symfony. Il utilise une syntaxe claire ({{ }}, {% %}) pour séparer la logique de la présentation.'
  },
  {
    id: 'ex5_6',
    question: 'Comment afficher une variable dans un template Twig ?',
    options: ['<?= $variable ?>', '{{ variable }}', '<%= variable %>', '${variable}'],
    correct: 1,
    explanation: 'En Twig, {{ variable }} affiche la valeur d\'une variable. {% %} est pour la logique (if, for) et {# #} pour les commentaires.'
  },
  {
    id: 'ex5_7',
    question: 'Qu\'est-ce que Doctrine dans Symfony ?',
    options: ['Un moteur de templates', 'Un ORM (Object-Relational Mapping) pour interagir avec la base de données', 'Un composant de routage', 'Un système de cache'],
    correct: 1,
    explanation: 'Doctrine est l\'ORM de Symfony qui mappe les objets PHP aux tables de la base de données, permettant de manipuler les données sans écrire de SQL.'
  },
  {
    id: 'ex5_8',
    question: 'Quelle commande Symfony crée une entité Doctrine ?',
    options: ['php bin/console make:entity', 'php bin/console create:model', 'symfony new entity', 'doctrine:generate:entity'],
    correct: 0,
    explanation: 'La commande make:entity du MakerBundle génère une classe d\'entité PHP avec ses propriétés, getters, setters et les annotations/attributs Doctrine.'
  },
  {
    id: 'ex5_9',
    question: 'Que fait la commande doctrine:migrations:migrate ?',
    options: ['Crée une nouvelle entité', 'Exécute les migrations pour mettre à jour le schéma de la base de données', 'Supprime la base de données', 'Génère des données de test'],
    correct: 1,
    explanation: 'Cette commande applique les migrations en attente pour synchroniser le schéma de la base de données avec les entités PHP.'
  },
  {
    id: 'ex5_10',
    question: 'Comment créer un formulaire Symfony ?',
    options: ['En écrivant du HTML directement', 'Avec la commande make:form et la classe FormType', 'Avec un plugin jQuery', 'En utilisant uniquement Twig'],
    correct: 1,
    explanation: 'make:form génère une classe FormType qui définit les champs du formulaire. Le contrôleur crée le formulaire et Twig l\'affiche.'
  },
  {
    id: 'ex5_11',
    question: 'Quel est le rôle du composant Security de Symfony ?',
    options: ['Chiffrer les fichiers', 'Gérer l\'authentification et l\'autorisation des utilisateurs', 'Sécuriser le serveur web', 'Bloquer les attaques DDoS'],
    correct: 1,
    explanation: 'Le composant Security gère l\'authentification (qui est l\'utilisateur), l\'autorisation (a-t-il le droit), les firewalls et les voters.'
  },
  {
    id: 'ex5_12',
    question: 'Quelle commande crée un contrôleur Symfony ?',
    options: ['php bin/console make:controller', 'symfony generate controller', 'composer make controller', 'php artisan make:controller'],
    correct: 0,
    explanation: 'make:controller génère un contrôleur avec une méthode index, un template Twig associé et la route configurée par attribut.'
  },
  {
    id: 'ex5_13',
    question: 'Comment Twig gère-t-il l\'héritage de templates ?',
    options: ['Avec include uniquement', 'Avec extends pour hériter d\'un layout et block pour redéfinir les sections', 'Avec import', 'L\'héritage n\'existe pas en Twig'],
    correct: 1,
    explanation: 'Un template enfant utilise {% extends "base.html.twig" %} pour hériter du layout parent et {% block content %}...{% endblock %} pour redéfinir les sections.'
  },
  {
    id: 'ex5_14',
    question: 'Qu\'est-ce que le Repository en Doctrine ?',
    options: ['Le dépôt Git du projet', 'Une classe dédiée aux requêtes de base de données pour une entité', 'Un dossier de stockage', 'Un gestionnaire de fichiers'],
    correct: 1,
    explanation: 'Le Repository est une classe qui contient les méthodes de requête spécifiques à une entité (findBy, findOneBy, requêtes personnalisées avec QueryBuilder).'
  },
  {
    id: 'ex5_15',
    question: 'Quel type de champ Symfony valide automatiquement un email ?',
    options: ['TextType', 'EmailType', 'StringType', 'InputType'],
    correct: 1,
    explanation: 'EmailType rend un input de type email avec validation HTML5 et côté serveur. Symfony propose de nombreux types de champs spécialisés.'
  },
  {
    id: 'ex5_16',
    question: 'Comment configurer la connexion à la base de données dans Symfony ?',
    options: ['Dans config/database.php', 'Dans le fichier .env avec la variable DATABASE_URL', 'Dans composer.json', 'Dans public/index.php'],
    correct: 1,
    explanation: 'La variable DATABASE_URL dans le fichier .env définit le DSN de connexion : driver://user:password@host:port/dbname.'
  },
  {
    id: 'ex5_17',
    question: 'Que fait l\'annotation #[ORM\\Column] dans une entité Doctrine ?',
    options: ['Crée une route', 'Mappe une propriété PHP à une colonne de la base de données', 'Ajoute une validation', 'Définit un index'],
    correct: 1,
    explanation: 'L\'attribut #[ORM\\Column] configure le mapping d\'une propriété PHP vers une colonne (type, longueur, nullable, unique, etc.).'
  },
  {
    id: 'ex5_18',
    question: 'Quel est le rôle du fichier security.yaml dans Symfony ?',
    options: ['Configurer le SSL', 'Définir les firewalls, providers, encoders et contrôles d\'accès', 'Gérer les certificats', 'Configurer le pare-feu du serveur'],
    correct: 1,
    explanation: 'security.yaml configure toute la couche sécurité : les firewalls (zones protégées), les providers (source des utilisateurs), les access_control (permissions par URL).'
  },
  {
    id: 'ex5_19',
    question: 'Comment persister un objet en base de données avec Doctrine ?',
    options: ['$entity->save()', '$em->persist($entity) puis $em->flush()', 'Doctrine::save($entity)', '$repo->insert($entity)'],
    correct: 1,
    explanation: 'L\'EntityManager persiste l\'objet en mémoire avec persist(), puis flush() exécute les requêtes SQL pour synchroniser avec la base.'
  },
  {
    id: 'ex5_20',
    question: 'Quel filtre Twig échappe le HTML pour la sécurité ?',
    options: ['|safe', '|escape (ou |e)', '|clean', '|sanitize'],
    correct: 1,
    explanation: 'Le filtre |escape (raccourci |e) convertit les caractères spéciaux HTML en entités. Twig l\'applique automatiquement par défaut (auto-escaping).'
  },
  {
    id: 'ex5_21',
    question: 'Quel est le rôle de la commande make:migration ?',
    options: ['Créer une entité', 'Générer un fichier de migration SQL basé sur les changements des entités', 'Exécuter les migrations', 'Annuler la dernière migration'],
    correct: 1,
    explanation: 'make:migration compare les entités PHP avec le schéma actuel de la base et génère un fichier de migration contenant les requêtes ALTER/CREATE nécessaires.'
  },
  {
    id: 'ex5_22',
    question: 'Comment définir une relation ManyToOne en Doctrine ?',
    options: ['Avec un JOIN SQL', 'Avec l\'attribut #[ORM\\ManyToOne] sur la propriété', 'Avec une clé étrangère manuelle', 'Avec un fichier XML'],
    correct: 1,
    explanation: '#[ORM\\ManyToOne(targetEntity: Categorie::class)] définit que plusieurs entités peuvent être liées à une seule entité cible.'
  },
  {
    id: 'ex5_23',
    question: 'Que fait le composant Validator de Symfony ?',
    options: ['Valide le code PHP', 'Valide les données des entités et formulaires selon des contraintes', 'Vérifie la syntaxe Twig', 'Teste les routes'],
    correct: 1,
    explanation: 'Le Validator vérifie que les données respectent les contraintes définies (#[Assert\\NotBlank], #[Assert\\Email], etc.) sur les propriétés des entités.'
  },
  {
    id: 'ex5_24',
    question: 'Comment hasher un mot de passe dans Symfony ?',
    options: ['md5($password)', 'Avec le service UserPasswordHasherInterface', 'password_hash() directement', 'Avec un algorithme personnalisé'],
    correct: 1,
    explanation: 'UserPasswordHasherInterface est le service Symfony pour hasher les mots de passe. Il utilise l\'algorithme configuré dans security.yaml (bcrypt, argon2, etc.).'
  },
  {
    id: 'ex5_25',
    question: 'Quel pattern de conception Symfony utilise-t-il principalement ?',
    options: ['Singleton', 'MVC (Model-View-Controller)', 'Observer', 'Factory'],
    correct: 1,
    explanation: 'Symfony suit le pattern MVC : le Model (entités Doctrine), la View (templates Twig) et le Controller (contrôleurs PHP) séparent les responsabilités.'
  },
  {
    id: 'ex5_26',
    question: 'Qu\'est-ce que l\'injection de dépendances dans Symfony ?',
    options: ['Injecter du SQL', 'Un design pattern où les dépendances sont fournies automatiquement par le conteneur de services', 'Importer des fichiers', 'Charger des modules'],
    correct: 1,
    explanation: 'L\'injection de dépendances permet au conteneur de services de Symfony de fournir automatiquement les objets nécessaires via le constructeur ou les méthodes.'
  },
  {
    id: 'ex5_27',
    question: 'Quelle structure Twig crée une boucle ?',
    options: ['{{ for item in items }}', '{% for item in items %}...{% endfor %}', '<for each="items">', '{% loop items %}'],
    correct: 1,
    explanation: '{% for item in items %} itère sur une collection. On peut accéder à loop.index, loop.first, loop.last dans la boucle.'
  },
  {
    id: 'ex5_28',
    question: 'Comment rendre un formulaire dans un template Twig ?',
    options: ['{{ form(form) }}', '<form action="submit">', '{% render form %}', '{{ display_form(form) }}'],
    correct: 0,
    explanation: '{{ form(form) }} rend le formulaire complet. On peut aussi utiliser form_start(), form_row(), form_end() pour un contrôle plus fin.'
  },
  {
    id: 'ex5_29',
    question: 'Que fait le QueryBuilder de Doctrine ?',
    options: ['Génère du HTML', 'Construit des requêtes DQL de manière programmatique et orientée objet', 'Crée des migrations', 'Valide les données'],
    correct: 1,
    explanation: 'Le QueryBuilder permet de construire des requêtes DQL (Doctrine Query Language) de manière fluide et orientée objet, avec select, where, orderBy, etc.'
  },
  {
    id: 'ex5_30',
    question: 'Comment restreindre l\'accès à une route aux administrateurs ?',
    options: ['Avec un mot de passe dans l\'URL', 'Avec l\'attribut #[IsGranted("ROLE_ADMIN")] ou access_control dans security.yaml', 'Avec un fichier .htaccess', 'Avec JavaScript'],
    correct: 1,
    explanation: '#[IsGranted("ROLE_ADMIN")] sur un contrôleur/méthode restreint l\'accès. access_control dans security.yaml fait la même chose par URL pattern.'
  },
  {
    id: 'ex5_31',
    question: 'Quel est le rôle du fichier .env.local dans Symfony ?',
    options: ['Configurer le serveur de production', 'Surcharger les variables d\'environnement localement sans être commité dans Git', 'Stocker les logs', 'Définir les routes'],
    correct: 1,
    explanation: '.env.local surcharge les valeurs de .env pour l\'environnement local. Il est ignoré par Git et contient les vrais identifiants de développement.'
  },
  {
    id: 'ex5_32',
    question: 'Que fait la commande doctrine:fixtures:load ?',
    options: ['Sauvegarde la base de données', 'Charge des données de test (fixtures) dans la base de données', 'Répare les tables corrompues', 'Exporte les données en JSON'],
    correct: 1,
    explanation: 'Les fixtures sont des classes qui créent des données de test reproductibles. doctrine:fixtures:load les exécute pour remplir la base.'
  },
  {
    id: 'ex5_33',
    question: 'Comment créer un service personnalisé dans Symfony ?',
    options: ['Créer une classe PHP dans src/, Symfony l\'enregistre automatiquement (autowiring)', 'L\'enregistrer manuellement dans un fichier XML', 'Utiliser une commande make:service', 'Créer un fichier .service'],
    correct: 0,
    explanation: 'Grâce à l\'autowiring et l\'autoconfiguration, toute classe dans src/ est automatiquement enregistrée comme service et injectable.'
  },
  {
    id: 'ex5_34',
    question: 'Quel composant Symfony gère les événements de formulaire ?',
    options: ['EventDispatcher', 'FormEvents', 'FormListener', 'FormSubscriber'],
    correct: 1,
    explanation: 'FormEvents définit les événements du formulaire (PRE_SET_DATA, POST_SUBMIT, etc.) permettant de modifier le formulaire dynamiquement.'
  },
  {
    id: 'ex5_35',
    question: 'Comment générer une URL dans un template Twig ?',
    options: ['{{ url("/page") }}', '{{ path("nom_de_route") }}', '{{ route("page") }}', '{{ link("page") }}'],
    correct: 1,
    explanation: '{{ path("nom_de_route") }} génère une URL relative à partir du nom de la route défini dans le contrôleur. url() génère une URL absolue.'
  },
  {
    id: 'ex5_36',
    question: 'Qu\'est-ce que le ParamConverter dans Symfony ?',
    options: ['Un convertisseur de devises', 'Un mécanisme qui convertit automatiquement les paramètres d\'URL en objets (entités)', 'Un outil de conversion de types', 'Un plugin Twig'],
    correct: 1,
    explanation: 'Le ParamConverter convertit automatiquement un paramètre d\'URL (ex: {id}) en objet Doctrine correspondant, simplifiant le code du contrôleur.'
  },
  {
    id: 'ex5_37',
    question: 'Comment sécuriser un formulaire contre les attaques CSRF dans Symfony ?',
    options: ['Avec un captcha', 'Symfony inclut automatiquement un token CSRF dans les formulaires', 'Avec un SSL uniquement', 'CSRF n\'est pas géré par Symfony'],
    correct: 1,
    explanation: 'Les formulaires Symfony incluent automatiquement un champ _token CSRF caché. Le composant Security le vérifie à la soumission.'
  },
  {
    id: 'ex5_38',
    question: 'Que fait la méthode $form->handleRequest($request) ?',
    options: ['Affiche le formulaire', 'Traite la requête HTTP et remplit le formulaire avec les données soumises', 'Valide le formulaire', 'Redirige après soumission'],
    correct: 1,
    explanation: 'handleRequest() inspecte la requête HTTP, et si le formulaire a été soumis, il le remplit avec les données POST et déclenche la validation.'
  },
  {
    id: 'ex5_39',
    question: 'Comment exécuter le serveur de développement Symfony ?',
    options: ['php -S localhost:8000', 'symfony server:start', 'npm start', 'php bin/console server:run'],
    correct: 1,
    explanation: 'La commande symfony server:start du CLI Symfony démarre un serveur de développement local avec support HTTPS et gestion automatique de PHP.'
  },
  {
    id: 'ex5_40',
    question: 'Que fait le Profiler Symfony ?',
    options: ['Profile les utilisateurs', 'Fournit des informations de débogage détaillées (requêtes, temps, SQL, logs)', 'Optimise le code automatiquement', 'Génère des rapports PDF'],
    correct: 1,
    explanation: 'Le Web Profiler (barre de débogage en bas de page) affiche les détails de chaque requête : temps d\'exécution, requêtes SQL, logs, mémoire, etc.'
  },
  {
    id: 'ex5_41',
    question: 'Comment définir une relation OneToMany dans Doctrine ?',
    options: ['Avec une table de jointure uniquement', 'Avec #[ORM\\OneToMany] sur la propriété collection du côté "One"', 'Avec une clé étrangère dans l\'entité parente', 'Avec un fichier de mapping XML'],
    correct: 1,
    explanation: '#[ORM\\OneToMany(targetEntity: Article::class, mappedBy: "categorie")] sur la collection et #[ORM\\ManyToOne] sur le côté inverse.'
  },
  {
    id: 'ex5_42',
    question: 'Quel est le rôle des Voters dans Symfony ?',
    options: ['Gérer les votes dans une application', 'Définir une logique d\'autorisation personnalisée fine', 'Compter les utilisateurs', 'Valider les formulaires'],
    correct: 1,
    explanation: 'Les Voters permettent de définir une logique d\'autorisation complexe et personnalisée. Ils décident si un utilisateur peut effectuer une action sur un objet.'
  },
  {
    id: 'ex5_43',
    question: 'Comment ajouter un message flash dans Symfony ?',
    options: ['$this->addFlash("success", "Message")', '$this->flash("success", "Message")', 'Flash::add("success", "Message")', '$session->flash("Message")'],
    correct: 0,
    explanation: 'addFlash() stocke un message temporaire en session qui sera affiché une seule fois sur la page suivante (confirmation, erreur, etc.).'
  },
  {
    id: 'ex5_44',
    question: 'Que signifie l\'environnement "prod" dans Symfony ?',
    options: ['Un mode de test', 'L\'environnement de production optimisé (cache activé, pas de debug)', 'Un environnement de développement', 'Un mode de maintenance'],
    correct: 1,
    explanation: 'L\'environnement prod active le cache, désactive la toolbar de debug et les logs détaillés pour des performances optimales en production.'
  },
  {
    id: 'ex5_45',
    question: 'Comment créer un CRUD complet avec Symfony ?',
    options: ['Tout coder manuellement', 'php bin/console make:crud', 'symfony crud:generate', 'Installer un plugin CRUD'],
    correct: 1,
    explanation: 'make:crud génère automatiquement le contrôleur avec les actions index/show/new/edit/delete, le FormType et les templates Twig correspondants.'
  },
  {
    id: 'ex5_46',
    question: 'Quelle méthode du contrôleur rend un template Twig ?',
    options: ['$this->display()', '$this->render("template.html.twig")', '$this->view()', '$this->show()'],
    correct: 1,
    explanation: '$this->render() compile le template Twig avec les variables passées et retourne un objet Response contenant le HTML généré.'
  },
  {
    id: 'ex5_47',
    question: 'Qu\'est-ce que le composant Mailer de Symfony ?',
    options: ['Un outil de monitoring', 'Un composant pour envoyer des emails (SMTP, API, etc.)', 'Un système de messagerie interne', 'Un gestionnaire de logs'],
    correct: 1,
    explanation: 'Le Mailer de Symfony permet d\'envoyer des emails via SMTP ou des APIs tierces (Mailgun, SendGrid, etc.) avec support des templates Twig.'
  },
  {
    id: 'ex5_48',
    question: 'Comment vider le cache Symfony ?',
    options: ['rm -rf cache/', 'php bin/console cache:clear', 'symfony cache:flush', 'composer cache:clean'],
    correct: 1,
    explanation: 'cache:clear supprime et régénère le cache de l\'application (routes compilées, conteneur de services, templates Twig compilés, etc.).'
  },
  {
    id: 'ex5_49',
    question: 'Que fait l\'attribut #[Assert\\Length(min: 3, max: 255)] ?',
    options: ['Limite la longueur d\'un mot de passe', 'Valide que la valeur de la propriété a entre 3 et 255 caractères', 'Définit la taille de la colonne en base', 'Limite le nombre de résultats'],
    correct: 1,
    explanation: 'Les contraintes Assert du Validator vérifient les données. #[Assert\\Length] valide la longueur d\'une chaîne avec des messages d\'erreur personnalisables.'
  },
  {
    id: 'ex5_50',
    question: 'Quel est le rôle de l\'EventDispatcher dans Symfony ?',
    options: ['Gérer les événements du DOM', 'Permettre aux composants de communiquer via un système d\'événements (publish/subscribe)', 'Dispatcher les requêtes HTTP', 'Gérer les WebSockets'],
    correct: 1,
    explanation: 'L\'EventDispatcher implémente le pattern Observer. Les composants peuvent émettre des événements et d\'autres peuvent y réagir (listeners/subscribers).'
  }
]
