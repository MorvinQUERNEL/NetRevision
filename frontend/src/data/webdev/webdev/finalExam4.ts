export interface ExamQuestion {
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

export const finalExamQuestions: ExamQuestion[] = [
  {
    id: 'ex4_1',
    question: 'Quel est le rôle de PHP dans le développement web ?',
    options: ['Styliser les pages web', 'Créer des scripts côté serveur pour générer du contenu dynamique', 'Gérer le DOM côté client', 'Compiler du CSS'],
    correct: 1,
    explanation: 'PHP (PHP: Hypertext Preprocessor) est un langage de script côté serveur utilisé pour générer du contenu HTML dynamique et interagir avec les bases de données.'
  },
  {
    id: 'ex4_2',
    question: 'Comment déclarer une variable en PHP ?',
    options: ['var $nom = "valeur"', '$nom = "valeur"', 'let nom = "valeur"', 'string nom = "valeur"'],
    correct: 1,
    explanation: 'En PHP, les variables commencent par le signe $ suivi du nom. Le typage est dynamique, pas besoin de déclarer le type.'
  },
  {
    id: 'ex4_3',
    question: 'Quelle fonction PHP affiche du texte à l\'écran ?',
    options: ['print()', 'echo', 'display()', 'output()'],
    correct: 1,
    explanation: 'echo est la structure de langage la plus courante pour afficher du texte en PHP. print() fonctionne aussi mais retourne toujours 1.'
  },
  {
    id: 'ex4_4',
    question: 'Quel est le type de la valeur retournée par $_GET ?',
    options: ['Un objet', 'Un tableau associatif', 'Une chaîne', 'Un entier'],
    correct: 1,
    explanation: '$_GET est un tableau associatif (superglobale) contenant les paramètres passés dans l\'URL via la méthode GET.'
  },
  {
    id: 'ex4_5',
    question: 'Quelle est la différence entre include et require en PHP ?',
    options: ['Aucune différence', 'require provoque une erreur fatale si le fichier est absent, include un warning', 'include est plus rapide', 'require ne fonctionne qu\'avec les classes'],
    correct: 1,
    explanation: 'require stoppe l\'exécution avec une erreur fatale si le fichier n\'existe pas. include génère seulement un warning et continue l\'exécution.'
  },
  {
    id: 'ex4_6',
    question: 'Comment créer une classe en PHP ?',
    options: ['function Classe() {}', 'class Utilisateur { }', 'new Class("Utilisateur")', 'def Utilisateur: pass'],
    correct: 1,
    explanation: 'En PHP, une classe se déclare avec le mot-clé class suivi du nom et des accolades contenant propriétés et méthodes.'
  },
  {
    id: 'ex4_7',
    question: 'Quel mot-clé PHP permet l\'héritage de classe ?',
    options: ['inherits', 'extends', 'implements', 'parent'],
    correct: 1,
    explanation: 'Le mot-clé extends permet à une classe d\'hériter des propriétés et méthodes d\'une classe parente. PHP ne supporte que l\'héritage simple.'
  },
  {
    id: 'ex4_8',
    question: 'Que signifie SQL ?',
    options: ['Structured Query Language', 'Simple Question Language', 'System Query Logic', 'Standard Query Lookup'],
    correct: 0,
    explanation: 'SQL (Structured Query Language) est le langage standard pour interroger, manipuler et gérer les bases de données relationnelles.'
  },
  {
    id: 'ex4_9',
    question: 'Quelle commande SQL récupère des données d\'une table ?',
    options: ['GET * FROM table', 'SELECT * FROM table', 'FETCH * FROM table', 'READ * FROM table'],
    correct: 1,
    explanation: 'SELECT est la commande SQL pour récupérer des données. L\'astérisque * sélectionne toutes les colonnes de la table.'
  },
  {
    id: 'ex4_10',
    question: 'Quelle clause SQL filtre les résultats ?',
    options: ['FILTER', 'WHERE', 'HAVING', 'WHEN'],
    correct: 1,
    explanation: 'La clause WHERE filtre les lignes selon une condition. HAVING filtre après un GROUP BY, tandis que FILTER n\'existe pas en SQL standard.'
  },
  {
    id: 'ex4_11',
    question: 'Qu\'est-ce que la méthode Merise ?',
    options: ['Un framework PHP', 'Une méthode de conception de systèmes d\'information et de bases de données', 'Un outil de déploiement', 'Un langage de requête'],
    correct: 1,
    explanation: 'Merise est une méthode française de conception de systèmes d\'information qui modélise les données (MCD, MLD, MPD) et les traitements.'
  },
  {
    id: 'ex4_12',
    question: 'Que représente le MCD dans la méthode Merise ?',
    options: ['Modèle de Code Dynamique', 'Modèle Conceptuel de Données', 'Module de Contrôle de Données', 'Méthode de Conception Directe'],
    correct: 1,
    explanation: 'Le MCD (Modèle Conceptuel de Données) représente les entités, leurs attributs et les associations entre elles, indépendamment de toute technologie.'
  },
  {
    id: 'ex4_13',
    question: 'Qu\'est-ce que PDO en PHP ?',
    options: ['PHP Data Objects — une couche d\'abstraction pour accéder aux bases de données', 'PHP Direct Output', 'Personal Database Operator', 'PHP DOM Object'],
    correct: 0,
    explanation: 'PDO (PHP Data Objects) fournit une interface uniforme pour accéder à différentes bases de données (MySQL, PostgreSQL, SQLite, etc.) de manière sécurisée.'
  },
  {
    id: 'ex4_14',
    question: 'Comment se connecter à une base MySQL avec PDO ?',
    options: ['mysql_connect("host", "user", "pass")', 'new PDO("mysql:host=localhost;dbname=mabase", "user", "pass")', 'PDO::connect("mysql", "host")', 'Database.open("mysql")'],
    correct: 1,
    explanation: 'On crée une instance PDO avec le DSN (Data Source Name) contenant le driver, l\'hôte et le nom de la base, plus les identifiants.'
  },
  {
    id: 'ex4_15',
    question: 'Que sont les requêtes préparées en PDO ?',
    options: ['Des requêtes mises en cache', 'Des requêtes SQL avec des paramètres liés pour éviter les injections SQL', 'Des requêtes pré-écrites dans un fichier', 'Des requêtes optimisées automatiquement'],
    correct: 1,
    explanation: 'Les requêtes préparées séparent la structure SQL des données. Les paramètres sont liés séparément, empêchant les injections SQL.'
  },
  {
    id: 'ex4_16',
    question: 'Quelle commande SQL ajoute une ligne dans une table ?',
    options: ['ADD INTO table', 'INSERT INTO table VALUES(...)', 'PUT INTO table', 'CREATE ROW table'],
    correct: 1,
    explanation: 'INSERT INTO table (colonnes) VALUES (valeurs) ajoute une nouvelle ligne dans la table avec les valeurs spécifiées.'
  },
  {
    id: 'ex4_17',
    question: 'Quel est le rôle d\'une clé primaire en SQL ?',
    options: ['Chiffrer les données', 'Identifier de manière unique chaque ligne d\'une table', 'Accélérer les requêtes', 'Créer des index'],
    correct: 1,
    explanation: 'La clé primaire (PRIMARY KEY) identifie de manière unique chaque enregistrement d\'une table. Elle est non nulle et unique.'
  },
  {
    id: 'ex4_18',
    question: 'Que fait la commande SQL JOIN ?',
    options: ['Fusionne deux tables en une', 'Combine les lignes de deux tables selon une condition de jointure', 'Duplique une table', 'Supprime les doublons'],
    correct: 1,
    explanation: 'JOIN combine les lignes de deux tables en fonction d\'une condition de relation (ON). INNER JOIN, LEFT JOIN, RIGHT JOIN sont les types courants.'
  },
  {
    id: 'ex4_19',
    question: 'Comment PHP gère-t-il la visibilité des propriétés de classe ?',
    options: ['Toutes les propriétés sont publiques', 'Avec public, protected et private', 'Avec open et closed', 'Avec visible et hidden'],
    correct: 1,
    explanation: 'public : accessible partout. protected : accessible dans la classe et ses enfants. private : accessible uniquement dans la classe qui la définit.'
  },
  {
    id: 'ex4_20',
    question: 'Qu\'est-ce qu\'une clé étrangère en SQL ?',
    options: ['Une clé de chiffrement', 'Un champ qui référence la clé primaire d\'une autre table', 'Une clé partagée entre serveurs', 'Un identifiant externe'],
    correct: 1,
    explanation: 'Une clé étrangère (FOREIGN KEY) établit un lien entre deux tables en référençant la clé primaire d\'une autre table, garantissant l\'intégrité référentielle.'
  },
  {
    id: 'ex4_21',
    question: 'Quelle commande SQL modifie des données existantes ?',
    options: ['MODIFY table SET...', 'UPDATE table SET...', 'CHANGE table SET...', 'EDIT table SET...'],
    correct: 1,
    explanation: 'UPDATE table SET colonne = valeur WHERE condition modifie les données existantes. Sans WHERE, toutes les lignes sont modifiées.'
  },
  {
    id: 'ex4_22',
    question: 'Qu\'est-ce qu\'un constructeur en PHP ?',
    options: ['Une méthode qui détruit l\'objet', 'La méthode __construct() appelée automatiquement à la création d\'un objet', 'Une fonction globale', 'Un type de variable'],
    correct: 1,
    explanation: 'Le constructeur __construct() est appelé automatiquement quand un objet est instancié avec new. Il initialise les propriétés de l\'objet.'
  },
  {
    id: 'ex4_23',
    question: 'Quelle fonction PHP empêche les injections XSS ?',
    options: ['strip_tags()', 'htmlspecialchars()', 'addslashes()', 'filter_input()'],
    correct: 1,
    explanation: 'htmlspecialchars() convertit les caractères spéciaux HTML (<, >, &, ", \') en entités HTML, empêchant l\'exécution de scripts malveillants.'
  },
  {
    id: 'ex4_24',
    question: 'Que signifie la cardinalité 1,N dans un MCD ?',
    options: ['Exactement 1 relation', 'Au minimum 1, au maximum N (plusieurs)', 'Aucune ou plusieurs', 'Exactement N relations'],
    correct: 1,
    explanation: 'La cardinalité 1,N signifie qu\'une entité participe au minimum 1 fois et au maximum N fois (plusieurs) à l\'association.'
  },
  {
    id: 'ex4_25',
    question: 'Quelle méthode PDO exécute une requête préparée ?',
    options: ['$stmt->run()', '$stmt->execute()', '$stmt->query()', '$stmt->send()'],
    correct: 1,
    explanation: 'Après prepare() et bindParam()/bindValue(), la méthode execute() exécute la requête préparée avec les paramètres liés.'
  },
  {
    id: 'ex4_26',
    question: 'Quelle commande SQL supprime des lignes d\'une table ?',
    options: ['REMOVE FROM table', 'DELETE FROM table WHERE...', 'DROP FROM table', 'ERASE FROM table'],
    correct: 1,
    explanation: 'DELETE FROM table WHERE condition supprime les lignes correspondantes. Sans WHERE, toutes les lignes sont supprimées. DROP supprime la table entière.'
  },
  {
    id: 'ex4_27',
    question: 'Qu\'est-ce qu\'une interface en PHP ?',
    options: ['Une page web', 'Un contrat définissant les méthodes qu\'une classe doit implémenter', 'Un type de base de données', 'Un gestionnaire d\'événements'],
    correct: 1,
    explanation: 'Une interface (interface) définit un contrat : les classes qui l\'implémentent (implements) doivent fournir le code de toutes ses méthodes.'
  },
  {
    id: 'ex4_28',
    question: 'Quelle fonction SQL compte le nombre de lignes ?',
    options: ['TOTAL()', 'COUNT()', 'SUM()', 'NUMBER()'],
    correct: 1,
    explanation: 'COUNT() est une fonction d\'agrégation qui retourne le nombre de lignes correspondant à la requête. COUNT(*) compte toutes les lignes.'
  },
  {
    id: 'ex4_29',
    question: 'Comment gérer les sessions en PHP ?',
    options: ['Avec des cookies uniquement', 'Avec session_start() et la superglobale $_SESSION', 'Avec localStorage', 'Avec des variables globales'],
    correct: 1,
    explanation: 'session_start() démarre une session PHP. Les données sont stockées côté serveur et accessibles via le tableau superglobal $_SESSION.'
  },
  {
    id: 'ex4_30',
    question: 'Que fait GROUP BY en SQL ?',
    options: ['Trie les résultats', 'Regroupe les lignes ayant les mêmes valeurs pour appliquer des fonctions d\'agrégation', 'Filtre les résultats', 'Joint deux tables'],
    correct: 1,
    explanation: 'GROUP BY regroupe les lignes avec des valeurs identiques dans les colonnes spécifiées, permettant d\'utiliser COUNT, SUM, AVG, etc. sur chaque groupe.'
  },
  {
    id: 'ex4_31',
    question: 'Qu\'est-ce que le MLD dans la méthode Merise ?',
    options: ['Modèle Logique de Données', 'Module de Liaison Directe', 'Méthode de Lecture de Données', 'Modèle Linéaire de Design'],
    correct: 0,
    explanation: 'Le MLD (Modèle Logique de Données) traduit le MCD en schéma de tables avec clés primaires et étrangères, adapté au modèle relationnel.'
  },
  {
    id: 'ex4_32',
    question: 'Comment récupérer les résultats d\'une requête PDO en tableau associatif ?',
    options: ['$stmt->getArray()', '$stmt->fetchAll(PDO::FETCH_ASSOC)', '$stmt->toArray()', '$stmt->results()'],
    correct: 1,
    explanation: 'fetchAll(PDO::FETCH_ASSOC) retourne tous les résultats sous forme de tableau de tableaux associatifs avec les noms de colonnes comme clés.'
  },
  {
    id: 'ex4_33',
    question: 'Quelle commande SQL crée une table ?',
    options: ['MAKE TABLE', 'CREATE TABLE', 'NEW TABLE', 'BUILD TABLE'],
    correct: 1,
    explanation: 'CREATE TABLE nom (colonnes) définit une nouvelle table avec ses colonnes, types de données et contraintes.'
  },
  {
    id: 'ex4_34',
    question: 'Qu\'est-ce qu\'un trait en PHP ?',
    options: ['Un type de variable', 'Un mécanisme pour réutiliser du code dans plusieurs classes (héritage horizontal)', 'Une fonction anonyme', 'Un opérateur de comparaison'],
    correct: 1,
    explanation: 'Les traits permettent de partager des méthodes entre classes indépendantes, contournant la limitation de l\'héritage simple en PHP.'
  },
  {
    id: 'ex4_35',
    question: 'Quelle clause SQL trie les résultats ?',
    options: ['SORT BY', 'ORDER BY', 'ARRANGE BY', 'GROUP BY'],
    correct: 1,
    explanation: 'ORDER BY colonne ASC|DESC trie les résultats par ordre croissant (ASC, par défaut) ou décroissant (DESC).'
  },
  {
    id: 'ex4_36',
    question: 'Qu\'est-ce qu\'un espace de noms (namespace) en PHP ?',
    options: ['Un dossier sur le serveur', 'Un mécanisme pour organiser le code et éviter les conflits de noms', 'Un type de variable', 'Un fichier de configuration'],
    correct: 1,
    explanation: 'Les namespaces organisent le code en groupes logiques et évitent les conflits de noms entre classes, fonctions et constantes.'
  },
  {
    id: 'ex4_37',
    question: 'Quelle contrainte SQL empêche les valeurs nulles ?',
    options: ['REQUIRED', 'NOT NULL', 'MANDATORY', 'NO_EMPTY'],
    correct: 1,
    explanation: 'La contrainte NOT NULL interdit les valeurs NULL dans une colonne. Chaque insertion doit fournir une valeur pour cette colonne.'
  },
  {
    id: 'ex4_38',
    question: 'Comment vérifier le type d\'une variable en PHP ?',
    options: ['typeof($var)', 'gettype($var)', '$var->type()', 'type($var)'],
    correct: 1,
    explanation: 'gettype() retourne le type de la variable sous forme de chaîne. PHP 8 propose aussi les types déclarés et instanceof pour les objets.'
  },
  {
    id: 'ex4_39',
    question: 'Qu\'est-ce qu\'une relation 0,N dans un MCD ?',
    options: ['Exactement 0 association', 'L\'entité peut participer 0 fois ou plusieurs fois à l\'association', 'Obligatoirement N fois', 'Une seule fois maximum'],
    correct: 1,
    explanation: 'La cardinalité 0,N signifie que l\'entité peut ne pas participer à l\'association (0) ou y participer plusieurs fois (N). C\'est la cardinalité la plus souple.'
  },
  {
    id: 'ex4_40',
    question: 'Quelle méthode PDO récupère une seule ligne ?',
    options: ['$stmt->fetchOne()', '$stmt->fetch()', '$stmt->getRow()', '$stmt->single()'],
    correct: 1,
    explanation: 'fetch() récupère la prochaine ligne du résultat. fetchAll() récupère toutes les lignes d\'un coup.'
  },
  {
    id: 'ex4_41',
    question: 'Qu\'est-ce que l\'autoloading en PHP ?',
    options: ['Le rechargement automatique de la page', 'Le chargement automatique des classes sans require/include manuel', 'La mise à jour automatique du code', 'Le démarrage automatique du serveur'],
    correct: 1,
    explanation: 'L\'autoloading (via spl_autoload_register ou Composer PSR-4) charge automatiquement les fichiers de classe quand ils sont utilisés, sans include/require explicite.'
  },
  {
    id: 'ex4_42',
    question: 'Quel type SQL stocke une date et une heure ?',
    options: ['TIME', 'DATE', 'DATETIME', 'TIMESTAMP_FULL'],
    correct: 2,
    explanation: 'DATETIME stocke une date et une heure (YYYY-MM-DD HH:MM:SS). DATE stocke uniquement la date, TIME uniquement l\'heure.'
  },
  {
    id: 'ex4_43',
    question: 'Qu\'est-ce que le pattern Singleton en PHP ?',
    options: ['Une classe sans méthode', 'Un pattern qui garantit qu\'une classe n\'a qu\'une seule instance', 'Un type de variable unique', 'Une fonction exécutée une seule fois'],
    correct: 1,
    explanation: 'Le Singleton restreint l\'instanciation d\'une classe à un seul objet. Utile pour les connexions BDD ou les configurations globales.'
  },
  {
    id: 'ex4_44',
    question: 'Que fait la fonction SQL AVG() ?',
    options: ['Retourne le minimum', 'Calcule la moyenne des valeurs d\'une colonne', 'Compte les lignes', 'Retourne la valeur médiane'],
    correct: 1,
    explanation: 'AVG() est une fonction d\'agrégation qui calcule la moyenne arithmétique des valeurs numériques d\'une colonne.'
  },
  {
    id: 'ex4_45',
    question: 'Comment gérer les exceptions en PHP ?',
    options: ['Avec if/else uniquement', 'Avec try/catch/finally', 'Avec error_reporting()', 'Les exceptions n\'existent pas en PHP'],
    correct: 1,
    explanation: 'try enveloppe le code susceptible de lever une exception, catch la capture et la traite, finally s\'exécute toujours (optionnel).'
  },
  {
    id: 'ex4_46',
    question: 'Quelle commande SQL modifie la structure d\'une table ?',
    options: ['MODIFY TABLE', 'ALTER TABLE', 'CHANGE TABLE', 'UPDATE TABLE'],
    correct: 1,
    explanation: 'ALTER TABLE permet d\'ajouter (ADD), modifier (MODIFY) ou supprimer (DROP) des colonnes et contraintes d\'une table existante.'
  },
  {
    id: 'ex4_47',
    question: 'Qu\'est-ce que Composer en PHP ?',
    options: ['Un éditeur de code', 'Un gestionnaire de dépendances pour PHP', 'Un framework MVC', 'Un serveur web'],
    correct: 1,
    explanation: 'Composer est le gestionnaire de dépendances standard de PHP. Il installe et met à jour les bibliothèques via composer.json et packagist.org.'
  },
  {
    id: 'ex4_48',
    question: 'Quelle est la différence entre LEFT JOIN et INNER JOIN ?',
    options: ['Aucune différence', 'LEFT JOIN inclut toutes les lignes de la table gauche même sans correspondance', 'INNER JOIN est plus rapide', 'LEFT JOIN ne fonctionne qu\'avec deux tables'],
    correct: 1,
    explanation: 'LEFT JOIN retourne toutes les lignes de la table gauche avec NULL pour les colonnes de la table droite sans correspondance. INNER JOIN ne garde que les correspondances.'
  },
  {
    id: 'ex4_49',
    question: 'Qu\'est-ce qu\'une classe abstraite en PHP ?',
    options: ['Une classe vide', 'Une classe qui ne peut pas être instanciée et peut contenir des méthodes abstraites', 'Une classe avec toutes les méthodes privées', 'Une classe obsolète'],
    correct: 1,
    explanation: 'Une classe abstraite (abstract class) ne peut pas être instanciée directement. Elle sert de modèle et peut contenir des méthodes abstraites que les classes enfants doivent implémenter.'
  },
  {
    id: 'ex4_50',
    question: 'Quel mode de récupération PDO retourne un objet ?',
    options: ['PDO::FETCH_ARRAY', 'PDO::FETCH_OBJ', 'PDO::FETCH_ASSOC', 'PDO::FETCH_JSON'],
    correct: 1,
    explanation: 'PDO::FETCH_OBJ retourne chaque ligne sous forme d\'objet anonyme dont les propriétés correspondent aux noms des colonnes.'
  }
]
