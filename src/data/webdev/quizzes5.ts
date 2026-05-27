export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

export const quizzes: Record<number, QuizQuestion[]> = {
  230: [
    {
      id: 'q230_1',
      question: 'Quel outil Symfony permet d\'installer des packages avec des "recettes" préconfigurées ?',
      options: ['Composer', 'Symfony Flex', 'Webpack Encore', 'MakerBundle'],
      correct: 1,
      explanation: 'Symfony Flex est un plugin Composer qui automatise la configuration des bundles grâce à des "recettes" (recipes). Il crée automatiquement les fichiers de configuration, les variables d\'environnement, etc.'
    },
    {
      id: 'q230_2',
      question: 'Quelle commande crée un nouveau projet Symfony avec le squelette complet (webapp) ?',
      options: [
        'composer create-project symfony/skeleton myapp',
        'symfony new myapp --webapp',
        'symfony init myapp --full',
        'composer require symfony/webapp'
      ],
      correct: 1,
      explanation: 'La commande symfony new myapp --webapp crée un projet Symfony complet avec Twig, Doctrine, le Security bundle et tous les composants web. Sans --webapp, seul le squelette minimal est installé.'
    },
    {
      id: 'q230_3',
      question: 'Dans quel répertoire se trouvent les contrôleurs dans un projet Symfony standard ?',
      options: ['app/Controllers/', 'src/Controller/', 'controllers/', 'lib/Controller/'],
      correct: 1,
      explanation: 'Les contrôleurs sont dans le répertoire src/Controller/ par convention dans Symfony. Le namespace correspondant est App\\Controller.'
    },
    {
      id: 'q230_4',
      question: 'Quel est le rôle du fichier .env dans un projet Symfony ?',
      options: [
        'Stocker le code source des entités',
        'Définir les variables d\'environnement (BDD, mailer, secrets)',
        'Configurer le serveur web',
        'Lister les dépendances du projet'
      ],
      correct: 1,
      explanation: 'Le fichier .env contient les variables d\'environnement du projet (DATABASE_URL, MAILER_DSN, APP_SECRET, etc.). Le fichier .env.local (non versionné) permet de surcharger ces valeurs localement.'
    },
    {
      id: 'q230_5',
      question: 'Quelle commande du MakerBundle permet de générer un contrôleur ?',
      options: [
        'php bin/console make:controller',
        'php bin/console generate:controller',
        'php bin/console create:controller',
        'php bin/console new:controller'
      ],
      correct: 0,
      explanation: 'make:controller génère un contrôleur avec une route par défaut et optionnellement un template Twig associé. Le MakerBundle fournit de nombreuses commandes make:* pour générer du code.'
    },
    {
      id: 'q230_6',
      question: 'Quel fichier de configuration définit les services et l\'injection de dépendances dans Symfony ?',
      options: ['routes.yaml', 'services.yaml', 'bundles.php', 'framework.yaml'],
      correct: 1,
      explanation: 'Le fichier config/services.yaml configure les services de l\'application, l\'autowiring, l\'autoconfiguration et les définitions de services personnalisées.'
    },
    {
      id: 'q230_7',
      question: 'Que fait la commande php bin/console cache:clear ?',
      options: [
        'Elle supprime la base de données',
        'Elle vide le cache de l\'application Symfony',
        'Elle supprime les logs',
        'Elle désinstalle les bundles'
      ],
      correct: 1,
      explanation: 'cache:clear supprime et reconstruit le cache de Symfony (container compilé, routes, templates Twig compilés, etc.). C\'est utile après un changement de configuration.'
    },
    {
      id: 'q230_8',
      question: 'Quel répertoire contient les templates Twig dans un projet Symfony ?',
      options: ['src/views/', 'public/templates/', 'templates/', 'resources/views/'],
      correct: 2,
      explanation: 'Les templates Twig sont stockés dans le répertoire templates/ à la racine du projet. Les sous-dossiers correspondent généralement aux contrôleurs.'
    },
    {
      id: 'q230_9',
      question: 'Quelle est la structure d\'un projet Symfony créé avec --webapp ?',
      options: [
        'app/, web/, vendor/',
        'src/, public/, config/, templates/, var/, vendor/',
        'controllers/, models/, views/',
        'backend/, frontend/, database/'
      ],
      correct: 1,
      explanation: 'Un projet Symfony moderne contient : src/ (code PHP), public/ (point d\'entrée web), config/ (configuration), templates/ (Twig), var/ (cache, logs), vendor/ (dépendances).'
    },
    {
      id: 'q230_10',
      question: 'Quel est l\'avantage principal de l\'autowiring dans Symfony ?',
      options: [
        'Il accélère le chargement des pages',
        'Il injecte automatiquement les dépendances dans les constructeurs grâce au type-hinting',
        'Il génère automatiquement le code des services',
        'Il compile les assets CSS et JavaScript'
      ],
      correct: 1,
      explanation: 'L\'autowiring analyse les type-hints des constructeurs et injecte automatiquement les services correspondants, sans avoir à les déclarer manuellement dans la configuration.'
    }
  ],

  231: [
    {
      id: 'q231_1',
      question: 'Quel attribut PHP 8 est utilisé pour définir une route dans un contrôleur Symfony ?',
      options: ['#[Path]', '#[Route]', '#[Endpoint]', '#[Url]'],
      correct: 1,
      explanation: 'L\'attribut #[Route] (anciennement annotation @Route) définit le chemin URL, la méthode HTTP et le nom de la route sur une méthode de contrôleur.'
    },
    {
      id: 'q231_2',
      question: 'Comment récupérer un paramètre d\'URL (ex: /article/{id}) dans un contrôleur Symfony ?',
      options: [
        'Via $_GET["id"]',
        'En ajoutant $id comme paramètre de la méthode du contrôleur',
        'Via $this->getParameter("id")',
        'Via Request::get("id") uniquement'
      ],
      correct: 1,
      explanation: 'Symfony injecte automatiquement les paramètres de route comme arguments de la méthode du contrôleur. Si la route est /article/{id}, la méthode reçoit $id en paramètre.'
    },
    {
      id: 'q231_3',
      question: 'Quelle méthode d\'un contrôleur Symfony retourne une réponse HTML rendue depuis un template Twig ?',
      options: ['$this->json()', '$this->render()', '$this->view()', '$this->template()'],
      correct: 1,
      explanation: '$this->render("template.html.twig", [...]) retourne un objet Response contenant le HTML généré par le template Twig avec les variables passées en paramètre.'
    },
    {
      id: 'q231_4',
      question: 'Comment restreindre une route à la méthode HTTP POST uniquement ?',
      options: [
        '#[Route("/create", methods: "POST")]',
        '#[Route("/create", methods: ["POST"])]',
        '#[Route("/create", method: "POST")]',
        '#[Post("/create")]'
      ],
      correct: 1,
      explanation: 'Le paramètre methods de l\'attribut #[Route] accepte un tableau de méthodes HTTP autorisées. Exemple : methods: ["POST"] ou methods: ["GET", "POST"].'
    },
    {
      id: 'q231_5',
      question: 'Quelle commande affiche toutes les routes définies dans un projet Symfony ?',
      options: [
        'php bin/console route:list',
        'php bin/console debug:router',
        'php bin/console show:routes',
        'php bin/console router:dump'
      ],
      correct: 1,
      explanation: 'php bin/console debug:router affiche la liste complète des routes avec leur nom, chemin, méthodes HTTP et contrôleur associé.'
    },
    {
      id: 'q231_6',
      question: 'Comment retourner une réponse JSON dans un contrôleur Symfony ?',
      options: [
        'return new Response(json_encode($data))',
        'return $this->json($data)',
        'return new JsonOutput($data)',
        'return $this->send($data, "json")'
      ],
      correct: 1,
      explanation: '$this->json($data) crée un objet JsonResponse avec le Content-Type approprié (application/json) et sérialise les données automatiquement.'
    },
    {
      id: 'q231_7',
      question: 'Que fait la méthode redirectToRoute() dans un contrôleur Symfony ?',
      options: [
        'Elle affiche une page d\'erreur',
        'Elle génère une réponse de redirection HTTP (301/302) vers la route nommée',
        'Elle modifie la route courante',
        'Elle supprime la route'
      ],
      correct: 1,
      explanation: 'redirectToRoute("nom_route", [...]) génère une réponse RedirectResponse (code 302 par défaut) qui redirige le navigateur vers l\'URL correspondant à la route nommée.'
    },
    {
      id: 'q231_8',
      question: 'Comment ajouter une contrainte sur un paramètre de route pour n\'accepter que des chiffres ?',
      options: [
        '#[Route("/article/{id}", requirements: ["id" => "\\d+"])]',
        '#[Route("/article/{id:int}")]',
        '#[Route("/article/{id}", type: "integer")]',
        '#[Route("/article/{id}", validate: "numeric")]'
      ],
      correct: 0,
      explanation: 'Le paramètre requirements accepte un tableau associatif avec des expressions régulières. \\d+ signifie "un ou plusieurs chiffres". Si l\'URL ne correspond pas, Symfony retourne une 404.'
    },
    {
      id: 'q231_9',
      question: 'Comment accéder à l\'objet Request dans un contrôleur Symfony ?',
      options: [
        'Via la superglobale $_REQUEST',
        'En l\'injectant comme paramètre de la méthode (type-hint Request)',
        'Via $this->request',
        'Via Symfony::getRequest()'
      ],
      correct: 1,
      explanation: 'Symfony injecte automatiquement l\'objet Request quand il est type-hinté dans les paramètres de la méthode du contrôleur : public function index(Request $request).'
    },
    {
      id: 'q231_10',
      question: 'Que retourne $request->query->get("page", 1) ?',
      options: [
        'La valeur du paramètre POST "page"',
        'La valeur du paramètre GET "page", ou 1 si absent',
        'Le numéro de la page courante du template',
        'Une erreur si "page" n\'existe pas'
      ],
      correct: 1,
      explanation: '$request->query correspond aux paramètres GET ($_GET). get("page", 1) retourne la valeur de "page" si elle existe, sinon la valeur par défaut 1.'
    }
  ],

  232: [
    {
      id: 'q232_1',
      question: 'Quelle syntaxe Twig permet d\'afficher la valeur d\'une variable ?',
      options: ['{% variable %}', '{{ variable }}', '{# variable #}', '<%= variable %>'],
      correct: 1,
      explanation: 'Les doubles accolades {{ }} sont utilisées pour afficher (echo) le contenu d\'une variable ou d\'une expression dans Twig.'
    },
    {
      id: 'q232_2',
      question: 'Comment fonctionne l\'héritage de templates dans Twig ?',
      options: [
        'On utilise {% import "base.html.twig" %}',
        'Le template enfant utilise {% extends "base.html.twig" %} et redéfinit les blocs',
        'On inclut le parent avec {% include %}',
        'On utilise {% parent "base.html.twig" %}'
      ],
      correct: 1,
      explanation: 'L\'héritage Twig fonctionne avec {% extends %} dans le template enfant. Le template parent définit des blocs ({% block content %}{% endblock %}) que l\'enfant peut redéfinir.'
    },
    {
      id: 'q232_3',
      question: 'Quel filtre Twig permet de mettre une chaîne en majuscules ?',
      options: ['{{ nom|capitalize }}', '{{ nom|upper }}', '{{ nom|uppercase }}', '{{ nom|toUpper }}'],
      correct: 1,
      explanation: 'Le filtre |upper convertit toute la chaîne en majuscules. |capitalize ne met en majuscule que la première lettre.'
    },
    {
      id: 'q232_4',
      question: 'Comment écrire un commentaire dans Twig ?',
      options: ['<!-- commentaire -->', '// commentaire', '{# commentaire #}', '/* commentaire */'],
      correct: 2,
      explanation: 'Les commentaires Twig utilisent la syntaxe {# commentaire #}. Ils ne sont pas rendus dans le HTML final, contrairement aux commentaires HTML <!-- -->.'
    },
    {
      id: 'q232_5',
      question: 'Comment itérer sur un tableau dans Twig ?',
      options: [
        '{% each item in items %}',
        '{% for item in items %}...{% endfor %}',
        '{% loop items as item %}',
        '{{ items.forEach(item) }}'
      ],
      correct: 1,
      explanation: 'La boucle {% for item in items %} parcourt chaque élément du tableau. On peut aussi utiliser {% for key, value in items %} pour accéder aux clés.'
    },
    {
      id: 'q232_6',
      question: 'Que fait {% block content %}{% endblock %} dans un template parent Twig ?',
      options: [
        'Il insère du contenu statique',
        'Il définit une zone remplaçable par les templates enfants',
        'Il crée une variable content',
        'Il inclut un autre template'
      ],
      correct: 1,
      explanation: 'Les blocs définissent des zones que les templates enfants peuvent redéfinir. C\'est le mécanisme central de l\'héritage Twig.'
    },
    {
      id: 'q232_7',
      question: 'Comment afficher le contenu du bloc parent dans un template enfant Twig ?',
      options: [
        '{{ super() }}',
        '{{ parent() }}',
        '{% include parent %}',
        '{{ block.parent }}'
      ],
      correct: 1,
      explanation: '{{ parent() }} dans un bloc enfant insère le contenu du même bloc défini dans le template parent. Utile pour ajouter du contenu sans écraser le parent.'
    },
    {
      id: 'q232_8',
      question: 'Quel filtre Twig permet de formater une date ?',
      options: [
        '{{ date|format("d/m/Y") }}',
        '{{ date|date("d/m/Y") }}',
        '{{ date|strftime("d/m/Y") }}',
        '{{ date|formatDate("d/m/Y") }}'
      ],
      correct: 1,
      explanation: 'Le filtre |date("format") formate un objet DateTime ou un timestamp selon le format spécifié. Exemple : {{ article.createdAt|date("d/m/Y H:i") }}.'
    },
    {
      id: 'q232_9',
      question: 'Comment générer l\'URL d\'une route nommée dans un template Twig ?',
      options: [
        '{{ url("nom_route") }}',
        '{{ path("nom_route") }}',
        '{{ route("nom_route") }}',
        '{{ link("nom_route") }}'
      ],
      correct: 1,
      explanation: '{{ path("nom_route") }} génère le chemin relatif de la route. {{ url("nom_route") }} génère l\'URL absolue. Les deux acceptent un second argument pour les paramètres.'
    },
    {
      id: 'q232_10',
      question: 'Que fait le filtre |raw dans Twig ?',
      options: [
        'Il convertit en texte brut sans formatage',
        'Il désactive l\'échappement HTML automatique, affichant le HTML tel quel',
        'Il supprime les balises HTML',
        'Il encode en base64'
      ],
      correct: 1,
      explanation: 'Par défaut, Twig échappe les variables pour prévenir le XSS. Le filtre |raw désactive cet échappement. A utiliser uniquement avec des données de confiance, jamais avec des entrées utilisateur.'
    }
  ],

  233: [
    {
      id: 'q233_1',
      question: 'Quel est le rôle de Doctrine dans Symfony ?',
      options: [
        'Gérer les routes et contrôleurs',
        'Servir d\'ORM (Object-Relational Mapping) pour la base de données',
        'Compiler les assets CSS/JS',
        'Gérer l\'authentification'
      ],
      correct: 1,
      explanation: 'Doctrine est l\'ORM de Symfony. Il permet de manipuler la base de données via des objets PHP (entités) au lieu d\'écrire du SQL brut.'
    },
    {
      id: 'q233_2',
      question: 'Quelle commande génère une nouvelle entité Doctrine dans Symfony ?',
      options: [
        'php bin/console make:entity',
        'php bin/console doctrine:create:entity',
        'php bin/console generate:entity',
        'php bin/console new:entity'
      ],
      correct: 0,
      explanation: 'make:entity lance un assistant interactif qui permet de définir les propriétés de l\'entité (nom, type, nullable) et génère la classe PHP et le repository correspondants.'
    },
    {
      id: 'q233_3',
      question: 'Que fait la commande php bin/console doctrine:migrations:migrate ?',
      options: [
        'Elle crée une nouvelle migration',
        'Elle exécute les migrations en attente pour mettre à jour le schéma de la BDD',
        'Elle annule la dernière migration',
        'Elle supprime toutes les tables'
      ],
      correct: 1,
      explanation: 'doctrine:migrations:migrate exécute toutes les migrations qui n\'ont pas encore été appliquées, modifiant le schéma de la base de données de manière incrémentale et versionnée.'
    },
    {
      id: 'q233_4',
      question: 'Quel attribut PHP 8 définit une relation ManyToOne dans une entité Doctrine ?',
      options: [
        '#[ORM\\BelongsTo]',
        '#[ORM\\ManyToOne]',
        '#[ORM\\ForeignKey]',
        '#[ORM\\Reference]'
      ],
      correct: 1,
      explanation: '#[ORM\\ManyToOne(targetEntity: Category::class)] définit une relation où plusieurs entités de ce type sont liées à une seule entité cible (ex: plusieurs articles pour une catégorie).'
    },
    {
      id: 'q233_5',
      question: 'Comment persister une nouvelle entité en base de données avec Doctrine ?',
      options: [
        '$entity->save()',
        '$em->persist($entity); $em->flush();',
        '$em->insert($entity);',
        '$em->save($entity);'
      ],
      correct: 1,
      explanation: 'persist() informe l\'EntityManager de suivre la nouvelle entité. flush() exécute toutes les opérations en attente (INSERT, UPDATE, DELETE) en une seule transaction SQL.'
    },
    {
      id: 'q233_6',
      question: 'Qu\'est-ce que le DQL dans Doctrine ?',
      options: [
        'Un langage de description de données',
        'Un langage de requête similaire à SQL mais qui interroge les entités (objets) plutôt que les tables',
        'Un outil de débogage de requêtes',
        'Un format de configuration de Doctrine'
      ],
      correct: 1,
      explanation: 'Le DQL (Doctrine Query Language) est un langage de requête orienté objet. Au lieu de SELECT * FROM users, on écrit SELECT u FROM App\\Entity\\User u, en manipulant des entités.'
    },
    {
      id: 'q233_7',
      question: 'Quelle méthode du repository permet de trouver une entité par sa clé primaire ?',
      options: ['$repo->get($id)', '$repo->find($id)', '$repo->fetchOne($id)', '$repo->load($id)'],
      correct: 1,
      explanation: '$repo->find($id) retourne l\'entité correspondant à la clé primaire donnée, ou null si elle n\'existe pas. findOneBy() permet de chercher par d\'autres critères.'
    },
    {
      id: 'q233_8',
      question: 'Que fait la commande php bin/console make:migration ?',
      options: [
        'Elle exécute les migrations',
        'Elle compare le schéma des entités avec la BDD et génère un fichier de migration avec les différences',
        'Elle supprime toutes les migrations',
        'Elle recrée la base de données'
      ],
      correct: 1,
      explanation: 'make:migration analyse les entités et compare avec le schéma actuel de la base de données. Elle génère un fichier PHP de migration avec les requêtes ALTER TABLE nécessaires.'
    },
    {
      id: 'q233_9',
      question: 'Comment définir une relation ManyToMany entre deux entités Doctrine ?',
      options: [
        '#[ORM\\ManyToMany(targetEntity: Tag::class)] avec une #[ORM\\JoinTable]',
        '#[ORM\\MultiRelation(targetEntity: Tag::class)]',
        '#[ORM\\PivotTable(entity: Tag::class)]',
        '#[ORM\\HasMany(targetEntity: Tag::class, type: "many")]'
      ],
      correct: 0,
      explanation: 'Une relation ManyToMany utilise l\'attribut #[ORM\\ManyToMany] et crée automatiquement une table de jointure. On peut configurer le nom de cette table avec #[ORM\\JoinTable].'
    },
    {
      id: 'q233_10',
      question: 'Quel est le rôle de l\'EntityManager dans Doctrine ?',
      options: [
        'Générer les formulaires',
        'Gérer le cycle de vie des entités (persist, flush, remove) et les requêtes',
        'Configurer les routes',
        'Compiler les templates'
      ],
      correct: 1,
      explanation: 'L\'EntityManager est le service central de Doctrine. Il gère la persistance des entités (persist, remove), exécute les requêtes (flush) et fournit les repositories.'
    }
  ],

  234: [
    {
      id: 'q234_1',
      question: 'Quelle commande génère un FormType dans Symfony ?',
      options: [
        'php bin/console make:form',
        'php bin/console generate:form',
        'php bin/console create:form',
        'php bin/console form:create'
      ],
      correct: 0,
      explanation: 'make:form génère une classe FormType liée à une entité. Il crée les champs correspondant aux propriétés de l\'entité avec les types appropriés.'
    },
    {
      id: 'q234_2',
      question: 'Comment rendre un formulaire Symfony dans un template Twig ?',
      options: [
        '{{ form(monForm) }}',
        '{{ render_form(monForm) }}',
        '{{ form_widget(monForm) }}',
        '{{ display(monForm) }}'
      ],
      correct: 0,
      explanation: '{{ form(monForm) }} rend le formulaire complet (balise form, champs, bouton submit, token CSRF). On peut aussi rendre chaque élément séparément avec form_start(), form_row(), form_end().'
    },
    {
      id: 'q234_3',
      question: 'Quelle contrainte de validation Symfony vérifie qu\'un champ n\'est pas vide ?',
      options: [
        '#[Assert\\Required]',
        '#[Assert\\NotBlank]',
        '#[Assert\\NotEmpty]',
        '#[Assert\\Mandatory]'
      ],
      correct: 1,
      explanation: '#[Assert\\NotBlank] vérifie que la valeur n\'est pas vide (ni null, ni chaîne vide, ni espaces uniquement). #[Assert\\NotNull] vérifie seulement que la valeur n\'est pas null.'
    },
    {
      id: 'q234_4',
      question: 'Comment vérifier si un formulaire a été soumis et est valide dans un contrôleur ?',
      options: [
        'if ($form->isValid())',
        'if ($form->handleRequest($request) && $form->isSubmitted() && $form->isValid())',
        'if ($form->check())',
        'if ($request->isFormValid())'
      ],
      correct: 1,
      explanation: 'handleRequest() traite la requête. isSubmitted() vérifie que le formulaire a été soumis. isValid() vérifie que les contraintes de validation sont respectées. Les trois sont nécessaires.'
    },
    {
      id: 'q234_5',
      question: 'Quel type de champ Symfony est utilisé pour un menu déroulant de sélection ?',
      options: ['SelectType', 'ChoiceType', 'DropdownType', 'OptionType'],
      correct: 1,
      explanation: 'ChoiceType gère les champs de sélection (select, radio, checkbox). L\'option "choices" définit les choix disponibles, "expanded" et "multiple" contrôlent le rendu.'
    },
    {
      id: 'q234_6',
      question: 'Comment ajouter une contrainte de longueur minimale et maximale sur un champ ?',
      options: [
        '#[Assert\\Length(min: 3, max: 255)]',
        '#[Assert\\Size(min: 3, max: 255)]',
        '#[Assert\\Range(min: 3, max: 255)]',
        '#[Assert\\Between(3, 255)]'
      ],
      correct: 0,
      explanation: '#[Assert\\Length] contraint la longueur d\'une chaîne avec les paramètres min et max. #[Assert\\Range] est pour les valeurs numériques.'
    },
    {
      id: 'q234_7',
      question: 'Que fait l\'option "mapped" => false sur un champ de formulaire Symfony ?',
      options: [
        'Le champ n\'est pas affiché',
        'Le champ n\'est pas lié à une propriété de l\'entité',
        'Le champ est en lecture seule',
        'Le champ est obligatoire'
      ],
      correct: 1,
      explanation: 'Un champ avec "mapped" => false n\'est pas lié à l\'entité. C\'est utile pour des champs supplémentaires (case à cocher CGU, CAPTCHA) qui ne correspondent à aucune propriété.'
    },
    {
      id: 'q234_8',
      question: 'Quel type de champ Symfony gère l\'upload de fichiers ?',
      options: ['UploadType', 'FileType', 'BinaryType', 'MediaType'],
      correct: 1,
      explanation: 'FileType génère un champ <input type="file"> et retourne un objet UploadedFile. Il peut être combiné avec des contraintes comme #[Assert\\File] pour valider la taille et le type MIME.'
    },
    {
      id: 'q234_9',
      question: 'Comment personnaliser le thème de rendu des formulaires Symfony ?',
      options: [
        'En modifiant le CSS uniquement',
        'En configurant form_themes dans twig.yaml ou avec {% form_theme form "theme.html.twig" %}',
        'En modifiant le FormType directement',
        'En changeant le template du contrôleur'
      ],
      correct: 1,
      explanation: 'Les thèmes de formulaire Twig permettent de personnaliser le rendu HTML de chaque type de champ. On les configure globalement dans twig.yaml ou par formulaire avec {% form_theme %}.'
    },
    {
      id: 'q234_10',
      question: 'Quelle contrainte de validation permet de définir une règle personnalisée avec une expression ?',
      options: [
        '#[Assert\\Custom]',
        '#[Assert\\Expression]',
        '#[Assert\\Callback]',
        '#[Assert\\Rule]'
      ],
      correct: 2,
      explanation: '#[Assert\\Callback] permet de définir une méthode de validation personnalisée dans l\'entité. #[Assert\\Expression] utilise le langage d\'expression Symfony. Les deux permettent des validations complexes.'
    }
  ],

  235: [
    {
      id: 'q235_1',
      question: 'Quel bundle Symfony gère l\'authentification et l\'autorisation ?',
      options: ['AuthBundle', 'SecurityBundle', 'GuardBundle', 'LoginBundle'],
      correct: 1,
      explanation: 'Le SecurityBundle est le composant de sécurité de Symfony. Il gère l\'authentification (qui êtes-vous ?), l\'autorisation (avez-vous le droit ?), le CSRF et le hachage des mots de passe.'
    },
    {
      id: 'q235_2',
      question: 'Quelle commande génère un système de login complet dans Symfony ?',
      options: [
        'php bin/console make:auth',
        'php bin/console make:login',
        'php bin/console security:login',
        'php bin/console generate:login'
      ],
      correct: 0,
      explanation: 'make:auth génère un authenticator (LoginFormAuthenticator), un contrôleur de login, un template Twig et met à jour la configuration de sécurité.'
    },
    {
      id: 'q235_3',
      question: 'Comment hacher un mot de passe dans Symfony pour l\'enregistrement d\'un utilisateur ?',
      options: [
        'password_hash($password)',
        '$hasher->hashPassword($user, $plainPassword)',
        'md5($password)',
        '$user->setPassword($plainPassword)'
      ],
      correct: 1,
      explanation: 'Le service UserPasswordHasherInterface fournit la méthode hashPassword() qui utilise l\'algorithme configuré dans security.yaml (bcrypt, argon2, etc.).'
    },
    {
      id: 'q235_4',
      question: 'Quel fichier de configuration définit les firewalls et les encoders de sécurité dans Symfony ?',
      options: ['services.yaml', 'security.yaml', 'routes.yaml', 'framework.yaml'],
      correct: 1,
      explanation: 'config/packages/security.yaml configure les password hashers, les providers (sources d\'utilisateurs), les firewalls (zones de sécurité) et les access_control (règles d\'accès).'
    },
    {
      id: 'q235_5',
      question: 'Quelle interface doit implémenter l\'entité User pour fonctionner avec le Security bundle ?',
      options: [
        'AuthenticableInterface',
        'UserInterface',
        'SecurityUserInterface',
        'IdentityInterface'
      ],
      correct: 1,
      explanation: 'L\'entité User doit implémenter UserInterface (et souvent PasswordAuthenticatedUserInterface). Ces interfaces définissent les méthodes getRoles(), getUserIdentifier(), eraseCredentials(), etc.'
    },
    {
      id: 'q235_6',
      question: 'Qu\'est-ce qu\'un Voter dans Symfony ?',
      options: [
        'Un composant qui gère le vote des utilisateurs dans une application',
        'Un service qui décide si un utilisateur a le droit d\'effectuer une action sur un objet',
        'Un filtre Twig pour afficher les rôles',
        'Un middleware de routage'
      ],
      correct: 1,
      explanation: 'Un Voter est un service d\'autorisation fine. Il implémente la logique "est-ce que cet utilisateur peut éditer cet article ?". Il vote GRANT, DENY ou ABSTAIN sur un attribut et un sujet.'
    },
    {
      id: 'q235_7',
      question: 'Comment vérifier dans un contrôleur si l\'utilisateur courant a le droit de modifier un article ?',
      options: [
        '$this->checkPermission("edit", $article)',
        '$this->denyAccessUnlessGranted("ARTICLE_EDIT", $article)',
        '$this->authorize("edit", $article)',
        '$this->isAllowed("edit", $article)'
      ],
      correct: 1,
      explanation: 'denyAccessUnlessGranted() vérifie l\'autorisation et lève une AccessDeniedException (403) si l\'utilisateur n\'a pas le droit. Le premier argument est l\'attribut vérifié par le Voter.'
    },
    {
      id: 'q235_8',
      question: 'Quelle commande génère l\'entité User et le provider de sécurité ?',
      options: [
        'php bin/console make:user',
        'php bin/console security:create-user',
        'php bin/console make:entity User --security',
        'php bin/console generate:user'
      ],
      correct: 0,
      explanation: 'make:user crée l\'entité User avec les propriétés nécessaires (email, roles, password), implémente UserInterface et configure le provider dans security.yaml.'
    },
    {
      id: 'q235_9',
      question: 'Comment récupérer l\'utilisateur connecté dans un contrôleur Symfony ?',
      options: [
        '$_SESSION["user"]',
        '$this->getUser()',
        '$this->security->getUser()',
        'Auth::user()'
      ],
      correct: 1,
      explanation: '$this->getUser() retourne l\'entité User de l\'utilisateur authentifié, ou null si personne n\'est connecté. C\'est un raccourci disponible dans AbstractController.'
    },
    {
      id: 'q235_10',
      question: 'Que fait le firewall "main" dans security.yaml ?',
      options: [
        'Il bloque toutes les requêtes non authentifiées',
        'Il définit la zone de sécurité principale avec les mécanismes d\'authentification actifs',
        'Il protège uniquement la page de login',
        'Il gère le pare-feu réseau du serveur'
      ],
      correct: 1,
      explanation: 'Le firewall "main" est la zone de sécurité qui couvre les URLs de l\'application. Il définit le form_login, le logout, le remember_me et le provider à utiliser pour authentifier les utilisateurs.'
    }
  ],

  236: [
    {
      id: 'q236_1',
      question: 'Comment définir les rôles d\'un utilisateur dans l\'entité User Symfony ?',
      options: [
        'Via un champ texte simple',
        'Via une propriété array $roles stockée en JSON dans la base de données',
        'Via une table de rôles séparée uniquement',
        'Via le fichier security.yaml uniquement'
      ],
      correct: 1,
      explanation: 'Les rôles sont stockés dans une propriété de type array, sérialisée en JSON dans la base de données (#[ORM\\Column(type: "json")]). La méthode getRoles() ajoute automatiquement ROLE_USER.'
    },
    {
      id: 'q236_2',
      question: 'Que fait la section access_control dans security.yaml ?',
      options: [
        'Elle définit les mots de passe des utilisateurs',
        'Elle définit des règles d\'accès basées sur les URL et les rôles requis',
        'Elle configure le pare-feu réseau',
        'Elle gère les sessions'
      ],
      correct: 1,
      explanation: 'access_control définit des règles comme : { path: ^/admin, roles: ROLE_ADMIN }. Chaque requête est vérifiée contre ces règles dans l\'ordre, la première correspondante s\'applique.'
    },
    {
      id: 'q236_3',
      question: 'Quel attribut PHP 8 remplace l\'annotation @IsGranted dans les contrôleurs Symfony ?',
      options: [
        '#[RequireRole("ROLE_ADMIN")]',
        '#[IsGranted("ROLE_ADMIN")]',
        '#[Authorize("ROLE_ADMIN")]',
        '#[Security("ROLE_ADMIN")]'
      ],
      correct: 1,
      explanation: '#[IsGranted("ROLE_ADMIN")] placé sur un contrôleur ou une méthode vérifie que l\'utilisateur possède le rôle spécifié. Si non, une erreur 403 est retournée.'
    },
    {
      id: 'q236_4',
      question: 'Comment fonctionne la hiérarchie des rôles dans Symfony ?',
      options: [
        'Chaque rôle est indépendant',
        'On peut définir dans security.yaml qu\'un rôle hérite d\'autres rôles (ex: ROLE_ADMIN inclut ROLE_USER)',
        'La hiérarchie est automatique par ordre alphabétique',
        'Elle est définie dans l\'entité User'
      ],
      correct: 1,
      explanation: 'Dans security.yaml, la section role_hierarchy permet de définir l\'héritage : ROLE_ADMIN: [ROLE_USER, ROLE_MODERATOR]. Un admin possède automatiquement les rôles user et moderator.'
    },
    {
      id: 'q236_5',
      question: 'Qu\'est-ce que l\'impersonation (switch_user) dans Symfony ?',
      options: [
        'La possibilité de créer un double compte',
        'La possibilité pour un admin de naviguer en tant qu\'un autre utilisateur',
        'Un mécanisme de session partagée',
        'Une technique de hacking'
      ],
      correct: 1,
      explanation: 'Le switch_user permet à un administrateur de se connecter temporairement en tant qu\'un autre utilisateur (pour déboguer ou vérifier). On l\'active dans le firewall avec switch_user: true.'
    },
    {
      id: 'q236_6',
      question: 'Comment vérifier un rôle dans un template Twig ?',
      options: [
        '{% if user.role == "ADMIN" %}',
        '{% if is_granted("ROLE_ADMIN") %}',
        '{% if app.user.isAdmin %}',
        '{% if has_role("ROLE_ADMIN") %}'
      ],
      correct: 1,
      explanation: 'La fonction is_granted() dans Twig vérifie si l\'utilisateur courant possède le rôle ou l\'attribut spécifié. Elle tient compte de la hiérarchie des rôles.'
    },
    {
      id: 'q236_7',
      question: 'Quel rôle est automatiquement attribué à tout utilisateur authentifié dans Symfony ?',
      options: ['ROLE_ANONYMOUS', 'ROLE_USER', 'ROLE_AUTHENTICATED', 'ROLE_DEFAULT'],
      correct: 1,
      explanation: 'ROLE_USER est automatiquement ajouté par la méthode getRoles() de l\'entité User. Tout utilisateur authentifié possède au minimum ce rôle.'
    },
    {
      id: 'q236_8',
      question: 'Comment impersonner un utilisateur via l\'URL dans Symfony ?',
      options: [
        '/admin?switch=user@mail.com',
        '/?_switch_user=user@mail.com',
        '/?impersonate=user@mail.com',
        '/?as_user=user@mail.com'
      ],
      correct: 1,
      explanation: 'Le paramètre _switch_user dans l\'URL active l\'impersonation. Pour revenir à son compte : ?_switch_user=_exit. L\'utilisateur doit avoir le rôle ROLE_ALLOWED_TO_SWITCH.'
    },
    {
      id: 'q236_9',
      question: 'Comment restreindre l\'accès à une route uniquement aux utilisateurs connectés dans access_control ?',
      options: [
        '{ path: ^/profil, roles: IS_AUTHENTICATED }',
        '{ path: ^/profil, roles: IS_AUTHENTICATED_FULLY }',
        '{ path: ^/profil, roles: LOGGED_IN }',
        '{ path: ^/profil, roles: ROLE_CONNECTED }'
      ],
      correct: 1,
      explanation: 'IS_AUTHENTICATED_FULLY vérifie que l\'utilisateur s\'est authentifié lors de cette session (pas via remember_me). IS_AUTHENTICATED_REMEMBERED inclut aussi le remember_me.'
    },
    {
      id: 'q236_10',
      question: 'Dans un Voter personnalisé, quelles sont les trois valeurs de vote possibles ?',
      options: [
        'TRUE, FALSE, NULL',
        'ACCESS_GRANTED, ACCESS_DENIED, ACCESS_ABSTAIN',
        'ALLOW, DENY, SKIP',
        'GRANT, REFUSE, PASS'
      ],
      correct: 1,
      explanation: 'Un Voter retourne ACCESS_GRANTED (autorisé), ACCESS_DENIED (refusé) ou ACCESS_ABSTAIN (ne se prononce pas, laisse les autres Voters décider).'
    }
  ],

  237: [
    {
      id: 'q237_1',
      question: 'Comment déclarer un service dans Symfony sans configuration explicite ?',
      options: [
        'En le déclarant dans services.yaml manuellement',
        'Grâce à l\'autoconfiguration et l\'autowiring, toute classe dans src/ est automatiquement un service',
        'En implémentant ServiceInterface',
        'En ajoutant l\'annotation @Service'
      ],
      correct: 1,
      explanation: 'Avec la configuration par défaut de services.yaml, toutes les classes dans src/ sont automatiquement enregistrées comme services avec autowiring et autoconfiguration activés.'
    },
    {
      id: 'q237_2',
      question: 'Qu\'est-ce que l\'injection de dépendances dans Symfony ?',
      options: [
        'L\'importation de fichiers CSS dans les templates',
        'Le passage automatique des services requis dans le constructeur d\'une classe',
        'L\'inclusion de bundles dans le kernel',
        'Le chargement des fichiers de configuration'
      ],
      correct: 1,
      explanation: 'L\'injection de dépendances consiste à fournir les services dont une classe a besoin via son constructeur (ou ses méthodes). Symfony résout automatiquement ces dépendances grâce à l\'autowiring.'
    },
    {
      id: 'q237_3',
      question: 'Comment envoyer un email dans Symfony avec le composant Mailer ?',
      options: [
        'mail("to@mail.com", "Sujet", "Corps")',
        '$mailer->send(new Email()->from(...)->to(...)->subject(...)->text(...))',
        'Mailer::send("to@mail.com", "Sujet", "Corps")',
        '$this->sendMail("to@mail.com", "Sujet")'
      ],
      correct: 1,
      explanation: 'Le Mailer de Symfony utilise des objets Email (ou TemplatedEmail pour les emails Twig). On crée l\'email avec une API fluide puis on l\'envoie via $mailer->send().'
    },
    {
      id: 'q237_4',
      question: 'Quelle variable d\'environnement configure le serveur SMTP dans Symfony ?',
      options: ['SMTP_URL', 'MAILER_DSN', 'MAIL_SERVER', 'EMAIL_TRANSPORT'],
      correct: 1,
      explanation: 'MAILER_DSN définit le transport de mail. Exemples : smtp://user:pass@smtp.mail.com:587 pour SMTP, ou gmail+smtp://user:pass@default pour Gmail.'
    },
    {
      id: 'q237_5',
      question: 'Comment injecter un paramètre de configuration (ex: app.admin_email) dans un service ?',
      options: [
        'En lisant directement le fichier .env',
        'Via l\'attribut #[Autowire("%app.admin_email%")] ou en le déclarant dans services.yaml',
        'Via getenv("app.admin_email")',
        'Via $this->container->getParameter()'
      ],
      correct: 1,
      explanation: 'Les paramètres définis dans services.yaml (section parameters) peuvent être injectés avec l\'attribut #[Autowire("%param%")] ou en les liant explicitement dans la configuration du service.'
    },
    {
      id: 'q237_6',
      question: 'Quel est l\'avantage d\'utiliser TemplatedEmail au lieu de Email simple ?',
      options: [
        'Il est plus rapide à envoyer',
        'Il permet d\'utiliser un template Twig pour le contenu HTML de l\'email',
        'Il supporte les pièces jointes',
        'Il est compatible avec plus de serveurs SMTP'
      ],
      correct: 1,
      explanation: 'TemplatedEmail permet de rendre le contenu HTML via un template Twig, avec héritage de templates, variables et filtres. Email simple nécessite de passer le HTML en chaîne brute.'
    },
    {
      id: 'q237_7',
      question: 'Comment définir un service comme "privé" dans Symfony ?',
      options: [
        'En ajoutant private: true dans services.yaml',
        'Les services sont privés par défaut dans Symfony ; seuls les contrôleurs et services explicitement publics sont accessibles',
        'En préfixant le nom du service par un underscore',
        'En utilisant l\'annotation #[Private]'
      ],
      correct: 1,
      explanation: 'Par défaut, tous les services sont privés dans Symfony moderne. Ils ne peuvent être récupérés que par injection de dépendances, pas via $container->get(). Les services publics sont l\'exception.'
    },
    {
      id: 'q237_8',
      question: 'Que fait le tag "kernel.event_listener" sur un service Symfony ?',
      options: [
        'Il rend le service public',
        'Il enregistre le service pour écouter et réagir à des événements du kernel Symfony',
        'Il ajoute le service au cache',
        'Il log les appels au service'
      ],
      correct: 1,
      explanation: 'Le tag kernel.event_listener enregistre un service comme écouteur d\'événements (kernel.request, kernel.response, etc.). Avec l\'autoconfiguration, implémenter EventSubscriberInterface suffit.'
    },
    {
      id: 'q237_9',
      question: 'Comment lister tous les services disponibles dans le container Symfony ?',
      options: [
        'php bin/console service:list',
        'php bin/console debug:container',
        'php bin/console container:dump',
        'php bin/console show:services'
      ],
      correct: 1,
      explanation: 'php bin/console debug:container affiche la liste de tous les services enregistrés, leur classe, leur visibilité (public/privé) et leurs tags.'
    },
    {
      id: 'q237_10',
      question: 'Comment attacher un fichier à un email Symfony ?',
      options: [
        '$email->addFile("/chemin/fichier.pdf")',
        '$email->attachFromPath("/chemin/fichier.pdf")',
        '$email->attach(file_get_contents("/chemin/fichier.pdf"))',
        '$email->addAttachment("/chemin/fichier.pdf")'
      ],
      correct: 1,
      explanation: 'attachFromPath() attache un fichier depuis son chemin sur le serveur. On peut aussi utiliser attach() avec le contenu binaire et un nom de fichier.'
    }
  ]
}
