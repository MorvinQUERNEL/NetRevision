import type { Chapter } from '../chapters'

export const chapters: Chapter[] = [
  {
    id: 223,
    slug: 'php-bases',
    title: 'Les Bases de PHP',
    subtitle: 'Decouvrir les variables, les types, les operateurs, les structures de controle et les fonctions en PHP',
    icon: 'Code',
    color: '#f59e0b',
    duration: '60 min',
    level: 'Debutant',
    videoId: 'cWoq5znh0vw',
    sections: [
      {
        title: 'Introduction a PHP et premier script',
        content: `PHP (PHP: Hypertext Preprocessor) est un langage de script cote serveur cree en 1995 par Rasmus Lerdorf. Il est utilise par plus de 75% des sites web dans le monde, dont WordPress, Facebook (a l'origine), Wikipedia et bien d'autres.

### Pourquoi PHP ?

| Avantage | Description |
|----------|-------------|
| **Omnipresent** | 75%+ des sites web (WordPress, Drupal, Magento, Laravel, Symfony) |
| **Facile a apprendre** | Syntaxe simple, courbe d'apprentissage douce |
| **Hebergement** | Disponible sur quasiment tous les hebergeurs |
| **Ecosysteme** | Composer (gestionnaire de paquets), frameworks matures |
| **Emploi** | Enorme demande, surtout avec Symfony et Laravel |

### Comment PHP fonctionne

\`\`\`
1. Le navigateur envoie une requete HTTP au serveur
2. Le serveur web (Apache/Nginx) detecte un fichier .php
3. Le moteur PHP execute le code et genere du HTML
4. Le serveur renvoie le HTML genere au navigateur
5. Le navigateur affiche la page

Client (navigateur)          Serveur (Apache + PHP)
     |                              |
     |--- GET /index.php ---------->|
     |                              | execute PHP
     |                              | genere HTML
     |<-- 200 OK + HTML ------------|
     |                              |
     | affiche la page              |
\`\`\`

### Installation avec XAMPP

XAMPP installe Apache, MySQL et PHP en un seul package :

\`\`\`bash
# Telecharger XAMPP sur apachefriends.org
# Installer et demarrer Apache + MySQL

# Les fichiers PHP vont dans :
# Windows : C:/xampp/htdocs/
# macOS : /Applications/XAMPP/htdocs/
# Linux : /opt/lampp/htdocs/

# Acceder au projet via : http://localhost/mon-projet/
\`\`\`

### Premier script PHP

\`\`\`php
<?php
// Fichier : index.php

// Afficher du texte
echo "Bonjour le monde !";
echo "<br>";

// PHP peut etre melange avec du HTML
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Ma page PHP</title>
</head>
<body>
    <h1><?php echo "Bienvenue sur mon site"; ?></h1>
    <p>Nous sommes le <?php echo date("d/m/Y"); ?></p>
    <p>Il est <?php echo date("H:i"); ?></p>
</body>
</html>
\`\`\`

### Regles de syntaxe

\`\`\`php
<?php
// 1. Le code PHP est toujours entre <?php et ?>
// 2. Chaque instruction se termine par un point-virgule ;
// 3. Les commentaires :
//    - Sur une ligne : // ou #
//    - Multi-lignes : /* ... */

// echo : affiche du texte
echo "Hello";

// print : similaire a echo (retourne 1)
print "World";

// Syntaxe courte pour afficher dans du HTML :
// <?= $variable ?> equivalent a <?php echo $variable ?>
?>

<p>Mon nom : <?= "Morvin" ?></p>
\`\`\`

> **Bonne pratique :** En PHP moderne, si votre fichier contient uniquement du PHP (pas de HTML), omettez la balise fermante \`?>\`. Cela evite les problemes d'espaces blancs inattendus qui peuvent casser les headers HTTP.`
      },
      {
        title: 'Variables, types et operateurs',
        content: `Les variables en PHP sont prefixees par le signe \`$\`. PHP est un langage a **typage dynamique** : le type d'une variable est determine automatiquement selon sa valeur.

### Declaration de variables

\`\`\`php
<?php
// Variables (prefixe $, pas de mot-cle de declaration)
$nom = "Morvin";              // string
$age = 25;                    // integer
$taille = 1.78;               // float
$estEtudiant = true;          // boolean
$notes = [15, 18, 12, 20];   // array
$adresse = null;              // null

// Constantes (ne changent jamais)
define("TVA", 0.20);
const MAX_TENTATIVES = 3;

echo $nom;        // "Morvin"
echo TVA;         // 0.2
echo MAX_TENTATIVES; // 3
\`\`\`

### Types de donnees

| Type | Exemple | Description |
|------|---------|-------------|
| **string** | \`"Bonjour"\`, \`'Hello'\` | Chaine de caracteres |
| **int** | \`42\`, \`-7\`, \`0\` | Nombre entier |
| **float** | \`3.14\`, \`-0.5\` | Nombre decimal |
| **bool** | \`true\`, \`false\` | Booleen |
| **array** | \`[1, 2, 3]\` | Tableau |
| **null** | \`null\` | Absence de valeur |
| **object** | \`new User()\` | Instance de classe |

### Verifier et convertir les types

\`\`\`php
<?php
$valeur = "42";

// Verifier le type
echo gettype($valeur);    // "string"
var_dump($valeur);        // string(2) "42"
echo is_string($valeur);  // true (1)
echo is_int($valeur);     // false ("")

// Convertir (casting)
$nombre = (int) $valeur;      // 42 (integer)
$decimal = (float) "3.14";    // 3.14 (float)
$texte = (string) 42;         // "42" (string)
$bool = (bool) 1;             // true

// intval(), floatval(), strval()
$n = intval("123abc");  // 123
\`\`\`

### Chaines de caracteres

\`\`\`php
<?php
$prenom = "Morvin";
$nom = "Quernel";

// Guillemets doubles : interprete les variables
echo "Bonjour $prenom $nom";     // "Bonjour Morvin Quernel"
echo "Age : {$age} ans";         // Accolades pour clarifier

// Guillemets simples : PAS d'interpretation
echo 'Bonjour $prenom';          // "Bonjour $prenom" (litteral)

// Concatenation avec le point (.)
echo "Nom complet : " . $prenom . " " . $nom;

// Fonctions de chaines courantes
echo strlen("Bonjour");          // 7 (longueur)
echo strtoupper("bonjour");     // "BONJOUR"
echo strtolower("BONJOUR");     // "bonjour"
echo substr("Bonjour", 0, 3);   // "Bon"
echo str_replace("jour", "soir", "Bonjour"); // "Bonsoir"
echo trim("  hello  ");         // "hello" (supprime espaces)
echo str_contains("Bonjour", "jour"); // true (PHP 8+)
echo str_starts_with("Bonjour", "Bon"); // true (PHP 8+)
\`\`\`

### Operateurs

\`\`\`php
<?php
// Arithmetiques
$a = 10 + 3;   // 13
$b = 10 - 3;   // 7
$c = 10 * 3;   // 30
$d = 10 / 3;   // 3.333...
$e = 10 % 3;   // 1 (modulo)
$f = 2 ** 3;   // 8 (puissance)

// Comparaison
10 == "10"     // true  (egalite lache, compare les valeurs)
10 === "10"    // false (egalite stricte, compare valeur ET type)
10 != 5        // true
10 !== "10"    // true  (inegalite stricte)
10 > 5         // true
10 >= 10       // true
10 <=> 5       // 1 (spaceship : -1, 0 ou 1)

// Logiques
true && false  // false (ET)
true || false  // true  (OU)
!true          // false (NON)

// Affectation composee
$x = 10;
$x += 5;   // $x = 15
$x -= 3;   // $x = 12
$x *= 2;   // $x = 24
$x .= "px"; // $x = "24px" (concatenation)
\`\`\`

> **Piege courant :** Utilisez TOUJOURS \`===\` (egalite stricte) au lieu de \`==\` (egalite lache). En PHP, \`0 == "abc"\` retourne \`true\` car PHP convertit \`"abc"\` en \`0\`. L'egalite stricte compare aussi le type et evite ces surprises.`
      },
      {
        title: 'Structures de controle',
        content: `Les structures de controle determinent le flux d'execution du programme : conditions, boucles et branchements.

### Conditions (if / else / elseif)

\`\`\`php
<?php
$age = 20;
$estMembre = true;

// if simple
if ($age >= 18) {
    echo "Vous etes majeur.";
}

// if / else
if ($age >= 18) {
    echo "Majeur";
} else {
    echo "Mineur";
}

// if / elseif / else
if ($age < 12) {
    echo "Enfant";
} elseif ($age < 18) {
    echo "Adolescent";
} elseif ($age < 65) {
    echo "Adulte";
} else {
    echo "Senior";
}

// Operateur ternaire (condition compacte)
$statut = ($age >= 18) ? "Majeur" : "Mineur";

// Null coalescing (PHP 7+)
$nom = $_GET['nom'] ?? "Anonyme";
// Si $_GET['nom'] existe et n'est pas null, utilise sa valeur
// Sinon, utilise "Anonyme"

// Match expression (PHP 8+)
$message = match(true) {
    $age < 12 => "Enfant",
    $age < 18 => "Adolescent",
    $age < 65 => "Adulte",
    default   => "Senior"
};
\`\`\`

### Switch

\`\`\`php
<?php
$jour = "lundi";

switch ($jour) {
    case "lundi":
    case "mardi":
    case "mercredi":
    case "jeudi":
    case "vendredi":
        echo "Jour de travail";
        break;
    case "samedi":
    case "dimanche":
        echo "Weekend !";
        break;
    default:
        echo "Jour inconnu";
        break;
}
\`\`\`

### Boucles

\`\`\`php
<?php
// for : quand on connait le nombre d'iterations
for ($i = 0; $i < 10; $i++) {
    echo "Iteration $i<br>";
}

// while : tant que la condition est vraie
$compteur = 0;
while ($compteur < 5) {
    echo "Compteur : $compteur<br>";
    $compteur++;
}

// do...while : execute au moins une fois
$n = 0;
do {
    echo "n = $n<br>";
    $n++;
} while ($n < 3);

// foreach : parcourir un tableau (LE PLUS UTILISE)
$fruits = ["pomme", "banane", "orange", "kiwi"];

foreach ($fruits as $fruit) {
    echo "$fruit<br>";
}

// foreach avec cle et valeur
$notes = ["Maths" => 18, "Physique" => 15, "Info" => 20];

foreach ($notes as $matiere => $note) {
    echo "$matiere : $note/20<br>";
}
\`\`\`

### Tableaux (arrays)

\`\`\`php
<?php
// Tableau indexe (numerote a partir de 0)
$couleurs = ["rouge", "vert", "bleu"];
echo $couleurs[0];  // "rouge"
echo count($couleurs);  // 3

// Tableau associatif (cles personnalisees)
$utilisateur = [
    "nom" => "Quernel",
    "prenom" => "Morvin",
    "age" => 25,
    "competences" => ["PHP", "React", "Docker"]
];

echo $utilisateur["prenom"];  // "Morvin"
echo $utilisateur["competences"][1];  // "React"

// Ajouter des elements
$couleurs[] = "jaune";           // Ajoute a la fin
array_push($couleurs, "violet"); // Idem
$utilisateur["email"] = "morvin@example.fr"; // Nouvelle cle

// Fonctions de tableaux utiles
$nombres = [3, 1, 4, 1, 5, 9, 2, 6];

sort($nombres);                     // Trier (modifie le tableau)
$inverse = array_reverse($nombres); // Inverser
$existe = in_array(5, $nombres);    // Verifier existence
$index = array_search(4, $nombres); // Trouver l'index
$unique = array_unique($nombres);   // Supprimer doublons
$filtre = array_filter($nombres, fn($n) => $n > 3); // Filtrer
$double = array_map(fn($n) => $n * 2, $nombres);    // Transformer
$somme = array_sum($nombres);       // Somme

// Fusion de tableaux
$a = [1, 2, 3];
$b = [4, 5, 6];
$c = array_merge($a, $b);  // [1, 2, 3, 4, 5, 6]
$d = [...$a, ...$b];       // [1, 2, 3, 4, 5, 6] (spread PHP 8.1+)
\`\`\`

> **Convention :** En PHP, \`foreach\` est la boucle la plus utilisee pour parcourir des tableaux. Preferez-la a \`for\` sauf si vous avez besoin de l'index numerique pour des calculs specifiques.`
      },
      {
        title: 'Fonctions et portee des variables',
        content: `Les fonctions permettent de regrouper du code reutilisable. PHP supporte les fonctions nommees, les fonctions anonymes (closures) et les arrow functions.

### Fonctions de base

\`\`\`php
<?php
// Declaration d'une fonction
function saluer(string $nom): string {
    return "Bonjour $nom !";
}

// Appel
echo saluer("Morvin");  // "Bonjour Morvin !"

// Parametres avec valeurs par defaut
function creerUtilisateur(
    string $nom,
    string $email,
    string $role = "user",  // valeur par defaut
    bool $actif = true
): array {
    return [
        "nom" => $nom,
        "email" => $email,
        "role" => $role,
        "actif" => $actif,
        "creeLe" => date("Y-m-d H:i:s")
    ];
}

$user1 = creerUtilisateur("Morvin", "morvin@example.fr");
$admin = creerUtilisateur("Admin", "admin@example.fr", "admin");
\`\`\`

### Typage des parametres et retour (PHP 7+)

\`\`\`php
<?php
// Types de parametres et de retour
function calculerMoyenne(array $notes): float {
    if (empty($notes)) {
        return 0.0;
    }
    return array_sum($notes) / count($notes);
}

// Type nullable (?)
function trouverUtilisateur(int $id): ?array {
    // Retourne un array OU null
    $users = [1 => ["nom" => "Alice"], 2 => ["nom" => "Bob"]];
    return $users[$id] ?? null;
}

// Union types (PHP 8+)
function formater(string|int|float $valeur): string {
    return (string) $valeur;
}

// Type void (ne retourne rien)
function logMessage(string $message): void {
    file_put_contents("app.log", $message . PHP_EOL, FILE_APPEND);
    // Pas de return
}
\`\`\`

### Portee des variables

\`\`\`php
<?php
$globale = "Je suis globale";

function maFonction(): void {
    // Les variables globales ne sont PAS accessibles par defaut
    // echo $globale;  // ERREUR : variable non definie

    // Solution 1 : mot-cle global (DECONSEILLE)
    global $globale;
    echo $globale;

    // Solution 2 : passer en parametre (RECOMMANDE)
    // voir ci-dessous

    // Variable locale
    $locale = "Je suis locale";
    echo $locale;  // OK
}

maFonction();
// echo $locale;  // ERREUR : $locale n'existe pas ici

// Bonne pratique : passer les donnees en parametres
function afficherMessage(string $message): void {
    echo $message;
}
afficherMessage($globale);  // Propre !
\`\`\`

### Fonctions anonymes et arrow functions

\`\`\`php
<?php
// Fonction anonyme (closure)
$addition = function(int $a, int $b): int {
    return $a + $b;
};
echo $addition(3, 5);  // 8

// Closure avec use (capturer une variable externe)
$tva = 0.20;
$prixTTC = function(float $prixHT) use ($tva): float {
    return $prixHT * (1 + $tva);
};
echo $prixTTC(100);  // 120

// Arrow function (PHP 7.4+) — syntaxe courte
$double = fn(int $n): int => $n * 2;
echo $double(5);  // 10

// Les arrow functions capturent automatiquement le scope parent
$multiplicateur = 3;
$multiplier = fn(int $n) => $n * $multiplicateur;
echo $multiplier(5);  // 15

// Utilisation avec array_map et array_filter
$nombres = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

$pairs = array_filter($nombres, fn($n) => $n % 2 === 0);
// [2, 4, 6, 8, 10]

$carres = array_map(fn($n) => $n ** 2, $nombres);
// [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]

$somme = array_reduce($nombres, fn($acc, $n) => $acc + $n, 0);
// 55
\`\`\`

### Fonctions utiles integrees

\`\`\`php
<?php
// Dates
echo date("Y-m-d H:i:s");           // "2026-04-02 14:30:00"
echo time();                          // timestamp Unix
echo strtotime("+1 week");           // timestamp dans 1 semaine

// Mathematiques
echo abs(-5);        // 5
echo round(3.7);     // 4
echo ceil(3.2);      // 4
echo floor(3.9);     // 3
echo max(1, 5, 3);   // 5
echo min(1, 5, 3);   // 1
echo rand(1, 100);   // nombre aleatoire entre 1 et 100

// Verification
echo isset($variable);    // false si non definie ou null
echo empty($variable);    // true si vide, null, 0, "", []
echo is_array([1, 2]);    // true
echo is_numeric("42");    // true
\`\`\`

> **PHP moderne (8.x) :** Les arrow functions (\`fn() =>\`), les named arguments, le match expression et les union types rendent PHP bien plus expressif qu'avant. Si vous debutez, apprenez directement la syntaxe PHP 8 — c'est le standard actuel.`
      }
    ]
  },
  {
    id: 224,
    slug: 'php-superglobales',
    title: 'Les Superglobales en PHP',
    subtitle: 'Maitriser $_GET, $_POST, $_SESSION, $_COOKIE, $_FILES et $_SERVER pour gerer les donnees HTTP',
    icon: 'Globe',
    color: '#f59e0b',
    duration: '45 min',
    level: 'Intermediaire',
    videoId: 'JA9Z8h0NUSE',
    sections: [
      {
        title: '$_GET et $_POST : donnees de formulaires',
        content: `Les superglobales sont des variables speciales de PHP accessibles partout dans le code, sans import. Elles contiennent les donnees envoyees par le navigateur (formulaires, cookies, fichiers, etc.).

### Les superglobales PHP

| Variable | Contenu |
|----------|---------|
| \`$_GET\` | Parametres dans l'URL (?cle=valeur) |
| \`$_POST\` | Donnees envoyees via formulaire POST |
| \`$_REQUEST\` | Fusion de $_GET, $_POST et $_COOKIE |
| \`$_SESSION\` | Donnees de session (cote serveur) |
| \`$_COOKIE\` | Cookies (cote client) |
| \`$_FILES\` | Fichiers uploades |
| \`$_SERVER\` | Informations serveur et requete |
| \`$_ENV\` | Variables d'environnement |

### $_GET : parametres d'URL

\`\`\`php
<?php
// URL : http://monsite.fr/recherche.php?q=php&page=2

$recherche = $_GET['q'] ?? '';      // "php"
$page = (int) ($_GET['page'] ?? 1); // 2

echo "Recherche : $recherche, Page : $page";
?>

<!-- Formulaire GET (visible dans l'URL) -->
<form method="GET" action="recherche.php">
    <input type="text" name="q" placeholder="Rechercher...">
    <select name="categorie">
        <option value="tout">Toutes categories</option>
        <option value="cours">Cours</option>
        <option value="quiz">Quiz</option>
    </select>
    <button type="submit">Rechercher</button>
</form>

<?php
// Traitement
if (!empty($_GET['q'])) {
    $q = htmlspecialchars($_GET['q']); // SECURITE : echappement
    $categorie = $_GET['categorie'] ?? 'tout';
    echo "Resultats pour : $q (categorie : $categorie)";
}
?>
\`\`\`

### $_POST : donnees de formulaire

\`\`\`php
<!-- Formulaire POST (donnees invisibles dans l'URL) -->
<form method="POST" action="inscription.php">
    <label>Nom :</label>
    <input type="text" name="nom" required>

    <label>Email :</label>
    <input type="email" name="email" required>

    <label>Mot de passe :</label>
    <input type="password" name="password" required>

    <label>
        <input type="checkbox" name="newsletter" value="1">
        S'inscrire a la newsletter
    </label>

    <button type="submit">S'inscrire</button>
</form>
\`\`\`

\`\`\`php
<?php
// inscription.php — traitement du formulaire
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Recuperer et nettoyer les donnees
    $nom = trim($_POST['nom'] ?? '');
    $email = filter_var($_POST['email'] ?? '', FILTER_SANITIZE_EMAIL);
    $password = $_POST['password'] ?? '';
    $newsletter = isset($_POST['newsletter']);

    // Validation
    $erreurs = [];

    if (empty($nom) || strlen($nom) < 2) {
        $erreurs[] = "Le nom doit faire au moins 2 caracteres.";
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $erreurs[] = "L'email n'est pas valide.";
    }

    if (strlen($password) < 8) {
        $erreurs[] = "Le mot de passe doit faire au moins 8 caracteres.";
    }

    if (empty($erreurs)) {
        // Hasher le mot de passe (JAMAIS stocker en clair !)
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

        echo "Inscription reussie pour $nom ($email)";
        // Inserer en base de donnees...
    } else {
        foreach ($erreurs as $erreur) {
            echo "<p style='color:red'>$erreur</p>";
        }
    }
}
?>
\`\`\`

### GET vs POST

| Critere | GET | POST |
|---------|-----|------|
| **Donnees** | Dans l'URL (visible) | Dans le body (invisible) |
| **Taille max** | ~2048 caracteres (URL) | Illimitee (config serveur) |
| **Cache** | Peut etre cache | Jamais cache |
| **Historique** | Reste dans l'historique | Non |
| **Usage** | Recherche, filtres, pagination | Formulaires, login, upload |
| **Idempotent** | Oui (meme resultat) | Non |

> **Securite critique :** Ne faites JAMAIS confiance aux donnees utilisateur. Utilisez toujours \`htmlspecialchars()\` avant d'afficher et \`filter_var()\` pour valider. Un formulaire peut etre falsifie par n'importe qui, meme si vous avez une validation JavaScript cote client.`
      },
      {
        title: '$_SESSION et $_COOKIE : persistance des donnees',
        content: `Les sessions et les cookies permettent de maintenir un etat entre les pages (PHP est stateless par defaut : chaque requete est independante).

### Sessions PHP

Une session stocke des donnees **cote serveur**, identifiees par un cookie \`PHPSESSID\` envoye au navigateur.

\`\`\`php
<?php
// IMPORTANT : session_start() doit etre appele EN PREMIER
// Avant tout echo, HTML ou espace blanc
session_start();

// Ecrire dans la session
$_SESSION['user_id'] = 42;
$_SESSION['username'] = 'Morvin';
$_SESSION['role'] = 'admin';
$_SESSION['login_time'] = time();

// Lire la session
echo $_SESSION['username'];  // "Morvin"

// Verifier si une cle existe
if (isset($_SESSION['user_id'])) {
    echo "Connecte en tant que " . $_SESSION['username'];
}

// Supprimer une variable de session
unset($_SESSION['role']);

// Detruire TOUTE la session (deconnexion)
session_destroy();
\`\`\`

### Systeme de login avec sessions

\`\`\`php
<?php
// login.php
session_start();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = $_POST['email'] ?? '';
    $password = $_POST['password'] ?? '';

    // Verifier en base de donnees (simplifie ici)
    $user = trouverUtilisateurParEmail($email); // fonction a creer

    if ($user && password_verify($password, $user['password_hash'])) {
        // Connexion reussie : stocker en session
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['username'] = $user['username'];
        $_SESSION['role'] = $user['role'];

        // Regenerer l'ID de session (securite anti-fixation)
        session_regenerate_id(true);

        header('Location: dashboard.php');
        exit;
    } else {
        $erreur = "Email ou mot de passe incorrect.";
    }
}
?>
\`\`\`

\`\`\`php
<?php
// dashboard.php — page protegee
session_start();

// Verifier que l'utilisateur est connecte
if (!isset($_SESSION['user_id'])) {
    header('Location: login.php');
    exit;
}

echo "Bienvenue " . htmlspecialchars($_SESSION['username']);
?>

<!-- Bouton de deconnexion -->
<a href="logout.php">Deconnexion</a>
\`\`\`

\`\`\`php
<?php
// logout.php
session_start();
$_SESSION = [];  // Vider toutes les variables
session_destroy();
header('Location: login.php');
exit;
?>
\`\`\`

### Cookies

Les cookies stockent des donnees **cote client** (navigateur). Ils sont envoyes automatiquement a chaque requete HTTP.

\`\`\`php
<?php
// Creer un cookie (avant tout echo !)
setcookie(
    "theme",           // nom
    "dark",            // valeur
    time() + 86400 * 30,  // expiration (30 jours)
    "/",               // chemin (/ = tout le site)
    "",                // domaine
    true,              // secure (HTTPS uniquement)
    true               // httpOnly (inaccessible en JS)
);

// Syntaxe PHP 8 avec options nommees
setcookie("lang", "fr", [
    'expires' => time() + 86400 * 365,
    'path' => '/',
    'secure' => true,
    'httponly' => true,
    'samesite' => 'Lax'
]);

// Lire un cookie (disponible a la requete SUIVANTE)
$theme = $_COOKIE['theme'] ?? 'light';
$lang = $_COOKIE['lang'] ?? 'fr';

// Supprimer un cookie (expiration dans le passe)
setcookie("theme", "", time() - 3600, "/");
\`\`\`

### Sessions vs Cookies

| Critere | Session | Cookie |
|---------|---------|--------|
| **Stockage** | Serveur | Client (navigateur) |
| **Securite** | Bonne (donnees serveur) | Faible (modifiable par l'utilisateur) |
| **Taille max** | Illimitee (RAM serveur) | ~4 Ko par cookie |
| **Duree** | Fermeture du navigateur (par defaut) | Configurable (jours, mois, annees) |
| **Usage** | Auth, panier, donnees sensibles | Preferences, tracking, "se souvenir de moi" |

> **Securite :** Ne stockez JAMAIS de donnees sensibles dans les cookies (mot de passe, token). Utilisez les sessions pour tout ce qui est sensible. Les cookies ne doivent contenir que des preferences non critiques ou un identifiant de session (PHPSESSID).`
      },
      {
        title: '$_FILES et $_SERVER',
        content: `\`$_FILES\` gere les fichiers uploades via les formulaires, et \`$_SERVER\` fournit des informations sur le serveur et la requete HTTP en cours.

### Upload de fichiers avec $_FILES

\`\`\`html
<!-- Le formulaire DOIT avoir enctype="multipart/form-data" -->
<form method="POST" action="upload.php" enctype="multipart/form-data">
    <label>Photo de profil :</label>
    <input type="file" name="avatar" accept="image/*" required>
    <button type="submit">Envoyer</button>
</form>
\`\`\`

\`\`\`php
<?php
// upload.php
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_FILES['avatar'])) {
    $fichier = $_FILES['avatar'];

    // Structure de $_FILES['avatar']
    // $fichier['name']     => "photo.jpg" (nom original)
    // $fichier['type']     => "image/jpeg" (type MIME)
    // $fichier['tmp_name'] => "/tmp/phpXXXXXX" (chemin temporaire)
    // $fichier['size']     => 245760 (taille en octets)
    // $fichier['error']    => 0 (code erreur, 0 = OK)

    // Verifier les erreurs
    if ($fichier['error'] !== UPLOAD_ERR_OK) {
        die("Erreur lors de l'upload : code " . $fichier['error']);
    }

    // Validation du type MIME
    $typesAutorises = ['image/jpeg', 'image/png', 'image/webp'];
    $typeMime = mime_content_type($fichier['tmp_name']);

    if (!in_array($typeMime, $typesAutorises)) {
        die("Type de fichier non autorise. Utilisez JPG, PNG ou WebP.");
    }

    // Validation de la taille (max 2 Mo)
    $tailleMax = 2 * 1024 * 1024; // 2 Mo en octets
    if ($fichier['size'] > $tailleMax) {
        die("Le fichier est trop volumineux (max 2 Mo).");
    }

    // Generer un nom unique (securite : ne pas garder le nom original)
    $extension = pathinfo($fichier['name'], PATHINFO_EXTENSION);
    $nomUnique = uniqid('avatar_') . '.' . strtolower($extension);

    // Deplacer vers le dossier final
    $destination = __DIR__ . '/uploads/' . $nomUnique;

    if (move_uploaded_file($fichier['tmp_name'], $destination)) {
        echo "Fichier uploade avec succes : $nomUnique";
    } else {
        echo "Erreur lors du deplacement du fichier.";
    }
}
?>
\`\`\`

### Securisation des uploads

\`\`\`php
<?php
// Fonction d'upload securisee
function uploaderFichier(
    array $fichier,
    string $dossier = 'uploads',
    int $tailleMax = 5242880,  // 5 Mo
    array $typesAutorises = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
): string|false {
    // 1. Verifier erreur
    if ($fichier['error'] !== UPLOAD_ERR_OK) {
        return false;
    }

    // 2. Verifier type MIME (sur le contenu, pas l'extension)
    $typeMime = mime_content_type($fichier['tmp_name']);
    if (!in_array($typeMime, $typesAutorises)) {
        return false;
    }

    // 3. Verifier taille
    if ($fichier['size'] > $tailleMax) {
        return false;
    }

    // 4. Creer le dossier si inexistant
    $cheminDossier = __DIR__ . '/' . $dossier;
    if (!is_dir($cheminDossier)) {
        mkdir($cheminDossier, 0755, true);
    }

    // 5. Nom unique securise
    $extension = strtolower(pathinfo($fichier['name'], PATHINFO_EXTENSION));
    $nom = bin2hex(random_bytes(16)) . '.' . $extension;

    // 6. Deplacer
    $chemin = $cheminDossier . '/' . $nom;
    if (move_uploaded_file($fichier['tmp_name'], $chemin)) {
        return $nom;
    }

    return false;
}

// Utilisation
$resultat = uploaderFichier($_FILES['avatar']);
if ($resultat) {
    echo "Upload reussi : $resultat";
} else {
    echo "Echec de l'upload.";
}
\`\`\`

### $_SERVER : informations requete et serveur

\`\`\`php
<?php
// Informations sur la requete
echo $_SERVER['REQUEST_METHOD'];     // "GET", "POST", etc.
echo $_SERVER['REQUEST_URI'];        // "/page.php?id=5"
echo $_SERVER['QUERY_STRING'];       // "id=5"
echo $_SERVER['HTTP_HOST'];          // "monsite.fr"
echo $_SERVER['REMOTE_ADDR'];        // IP du client
echo $_SERVER['HTTP_USER_AGENT'];    // Navigateur du client
echo $_SERVER['HTTP_REFERER'];       // Page precedente

// Informations serveur
echo $_SERVER['SERVER_NAME'];        // "monsite.fr"
echo $_SERVER['DOCUMENT_ROOT'];      // "/var/www/html"
echo $_SERVER['SCRIPT_FILENAME'];    // chemin absolu du script
echo $_SERVER['SERVER_PORT'];        // 443 (HTTPS) ou 80 (HTTP)

// Detecter HTTPS
$isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
    || $_SERVER['SERVER_PORT'] == 443;

// Detecter AJAX (requete XHR)
$isAjax = !empty($_SERVER['HTTP_X_REQUESTED_WITH'])
    && strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest';

// Detecter la methode HTTP
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Traiter le formulaire
} elseif ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Afficher le formulaire
}
\`\`\`

> **Securite uploads :** Ne faites JAMAIS confiance a l'extension du fichier ni au type MIME envoye par le client (\`$_FILES['type']\`). Utilisez toujours \`mime_content_type()\` sur le fichier temporaire pour verifier le vrai type. Un fichier \`.jpg\` peut contenir du code PHP malveillant.`
      }
    ]
  },
  {
    id: 225,
    slug: 'php-poo',
    title: 'PHP Oriente Objet',
    subtitle: 'Maitriser les classes, l\'heritage, les interfaces, les traits, les namespaces et l\'autoload en PHP',
    icon: 'Boxes',
    color: '#f59e0b',
    duration: '60 min',
    level: 'Avance',
    videoId: 'xSBvJQx3KFE',
    sections: [
      {
        title: 'Classes, proprietes et methodes',
        content: `La programmation orientee objet (POO) organise le code autour de **classes** (moules) et d'**objets** (instances). En PHP moderne, la POO est le paradigme dominant, utilise par tous les frameworks (Symfony, Laravel).

### Classe de base

\`\`\`php
<?php

class User
{
    // Proprietes (attributs) avec visibilite
    private int $id;
    private string $email;
    private string $nom;
    private int $points = 0;

    // Constructeur : appele lors de new User()
    public function __construct(int $id, string $email, string $nom)
    {
        $this->id = $id;
        $this->email = $email;
        $this->nom = $nom;
    }

    // Methodes publiques (getters)
    public function getId(): int
    {
        return $this->id;
    }

    public function getEmail(): string
    {
        return $this->email;
    }

    public function getNom(): string
    {
        return $this->nom;
    }

    public function getPoints(): int
    {
        return $this->points;
    }

    // Methode publique (setter avec validation)
    public function ajouterPoints(int $points): void
    {
        if ($points < 0) {
            throw new \InvalidArgumentException(
                "Les points ne peuvent pas etre negatifs."
            );
        }
        $this->points += $points;
    }

    // Methode avec logique metier
    public function getNiveau(): string
    {
        return match(true) {
            $this->points >= 1000 => "Expert",
            $this->points >= 500  => "Avance",
            $this->points >= 100  => "Intermediaire",
            default               => "Debutant"
        };
    }
}

// Utilisation
$user = new User(1, "morvin@example.fr", "Morvin");
$user->ajouterPoints(150);
echo $user->getNom();      // "Morvin"
echo $user->getPoints();   // 150
echo $user->getNiveau();   // "Intermediaire"
\`\`\`

### Constructeur promotion (PHP 8.0+)

\`\`\`php
<?php
// Avant PHP 8 : verbeux
class UserOld
{
    private string $nom;
    private string $email;

    public function __construct(string $nom, string $email)
    {
        $this->nom = $nom;
        $this->email = $email;
    }
}

// PHP 8+ : constructor promotion (beaucoup plus court)
class User
{
    public function __construct(
        private readonly int $id,
        private string $email,
        private string $nom,
        private int $points = 0,
    ) {}

    // Les proprietes sont declarees ET assignees dans le constructeur
    // readonly = ne peut plus etre modifie apres construction
}
\`\`\`

### Visibilite

| Visibilite | Depuis la classe | Depuis l'enfant | Depuis l'exterieur |
|------------|------------------|-----------------|--------------------|
| \`public\` | Oui | Oui | Oui |
| \`protected\` | Oui | Oui | Non |
| \`private\` | Oui | Non | Non |

### Methodes magiques

\`\`\`php
<?php
class Produit
{
    public function __construct(
        private string $nom,
        private float $prix,
    ) {}

    // Appelee par echo $produit
    public function __toString(): string
    {
        return "$this->nom ($this->prix EUR)";
    }

    // Appelee quand on accede a une propriete inexistante
    public function __get(string $name): mixed
    {
        return "Propriete '$name' inexistante";
    }
}

$p = new Produit("Clavier", 79.99);
echo $p;  // "Clavier (79.99 EUR)"
\`\`\`

> **Convention PSR :** En PHP, les noms de classes sont en PascalCase (\`UserRepository\`), les methodes en camelCase (\`findById\`), et les proprietes en camelCase (\`$firstName\`). Suivre les PSR (PHP Standards Recommendations) rend votre code compatible avec l'ecosysteme.`
      },
      {
        title: 'Heritage, interfaces et traits',
        content: `L'heritage, les interfaces et les traits sont les trois piliers de la POO avancee en PHP. Ils permettent la reutilisation de code et la definition de contrats.

### Heritage (extends)

\`\`\`php
<?php
// Classe parente
class Shape
{
    public function __construct(
        protected string $couleur = 'noir'
    ) {}

    public function getCouleur(): string
    {
        return $this->couleur;
    }

    public function getAire(): float
    {
        return 0.0;
    }
}

// Classe enfant : herite de Shape
class Rectangle extends Shape
{
    public function __construct(
        private float $largeur,
        private float $hauteur,
        string $couleur = 'noir'
    ) {
        parent::__construct($couleur); // Appeler le constructeur parent
    }

    // Surcharge (override) de la methode parente
    public function getAire(): float
    {
        return $this->largeur * $this->hauteur;
    }

    public function getPerimetre(): float
    {
        return 2 * ($this->largeur + $this->hauteur);
    }
}

class Cercle extends Shape
{
    public function __construct(
        private float $rayon,
        string $couleur = 'noir'
    ) {
        parent::__construct($couleur);
    }

    public function getAire(): float
    {
        return M_PI * $this->rayon ** 2;
    }
}

$rect = new Rectangle(10, 5, 'bleu');
echo $rect->getAire();      // 50
echo $rect->getCouleur();   // "bleu" (herite de Shape)
echo $rect->getPerimetre(); // 30

$cercle = new Cercle(7);
echo round($cercle->getAire(), 2);  // 153.94
\`\`\`

### Interfaces (contrats)

Une interface definit un contrat : les classes qui l'implementent doivent fournir certaines methodes.

\`\`\`php
<?php
// Definition de l'interface
interface Exportable
{
    public function toArray(): array;
    public function toJson(): string;
}

interface Identifiable
{
    public function getId(): int;
}

// Une classe peut implementer PLUSIEURS interfaces
class User implements Exportable, Identifiable
{
    public function __construct(
        private int $id,
        private string $nom,
        private string $email,
    ) {}

    public function getId(): int
    {
        return $this->id;
    }

    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'nom' => $this->nom,
            'email' => $this->email,
        ];
    }

    public function toJson(): string
    {
        return json_encode($this->toArray());
    }
}

// Typage par interface (polymorphisme)
function exporter(Exportable $entite): string
{
    return $entite->toJson();
}

$user = new User(1, "Morvin", "morvin@example.fr");
echo exporter($user);  // {"id":1,"nom":"Morvin","email":"morvin@example.fr"}
\`\`\`

### Traits (reutilisation de code)

Les traits permettent de partager du code entre classes sans heritage (PHP n'a pas l'heritage multiple).

\`\`\`php
<?php
// Trait = bloc de code reutilisable
trait Timestampable
{
    private ?\DateTimeImmutable $createdAt = null;
    private ?\DateTimeImmutable $updatedAt = null;

    public function getCreatedAt(): ?\DateTimeImmutable
    {
        return $this->createdAt;
    }

    public function setCreatedAt(): void
    {
        $this->createdAt = new \DateTimeImmutable();
    }

    public function setUpdatedAt(): void
    {
        $this->updatedAt = new \DateTimeImmutable();
    }
}

trait SoftDeletable
{
    private ?\DateTimeImmutable $deletedAt = null;

    public function softDelete(): void
    {
        $this->deletedAt = new \DateTimeImmutable();
    }

    public function isDeleted(): bool
    {
        return $this->deletedAt !== null;
    }
}

// Utiliser les traits dans une classe
class Article
{
    use Timestampable;
    use SoftDeletable;

    public function __construct(
        private int $id,
        private string $titre,
        private string $contenu,
    ) {
        $this->setCreatedAt();
    }
}

$article = new Article(1, "Mon article", "Contenu...");
echo $article->getCreatedAt()->format('Y-m-d');  // "2026-04-02"
$article->softDelete();
echo $article->isDeleted() ? "Supprime" : "Actif";  // "Supprime"
\`\`\`

### Classes abstraites

\`\`\`php
<?php
// Classe abstraite : ne peut pas etre instanciee directement
abstract class Repository
{
    // Methode abstraite : doit etre implementee par les enfants
    abstract protected function getTableName(): string;

    // Methode concrete : partagee par tous les enfants
    public function findAll(): array
    {
        $table = $this->getTableName();
        // Requete SQL generique
        return []; // simplifie
    }
}

class UserRepository extends Repository
{
    protected function getTableName(): string
    {
        return 'users';
    }
}

// $repo = new Repository();  // ERREUR : classe abstraite
$userRepo = new UserRepository();  // OK
\`\`\`

> **Quand utiliser quoi ?** Heritage pour les relations "est un" (Rectangle EST une Shape). Interface pour les contrats ("sait faire" : Exportable). Trait pour partager du code utilitaire entre classes non liees (Timestampable).`
      },
      {
        title: 'Namespaces, autoload et architecture',
        content: `Les namespaces organisent le code en espaces de noms pour eviter les conflits. L'autoload charge automatiquement les classes sans \`require\` manuel. Ensemble, ils forment la base de l'architecture PHP moderne.

### Namespaces

\`\`\`php
<?php
// src/Entity/User.php
namespace App\\Entity;

class User
{
    public function __construct(
        private int $id,
        private string $email,
    ) {}
}
\`\`\`

\`\`\`php
<?php
// src/Entity/Admin.php
namespace App\\Entity;

class Admin extends User
{
    // Dans le meme namespace, pas besoin d'import
}
\`\`\`

\`\`\`php
<?php
// src/Service/UserService.php
namespace App\\Service;

use App\\Entity\\User;  // Import d'une classe d'un autre namespace

class UserService
{
    public function creer(string $email): User
    {
        return new User(0, $email);
    }
}
\`\`\`

### Conventions de nommage (PSR-4)

\`\`\`
Namespace          ->  Chemin fichier
App\\Entity\\User    ->  src/Entity/User.php
App\\Service\\Auth   ->  src/Service/Auth.php
App\\Controller\\Api ->  src/Controller/Api.php

Regles :
- 1 classe = 1 fichier
- Le nom du fichier = le nom de la classe (.php)
- La hierarchie des dossiers = la hierarchie des namespaces
\`\`\`

### Composer et autoload

Composer est le gestionnaire de paquets PHP (equivalent de npm pour Node.js).

\`\`\`bash
# Installer Composer
# https://getcomposer.org/download/

# Initialiser un projet
composer init

# Installer un paquet
composer require monolog/monolog

# Installer les dependances
composer install
\`\`\`

\`\`\`json
{
    "name": "morvin/mon-projet",
    "autoload": {
        "psr-4": {
            "App\\\\": "src/"
        }
    },
    "require": {
        "php": ">=8.2"
    }
}
\`\`\`

\`\`\`bash
# Regenerer l'autoloader apres modification de composer.json
composer dump-autoload
\`\`\`

\`\`\`php
<?php
// index.php — point d'entree
require_once __DIR__ . '/vendor/autoload.php';

// Toutes les classes sont chargees automatiquement !
use App\\Entity\\User;
use App\\Service\\UserService;

$service = new UserService();
$user = $service->creer("morvin@example.fr");
\`\`\`

### Architecture d'un projet PHP

\`\`\`
mon-projet/
  src/
    Controller/        # Controleurs (traitement requetes HTTP)
      HomeController.php
      UserController.php
    Entity/            # Entites (modeles de donnees)
      User.php
      Article.php
    Repository/        # Acces base de donnees
      UserRepository.php
    Service/           # Logique metier
      AuthService.php
      MailService.php
  public/              # Fichiers accessibles par le web
    index.php          # Point d'entree unique (front controller)
    css/
    js/
    images/
  config/              # Configuration
    database.php
  templates/           # Vues HTML
    home.php
    login.php
  vendor/              # Dependances Composer (NE PAS MODIFIER)
  composer.json
  composer.lock
  .env                 # Variables d'environnement (secrets)
  .gitignore           # Ignorer vendor/ et .env
\`\`\`

### Enums PHP 8.1+

\`\`\`php
<?php
namespace App\\Entity;

// Enum simple
enum Role: string
{
    case User = 'ROLE_USER';
    case Admin = 'ROLE_ADMIN';
    case Moderator = 'ROLE_MODERATOR';

    public function label(): string
    {
        return match($this) {
            self::User => 'Utilisateur',
            self::Admin => 'Administrateur',
            self::Moderator => 'Moderateur',
        };
    }
}

// Utilisation
$role = Role::Admin;
echo $role->value;   // "ROLE_ADMIN"
echo $role->label(); // "Administrateur"
echo $role->name;    // "Admin"
\`\`\`

> **Architecture reelle :** Les frameworks comme Symfony et Laravel appliquent cette architecture automatiquement. Le pattern MVC (Modele-Vue-Controleur) est le standard. Le point d'entree unique (\`public/index.php\`) recoit toutes les requetes et les route vers le bon controleur.`
      }
    ]
  },
  {
    id: 226,
    slug: 'bases-donnees-relationnelles',
    title: 'Bases de Donnees Relationnelles',
    subtitle: 'Maitriser le SQL : CREATE, SELECT, INSERT, UPDATE, DELETE, JOIN et GROUP BY',
    icon: 'Database',
    color: '#f59e0b',
    duration: '60 min',
    level: 'Intermediaire',
    videoId: 'FeBzyiOPF0Y',
    sections: [
      {
        title: 'Introduction aux bases relationnelles',
        content: `Une base de donnees relationnelle organise les donnees en **tables** (lignes et colonnes) liees entre elles par des **relations**. Le langage SQL (Structured Query Language) permet de manipuler ces donnees.

### SGBD populaires

| SGBD | Usage | Licence |
|------|-------|---------|
| **MySQL** | Web, WordPress, startups | Open source (Oracle) |
| **PostgreSQL** | Production, donnees complexes | Open source |
| **MariaDB** | Fork de MySQL, compatible | Open source |
| **SQLite** | Embarque, mobile, tests | Domaine public |
| **SQL Server** | Entreprise Microsoft | Proprietaire |
| **Oracle DB** | Grandes entreprises | Proprietaire |

### Concepts fondamentaux

\`\`\`
Table "users"
+----+----------+---------------------+--------+
| id | nom      | email               | points |
+----+----------+---------------------+--------+
|  1 | Alice    | alice@example.fr    |    250 |
|  2 | Bob      | bob@example.fr      |    180 |
|  3 | Charlie  | charlie@example.fr  |    420 |
+----+----------+---------------------+--------+

Vocabulaire :
- Table       = ensemble de donnees structurees (comme un fichier Excel)
- Ligne       = un enregistrement (record, row)
- Colonne     = un attribut (field, column)
- Cle primaire (PK) = identifiant unique (id)
- Cle etrangere (FK) = reference vers une autre table
- Index       = accelere les recherches
\`\`\`

### Types de donnees SQL courants

| Type | Description | Exemple |
|------|-------------|---------|
| \`INT\` | Entier | 42 |
| \`BIGINT\` | Grand entier | 9999999999 |
| \`VARCHAR(n)\` | Texte variable (max n caracteres) | "Morvin" |
| \`TEXT\` | Texte long | Articles, descriptions |
| \`DECIMAL(p,s)\` | Nombre precis (p chiffres, s decimales) | 29.99 |
| \`FLOAT\` | Nombre decimal approche | 3.14 |
| \`BOOLEAN\` | Vrai/Faux | TRUE |
| \`DATE\` | Date | 2026-04-02 |
| \`DATETIME\` | Date et heure | 2026-04-02 14:30:00 |
| \`TIMESTAMP\` | Date/heure avec timezone | auto |
| \`BLOB\` | Donnees binaires | Fichiers (deconseille) |
| \`JSON\` | Donnees JSON | {"key": "value"} |
| \`ENUM\` | Valeur parmi un ensemble | 'admin', 'user' |

### Creer une base et des tables

\`\`\`sql
-- Creer la base de donnees
CREATE DATABASE ma_formation
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE ma_formation;

-- Creer une table
CREATE TABLE users (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    nom         VARCHAR(100) NOT NULL,
    email       VARCHAR(180) NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,
    points      INT DEFAULT 0,
    role        ENUM('user', 'admin') DEFAULT 'user',
    is_active   BOOLEAN DEFAULT TRUE,
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at  DATETIME DEFAULT CURRENT_TIMESTAMP
                ON UPDATE CURRENT_TIMESTAMP
);

-- Creer une table liee
CREATE TABLE chapters (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    slug        VARCHAR(100) NOT NULL UNIQUE,
    title       VARCHAR(255) NOT NULL,
    programme   INT NOT NULL,
    formation   VARCHAR(20) NOT NULL DEFAULT 'webdev',
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Cle etrangere
CREATE TABLE progress (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    user_id     INT NOT NULL,
    chapter_id  INT NOT NULL,
    quiz_score  INT DEFAULT NULL,
    completed   BOOLEAN DEFAULT FALSE,
    completed_at DATETIME DEFAULT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE CASCADE,
    UNIQUE KEY unique_progress (user_id, chapter_id)
);
\`\`\`

> **Convention :** Les noms de tables sont en snake_case au singulier ou pluriel (coherent dans le projet). Les colonnes aussi en snake_case. Toujours definir un \`id\` AUTO_INCREMENT comme cle primaire, sauf cas specifique (UUID).`
      },
      {
        title: 'CRUD : INSERT, SELECT, UPDATE, DELETE',
        content: `Les quatre operations fondamentales (CRUD) permettent de creer, lire, mettre a jour et supprimer des donnees.

### INSERT : ajouter des donnees

\`\`\`sql
-- Inserer une ligne
INSERT INTO users (nom, email, password, role)
VALUES ('Morvin', 'morvin@example.fr', '$2y$10$...hash...', 'admin');

-- Inserer plusieurs lignes
INSERT INTO chapters (slug, title, programme) VALUES
    ('html-bases', 'Les Bases de HTML', 1),
    ('css-fondamentaux', 'CSS Fondamentaux', 1),
    ('javascript-intro', 'Introduction a JavaScript', 2),
    ('bootstrap-mise-en-page', 'Bootstrap : Mise en Page', 3);

-- Inserer avec sous-requete
INSERT INTO progress (user_id, chapter_id, completed)
SELECT u.id, c.id, FALSE
FROM users u, chapters c
WHERE u.email = 'morvin@example.fr'
  AND c.slug = 'html-bases';
\`\`\`

### SELECT : lire des donnees

\`\`\`sql
-- Selectionner toutes les colonnes
SELECT * FROM users;

-- Selectionner des colonnes specifiques
SELECT nom, email, points FROM users;

-- Filtrer avec WHERE
SELECT * FROM users WHERE role = 'admin';
SELECT * FROM users WHERE points >= 100 AND is_active = TRUE;
SELECT * FROM users WHERE email LIKE '%@example.fr';
SELECT * FROM users WHERE role IN ('admin', 'moderator');
SELECT * FROM users WHERE points BETWEEN 100 AND 500;
SELECT * FROM users WHERE nom IS NOT NULL;

-- Trier les resultats
SELECT * FROM users ORDER BY points DESC;           -- Decroissant
SELECT * FROM users ORDER BY nom ASC;               -- Croissant
SELECT * FROM users ORDER BY role ASC, points DESC; -- Multi-criteres

-- Limiter et paginer
SELECT * FROM users LIMIT 10;                -- 10 premiers
SELECT * FROM users LIMIT 10 OFFSET 20;      -- Page 3 (10 par page)

-- Alias
SELECT nom AS utilisateur,
       points AS score,
       CASE
           WHEN points >= 1000 THEN 'Expert'
           WHEN points >= 500  THEN 'Avance'
           WHEN points >= 100  THEN 'Intermediaire'
           ELSE 'Debutant'
       END AS niveau
FROM users
ORDER BY points DESC;

-- Distinct (valeurs uniques)
SELECT DISTINCT role FROM users;
SELECT DISTINCT formation FROM chapters;
\`\`\`

### UPDATE : modifier des donnees

\`\`\`sql
-- Modifier une ligne
UPDATE users
SET points = points + 10, updated_at = NOW()
WHERE id = 1;

-- Modifier plusieurs lignes
UPDATE users
SET is_active = FALSE
WHERE last_login < DATE_SUB(NOW(), INTERVAL 90 DAY);

-- ATTENTION : sans WHERE, TOUTES les lignes sont modifiees !
-- UPDATE users SET points = 0;  -- Reset TOUS les points (DANGEREUX)
\`\`\`

### DELETE : supprimer des donnees

\`\`\`sql
-- Supprimer une ligne
DELETE FROM users WHERE id = 5;

-- Supprimer avec condition
DELETE FROM progress WHERE completed = FALSE AND created_at < '2025-01-01';

-- ATTENTION : sans WHERE, TOUTES les lignes sont supprimees !
-- DELETE FROM users;  -- Vide la table (DANGEREUX)

-- Vider une table completement (plus rapide que DELETE)
TRUNCATE TABLE progress;
\`\`\`

### Fonctions SQL courantes

\`\`\`sql
-- Fonctions de chaines
SELECT UPPER(nom), LOWER(email), LENGTH(nom),
       CONCAT(nom, ' (', email, ')'),
       SUBSTRING(nom, 1, 3)
FROM users;

-- Fonctions de dates
SELECT NOW(),                          -- 2026-04-02 14:30:00
       CURDATE(),                      -- 2026-04-02
       DATE_FORMAT(created_at, '%d/%m/%Y'), -- 02/04/2026
       DATEDIFF(NOW(), created_at),    -- jours depuis creation
       DATE_ADD(NOW(), INTERVAL 30 DAY) -- dans 30 jours
FROM users;

-- Fonctions numeriques
SELECT ROUND(3.7), CEIL(3.2), FLOOR(3.9),
       ABS(-5), MOD(10, 3);
\`\`\`

> **Regle d'or :** Testez TOUJOURS vos requetes UPDATE et DELETE avec un SELECT d'abord. Ecrivez \`SELECT * FROM users WHERE ...\` pour verifier quelles lignes seront affectees, puis remplacez SELECT par UPDATE ou DELETE.`
      },
      {
        title: 'JOIN et GROUP BY',
        content: `Les jointures (JOIN) relient les tables entre elles, et GROUP BY permet d'agreger les donnees pour calculer des statistiques.

### Types de JOIN

\`\`\`
Table A (users)          Table B (progress)
+----+--------+          +----+---------+------------+-------+
| id | nom    |          | id | user_id | chapter_id | score |
+----+--------+          +----+---------+------------+-------+
|  1 | Alice  |          |  1 |       1 |          1 |    90 |
|  2 | Bob    |          |  2 |       1 |          2 |    80 |
|  3 | Charlie|          |  3 |       2 |          1 |    70 |
+----+--------+          +----+---------+------------+-------+

INNER JOIN : seulement les lignes qui matchent des 2 cotes
LEFT JOIN  : toutes les lignes de A, meme sans match dans B
RIGHT JOIN : toutes les lignes de B, meme sans match dans A
\`\`\`

### INNER JOIN

\`\`\`sql
-- Afficher la progression de chaque utilisateur
SELECT u.nom, c.title, p.quiz_score, p.completed
FROM progress p
INNER JOIN users u ON p.user_id = u.id
INNER JOIN chapters c ON p.chapter_id = c.id
ORDER BY u.nom, c.title;

-- Resultat :
-- Alice  | Les Bases de HTML    | 90 | TRUE
-- Alice  | CSS Fondamentaux     | 80 | TRUE
-- Bob    | Les Bases de HTML    | 70 | FALSE
\`\`\`

### LEFT JOIN

\`\`\`sql
-- Tous les utilisateurs, meme ceux sans progression
SELECT u.nom, COUNT(p.id) AS cours_commences,
       COALESCE(AVG(p.quiz_score), 0) AS moyenne
FROM users u
LEFT JOIN progress p ON u.id = p.user_id
GROUP BY u.id, u.nom
ORDER BY cours_commences DESC;

-- Resultat :
-- Alice   | 2 | 85.0
-- Bob     | 1 | 70.0
-- Charlie | 0 | 0.0   (LEFT JOIN inclut Charlie meme sans progression)
\`\`\`

### GROUP BY et fonctions d'agregation

\`\`\`sql
-- Fonctions d'agregation
SELECT
    COUNT(*) AS total_users,           -- Nombre total
    COUNT(DISTINCT role) AS nb_roles,  -- Valeurs uniques
    SUM(points) AS total_points,       -- Somme
    AVG(points) AS moyenne_points,     -- Moyenne
    MIN(points) AS min_points,         -- Minimum
    MAX(points) AS max_points          -- Maximum
FROM users;

-- GROUP BY : agreger par groupe
SELECT role,
       COUNT(*) AS nombre,
       AVG(points) AS moyenne_points
FROM users
GROUP BY role;

-- Resultat :
-- admin | 1 | 500.0
-- user  | 2 | 215.0

-- HAVING : filtrer APRES l'agregation (WHERE filtre AVANT)
SELECT formation, programme,
       COUNT(*) AS nb_chapitres,
       AVG(quiz_score) AS moyenne
FROM chapters c
LEFT JOIN progress p ON c.id = p.chapter_id
GROUP BY formation, programme
HAVING COUNT(*) >= 3       -- Au moins 3 chapitres
ORDER BY moyenne DESC;
\`\`\`

### Sous-requetes

\`\`\`sql
-- Trouver les utilisateurs au-dessus de la moyenne
SELECT nom, points
FROM users
WHERE points > (SELECT AVG(points) FROM users);

-- Trouver les chapitres jamais commences
SELECT title
FROM chapters
WHERE id NOT IN (
    SELECT DISTINCT chapter_id FROM progress
);

-- Sous-requete avec EXISTS
SELECT u.nom
FROM users u
WHERE EXISTS (
    SELECT 1 FROM progress p
    WHERE p.user_id = u.id AND p.quiz_score = 100
);
-- Utilisateurs ayant au moins un quiz parfait
\`\`\`

### Requete complexe : classement

\`\`\`sql
-- Classement des utilisateurs avec rang
SELECT
    u.nom,
    u.points,
    COUNT(DISTINCT p.chapter_id) AS chapitres_completes,
    COALESCE(ROUND(AVG(p.quiz_score), 1), 0) AS moyenne_quiz,
    RANK() OVER (ORDER BY u.points DESC) AS rang
FROM users u
LEFT JOIN progress p ON u.id = p.user_id AND p.completed = TRUE
WHERE u.is_active = TRUE
GROUP BY u.id, u.nom, u.points
ORDER BY rang;
\`\`\`

> **Performance :** Ajoutez des INDEX sur les colonnes utilisees dans les WHERE, JOIN et ORDER BY. Un index sur \`progress.user_id\` accelere enormement les jointures. Sans index, MySQL parcourt toute la table a chaque requete (full scan).`
      }
    ]
  },
  {
    id: 227,
    slug: 'modelisation-merise',
    title: 'Modelisation avec Merise',
    subtitle: 'Concevoir des bases de donnees avec le MCD, le MLD et le MPD : entites, associations et cardinalites',
    icon: 'GitBranch',
    color: '#f59e0b',
    duration: '45 min',
    level: 'Intermediaire',
    videoId: 'FwlWAV2HmHU',
    sections: [
      {
        title: 'Les niveaux de modelisation Merise',
        content: `Merise est une methode de conception de systemes d'information tres repandue en France. Elle permet de modeliser une base de donnees en passant du monde reel au schema technique, etape par etape.

### Les 3 niveaux de modelisation

| Niveau | Modele | Question | Contenu |
|--------|--------|----------|---------|
| **Conceptuel** | MCD | Quoi ? | Entites, associations, cardinalites |
| **Logique** | MLD | Comment (abstrait) ? | Tables, cles, relations |
| **Physique** | MPD | Comment (concret) ? | SQL, types, index, contraintes |

### Le flux de conception

\`\`\`
Cahier des charges (besoins metier)
        |
        v
  MCD (Modele Conceptuel de Donnees)
  - Entites et associations
  - Cardinalites
  - Independant du SGBD
        |
        v
  MLD (Modele Logique de Donnees)
  - Transformation des associations en tables
  - Cles primaires et etrangeres
  - Regles de passage MCD -> MLD
        |
        v
  MPD (Modele Physique de Donnees)
  - Script SQL concret
  - Types de donnees, index, contraintes
  - Specifique au SGBD (MySQL, PostgreSQL...)
\`\`\`

### Exemple concret : plateforme de formation

Cahier des charges simplifie :
- Des **utilisateurs** s'inscrivent sur la plateforme
- La plateforme propose des **formations** (Reseaux, DevOps, Web)
- Chaque formation contient des **chapitres** organises en programmes
- Les utilisateurs peuvent **progresser** dans les chapitres (score quiz, completion)
- Les utilisateurs peuvent obtenir des **badges**

### Regles de gestion

Les regles de gestion traduisent le cahier des charges en contraintes :

\`\`\`
RG1 : Un utilisateur a un email unique
RG2 : Un utilisateur peut suivre plusieurs formations
RG3 : Un chapitre appartient a une seule formation
RG4 : Un chapitre appartient a un seul programme
RG5 : Un utilisateur peut avoir un score par chapitre
RG6 : Un utilisateur peut obtenir plusieurs badges
RG7 : Un badge peut etre obtenu par plusieurs utilisateurs
\`\`\`

> **Methodologie :** Commencez toujours par les regles de gestion. Elles sont la traduction du besoin metier en contraintes techniques. Chaque regle de gestion se retrouvera dans le MCD sous forme d'entite, d'association ou de cardinalite.`
      },
      {
        title: 'MCD : entites, associations et cardinalites',
        content: `Le Modele Conceptuel de Donnees (MCD) represente les donnees du systeme sous forme d'entites (objets) et d'associations (liens) avec des cardinalites.

### Entites

Une entite represente un objet du monde reel avec des proprietes :

\`\`\`
+------------------+     +------------------+     +------------------+
|   UTILISATEUR    |     |    FORMATION     |     |    CHAPITRE      |
+------------------+     +------------------+     +------------------+
| #id              |     | #id              |     | #id              |
| nom              |     | nom              |     | slug             |
| email            |     | description      |     | titre            |
| password         |     | couleur_accent   |     | programme        |
| points           |     |                  |     | duree            |
| role             |     |                  |     | niveau           |
+------------------+     +------------------+     +------------------+

Conventions :
- Nom en MAJUSCULES
- # = identifiant (cle primaire)
- Proprietes listees en dessous
\`\`\`

### Associations

Les associations representent les liens entre les entites :

\`\`\`
UTILISATEUR ----< PROGRESSER >---- CHAPITRE
                  | quiz_score |
                  | completed  |
                  | date       |

FORMATION ----< CONTENIR >---- CHAPITRE

UTILISATEUR ----< OBTENIR >---- BADGE
                  | date_obtention |
\`\`\`

### Cardinalites

Les cardinalites definissent le nombre minimum et maximum de participations d'une entite dans une association.

\`\`\`
Notation : (min, max)

(0,1)  -> 0 ou 1 fois
(1,1)  -> exactement 1 fois
(0,n)  -> 0 a plusieurs fois
(1,n)  -> 1 a plusieurs fois

Exemples :

UTILISATEUR --(0,n)--< PROGRESSER >--(1,1)-- CHAPITRE
                       | quiz_score |
                       | completed  |

Lecture :
- Un utilisateur peut progresser dans 0 a n chapitres (0,n)
- Un chapitre est concerne par la progression de 1 a 1 utilisateur (1,1)
  (dans le contexte de CETTE progression specifique)

FORMATION --(1,n)--< CONTENIR >--(1,1)-- CHAPITRE

Lecture :
- Une formation contient au moins 1 chapitre, potentiellement n (1,n)
- Un chapitre appartient a exactement 1 formation (1,1)
\`\`\`

### Types de relations

| Cardinalites | Type | Exemple |
|-------------|------|---------|
| **(1,1) -- (1,n)** | Un-a-Plusieurs | 1 formation a plusieurs chapitres |
| **(0,n) -- (0,n)** | Plusieurs-a-Plusieurs | Utilisateurs et badges |
| **(1,1) -- (1,1)** | Un-a-Un | 1 utilisateur a 1 profil |
| **(0,n) -- (1,1)** | Un-a-Plusieurs (optionnel) | Chapitres et progression |

### MCD complet de la plateforme

\`\`\`
+------------------+                    +------------------+
|   UTILISATEUR    |                    |    FORMATION     |
+------------------+                    +------------------+
| #id              |                    | #id              |
| nom              |                    | nom              |
| email            |                    | description      |
| password         |                    | couleur          |
| points           |                    +------------------+
| role             |                          |
+------------------+                        (1,n)
      |         |                             |
    (0,n)     (0,n)                     < CONTENIR >
      |         |                             |
< PROGRESSER >  < OBTENIR >                (1,1)
| quiz_score |  | date     |                  |
| completed  |                         +------------------+
      |                                |    CHAPITRE      |
    (0,n)                              +------------------+
      |                                | #id              |
+------------------+                   | slug             |
|    CHAPITRE      |                   | titre            |
+------------------+                   | programme        |
                                       | duree            |
+------------------+                   +------------------+
|     BADGE        |
+------------------+
| #id              |
| nom              |
| description      |
| icone            |
+------------------+
\`\`\`

> **Conseil :** Pour construire un MCD, listez d'abord les entites (noms), puis les associations (verbes entre entites), puis les cardinalites (combien de fois chaque entite participe). Les outils comme Mocodo, draw.io ou Looping facilitent la creation de MCD.`
      },
      {
        title: 'Du MCD au MLD et au MPD (SQL)',
        content: `La transformation du MCD en MLD puis en MPD suit des regles precises. C'est un processus mecanique une fois les regles comprises.

### Regles de passage MCD vers MLD

**Regle 1 : Entites = Tables**

Chaque entite devient une table. L'identifiant devient la cle primaire.

**Regle 2 : Association (1,n) -- (1,1) = Cle etrangere**

La cle primaire du cote (1,n) migre comme cle etrangere du cote (1,1).

\`\`\`
MCD :  FORMATION --(1,n)--< CONTENIR >--(1,1)-- CHAPITRE

MLD :
  Formation (id, nom, description, couleur)
  Chapitre  (id, slug, titre, programme, duree, formation_id)
                                                ^^^^^^^^^^^^^^
                                              cle etrangere -> Formation.id
\`\`\`

**Regle 3 : Association (0,n) -- (0,n) = Table de liaison**

Une relation plusieurs-a-plusieurs cree une nouvelle table avec les deux cles etrangeres.

\`\`\`
MCD :  UTILISATEUR --(0,n)--< OBTENIR >--(0,n)-- BADGE
                              | date |

MLD :
  Utilisateur (id, nom, email, ...)
  Badge       (id, nom, description, ...)
  UserBadge   (user_id, badge_id, date_obtention)
              ^^^^^^^^  ^^^^^^^^
              FK -> Utilisateur.id
                          FK -> Badge.id
\`\`\`

### MLD complet

\`\`\`
Formation (#id, nom, description, couleur)
Chapitre  (#id, slug, titre, programme, duree, niveau, formation_id*)
Utilisateur (#id, nom, email, password, points, role)
Progress  (#id, user_id*, chapter_id*, quiz_score, completed, completed_at)
Badge     (#id, nom, description, icone)
UserBadge (#id, user_id*, badge_id*, date_obtention)

* = cle etrangere
Contrainte : Progress (user_id, chapter_id) est UNIQUE
\`\`\`

### MPD : script SQL

\`\`\`sql
-- Transformation du MLD en SQL (MySQL)

CREATE TABLE formation (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    nom         VARCHAR(100) NOT NULL,
    description TEXT,
    couleur     VARCHAR(7) NOT NULL DEFAULT '#00e5a0'
);

CREATE TABLE chapitre (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    slug          VARCHAR(100) NOT NULL UNIQUE,
    titre         VARCHAR(255) NOT NULL,
    programme     INT NOT NULL,
    duree         VARCHAR(20) DEFAULT '30 min',
    niveau        ENUM('Debutant', 'Intermediaire', 'Avance')
                  DEFAULT 'Debutant',
    formation_id  INT NOT NULL,
    FOREIGN KEY (formation_id) REFERENCES formation(id)
        ON DELETE CASCADE
);

CREATE TABLE utilisateur (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    nom         VARCHAR(100) NOT NULL,
    email       VARCHAR(180) NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,
    points      INT DEFAULT 0,
    role        ENUM('user', 'admin') DEFAULT 'user',
    is_active   BOOLEAN DEFAULT TRUE,
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE progress (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    user_id       INT NOT NULL,
    chapter_id    INT NOT NULL,
    quiz_score    INT DEFAULT NULL,
    completed     BOOLEAN DEFAULT FALSE,
    completed_at  DATETIME DEFAULT NULL,
    FOREIGN KEY (user_id) REFERENCES utilisateur(id) ON DELETE CASCADE,
    FOREIGN KEY (chapter_id) REFERENCES chapitre(id) ON DELETE CASCADE,
    UNIQUE KEY uk_progress (user_id, chapter_id)
);

CREATE TABLE badge (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    nom         VARCHAR(100) NOT NULL,
    description TEXT,
    icone       VARCHAR(50)
);

CREATE TABLE user_badge (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    user_id         INT NOT NULL,
    badge_id        INT NOT NULL,
    date_obtention  DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES utilisateur(id) ON DELETE CASCADE,
    FOREIGN KEY (badge_id) REFERENCES badge(id) ON DELETE CASCADE,
    UNIQUE KEY uk_user_badge (user_id, badge_id)
);

-- Index pour les performances
CREATE INDEX idx_progress_user ON progress(user_id);
CREATE INDEX idx_progress_chapter ON progress(chapter_id);
CREATE INDEX idx_chapitre_formation ON chapitre(formation_id);
CREATE INDEX idx_user_badge_user ON user_badge(user_id);
\`\`\`

### ON DELETE : comportement referentiel

| Option | Comportement |
|--------|-------------|
| \`CASCADE\` | Supprime les lignes enfants automatiquement |
| \`SET NULL\` | Met la FK a NULL (la colonne doit etre nullable) |
| \`RESTRICT\` | Empeche la suppression si des enfants existent |
| \`NO ACTION\` | Identique a RESTRICT (defaut) |

> **Processus complet :** Cahier des charges -> Regles de gestion -> MCD (entites + associations + cardinalites) -> MLD (tables + cles) -> MPD (SQL). Chaque etape se deduit mecaniquement de la precedente. Si le MCD est bien fait, le reste est automatique.`
      }
    ]
  },
  {
    id: 228,
    slug: 'php-pdo-mysql',
    title: 'PHP et MySQL avec PDO',
    subtitle: 'Se connecter a MySQL, executer des requetes preparees, realiser le CRUD et gerer les transactions',
    icon: 'DatabaseZap',
    color: '#f59e0b',
    duration: '60 min',
    level: 'Avance',
    videoId: '-NTvIHHDmg8',
    sections: [
      {
        title: 'Connexion PDO et configuration',
        content: `PDO (PHP Data Objects) est l'interface standard PHP pour acceder aux bases de donnees. Elle est independante du SGBD : le meme code fonctionne avec MySQL, PostgreSQL, SQLite, etc.

### Pourquoi PDO ?

| Critere | mysql_* (ancien) | mysqli | PDO |
|---------|-----------------|--------|-----|
| **Securite** | Aucune (deprecie) | Requetes preparees | Requetes preparees |
| **SGBD** | MySQL uniquement | MySQL uniquement | MySQL, PostgreSQL, SQLite... |
| **API** | Procedurale | Procedurale + OOP | OOP uniquement |
| **Status** | Supprime en PHP 7 | Actif | Recommande |

### Connexion de base

\`\`\`php
<?php
// Parametres de connexion
$host = 'localhost';
$dbname = 'ma_formation';
$user = 'root';
$password = '';
$port = 3306;

// DSN (Data Source Name)
$dsn = "mysql:host=$host;port=$port;dbname=$dbname;charset=utf8mb4";

try {
    $pdo = new PDO($dsn, $user, $password, [
        // Options recommandees
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);

    echo "Connexion reussie !";
} catch (PDOException $e) {
    // Ne JAMAIS afficher $e->getMessage() en production !
    error_log("Erreur BDD : " . $e->getMessage());
    die("Erreur de connexion a la base de donnees.");
}
\`\`\`

### Options PDO expliquees

| Option | Valeur | Effet |
|--------|--------|-------|
| \`ERRMODE_EXCEPTION\` | Exceptions sur erreur | Pas besoin de verifier chaque requete |
| \`FETCH_ASSOC\` | Tableaux associatifs | \`$row['nom']\` au lieu de \`$row[0]\` |
| \`EMULATE_PREPARES = false\` | Requetes preparees natives | Meilleure securite |

### Classe de connexion reutilisable

\`\`\`php
<?php
// src/Database.php
namespace App;

class Database
{
    private static ?\\PDO $instance = null;

    public static function getConnection(): \\PDO
    {
        if (self::$instance === null) {
            $dsn = sprintf(
                'mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4',
                $_ENV['DB_HOST'] ?? 'localhost',
                $_ENV['DB_PORT'] ?? '3306',
                $_ENV['DB_NAME'] ?? 'ma_formation'
            );

            self::$instance = new \\PDO(
                $dsn,
                $_ENV['DB_USER'] ?? 'root',
                $_ENV['DB_PASSWORD'] ?? '',
                [
                    \\PDO::ATTR_ERRMODE => \\PDO::ERRMODE_EXCEPTION,
                    \\PDO::ATTR_DEFAULT_FETCH_MODE => \\PDO::FETCH_ASSOC,
                    \\PDO::ATTR_EMULATE_PREPARES => false,
                ]
            );
        }

        return self::$instance;
    }
}

// Utilisation
$pdo = Database::getConnection();
\`\`\`

### Variables d'environnement (.env)

\`\`\`bash
# .env (NE JAMAIS committer ce fichier !)
DB_HOST=localhost
DB_PORT=3306
DB_NAME=ma_formation
DB_USER=revision_user
DB_PASSWORD=revision_pass_2024
\`\`\`

\`\`\`php
<?php
// Charger les variables d'environnement
// Avec la lib vlucas/phpdotenv :
// composer require vlucas/phpdotenv

$dotenv = Dotenv\\Dotenv::createImmutable(__DIR__);
$dotenv->load();

// Acces via $_ENV['DB_HOST'] ou getenv('DB_HOST')
\`\`\`

> **Securite absolue :** Ne mettez JAMAIS les identifiants de base de donnees en dur dans le code. Utilisez un fichier \`.env\` et ajoutez-le au \`.gitignore\`. En production, les variables d'environnement sont definies au niveau du serveur (nginx, Docker, systemd).`
      },
      {
        title: 'Requetes preparees et CRUD',
        content: `Les requetes preparees sont le mecanisme fondamental de securite en PHP/SQL. Elles empechent les injections SQL en separant le code SQL des donnees.

### Injection SQL : le probleme

\`\`\`php
<?php
// DANGEREUX : injection SQL possible !
$email = $_POST['email'];  // L'utilisateur tape: ' OR 1=1 --
$sql = "SELECT * FROM users WHERE email = '$email'";
// Resultat : SELECT * FROM users WHERE email = '' OR 1=1 --'
// -> Retourne TOUS les utilisateurs !

// SOLUTION : requetes preparees (parametres lies)
\`\`\`

### Requetes preparees avec placeholders

\`\`\`php
<?php
$pdo = Database::getConnection();

// Methode 1 : placeholders nommes (recommande)
$stmt = $pdo->prepare("SELECT * FROM users WHERE email = :email");
$stmt->execute(['email' => $email]);
$user = $stmt->fetch();  // 1 ligne ou false

// Methode 2 : placeholders positionnels
$stmt = $pdo->prepare("SELECT * FROM users WHERE email = ? AND role = ?");
$stmt->execute([$email, 'admin']);
$user = $stmt->fetch();
\`\`\`

### CREATE (INSERT)

\`\`\`php
<?php
function creerUtilisateur(PDO $pdo, string $nom, string $email,
    string $password): int
{
    $sql = "INSERT INTO users (nom, email, password, created_at)
            VALUES (:nom, :email, :password, NOW())";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        'nom'      => $nom,
        'email'    => $email,
        'password' => password_hash($password, PASSWORD_DEFAULT),
    ]);

    return (int) $pdo->lastInsertId();
}

// Utilisation
$userId = creerUtilisateur($pdo, "Morvin", "morvin@example.fr", "secret123");
echo "Utilisateur cree avec l'ID : $userId";
\`\`\`

### READ (SELECT)

\`\`\`php
<?php
// Recuperer un seul enregistrement
function trouverParId(PDO $pdo, int $id): ?array
{
    $stmt = $pdo->prepare("SELECT * FROM users WHERE id = :id");
    $stmt->execute(['id' => $id]);
    $result = $stmt->fetch();
    return $result ?: null;
}

// Recuperer plusieurs enregistrements
function listerUtilisateurs(PDO $pdo, int $limit = 10,
    int $offset = 0): array
{
    $stmt = $pdo->prepare(
        "SELECT id, nom, email, points, role
         FROM users
         WHERE is_active = TRUE
         ORDER BY points DESC
         LIMIT :limit OFFSET :offset"
    );
    $stmt->bindValue('limit', $limit, PDO::PARAM_INT);
    $stmt->bindValue('offset', $offset, PDO::PARAM_INT);
    $stmt->execute();
    return $stmt->fetchAll();
}

// Compter les resultats
function compterUtilisateurs(PDO $pdo): int
{
    $stmt = $pdo->query("SELECT COUNT(*) FROM users WHERE is_active = TRUE");
    return (int) $stmt->fetchColumn();
}

// Utilisation
$users = listerUtilisateurs($pdo, 20, 0);
foreach ($users as $user) {
    echo $user['nom'] . " — " . $user['points'] . " points\n";
}
\`\`\`

### UPDATE

\`\`\`php
<?php
function mettreAJourPoints(PDO $pdo, int $userId, int $points): bool
{
    $stmt = $pdo->prepare(
        "UPDATE users SET points = points + :points, updated_at = NOW()
         WHERE id = :id"
    );
    $stmt->execute(['points' => $points, 'id' => $userId]);
    return $stmt->rowCount() > 0;
}

function mettreAJourProfil(PDO $pdo, int $userId, string $nom,
    string $email): bool
{
    $stmt = $pdo->prepare(
        "UPDATE users SET nom = :nom, email = :email, updated_at = NOW()
         WHERE id = :id"
    );
    $stmt->execute([
        'nom'   => $nom,
        'email' => $email,
        'id'    => $userId,
    ]);
    return $stmt->rowCount() > 0;
}
\`\`\`

### DELETE

\`\`\`php
<?php
function supprimerUtilisateur(PDO $pdo, int $userId): bool
{
    $stmt = $pdo->prepare("DELETE FROM users WHERE id = :id");
    $stmt->execute(['id' => $userId]);
    return $stmt->rowCount() > 0;
}

// Soft delete (recommande : marquer comme supprime plutot que supprimer)
function desactiverUtilisateur(PDO $pdo, int $userId): bool
{
    $stmt = $pdo->prepare(
        "UPDATE users SET is_active = FALSE, updated_at = NOW()
         WHERE id = :id"
    );
    $stmt->execute(['id' => $userId]);
    return $stmt->rowCount() > 0;
}
\`\`\`

> **Regle d'or :** Utilisez TOUJOURS des requetes preparees, meme pour les requetes simples. Ne concatenez JAMAIS de variables dans une chaine SQL. C'est la seule maniere fiable d'empecher les injections SQL.`
      },
      {
        title: 'Transactions et bonnes pratiques',
        content: `Les transactions garantissent que plusieurs operations SQL s'executent ensemble ou pas du tout (tout ou rien). C'est essentiel pour maintenir l'integrite des donnees.

### Principe ACID

| Propriete | Signification |
|-----------|---------------|
| **Atomicite** | Toutes les operations reussissent ou aucune |
| **Coherence** | La BDD passe d'un etat valide a un autre etat valide |
| **Isolation** | Les transactions concurrentes ne s'interferent pas |
| **Durabilite** | Les modifications commitees sont permanentes |

### Transactions PDO

\`\`\`php
<?php
function inscrireEtInitialiser(PDO $pdo, string $nom, string $email,
    string $password): int
{
    $pdo->beginTransaction();

    try {
        // 1. Creer l'utilisateur
        $stmt = $pdo->prepare(
            "INSERT INTO users (nom, email, password) VALUES (:n, :e, :p)"
        );
        $stmt->execute([
            'n' => $nom,
            'e' => $email,
            'p' => password_hash($password, PASSWORD_DEFAULT),
        ]);
        $userId = (int) $pdo->lastInsertId();

        // 2. Initialiser la progression pour tous les chapitres
        $stmt = $pdo->prepare(
            "INSERT INTO progress (user_id, chapter_id, completed)
             SELECT :uid, id, FALSE FROM chapters"
        );
        $stmt->execute(['uid' => $userId]);

        // 3. Attribuer le badge "Bienvenue"
        $stmt = $pdo->prepare(
            "INSERT INTO user_badge (user_id, badge_id)
             SELECT :uid, id FROM badges WHERE nom = 'Bienvenue'"
        );
        $stmt->execute(['uid' => $userId]);

        // Tout a reussi : valider
        $pdo->commit();

        return $userId;

    } catch (\Exception $e) {
        // Erreur : annuler TOUTES les modifications
        $pdo->rollBack();
        throw $e;  // Relancer l'exception
    }
}
\`\`\`

### Pattern Repository

\`\`\`php
<?php
namespace App\\Repository;

class UserRepository
{
    public function __construct(
        private \\PDO $pdo
    ) {}

    public function findById(int $id): ?array
    {
        $stmt = $this->pdo->prepare(
            "SELECT * FROM users WHERE id = :id"
        );
        $stmt->execute(['id' => $id]);
        $result = $stmt->fetch();
        return $result ?: null;
    }

    public function findByEmail(string $email): ?array
    {
        $stmt = $this->pdo->prepare(
            "SELECT * FROM users WHERE email = :email"
        );
        $stmt->execute(['email' => $email]);
        $result = $stmt->fetch();
        return $result ?: null;
    }

    public function findAll(int $limit = 50, int $offset = 0): array
    {
        $stmt = $this->pdo->prepare(
            "SELECT id, nom, email, points, role
             FROM users
             WHERE is_active = TRUE
             ORDER BY points DESC
             LIMIT :limit OFFSET :offset"
        );
        $stmt->bindValue('limit', $limit, \\PDO::PARAM_INT);
        $stmt->bindValue('offset', $offset, \\PDO::PARAM_INT);
        $stmt->execute();
        return $stmt->fetchAll();
    }

    public function save(array $data): int
    {
        if (isset($data['id'])) {
            return $this->update($data);
        }
        return $this->insert($data);
    }

    private function insert(array $data): int
    {
        $stmt = $this->pdo->prepare(
            "INSERT INTO users (nom, email, password)
             VALUES (:nom, :email, :password)"
        );
        $stmt->execute([
            'nom'      => $data['nom'],
            'email'    => $data['email'],
            'password' => $data['password'],
        ]);
        return (int) $this->pdo->lastInsertId();
    }

    private function update(array $data): int
    {
        $stmt = $this->pdo->prepare(
            "UPDATE users SET nom = :nom, email = :email
             WHERE id = :id"
        );
        $stmt->execute([
            'nom'   => $data['nom'],
            'email' => $data['email'],
            'id'    => $data['id'],
        ]);
        return $data['id'];
    }

    public function delete(int $id): bool
    {
        $stmt = $this->pdo->prepare(
            "DELETE FROM users WHERE id = :id"
        );
        $stmt->execute(['id' => $id]);
        return $stmt->rowCount() > 0;
    }

    public function count(): int
    {
        return (int) $this->pdo->query(
            "SELECT COUNT(*) FROM users WHERE is_active = TRUE"
        )->fetchColumn();
    }
}

// Utilisation
$pdo = Database::getConnection();
$userRepo = new UserRepository($pdo);

$user = $userRepo->findByEmail('morvin@example.fr');
$top50 = $userRepo->findAll(50);
$total = $userRepo->count();
\`\`\`

### Checklist securite BDD

\`\`\`
1. Requetes preparees : TOUJOURS (jamais de concatenation)
2. Mots de passe : password_hash() + password_verify()
3. Credentials : dans .env, JAMAIS dans le code
4. Droits utilisateur BDD : privileges minimaux
5. Backup : avant tout ALTER TABLE ou DROP
6. Erreurs : logger, ne pas afficher en production
7. Validation : cote serveur, meme si JS valide cote client
\`\`\`

> **Architecture :** Le pattern Repository separe l'acces aux donnees de la logique metier. Chaque table a son Repository. Les frameworks (Symfony/Doctrine, Laravel/Eloquent) generent ces repositories automatiquement, mais comprendre le fonctionnement PDO sous-jacent est essentiel.`
      }
    ]
  },
  {
    id: 229,
    slug: 'php-formulaires-upload',
    title: 'Formulaires et Upload de Fichiers',
    subtitle: 'Valider les formulaires, traiter les uploads de maniere securisee et redimensionner les images',
    icon: 'Upload',
    color: '#f59e0b',
    duration: '45 min',
    level: 'Avance',
    videoId: 'Lyhgawy0H5g',
    sections: [
      {
        title: 'Validation cote serveur',
        content: `La validation cote serveur est la seule vraie validation. La validation JavaScript (cote client) ameliore l'experience utilisateur mais peut etre contournee. Le serveur est le dernier rempart.

### Classe de validation

\`\`\`php
<?php
namespace App\\Service;

class Validator
{
    private array $errors = [];

    public function validate(array $data, array $rules): bool
    {
        $this->errors = [];

        foreach ($rules as $field => $fieldRules) {
            $value = $data[$field] ?? null;

            foreach ($fieldRules as $rule) {
                $error = $this->checkRule($field, $value, $rule);
                if ($error !== null) {
                    $this->errors[$field][] = $error;
                }
            }
        }

        return empty($this->errors);
    }

    private function checkRule(string $field, mixed $value,
        string $rule): ?string
    {
        // required
        if ($rule === 'required' && (is_null($value)
            || trim((string)$value) === '')) {
            return "Le champ $field est obligatoire.";
        }

        // email
        if ($rule === 'email' && $value !== null
            && !filter_var($value, FILTER_VALIDATE_EMAIL)) {
            return "Le champ $field doit etre un email valide.";
        }

        // min:N
        if (str_starts_with($rule, 'min:')) {
            $min = (int) substr($rule, 4);
            if ($value !== null && strlen((string)$value) < $min) {
                return "Le champ $field doit faire au moins $min caracteres.";
            }
        }

        // max:N
        if (str_starts_with($rule, 'max:')) {
            $max = (int) substr($rule, 4);
            if ($value !== null && strlen((string)$value) > $max) {
                return "Le champ $field ne doit pas depasser $max caracteres.";
            }
        }

        // numeric
        if ($rule === 'numeric' && $value !== null
            && !is_numeric($value)) {
            return "Le champ $field doit etre un nombre.";
        }

        return null;
    }

    public function getErrors(): array
    {
        return $this->errors;
    }

    public function getFirstError(string $field): ?string
    {
        return $this->errors[$field][0] ?? null;
    }
}
\`\`\`

### Utilisation dans un formulaire d'inscription

\`\`\`php
<?php
session_start();

$validator = new Validator();
$errors = [];
$old = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $old = $_POST;  // Garder les valeurs pour re-remplir le formulaire

    $isValid = $validator->validate($_POST, [
        'nom'      => ['required', 'min:2', 'max:100'],
        'email'    => ['required', 'email'],
        'password' => ['required', 'min:8'],
        'confirm'  => ['required'],
    ]);

    // Validation supplementaire
    if ($_POST['password'] !== $_POST['confirm']) {
        $errors['confirm'] = 'Les mots de passe ne correspondent pas.';
        $isValid = false;
    }

    if ($isValid && empty($errors)) {
        // Nettoyer les donnees
        $nom = htmlspecialchars(trim($_POST['nom']));
        $email = filter_var($_POST['email'], FILTER_SANITIZE_EMAIL);
        $password = password_hash($_POST['password'], PASSWORD_DEFAULT);

        // Verifier que l'email n'existe pas deja
        $stmt = $pdo->prepare(
            "SELECT id FROM users WHERE email = :email"
        );
        $stmt->execute(['email' => $email]);
        if ($stmt->fetch()) {
            $errors['email'] = 'Cet email est deja utilise.';
        } else {
            // Inserer en BDD
            $stmt = $pdo->prepare(
                "INSERT INTO users (nom, email, password)
                 VALUES (:nom, :email, :password)"
            );
            $stmt->execute([
                'nom' => $nom,
                'email' => $email,
                'password' => $password,
            ]);

            $_SESSION['success'] = 'Inscription reussie !';
            header('Location: login.php');
            exit;
        }
    } else {
        $errors = array_merge($errors, $validator->getErrors());
    }
}
?>

<form method="POST" novalidate>
    <div>
        <label for="nom">Nom</label>
        <input type="text" name="nom" id="nom"
               value="<?= htmlspecialchars($old['nom'] ?? '') ?>"
               required minlength="2">
        <?php if (isset($errors['nom'])): ?>
            <p class="error">
                <?= htmlspecialchars(
                    is_array($errors['nom'])
                        ? $errors['nom'][0]
                        : $errors['nom']
                ) ?>
            </p>
        <?php endif; ?>
    </div>

    <div>
        <label for="email">Email</label>
        <input type="email" name="email" id="email"
               value="<?= htmlspecialchars($old['email'] ?? '') ?>"
               required>
        <?php if (isset($errors['email'])): ?>
            <p class="error">
                <?= htmlspecialchars(
                    is_array($errors['email'])
                        ? $errors['email'][0]
                        : $errors['email']
                ) ?>
            </p>
        <?php endif; ?>
    </div>

    <div>
        <label for="password">Mot de passe</label>
        <input type="password" name="password" id="password"
               required minlength="8">
    </div>

    <div>
        <label for="confirm">Confirmer le mot de passe</label>
        <input type="password" name="confirm" id="confirm" required>
        <?php if (isset($errors['confirm'])): ?>
            <p class="error">
                <?= htmlspecialchars($errors['confirm']) ?>
            </p>
        <?php endif; ?>
    </div>

    <button type="submit">S'inscrire</button>
</form>
\`\`\`

> **Pattern PRG :** Apres un POST reussi, redirigez toujours avec \`header('Location: ...')\` suivi de \`exit\`. C'est le pattern **Post/Redirect/Get** qui empeche la re-soumission du formulaire en cas de rechargement de page (F5).`
      },
      {
        title: 'Upload securise de fichiers',
        content: `L'upload de fichiers est une fonctionnalite courante mais risquee. Un fichier malveillant (shell PHP deguise en image) peut compromettre tout le serveur si l'upload n'est pas securise.

### Les risques

| Risque | Description |
|--------|-------------|
| **Execution de code** | Un fichier \`.php\` uploade et accessible par URL |
| **XSS** | Un fichier HTML/SVG avec du JavaScript |
| **Deni de service** | Fichiers enormes saturant le disque |
| **Path traversal** | Nom de fichier contenant \`../\` |

### Service d'upload securise

\`\`\`php
<?php
namespace App\\Service;

class FileUploader
{
    private const MAX_SIZE = 5 * 1024 * 1024; // 5 Mo

    private const ALLOWED_IMAGES = [
        'image/jpeg' => 'jpg',
        'image/png'  => 'png',
        'image/webp' => 'webp',
        'image/gif'  => 'gif',
    ];

    private const ALLOWED_DOCUMENTS = [
        'application/pdf'   => 'pdf',
        'text/plain'        => 'txt',
        'text/csv'          => 'csv',
    ];

    public function __construct(
        private string $uploadDir
    ) {
        if (!is_dir($this->uploadDir)) {
            mkdir($this->uploadDir, 0755, true);
        }
    }

    public function uploadImage(array $file): array
    {
        return $this->upload($file, self::ALLOWED_IMAGES);
    }

    public function uploadDocument(array $file): array
    {
        return $this->upload($file, self::ALLOWED_DOCUMENTS);
    }

    private function upload(array $file, array $allowedTypes): array
    {
        // 1. Verifier les erreurs PHP
        if ($file['error'] !== UPLOAD_ERR_OK) {
            return [
                'success' => false,
                'error' => $this->getUploadError($file['error'])
            ];
        }

        // 2. Verifier la taille
        if ($file['size'] > self::MAX_SIZE) {
            return [
                'success' => false,
                'error' => 'Le fichier depasse la taille maximale de 5 Mo.'
            ];
        }

        // 3. Verifier le type MIME reel (pas l'extension !)
        $mimeType = mime_content_type($file['tmp_name']);
        if (!isset($allowedTypes[$mimeType])) {
            return [
                'success' => false,
                'error' => "Type de fichier non autorise : $mimeType"
            ];
        }

        // 4. Verifier que c'est vraiment une image (si type image)
        if (str_starts_with($mimeType, 'image/')) {
            $imageInfo = getimagesize($file['tmp_name']);
            if ($imageInfo === false) {
                return [
                    'success' => false,
                    'error' => 'Le fichier n\'est pas une image valide.'
                ];
            }
        }

        // 5. Generer un nom securise
        $extension = $allowedTypes[$mimeType];
        $filename = bin2hex(random_bytes(16)) . '.' . $extension;

        // 6. Deplacer le fichier
        $destination = $this->uploadDir . '/' . $filename;
        if (!move_uploaded_file($file['tmp_name'], $destination)) {
            return [
                'success' => false,
                'error' => 'Impossible de deplacer le fichier.'
            ];
        }

        // 7. Retourner le succes
        return [
            'success'  => true,
            'filename' => $filename,
            'size'     => $file['size'],
            'mime'     => $mimeType,
        ];
    }

    private function getUploadError(int $code): string
    {
        return match($code) {
            UPLOAD_ERR_INI_SIZE   => 'Le fichier depasse la limite du serveur.',
            UPLOAD_ERR_FORM_SIZE  => 'Le fichier depasse la limite du formulaire.',
            UPLOAD_ERR_PARTIAL    => 'Le fichier n\'a ete que partiellement uploade.',
            UPLOAD_ERR_NO_FILE    => 'Aucun fichier n\'a ete envoye.',
            UPLOAD_ERR_NO_TMP_DIR => 'Dossier temporaire manquant.',
            UPLOAD_ERR_CANT_WRITE => 'Impossible d\'ecrire le fichier sur le disque.',
            default               => 'Erreur inconnue lors de l\'upload.'
        };
    }

    public function delete(string $filename): bool
    {
        $path = $this->uploadDir . '/' . basename($filename);
        if (file_exists($path)) {
            return unlink($path);
        }
        return false;
    }
}
\`\`\`

### Utilisation dans un controleur

\`\`\`php
<?php
$uploader = new FileUploader(__DIR__ . '/uploads/avatars');

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_FILES['avatar'])) {
    $result = $uploader->uploadImage($_FILES['avatar']);

    if ($result['success']) {
        // Sauvegarder le nom du fichier en BDD
        $stmt = $pdo->prepare(
            "UPDATE users SET avatar = :avatar WHERE id = :id"
        );
        $stmt->execute([
            'avatar' => $result['filename'],
            'id' => $_SESSION['user_id'],
        ]);

        echo "Avatar mis a jour : " . $result['filename'];
    } else {
        echo "Erreur : " . $result['error'];
    }
}
?>
\`\`\`

### Configuration serveur pour les uploads

\`\`\`
; php.ini — limites d'upload
upload_max_filesize = 10M    ; Taille max par fichier
post_max_size = 12M          ; Taille max du POST total
max_file_uploads = 5         ; Nombre max de fichiers simultanes
file_uploads = On            ; Activer les uploads
\`\`\`

> **Securite serveur :** Le dossier d'upload ne doit JAMAIS executer de PHP. Configurez votre serveur web (Apache/Nginx) pour bloquer l'execution PHP dans le dossier uploads. En Nginx : \`location /uploads/ { location ~ \\.php$ { deny all; } }\`.`
      },
      {
        title: 'Redimensionnement d\'images et upload multiple',
        content: `Le redimensionnement cote serveur est essentiel pour les performances : une photo de 5 Mo prise par un smartphone doit etre reduite avant d'etre servie sur le web.

### Redimensionner avec GD

\`\`\`php
<?php
namespace App\\Service;

class ImageResizer
{
    /**
     * Redimensionne une image en gardant le ratio
     */
    public function resize(
        string $sourcePath,
        string $destPath,
        int $maxWidth = 800,
        int $maxHeight = 800,
        int $quality = 85
    ): bool {
        // Obtenir les dimensions originales
        $info = getimagesize($sourcePath);
        if ($info === false) {
            return false;
        }

        [$origWidth, $origHeight, $type] = $info;

        // Calculer les nouvelles dimensions (garder le ratio)
        $ratio = min($maxWidth / $origWidth, $maxHeight / $origHeight);

        // Ne pas agrandir si l'image est plus petite
        if ($ratio >= 1) {
            copy($sourcePath, $destPath);
            return true;
        }

        $newWidth = (int) round($origWidth * $ratio);
        $newHeight = (int) round($origHeight * $ratio);

        // Charger l'image source selon le type
        $source = match($type) {
            IMAGETYPE_JPEG => imagecreatefromjpeg($sourcePath),
            IMAGETYPE_PNG  => imagecreatefrompng($sourcePath),
            IMAGETYPE_WEBP => imagecreatefromwebp($sourcePath),
            IMAGETYPE_GIF  => imagecreatefromgif($sourcePath),
            default        => false,
        };

        if ($source === false) {
            return false;
        }

        // Creer l'image redimensionnee
        $resized = imagecreatetruecolor($newWidth, $newHeight);

        // Gerer la transparence (PNG, WebP)
        if ($type === IMAGETYPE_PNG || $type === IMAGETYPE_WEBP) {
            imagealphablending($resized, false);
            imagesavealpha($resized, true);
        }

        // Redimensionner avec interpolation de qualite
        imagecopyresampled(
            $resized, $source,
            0, 0, 0, 0,
            $newWidth, $newHeight,
            $origWidth, $origHeight
        );

        // Sauvegarder selon le type
        $success = match($type) {
            IMAGETYPE_JPEG => imagejpeg($resized, $destPath, $quality),
            IMAGETYPE_PNG  => imagepng($resized, $destPath, 8),
            IMAGETYPE_WEBP => imagewebp($resized, $destPath, $quality),
            IMAGETYPE_GIF  => imagegif($resized, $destPath),
            default        => false,
        };

        // Liberer la memoire
        imagedestroy($source);
        imagedestroy($resized);

        return $success;
    }

    /**
     * Creer une miniature carree (crop centre)
     */
    public function thumbnail(
        string $sourcePath,
        string $destPath,
        int $size = 200
    ): bool {
        $info = getimagesize($sourcePath);
        if ($info === false) return false;

        [$origWidth, $origHeight, $type] = $info;

        // Calculer le crop carre centre
        $cropSize = min($origWidth, $origHeight);
        $cropX = (int) (($origWidth - $cropSize) / 2);
        $cropY = (int) (($origHeight - $cropSize) / 2);

        $source = match($type) {
            IMAGETYPE_JPEG => imagecreatefromjpeg($sourcePath),
            IMAGETYPE_PNG  => imagecreatefrompng($sourcePath),
            IMAGETYPE_WEBP => imagecreatefromwebp($sourcePath),
            default        => false,
        };

        if ($source === false) return false;

        $thumb = imagecreatetruecolor($size, $size);
        imagecopyresampled(
            $thumb, $source,
            0, 0, $cropX, $cropY,
            $size, $size, $cropSize, $cropSize
        );

        $success = imagejpeg($thumb, $destPath, 85);
        imagedestroy($source);
        imagedestroy($thumb);

        return $success;
    }
}
\`\`\`

### Upload multiple

\`\`\`html
<form method="POST" enctype="multipart/form-data">
    <label>Selectionner des images (max 5) :</label>
    <input type="file" name="photos[]" multiple accept="image/*"
           required>
    <button type="submit">Envoyer</button>
</form>
\`\`\`

\`\`\`php
<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST'
    && isset($_FILES['photos'])) {

    $uploader = new FileUploader(__DIR__ . '/uploads');
    $resizer = new ImageResizer();
    $resultats = [];

    // Reorganiser le tableau $_FILES pour l'upload multiple
    $files = [];
    $count = count($_FILES['photos']['name']);

    // Limiter a 5 fichiers
    $count = min($count, 5);

    for ($i = 0; $i < $count; $i++) {
        $files[] = [
            'name'     => $_FILES['photos']['name'][$i],
            'type'     => $_FILES['photos']['type'][$i],
            'tmp_name' => $_FILES['photos']['tmp_name'][$i],
            'error'    => $_FILES['photos']['error'][$i],
            'size'     => $_FILES['photos']['size'][$i],
        ];
    }

    foreach ($files as $file) {
        $result = $uploader->uploadImage($file);

        if ($result['success']) {
            // Redimensionner l'image uploadee
            $originalPath = __DIR__ . '/uploads/' . $result['filename'];
            $resizer->resize($originalPath, $originalPath, 1200, 1200);

            // Creer une miniature
            $thumbName = 'thumb_' . $result['filename'];
            $thumbPath = __DIR__ . '/uploads/thumbs/' . $thumbName;
            $resizer->thumbnail($originalPath, $thumbPath, 200);

            $result['thumbnail'] = $thumbName;
        }

        $resultats[] = $result;
    }

    // Afficher les resultats
    foreach ($resultats as $r) {
        if ($r['success']) {
            echo "OK : " . $r['filename'] . "\n";
        } else {
            echo "ERREUR : " . $r['error'] . "\n";
        }
    }
}
\`\`\`

### Checklist upload securise

\`\`\`
1. Verifier le type MIME avec mime_content_type() (pas l'extension)
2. Verifier la taille (limiter en PHP ET en php.ini)
3. Generer un nom aleatoire (jamais le nom original)
4. Stocker hors du webroot si possible
5. Bloquer l'execution PHP dans le dossier uploads (Nginx/Apache)
6. Valider les images avec getimagesize()
7. Redimensionner pour eviter les fichiers enormes
8. Nettoyer les metadonnees EXIF (donnees GPS, etc.)
9. Limiter le nombre de fichiers par requete
10. Scanner antivirus si possible (ClamAV)
\`\`\`

> **Production :** En production, utilisez un service de stockage externe (AWS S3, Cloudflare R2) plutot que le disque du serveur. Les CDN servent les images plus rapidement et gerent automatiquement le cache et la distribution geographique.`
      }
    ]
  }
]
