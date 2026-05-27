export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

export const quizzes: Record<number, QuizQuestion[]> = {
  223: [
    {
      id: 'q223_1',
      question: 'Quel symbole est utilisé pour déclarer une variable en PHP ?',
      options: ['#', '$', '@', '&'],
      correct: 1,
      explanation: 'En PHP, toutes les variables sont préfixées par le symbole dollar ($). Par exemple : $nom = "Jean";'
    },
    {
      id: 'q223_2',
      question: 'Quel est le résultat de var_dump(0 == "foo") en PHP 7 ?',
      options: ['bool(false)', 'bool(true)', 'NULL', 'Une erreur fatale'],
      correct: 1,
      explanation: 'En PHP 7, la comparaison lâche (==) convertit la chaîne "foo" en 0, donc 0 == 0 retourne true. Ce comportement a été modifié en PHP 8.'
    },
    {
      id: 'q223_3',
      question: 'Quelle fonction permet de connaître le type d\'une variable en PHP ?',
      options: ['typeof()', 'gettype()', 'type()', 'vartype()'],
      correct: 1,
      explanation: 'La fonction gettype() retourne le type d\'une variable sous forme de chaîne de caractères (string, integer, array, etc.).'
    },
    {
      id: 'q223_4',
      question: 'Comment déclare-t-on une constante en PHP 7+ ?',
      options: ['const MA_CONST = 5; ou define("MA_CONST", 5);', 'constant MA_CONST = 5;', 'let MA_CONST = 5;', 'final MA_CONST = 5;'],
      correct: 0,
      explanation: 'PHP propose deux syntaxes pour déclarer des constantes : le mot-clé const (au niveau classe ou global) et la fonction define().'
    },
    {
      id: 'q223_5',
      question: 'Quelle est la portée d\'une variable déclarée à l\'intérieur d\'une fonction en PHP ?',
      options: ['Globale', 'Locale à la fonction', 'Accessible partout avec global', 'Partagée entre toutes les fonctions'],
      correct: 1,
      explanation: 'En PHP, les variables déclarées dans une fonction ont une portée locale. Pour accéder à une variable globale depuis une fonction, il faut utiliser le mot-clé global ou le tableau $GLOBALS.'
    },
    {
      id: 'q223_6',
      question: 'Quel opérateur a été introduit en PHP 7 pour comparer deux valeurs et retourner -1, 0 ou 1 ?',
      options: ['===', '??', '<=>', '?:'],
      correct: 2,
      explanation: 'L\'opérateur spaceship (<=>) compare deux valeurs et retourne -1 si la gauche est plus petite, 0 si égales, et 1 si la gauche est plus grande.'
    },
    {
      id: 'q223_7',
      question: 'Quelle est la différence entre echo et return dans une fonction PHP ?',
      options: [
        'echo affiche directement, return renvoie une valeur à l\'appelant',
        'Ils sont identiques',
        'return affiche et echo renvoie',
        'echo ne fonctionne pas dans les fonctions'
      ],
      correct: 0,
      explanation: 'echo envoie du texte directement dans la sortie (navigateur), tandis que return termine la fonction et renvoie une valeur au code appelant sans l\'afficher.'
    },
    {
      id: 'q223_8',
      question: 'Quel type de tableau utilise des clés nommées en PHP ?',
      options: ['Tableau indexé', 'Tableau associatif', 'Tableau multidimensionnel', 'Tableau séquentiel'],
      correct: 1,
      explanation: 'Un tableau associatif utilise des clés nommées (chaînes de caractères) au lieu d\'indices numériques. Exemple : $user = ["nom" => "Jean", "age" => 25];'
    },
    {
      id: 'q223_9',
      question: 'Que fait l\'opérateur ?? (null coalescing) en PHP 7+ ?',
      options: [
        'Il concatène deux chaînes',
        'Il retourne l\'opérande gauche s\'il existe et n\'est pas null, sinon l\'opérande droit',
        'Il compare strictement deux valeurs',
        'Il effectue une division entière'
      ],
      correct: 1,
      explanation: 'L\'opérateur ?? retourne son opérande gauche s\'il existe et n\'est pas null, sinon il retourne l\'opérande droit. Exemple : $nom = $_GET["nom"] ?? "Anonyme";'
    },
    {
      id: 'q223_10',
      question: 'Quel est le résultat de l\'expression (int) "42abc" en PHP ?',
      options: ['0', '42', '"42"', 'Une erreur TypeError'],
      correct: 1,
      explanation: 'Le cast (int) convertit la chaîne en entier en lisant les caractères numériques depuis le début. "42abc" devient donc 42, les caractères non numériques étant ignorés.'
    }
  ],

  224: [
    {
      id: 'q224_1',
      question: 'Quelle superglobale PHP contient les données envoyées via un formulaire avec method="POST" ?',
      options: ['$_GET', '$_POST', '$_REQUEST', '$_FORM'],
      correct: 1,
      explanation: '$_POST est un tableau associatif contenant les données envoyées via la méthode HTTP POST, typiquement depuis un formulaire HTML.'
    },
    {
      id: 'q224_2',
      question: 'Comment démarrer une session PHP ?',
      options: ['session_open()', 'session_start()', 'start_session()', '$_SESSION = new Session()'],
      correct: 1,
      explanation: 'session_start() initialise une session ou reprend la session existante. Elle doit être appelée avant tout envoi de contenu au navigateur.'
    },
    {
      id: 'q224_3',
      question: 'Quelle est la durée de vie par défaut d\'un cookie créé avec setcookie() sans paramètre d\'expiration ?',
      options: ['1 heure', '24 heures', 'Jusqu\'à la fermeture du navigateur', '30 jours'],
      correct: 2,
      explanation: 'Si aucune date d\'expiration n\'est spécifiée (ou si elle vaut 0), le cookie est un cookie de session qui expire à la fermeture du navigateur.'
    },
    {
      id: 'q224_4',
      question: 'Quel attribut HTML du formulaire doit être défini pour permettre l\'upload de fichiers ?',
      options: ['action="upload"', 'method="FILE"', 'enctype="multipart/form-data"', 'type="file-upload"'],
      correct: 2,
      explanation: 'L\'attribut enctype="multipart/form-data" est obligatoire sur le formulaire pour que les fichiers soient correctement envoyés au serveur.'
    },
    {
      id: 'q224_5',
      question: 'Dans $_FILES["avatar"], quelle clé contient le chemin temporaire du fichier uploadé ?',
      options: ['$_FILES["avatar"]["path"]', '$_FILES["avatar"]["tmp_name"]', '$_FILES["avatar"]["temp"]', '$_FILES["avatar"]["location"]'],
      correct: 1,
      explanation: '$_FILES["avatar"]["tmp_name"] contient le chemin vers le fichier temporaire sur le serveur. Il faut utiliser move_uploaded_file() pour le déplacer vers sa destination finale.'
    },
    {
      id: 'q224_6',
      question: 'Quelle est la différence principale entre $_GET et $_POST ?',
      options: [
        '$_GET est plus sécurisé que $_POST',
        '$_GET transmet les données dans l\'URL, $_POST dans le corps de la requête',
        '$_POST ne peut transmettre que du texte',
        '$_GET est limité à 100 caractères'
      ],
      correct: 1,
      explanation: '$_GET transmet les données via les paramètres de l\'URL (query string), visibles dans la barre d\'adresse. $_POST les transmet dans le corps de la requête HTTP, invisibles dans l\'URL.'
    },
    {
      id: 'q224_7',
      question: 'Comment supprimer une variable de session spécifique en PHP ?',
      options: ['session_destroy()', 'unset($_SESSION["clé"])', 'delete($_SESSION["clé"])', 'session_remove("clé")'],
      correct: 1,
      explanation: 'unset($_SESSION["clé"]) supprime une variable de session spécifique. session_destroy() détruit toute la session, ce qui est différent.'
    },
    {
      id: 'q224_8',
      question: 'Quel paramètre de setcookie() permet de restreindre l\'envoi du cookie uniquement via HTTPS ?',
      options: ['httponly', 'secure', 'samesite', 'encrypted'],
      correct: 1,
      explanation: 'Le paramètre secure, quand il vaut true, indique au navigateur de n\'envoyer le cookie que sur des connexions HTTPS chiffrées.'
    },
    {
      id: 'q224_9',
      question: 'Que contient $_REQUEST en PHP ?',
      options: [
        'Uniquement $_POST',
        'Uniquement $_GET',
        'La fusion de $_GET, $_POST et $_COOKIE',
        'Les en-têtes HTTP de la requête'
      ],
      correct: 2,
      explanation: '$_REQUEST est un tableau associatif qui fusionne par défaut les données de $_GET, $_POST et $_COOKIE. Son utilisation est déconseillée car elle peut masquer la source des données.'
    },
    {
      id: 'q224_10',
      question: 'Pourquoi est-il dangereux d\'afficher directement une valeur de $_GET sans traitement ?',
      options: [
        'Cela provoque une erreur PHP',
        'Cela expose le serveur à des attaques XSS (Cross-Site Scripting)',
        'Cela ralentit le serveur',
        'Cela supprime la variable après affichage'
      ],
      correct: 1,
      explanation: 'Afficher une valeur de $_GET sans échappement permet à un attaquant d\'injecter du code JavaScript malveillant (XSS). Il faut toujours utiliser htmlspecialchars() avant l\'affichage.'
    }
  ],

  225: [
    {
      id: 'q225_1',
      question: 'Quel mot-clé permet de créer une classe en PHP ?',
      options: ['object', 'class', 'struct', 'type'],
      correct: 1,
      explanation: 'Le mot-clé class est utilisé pour déclarer une classe en PHP. Exemple : class Utilisateur { ... }'
    },
    {
      id: 'q225_2',
      question: 'Quelle est la différence entre une classe abstraite et une interface en PHP ?',
      options: [
        'Il n\'y a aucune différence',
        'Une classe abstraite peut contenir des méthodes implémentées, une interface ne contient que des signatures',
        'Une interface peut contenir des propriétés, pas une classe abstraite',
        'Une classe abstraite ne peut pas avoir de constructeur'
      ],
      correct: 1,
      explanation: 'Une classe abstraite peut contenir des méthodes avec implémentation et des propriétés. Une interface (avant PHP 8) ne définit que des signatures de méthodes sans implémentation.'
    },
    {
      id: 'q225_3',
      question: 'Qu\'est-ce qu\'un trait en PHP ?',
      options: [
        'Un type de variable',
        'Un mécanisme de réutilisation de code dans les classes sans héritage',
        'Un synonyme d\'interface',
        'Un design pattern'
      ],
      correct: 1,
      explanation: 'Un trait est un mécanisme qui permet de réutiliser du code dans plusieurs classes indépendantes, contournant la limitation de l\'héritage simple en PHP.'
    },
    {
      id: 'q225_4',
      question: 'Quel mot-clé est utilisé pour accéder aux propriétés et méthodes de l\'objet courant ?',
      options: ['self', '$this', 'current', 'me'],
      correct: 1,
      explanation: '$this fait référence à l\'instance courante de la classe. self:: est utilisé pour les membres statiques et les constantes de classe.'
    },
    {
      id: 'q225_5',
      question: 'Comment déclarer un namespace en PHP ?',
      options: [
        'import App\\Model;',
        'namespace App\\Model;',
        'package App.Model;',
        'module App\\Model;'
      ],
      correct: 1,
      explanation: 'Le mot-clé namespace, placé en première instruction du fichier, déclare l\'espace de noms. Exemple : namespace App\\Model;'
    },
    {
      id: 'q225_6',
      question: 'Quelle visibilité permet l\'accès à une propriété uniquement depuis la classe elle-même et ses classes enfants ?',
      options: ['public', 'private', 'protected', 'internal'],
      correct: 2,
      explanation: 'protected permet l\'accès depuis la classe elle-même et ses classes enfants, mais pas depuis l\'extérieur. private est encore plus restrictif (classe elle-même uniquement).'
    },
    {
      id: 'q225_7',
      question: 'Que fait la méthode magique __construct() ?',
      options: [
        'Elle détruit l\'objet',
        'Elle est appelée automatiquement à la création d\'un objet',
        'Elle clone l\'objet',
        'Elle sérialise l\'objet'
      ],
      correct: 1,
      explanation: '__construct() est le constructeur de la classe. Il est automatiquement appelé lors de l\'instanciation avec new. Il sert à initialiser les propriétés de l\'objet.'
    },
    {
      id: 'q225_8',
      question: 'Comment une classe PHP peut-elle implémenter plusieurs interfaces ?',
      options: [
        'class A extends Interface1, Interface2',
        'class A implements Interface1, Interface2',
        'class A uses Interface1, Interface2',
        'C\'est impossible en PHP'
      ],
      correct: 1,
      explanation: 'Une classe peut implémenter plusieurs interfaces en les séparant par des virgules après le mot-clé implements. L\'héritage multiple de classes est interdit, mais pas l\'implémentation multiple d\'interfaces.'
    },
    {
      id: 'q225_9',
      question: 'En PHP 8.0+, que permet la promotion de propriétés dans le constructeur ?',
      options: [
        'Déclarer et initialiser les propriétés directement dans les paramètres du constructeur',
        'Rendre toutes les propriétés publiques automatiquement',
        'Créer des getters et setters automatiques',
        'Hériter du constructeur parent automatiquement'
      ],
      correct: 0,
      explanation: 'La promotion de propriétés (constructor promotion) permet d\'écrire : public function __construct(private string $nom, protected int $age) au lieu de déclarer les propriétés puis de les assigner dans le constructeur.'
    },
    {
      id: 'q225_10',
      question: 'Quelle est la priorité de résolution quand une classe utilise un trait qui a une méthode du même nom qu\'une méthode héritée ?',
      options: [
        'La méthode de la classe parente prime',
        'La méthode du trait prime sur celle de la classe parente',
        'Une erreur fatale est levée',
        'Les deux méthodes sont fusionnées'
      ],
      correct: 1,
      explanation: 'L\'ordre de priorité est : méthode de la classe courante > méthode du trait > méthode de la classe parente. Le trait écrase donc la méthode héritée.'
    }
  ],

  226: [
    {
      id: 'q226_1',
      question: 'Quelle commande SQL permet de créer une nouvelle table ?',
      options: ['NEW TABLE', 'CREATE TABLE', 'ADD TABLE', 'MAKE TABLE'],
      correct: 1,
      explanation: 'CREATE TABLE est la commande DDL (Data Definition Language) qui permet de créer une nouvelle table avec ses colonnes et contraintes.'
    },
    {
      id: 'q226_2',
      question: 'Quel type de JOIN retourne uniquement les lignes ayant une correspondance dans les deux tables ?',
      options: ['LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'FULL JOIN'],
      correct: 2,
      explanation: 'INNER JOIN (ou simplement JOIN) ne retourne que les lignes qui ont une correspondance dans les deux tables. Les lignes sans correspondance sont exclues du résultat.'
    },
    {
      id: 'q226_3',
      question: 'Quelle clause SQL est utilisée pour filtrer les résultats d\'un GROUP BY ?',
      options: ['WHERE', 'HAVING', 'FILTER', 'GROUP FILTER'],
      correct: 1,
      explanation: 'HAVING filtre les groupes après le GROUP BY, tandis que WHERE filtre les lignes avant le regroupement. HAVING peut utiliser des fonctions d\'agrégation (COUNT, SUM, etc.).'
    },
    {
      id: 'q226_4',
      question: 'Quelle est la différence entre DELETE et TRUNCATE en SQL ?',
      options: [
        'Il n\'y a aucune différence',
        'DELETE supprime ligne par ligne et peut être filtré avec WHERE, TRUNCATE vide toute la table d\'un coup',
        'TRUNCATE est plus lent que DELETE',
        'DELETE ne peut pas être annulé dans une transaction'
      ],
      correct: 1,
      explanation: 'DELETE supprime des lignes spécifiques (filtrables avec WHERE) et journalise chaque suppression. TRUNCATE vide toute la table instantanément, réinitialise l\'auto-increment, et ne peut pas être filtré.'
    },
    {
      id: 'q226_5',
      question: 'Quelle contrainte garantit qu\'une colonne ne peut pas contenir de doublons ?',
      options: ['NOT NULL', 'PRIMARY KEY', 'UNIQUE', 'CHECK'],
      correct: 2,
      explanation: 'La contrainte UNIQUE interdit les valeurs dupliquées dans une colonne. PRIMARY KEY impose aussi l\'unicité mais en plus interdit les NULL et il ne peut y en avoir qu\'une par table.'
    },
    {
      id: 'q226_6',
      question: 'Quelle fonction d\'agrégation SQL retourne le nombre de lignes ?',
      options: ['SUM()', 'COUNT()', 'TOTAL()', 'NB()'],
      correct: 1,
      explanation: 'COUNT() retourne le nombre de lignes. COUNT(*) compte toutes les lignes, COUNT(colonne) compte les lignes non NULL de cette colonne.'
    },
    {
      id: 'q226_7',
      question: 'Que fait la commande INSERT INTO utilisateurs (nom, email) VALUES ("Jean", "jean@mail.com") ?',
      options: [
        'Elle met à jour un enregistrement existant',
        'Elle insère une nouvelle ligne dans la table utilisateurs',
        'Elle crée une nouvelle table',
        'Elle supprime puis recrée la ligne'
      ],
      correct: 1,
      explanation: 'INSERT INTO ajoute une nouvelle ligne dans la table spécifiée avec les valeurs fournies pour les colonnes indiquées.'
    },
    {
      id: 'q226_8',
      question: 'Quelle requête retourne les utilisateurs dont le nom commence par "Ma" ?',
      options: [
        'SELECT * FROM utilisateurs WHERE nom = "Ma%"',
        'SELECT * FROM utilisateurs WHERE nom LIKE "Ma%"',
        'SELECT * FROM utilisateurs WHERE nom STARTS "Ma"',
        'SELECT * FROM utilisateurs WHERE nom REGEX "^Ma"'
      ],
      correct: 1,
      explanation: 'L\'opérateur LIKE avec le joker % permet de faire des recherches par motif. "Ma%" signifie "commence par Ma suivi de n\'importe quoi".'
    },
    {
      id: 'q226_9',
      question: 'Que fait un LEFT JOIN quand il n\'y a pas de correspondance dans la table de droite ?',
      options: [
        'La ligne est exclue du résultat',
        'Une erreur est levée',
        'Les colonnes de la table de droite sont remplies avec NULL',
        'Les colonnes de la table de droite sont remplies avec 0'
      ],
      correct: 2,
      explanation: 'Un LEFT JOIN retourne toutes les lignes de la table de gauche. Quand il n\'y a pas de correspondance dans la table de droite, les colonnes de celle-ci sont remplies avec NULL.'
    },
    {
      id: 'q226_10',
      question: 'Quelle est la différence entre WHERE et HAVING dans une requête avec GROUP BY ?',
      options: [
        'WHERE s\'applique avant le groupement, HAVING après',
        'HAVING s\'applique avant le groupement, WHERE après',
        'Ils sont interchangeables',
        'WHERE ne fonctionne pas avec GROUP BY'
      ],
      correct: 0,
      explanation: 'WHERE filtre les lignes individuelles avant que GROUP BY ne les regroupe. HAVING filtre les groupes résultants après le regroupement, et peut utiliser des fonctions d\'agrégation.'
    }
  ],

  227: [
    {
      id: 'q227_1',
      question: 'Que signifie le sigle MCD dans la méthode Merise ?',
      options: [
        'Modèle de Conception des Données',
        'Modèle Conceptuel de Données',
        'Méthode de Construction de Données',
        'Module de Contrôle des Données'
      ],
      correct: 1,
      explanation: 'Le MCD (Modèle Conceptuel de Données) est le premier niveau de modélisation dans Merise. Il représente les entités, les associations et les cardinalités de manière abstraite.'
    },
    {
      id: 'q227_2',
      question: 'Que représente la cardinalité 0,N dans un MCD ?',
      options: [
        'Une occurrence participe exactement N fois à l\'association',
        'Une occurrence participe zéro ou plusieurs fois à l\'association',
        'Une occurrence participe obligatoirement au moins une fois',
        'La relation est impossible'
      ],
      correct: 1,
      explanation: '0,N signifie qu\'une occurrence de l\'entité peut participer zéro fois (optionnel) ou plusieurs fois (pas de maximum) à l\'association.'
    },
    {
      id: 'q227_3',
      question: 'Dans quel ordre se déroulent les étapes de modélisation Merise ?',
      options: [
        'MPD → MLD → MCD',
        'MLD → MCD → MPD',
        'MCD → MLD → MPD',
        'MCD → MPD → MLD'
      ],
      correct: 2,
      explanation: 'Merise suit un processus descendant : MCD (niveau conceptuel, abstrait) → MLD (niveau logique, relationnel) → MPD (niveau physique, SQL).'
    },
    {
      id: 'q227_4',
      question: 'Comment se traduit une association de type 1,N - 1,N (Many-to-Many) lors du passage au MLD ?',
      options: [
        'Par une clé étrangère dans l\'une des deux tables',
        'Par la création d\'une table de jointure (table intermédiaire)',
        'Par la fusion des deux entités en une seule table',
        'Par un index sur les deux tables'
      ],
      correct: 1,
      explanation: 'Une relation Many-to-Many se traduit par une table de jointure contenant les clés primaires des deux tables comme clés étrangères, formant ensemble la clé primaire composite.'
    },
    {
      id: 'q227_5',
      question: 'Qu\'est-ce qu\'une entité dans un MCD Merise ?',
      options: [
        'Un lien entre deux tables',
        'Un objet du monde réel avec des propriétés identifiables',
        'Une contrainte de validation',
        'Un index de base de données'
      ],
      correct: 1,
      explanation: 'Une entité représente un objet concret ou abstrait du domaine étudié (Utilisateur, Commande, Produit). Elle possède des propriétés (attributs) dont un identifiant unique.'
    },
    {
      id: 'q227_6',
      question: 'Que signifie la cardinalité 1,1 dans un MCD ?',
      options: [
        'Une occurrence participe zéro ou une fois',
        'Une occurrence participe exactement et obligatoirement une fois',
        'Une occurrence participe une ou plusieurs fois',
        'La cardinalité est indéterminée'
      ],
      correct: 1,
      explanation: '1,1 signifie qu\'une occurrence participe obligatoirement et exactement une seule fois à l\'association. C\'est la cardinalité la plus restrictive.'
    },
    {
      id: 'q227_7',
      question: 'Lors du passage du MCD au MLD, que devient une association binaire avec les cardinalités 1,1 côté A et 0,N côté B ?',
      options: [
        'On crée une table intermédiaire',
        'La clé primaire de B est ajoutée comme clé étrangère dans A',
        'La clé primaire de A est ajoutée comme clé étrangère dans B',
        'On fusionne les deux entités'
      ],
      correct: 1,
      explanation: 'Quand un côté a la cardinalité 1,1 (ou 0,1), la clé étrangère est placée du côté de cette entité. Ici, A reçoit la clé primaire de B en tant que clé étrangère.'
    },
    {
      id: 'q227_8',
      question: 'Qu\'est-ce que le MPD dans la méthode Merise ?',
      options: [
        'Le modèle qui décrit les processus métier',
        'Le modèle qui traduit le MLD en instructions SQL spécifiques au SGBD choisi',
        'Le modèle qui gère les droits d\'accès',
        'Le modèle qui définit les interfaces utilisateur'
      ],
      correct: 1,
      explanation: 'Le MPD (Modèle Physique de Données) est la traduction du MLD en script SQL concret, avec les types de données spécifiques au SGBD (MySQL, PostgreSQL, etc.), les index et les contraintes.'
    },
    {
      id: 'q227_9',
      question: 'Qu\'est-ce qu\'une association réflexive dans un MCD ?',
      options: [
        'Une association entre trois entités',
        'Une association qui lie une entité à elle-même',
        'Une association sans cardinalité',
        'Une association obligatoire'
      ],
      correct: 1,
      explanation: 'Une association réflexive (ou récursive) relie une entité à elle-même. Exemple : un Employé "est supervisé par" un autre Employé.'
    },
    {
      id: 'q227_10',
      question: 'Quelle est la forme normale qui exige que tous les attributs non-clé dépendent entièrement de la clé primaire ?',
      options: [
        'Première forme normale (1NF)',
        'Deuxième forme normale (2NF)',
        'Troisième forme normale (3NF)',
        'Forme normale de Boyce-Codd (BCNF)'
      ],
      correct: 1,
      explanation: 'La 2NF exige que chaque attribut non-clé dépende de la totalité de la clé primaire (pas seulement d\'une partie), éliminant les dépendances partielles.'
    }
  ],

  228: [
    {
      id: 'q228_1',
      question: 'Que signifie PDO en PHP ?',
      options: [
        'PHP Data Objects',
        'PHP Database Operations',
        'Portable Data Object',
        'PHP Driver for Oracle'
      ],
      correct: 0,
      explanation: 'PDO signifie PHP Data Objects. C\'est une couche d\'abstraction qui fournit une interface uniforme pour accéder à différents SGBD (MySQL, PostgreSQL, SQLite, etc.).'
    },
    {
      id: 'q228_2',
      question: 'Quel est l\'avantage principal des requêtes préparées avec PDO ?',
      options: [
        'Elles sont plus rapides à écrire',
        'Elles protègent contre les injections SQL',
        'Elles ne nécessitent pas de connexion',
        'Elles sont compatibles uniquement avec MySQL'
      ],
      correct: 1,
      explanation: 'Les requêtes préparées séparent le code SQL des données utilisateur. Les paramètres sont échappés automatiquement par le driver, empêchant toute injection SQL.'
    },
    {
      id: 'q228_3',
      question: 'Quelle méthode PDO permet d\'exécuter une requête préparée ?',
      options: ['$stmt->run()', '$stmt->execute()', '$stmt->query()', '$stmt->send()'],
      correct: 1,
      explanation: 'Après avoir préparé une requête avec $pdo->prepare(), on l\'exécute avec $stmt->execute(), en passant éventuellement un tableau de paramètres.'
    },
    {
      id: 'q228_4',
      question: 'Comment récupérer tous les résultats d\'une requête SELECT sous forme de tableau associatif avec PDO ?',
      options: [
        '$stmt->fetchAll(PDO::FETCH_ASSOC)',
        '$stmt->getAll()',
        '$stmt->resultSet()',
        '$stmt->fetchArray()'
      ],
      correct: 0,
      explanation: 'fetchAll(PDO::FETCH_ASSOC) retourne tous les résultats sous forme d\'un tableau de tableaux associatifs, où les clés sont les noms des colonnes.'
    },
    {
      id: 'q228_5',
      question: 'Que fait $pdo->beginTransaction() ?',
      options: [
        'Elle crée une nouvelle base de données',
        'Elle démarre une transaction qui pourra être validée ou annulée',
        'Elle verrouille la base de données',
        'Elle sauvegarde la base de données'
      ],
      correct: 1,
      explanation: 'beginTransaction() démarre une transaction. Les modifications ne seront appliquées qu\'après un appel à commit(). En cas d\'erreur, rollBack() annule toutes les modifications.'
    },
    {
      id: 'q228_6',
      question: 'Quel mode d\'erreur PDO est recommandé en développement ?',
      options: [
        'PDO::ERRMODE_SILENT',
        'PDO::ERRMODE_WARNING',
        'PDO::ERRMODE_EXCEPTION',
        'PDO::ERRMODE_DEBUG'
      ],
      correct: 2,
      explanation: 'PDO::ERRMODE_EXCEPTION lance une PDOException en cas d\'erreur SQL, ce qui permet de la capturer avec try/catch et de déboguer facilement.'
    },
    {
      id: 'q228_7',
      question: 'Quelle est la différence entre les marqueurs nommés (:nom) et positionnels (?) dans les requêtes préparées ?',
      options: [
        'Les marqueurs nommés sont plus lents',
        'Les marqueurs nommés utilisent des noms explicites, les positionnels utilisent l\'ordre des paramètres',
        'Les marqueurs positionnels sont plus sécurisés',
        'Il n\'y a aucune différence fonctionnelle'
      ],
      correct: 1,
      explanation: 'Les marqueurs nommés (:nom) sont liés par nom (plus lisible), les positionnels (?) sont liés par position dans l\'ordre des paramètres. Les deux offrent la même sécurité.'
    },
    {
      id: 'q228_8',
      question: 'Comment obtenir l\'identifiant de la dernière ligne insérée avec PDO ?',
      options: [
        '$pdo->lastInsertId()',
        '$pdo->getLastId()',
        '$stmt->insertId()',
        '$pdo->lastId'
      ],
      correct: 0,
      explanation: '$pdo->lastInsertId() retourne l\'identifiant (auto-increment) de la dernière ligne insérée via cette connexion PDO.'
    },
    {
      id: 'q228_9',
      question: 'Que se passe-t-il si on appelle $pdo->rollBack() sans avoir démarré de transaction ?',
      options: [
        'Rien, la méthode est ignorée',
        'Toutes les requêtes précédentes sont annulées',
        'Une PDOException est levée',
        'La connexion est fermée'
      ],
      correct: 2,
      explanation: 'Appeler rollBack() sans transaction active lève une PDOException. Il faut toujours vérifier qu\'une transaction est en cours avant d\'appeler rollBack().'
    },
    {
      id: 'q228_10',
      question: 'Quel DSN (Data Source Name) est correct pour se connecter à une base MySQL avec PDO ?',
      options: [
        'mysql://host=localhost;dbname=test',
        'pdo:mysql:host=localhost;dbname=test',
        'mysql:host=localhost;dbname=test',
        'dsn:mysql:localhost:test'
      ],
      correct: 2,
      explanation: 'Le DSN PDO pour MySQL suit le format : mysql:host=localhost;dbname=test;charset=utf8mb4. Le préfixe indique le driver, suivi des paramètres de connexion.'
    }
  ],

  229: [
    {
      id: 'q229_1',
      question: 'Quelle fonction PHP est recommandée pour échapper les données avant affichage HTML ?',
      options: ['strip_tags()', 'htmlspecialchars()', 'addslashes()', 'mysql_real_escape_string()'],
      correct: 1,
      explanation: 'htmlspecialchars() convertit les caractères spéciaux HTML (<, >, &, ", \') en entités HTML, empêchant l\'exécution de code injecté (XSS).'
    },
    {
      id: 'q229_2',
      question: 'Quelle fonction PHP permet de déplacer un fichier uploadé vers sa destination finale ?',
      options: ['copy()', 'rename()', 'move_uploaded_file()', 'file_put_contents()'],
      correct: 2,
      explanation: 'move_uploaded_file() est la seule fonction sécurisée pour déplacer un fichier uploadé. Elle vérifie que le fichier a bien été uploadé via HTTP POST, contrairement à copy() ou rename().'
    },
    {
      id: 'q229_3',
      question: 'Quelle attaque consiste à injecter du code SQL malveillant via les entrées utilisateur ?',
      options: ['XSS', 'CSRF', 'Injection SQL', 'Brute force'],
      correct: 2,
      explanation: 'L\'injection SQL consiste à insérer du code SQL dans les champs de formulaire ou les URL pour manipuler les requêtes de la base de données.'
    },
    {
      id: 'q229_4',
      question: 'Quel est le rôle d\'un token CSRF dans un formulaire ?',
      options: [
        'Chiffrer les données du formulaire',
        'Vérifier que la soumission provient bien du site légitime',
        'Accélérer le traitement du formulaire',
        'Valider le format des données'
      ],
      correct: 1,
      explanation: 'Un token CSRF (Cross-Site Request Forgery) est un jeton unique généré côté serveur et intégré dans le formulaire. Il vérifie que la requête provient bien du site et non d\'un site tiers malveillant.'
    },
    {
      id: 'q229_5',
      question: 'Quelle fonction PHP permet de valider qu\'une valeur est un email valide ?',
      options: [
        'is_email($val)',
        'filter_var($val, FILTER_VALIDATE_EMAIL)',
        'validate_email($val)',
        'preg_match("/email/", $val)'
      ],
      correct: 1,
      explanation: 'filter_var() avec le filtre FILTER_VALIDATE_EMAIL vérifie la validité du format d\'un email selon la RFC. C\'est la méthode recommandée, plus fiable qu\'une regex personnalisée.'
    },
    {
      id: 'q229_6',
      question: 'Pourquoi ne faut-il jamais se fier uniquement à la validation côté client (JavaScript) ?',
      options: [
        'JavaScript est trop lent',
        'Le navigateur peut ne pas supporter JavaScript',
        'Un attaquant peut contourner le JavaScript et envoyer des requêtes directement au serveur',
        'La validation JavaScript est toujours incorrecte'
      ],
      correct: 2,
      explanation: 'La validation côté client peut être désactivée ou contournée. Un attaquant peut envoyer des requêtes HTTP directement (via curl, Postman, etc.). La validation côté serveur est donc indispensable.'
    },
    {
      id: 'q229_7',
      question: 'Comment limiter les types de fichiers acceptés lors d\'un upload en PHP ?',
      options: [
        'En vérifiant uniquement l\'extension du fichier',
        'En vérifiant le type MIME avec finfo_file() et en validant l\'extension',
        'En limitant la taille du fichier uniquement',
        'En faisant confiance à $_FILES["type"]'
      ],
      correct: 1,
      explanation: 'Il faut vérifier le type MIME réel avec finfo_file() (pas $_FILES["type"] qui est envoyé par le client et falsifiable) ET valider l\'extension. La double vérification est la meilleure pratique.'
    },
    {
      id: 'q229_8',
      question: 'Quelle fonction PHP permet de hacher un mot de passe de manière sécurisée ?',
      options: ['md5()', 'sha1()', 'password_hash()', 'crypt()'],
      correct: 2,
      explanation: 'password_hash() utilise par défaut bcrypt (ou argon2 en PHP 7.2+) avec un sel automatique. md5() et sha1() sont obsolètes et vulnérables pour le hachage de mots de passe.'
    },
    {
      id: 'q229_9',
      question: 'Que fait la fonction trim() appliquée aux données d\'un formulaire ?',
      options: [
        'Elle supprime les balises HTML',
        'Elle supprime les espaces (et caractères blancs) au début et à la fin de la chaîne',
        'Elle convertit en majuscules',
        'Elle limite la longueur de la chaîne'
      ],
      correct: 1,
      explanation: 'trim() supprime les espaces, tabulations, retours à la ligne et autres caractères blancs au début et à la fin d\'une chaîne. C\'est une première étape de nettoyage des entrées formulaire.'
    },
    {
      id: 'q229_10',
      question: 'Pourquoi est-il dangereux de stocker les fichiers uploadés dans un répertoire accessible publiquement sans précaution ?',
      options: [
        'Cela ralentit le serveur',
        'Un attaquant pourrait uploader un fichier PHP malveillant et l\'exécuter via son URL',
        'Les fichiers seraient automatiquement supprimés',
        'Le serveur manquerait d\'espace disque'
      ],
      correct: 1,
      explanation: 'Si un fichier .php malveillant est uploadé dans un répertoire web accessible, un attaquant peut l\'exécuter via son URL et prendre le contrôle du serveur. Il faut stocker les fichiers hors du webroot ou désactiver l\'exécution PHP dans le dossier d\'upload.'
    }
  ]
}
