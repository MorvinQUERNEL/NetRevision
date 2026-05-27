import type { Chapter } from '../chapters'

export const chapters: Chapter[] = [
  {
    id: 208,
    slug: 'javascript-introduction',
    title: 'Introduction a JavaScript',
    subtitle: 'Decouvrir le langage de programmation du web : variables, types et operateurs',
    icon: 'Code',
    color: '#f59e0b',
    duration: '60 min',
    level: 'Debutant',
    videoId: 'wjfWk-RR3X8',
    sections: [
      {
        title: 'Qu\'est-ce que JavaScript ?',
        content: `**JavaScript** (JS) est le langage de programmation du Web. C'est le seul langage qui s'execute nativement dans les navigateurs, ce qui en fait un pilier incontournable du developpement web aux cotes de HTML et CSS.

### Le role de JavaScript

| Langage | Role | Exemple |
|---------|------|---------|
| **HTML** | Structure du contenu | Titres, paragraphes, images |
| **CSS** | Presentation visuelle | Couleurs, layout, animations |
| **JavaScript** | Comportement et interactivite | Clics, formulaires, animations dynamiques |

JavaScript permet de :
- **Reagir aux actions** de l'utilisateur (clics, saisie clavier, scroll)
- **Modifier le contenu** de la page en temps reel (sans recharger)
- **Communiquer avec des serveurs** (API, formulaires)
- **Stocker des donnees** localement (localStorage, cookies)
- **Creer des animations** dynamiques et des jeux
- **Valider des formulaires** avant envoi

### Bref historique

JavaScript a ete cree en **10 jours** en mai 1995 par **Brendan Eich** chez Netscape. Malgre son nom, il n'a aucun lien avec Java — le nom etait un choix marketing.

Les etapes cles :
- **1995** — Creation de JavaScript (initialement "Mocha", puis "LiveScript")
- **1997** — Standardisation sous le nom **ECMAScript** (ES1)
- **2009** — ES5 (mode strict, JSON natif, forEach)
- **2015** — **ES6/ES2015** (revolution : let/const, arrow functions, classes, modules, promises)
- **2016-2026** — Mises a jour annuelles (ES2016 a ES2026)

### Ou ecrire du JavaScript ?

\`\`\`html
<!-- 1. JavaScript inline (a eviter) -->
<button onclick="alert('Bonjour !')">Cliquer</button>

<!-- 2. JavaScript interne (dans une balise script) -->
<script>
  console.log('Bonjour depuis le script interne !');
</script>

<!-- 3. JavaScript externe (recommande) -->
<script src="script.js" defer></script>
\`\`\`

**Placement du script :**
- \`defer\` — le script se charge en parallele et s'execute **apres** le parsing du HTML
- \`async\` — le script se charge et s'execute des que possible (peut bloquer le parsing)
- Sans attribut — bloque le parsing (mauvaise pratique)

\`\`\`html
<!-- BONNE PRATIQUE -->
<head>
  <script src="app.js" defer></script>
</head>
\`\`\`

### La console JavaScript

La **console** est l'outil de base pour tester du code et deboguer :

\`\`\`javascript
// Afficher un message
console.log('Message normal');
console.warn('Avertissement');
console.error('Erreur !');
console.info('Information');

// Afficher un objet structure
console.table([
  { nom: 'HTML', type: 'Balisage' },
  { nom: 'CSS', type: 'Style' },
  { nom: 'JS', type: 'Programmation' }
]);

// Mesurer le temps d'execution
console.time('boucle');
for (let i = 0; i < 1000000; i++) {}
console.timeEnd('boucle'); // boucle: 5.2ms
\`\`\`

> **Premier exercice :** Ouvrez votre navigateur, appuyez sur \`F12\`, allez dans l'onglet "Console" et tapez \`console.log('Bonjour JavaScript !')\`. Felicitations, vous avez execute votre premier code JavaScript !`
      },
      {
        title: 'Variables et types de donnees',
        content: `Les **variables** sont des conteneurs qui stockent des valeurs en memoire. JavaScript propose trois mots-cles pour declarer des variables : \`var\`, \`let\` et \`const\`.

### let, const et var

\`\`\`javascript
// const — constante (ne peut pas etre reassignee)
const PI = 3.14159;
const NOM_SITE = 'NetRevision';
// PI = 3.14; // ERREUR : Assignment to constant variable

// let — variable qui peut changer
let score = 0;
score = 10;      // OK
score = score + 5; // OK, score vaut 15

// var — ancienne methode (a eviter en code moderne)
var ancien = 'ne plus utiliser';
\`\`\`

| Mot-cle | Reassignable | Scope | Hoisting | Recommandation |
|---------|-------------|-------|----------|----------------|
| \`const\` | Non | Bloc | Non | **Par defaut** |
| \`let\` | Oui | Bloc | Non | Quand la valeur change |
| \`var\` | Oui | Fonction | Oui | **Ne plus utiliser** |

**Regle d'or :** Utilisez \`const\` par defaut. Passez a \`let\` uniquement si la variable doit changer de valeur. N'utilisez jamais \`var\`.

### Les types primitifs

JavaScript a **7 types primitifs** :

\`\`\`javascript
// 1. String (chaine de caracteres)
const prenom = 'Morvin';
const nom = "Quernel";
const message = \`Bonjour \${prenom} \${nom}\`;  // Template literal (backticks)

// 2. Number (entier et decimal)
const age = 25;
const prix = 19.99;
const infini = Infinity;
const pasUnNombre = NaN; // Not a Number

// 3. BigInt (grands entiers)
const grandNombre = 9007199254740991n;

// 4. Boolean (vrai/faux)
const estActif = true;
const estAdmin = false;

// 5. undefined (variable declaree sans valeur)
let nonDefini;
console.log(nonDefini); // undefined

// 6. null (absence intentionnelle de valeur)
const utilisateur = null;

// 7. Symbol (identifiant unique)
const id = Symbol('id');
\`\`\`

### L'operateur typeof

\`\`\`javascript
console.log(typeof 'Bonjour');   // "string"
console.log(typeof 42);          // "number"
console.log(typeof true);        // "boolean"
console.log(typeof undefined);   // "undefined"
console.log(typeof null);        // "object" (bug historique de JS !)
console.log(typeof {});          // "object"
console.log(typeof []);          // "object" (les tableaux sont des objets)
console.log(typeof function(){}); // "function"
\`\`\`

### Les template literals (backticks)

Les **template literals** sont la methode moderne pour creer des chaines de caracteres :

\`\`\`javascript
const prenom = 'Morvin';
const age = 25;

// Concatenation classique (ancienne methode)
const msg1 = 'Bonjour ' + prenom + ', tu as ' + age + ' ans.';

// Template literal (methode moderne — recommandee)
const msg2 = \`Bonjour \${prenom}, tu as \${age} ans.\`;

// Expressions dans les template literals
const msg3 = \`Score : \${score * 10} points\`;
const msg4 = \`Statut : \${age >= 18 ? 'Majeur' : 'Mineur'}\`;
\`\`\`

### Conversion de types

\`\`\`javascript
// String vers Number
const str = '42';
const num1 = Number(str);      // 42
const num2 = parseInt(str);     // 42 (entier)
const num3 = parseFloat('3.14'); // 3.14 (decimal)
const num4 = +'42';             // 42 (raccourci avec +)

// Number vers String
const n = 42;
const s1 = String(n);          // "42"
const s2 = n.toString();       // "42"
const s3 = \`\${n}\`;             // "42"
const s4 = n.toFixed(2);       // "42.00"

// Truthy / Falsy (conversion en boolean)
Boolean(0);         // false
Boolean('');        // false
Boolean(null);      // false
Boolean(undefined); // false
Boolean(NaN);       // false
Boolean(false);     // false
// Tout le reste est truthy :
Boolean(1);         // true
Boolean('hello');   // true
Boolean([]);        // true (tableau vide = truthy !)
Boolean({});        // true (objet vide = truthy !)
\`\`\`

> **Piege classique :** \`'5' + 3\` donne \`'53'\` (concatenation string), mais \`'5' - 3\` donne \`2\` (soustraction numerique). L'operateur \`+\` avec une string fait de la concatenation. Les autres operateurs (\`-\`, \`*\`, \`/\`) convertissent en nombre.`
      },
      {
        title: 'Operateurs',
        content: `Les **operateurs** permettent d'effectuer des operations sur les valeurs : calculs mathematiques, comparaisons, operations logiques, etc.

### Operateurs arithmetiques

\`\`\`javascript
const a = 10;
const b = 3;

console.log(a + b);   // 13  — Addition
console.log(a - b);   // 7   — Soustraction
console.log(a * b);   // 30  — Multiplication
console.log(a / b);   // 3.333... — Division
console.log(a % b);   // 1   — Modulo (reste de la division)
console.log(a ** b);  // 1000 — Exponentiation (10^3)

// Incrementation / Decrementation
let compteur = 0;
compteur++;     // 1 (post-increment)
compteur--;     // 0 (post-decrement)
++compteur;     // 1 (pre-increment)

// Operateurs d'affectation combines
let x = 10;
x += 5;    // x = x + 5  vers 15
x -= 3;    // x = x - 3  vers 12
x *= 2;    // x = x * 2  vers 24
x /= 4;    // x = x / 4  vers 6
x %= 4;    // x = x % 4  vers 2
x **= 3;   // x = x ** 3 vers 8
\`\`\`

### Operateurs de comparaison

\`\`\`javascript
// Egalite stricte (===) vs egalite faible (==)
console.log(5 === 5);     // true  (meme type ET meme valeur)
console.log(5 === '5');   // false (types differents)
console.log(5 == '5');    // true  (conversion automatique — DANGER)
console.log(5 == 5);      // true

// Inegalite
console.log(5 !== '5');   // true  (stricte — recommandee)
console.log(5 != '5');    // false (faible — a eviter)

// Comparaisons
console.log(10 > 5);     // true
console.log(10 < 5);     // false
console.log(10 >= 10);   // true
console.log(10 <= 9);    // false
\`\`\`

**REGLE ABSOLUE :** Utilisez TOUJOURS \`===\` et \`!==\` (egalite stricte). N'utilisez JAMAIS \`==\` et \`!=\` (egalite faible) qui font des conversions implicites surprenantes.

### Operateurs logiques

\`\`\`javascript
const age = 25;
const estMembre = true;

// ET logique (&&) — les DEUX conditions doivent etre vraies
console.log(age >= 18 && estMembre);  // true

// OU logique (||) — au moins UNE condition doit etre vraie
console.log(age < 18 || estMembre);   // true

// NON logique (!) — inverse le booleen
console.log(!estMembre);  // false
console.log(!0);           // true
console.log(!'');          // true

// Double negation (!!) — convertit en booleen
console.log(!!1);          // true
console.log(!!'hello');    // true
console.log(!!0);          // false
console.log(!!'');         // false
\`\`\`

### Operateur ternaire

\`\`\`javascript
// condition ? valeur_si_vrai : valeur_si_faux
const statut = age >= 18 ? 'Majeur' : 'Mineur';

const message = score > 70
  ? 'Felicitations, examen reussi !'
  : 'Dommage, reessayez.';
\`\`\`

### Operateurs modernes

\`\`\`javascript
// Nullish Coalescing (??) — valeur par defaut si null ou undefined
const nom = null;
const affichage = nom ?? 'Anonyme';  // 'Anonyme'
// Difference avec || : 0 et '' sont des valeurs valides pour ??
const count = 0;
console.log(count || 10);   // 10 (0 est falsy)
console.log(count ?? 10);   // 0  (0 n'est ni null ni undefined)

// Optional Chaining (?.) — acces securise aux proprietes
const user = { profil: { nom: 'Morvin' } };
console.log(user?.profil?.nom);     // 'Morvin'
console.log(user?.adresse?.ville);  // undefined (pas d'erreur)
// Sans ?. : user.adresse.ville provoquerait un TypeError
\`\`\`

> **Resume des priorites :** Quand vous hesitez, utilisez des parentheses pour clarifier. \`a && b || c\` est ambigu — ecrivez \`(a && b) || c\` pour etre explicite. La lisibilite prime toujours sur la concision.`
      },
      {
        title: 'Methodes des strings et des nombres',
        content: `JavaScript fournit de nombreuses methodes integrees pour manipuler les chaines de caracteres et les nombres. Ces methodes sont essentielles au quotidien.

### Methodes des strings

\`\`\`javascript
const texte = 'Bonjour le monde !';

// Longueur
console.log(texte.length);  // 18

// Acces aux caracteres
console.log(texte[0]);        // 'B'
console.log(texte.charAt(0)); // 'B'
console.log(texte.at(-1));    // '!' (index negatif depuis la fin)

// Recherche
console.log(texte.indexOf('monde'));    // 12 (position, -1 si absent)
console.log(texte.includes('Bonjour')); // true
console.log(texte.startsWith('Bon'));   // true
console.log(texte.endsWith('!'));       // true

// Extraction
console.log(texte.slice(8, 13));     // 'monde'
console.log(texte.slice(-7));        // 'monde !'

// Transformation
console.log(texte.toUpperCase());    // 'BONJOUR LE MONDE !'
console.log(texte.toLowerCase());    // 'bonjour le monde !'

// Remplacement
console.log(texte.replace('monde', 'Web'));   // 'Bonjour le Web !'
console.log(texte.replaceAll('o', '0'));      // 'B0nj0ur le m0nde !'

// Nettoyage
const brut = '   espaces   ';
console.log(brut.trim());       // 'espaces'
console.log(brut.trimStart());  // 'espaces   '
console.log(brut.trimEnd());    // '   espaces'

// Division en tableau
const csv = 'HTML,CSS,JavaScript';
const langages = csv.split(',');  // ['HTML', 'CSS', 'JavaScript']

// Repetition et padding
console.log('*'.repeat(5));         // '*****'
console.log('42'.padStart(5, '0')); // '00042'
console.log('42'.padEnd(5, '.'));    // '42...'
\`\`\`

### Methodes des nombres

\`\`\`javascript
const prix = 19.956;

// Arrondi
console.log(Math.round(prix));   // 20 (arrondi classique)
console.log(Math.floor(prix));   // 19 (arrondi inferieur)
console.log(Math.ceil(prix));    // 20 (arrondi superieur)
console.log(Math.trunc(prix));   // 19 (supprime la partie decimale)

// Formatage
console.log(prix.toFixed(2));    // '19.96' (2 decimales, retourne un string)

// Fonctions mathematiques
console.log(Math.abs(-42));      // 42 (valeur absolue)
console.log(Math.max(1, 5, 3));  // 5
console.log(Math.min(1, 5, 3));  // 1
console.log(Math.pow(2, 8));     // 256 (2^8)
console.log(Math.sqrt(144));     // 12 (racine carree)

// Nombre aleatoire
console.log(Math.random());      // 0 <= x < 1

// Entier aleatoire entre min et max (inclus)
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(randomInt(1, 100));   // Ex: 42

// Verification
console.log(Number.isInteger(42));     // true
console.log(Number.isInteger(42.5));   // false
console.log(Number.isFinite(Infinity)); // false
console.log(Number.isNaN(NaN));        // true
\`\`\`

### Formatage international (Intl)

\`\`\`javascript
// Formatage de nombres selon la locale
const nombre = 1234567.89;
console.log(nombre.toLocaleString('fr-FR'));
// '1 234 567,89'

// Formatage monetaire
const formatter = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR'
});
console.log(formatter.format(1299.99));
// '1 299,99 EUR'

// Formatage de dates
const date = new Date();
const dateFormatter = new Intl.DateTimeFormat('fr-FR', {
  dateStyle: 'full',
  timeStyle: 'short'
});
console.log(dateFormatter.format(date));
// 'mercredi 2 avril 2026 a 14:30'
\`\`\`

### L'objet Date

\`\`\`javascript
// Date actuelle
const maintenant = new Date();

// Date specifique
const noel = new Date('2026-12-25');
const custom = new Date(2026, 3, 2, 14, 30); // Mois 0-indexed ! (3 = avril)

// Methodes
console.log(maintenant.getFullYear()); // 2026
console.log(maintenant.getMonth());    // 3 (avril, car 0-indexed)
console.log(maintenant.getDate());     // 2
console.log(maintenant.getDay());      // 4 (jeudi, 0 = dimanche)
console.log(maintenant.getHours());    // 14
console.log(maintenant.getTime());     // Timestamp en ms

// Difference entre deux dates
const diff = noel - maintenant; // En millisecondes
const joursRestants = Math.ceil(diff / (1000 * 60 * 60 * 24));
console.log(\`Noel dans \${joursRestants} jours\`);
\`\`\`

> **Attention :** Les mois dans \`new Date()\` sont **0-indexed** (janvier = 0, decembre = 11). C'est un piege classique en JavaScript. Utilisez les bibliotheques \`date-fns\` ou \`dayjs\` pour les manipulations de dates complexes en production.`
      }
    ]
  },
  {
    id: 209,
    slug: 'javascript-controle-fonctions',
    title: 'Structures de Controle et Fonctions',
    subtitle: 'Maitriser le flux d\'execution avec les conditions, boucles et fonctions',
    icon: 'Braces',
    color: '#f59e0b',
    duration: '60 min',
    level: 'Debutant',
    videoId: 'kLdQAsrcyvk',
    sections: [
      {
        title: 'Les conditions (if, else, switch)',
        content: `Les **structures conditionnelles** permettent d'executer du code differemment selon qu'une condition est vraie ou fausse. C'est la base de la logique en programmation.

### if / else if / else

\`\`\`javascript
const score = 85;

if (score >= 90) {
  console.log('Excellent !');
} else if (score >= 70) {
  console.log('Bien joue !');
} else if (score >= 50) {
  console.log('Correct, mais peut mieux faire.');
} else {
  console.log('Insuffisant, reessayez.');
}
// Affiche : "Bien joue !"

// Condition avec operateurs logiques
const estConnecte = true;
const estAdmin = false;

if (estConnecte && estAdmin) {
  console.log('Acces admin');
} else if (estConnecte) {
  console.log('Acces utilisateur');
} else {
  console.log('Veuillez vous connecter');
}
\`\`\`

### L'operateur ternaire (rappel)

Pour les conditions simples, l'operateur ternaire est plus concis :

\`\`\`javascript
const message = score >= 70 ? 'Reussi' : 'Echoue';
\`\`\`

### switch

Le \`switch\` est utile quand on compare une valeur a plusieurs cas possibles :

\`\`\`javascript
const jour = 'lundi';

switch (jour) {
  case 'lundi':
  case 'mardi':
  case 'mercredi':
  case 'jeudi':
  case 'vendredi':
    console.log('Jour de semaine');
    break;
  case 'samedi':
  case 'dimanche':
    console.log('Week-end !');
    break;
  default:
    console.log('Jour inconnu');
}
\`\`\`

**Important :** N'oubliez JAMAIS le \`break\` dans un switch. Sans break, l'execution "tombe" dans les cas suivants (fall-through).

### Guard clauses (retours anticipes)

Les **guard clauses** ameliorent la lisibilite en traitant les cas d'erreur en premier :

\`\`\`javascript
// MAUVAIS : nesting profond
function traiterCommande(commande) {
  if (commande) {
    if (commande.articles.length > 0) {
      if (commande.paiement) {
        return 'Commande traitee';
      } else {
        return 'Paiement manquant';
      }
    } else {
      return 'Panier vide';
    }
  } else {
    return 'Commande invalide';
  }
}

// BON : guard clauses (flat et lisible)
function traiterCommande(commande) {
  if (!commande) return 'Commande invalide';
  if (commande.articles.length === 0) return 'Panier vide';
  if (!commande.paiement) return 'Paiement manquant';

  return 'Commande traitee';
}
\`\`\`

> **Bonne pratique :** Privilegiez les guard clauses aux conditions imbriquees. Traitez les cas d'erreur en premier avec des \`return\` anticipes, puis le cas nominal a la fin.`
      },
      {
        title: 'Les boucles',
        content: `Les **boucles** permettent de repeter un bloc de code plusieurs fois. JavaScript propose plusieurs types de boucles selon les besoins.

### La boucle for

\`\`\`javascript
// Syntaxe : for (initialisation; condition; increment)
for (let i = 0; i < 5; i++) {
  console.log(\`Iteration \${i}\`);
}
// Iteration 0, 1, 2, 3, 4

// Parcourir un tableau par index
const langages = ['HTML', 'CSS', 'JavaScript'];
for (let i = 0; i < langages.length; i++) {
  console.log(\`\${i + 1}. \${langages[i]}\`);
}
\`\`\`

### La boucle while

\`\`\`javascript
let tentatives = 0;
let deviner = 0;
const cible = 7;

while (deviner !== cible) {
  deviner = Math.floor(Math.random() * 10);
  tentatives++;
}
console.log(\`Trouve en \${tentatives} tentatives !\`);
\`\`\`

### La boucle do...while

La boucle \`do...while\` execute le bloc **au moins une fois** avant de verifier la condition :

\`\`\`javascript
let saisie;
do {
  saisie = prompt('Entrez un nombre positif :');
} while (saisie <= 0 || isNaN(saisie));
\`\`\`

### for...of (iteration sur les valeurs)

\`for...of\` est la methode moderne pour parcourir les elements d'un iterable (tableau, string, Map, Set) :

\`\`\`javascript
const fruits = ['Pomme', 'Banane', 'Orange'];

for (const fruit of fruits) {
  console.log(fruit);
}
// Pomme, Banane, Orange

// Avec destructuring de l'index
for (const [index, fruit] of fruits.entries()) {
  console.log(\`\${index}: \${fruit}\`);
}
\`\`\`

### for...in (iteration sur les cles)

\`for...in\` parcourt les **cles enumerables** d'un objet :

\`\`\`javascript
const utilisateur = { nom: 'Morvin', age: 25, ville: 'Compiegne' };

for (const cle in utilisateur) {
  console.log(\`\${cle} : \${utilisateur[cle]}\`);
}
\`\`\`

**Attention :** N'utilisez PAS \`for...in\` sur les tableaux. Utilisez \`for...of\`.

### break et continue

\`\`\`javascript
// break — arrete la boucle
for (let i = 0; i < 100; i++) {
  if (i === 5) break;
  console.log(i);  // 0, 1, 2, 3, 4
}

// continue — saute l'iteration courante
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) continue;  // Saute les pairs
  console.log(i);  // 1, 3, 5, 7, 9
}
\`\`\`

> **Quelle boucle choisir ?** Utilisez \`for...of\` pour les tableaux et iterables, \`for...in\` pour les objets, \`for\` classique quand vous avez besoin de l'index precis, et les methodes \`forEach/map/filter\` pour les operations fonctionnelles sur les tableaux.`
      },
      {
        title: 'Les fonctions',
        content: `Les **fonctions** sont des blocs de code reutilisables qui effectuent une tache specifique. C'est le concept fondamental de la programmation.

### Declaration de fonction

\`\`\`javascript
function saluer(prenom) {
  return \`Bonjour \${prenom} !\`;
}
console.log(saluer('Morvin'));  // "Bonjour Morvin !"
\`\`\`

### Arrow functions (fonctions flechees)

Les **arrow functions** (\`=>\`) sont la syntaxe moderne et concise :

\`\`\`javascript
// Arrow function basique
const saluer = (prenom) => {
  return \`Bonjour \${prenom} !\`;
};

// Un seul parametre : pas besoin de parentheses
const carre = x => x * 2;

// Retour implicite (une seule expression)
const addition = (a, b) => a + b;

// Retour d'un objet : entourer de parentheses
const creerUser = (nom, age) => ({ nom, age });

// Sans parametres
const direBonjour = () => 'Bonjour !';
\`\`\`

### Parametres de fonctions

\`\`\`javascript
// Parametres par defaut
function creerUtilisateur(nom, role = 'utilisateur', actif = true) {
  return { nom, role, actif };
}

creerUtilisateur('Morvin');
// { nom: 'Morvin', role: 'utilisateur', actif: true }

// Rest parameters (...) — nombre variable d'arguments
function somme(...nombres) {
  return nombres.reduce((total, n) => total + n, 0);
}
console.log(somme(1, 2, 3, 4, 5));  // 15

// Destructuring dans les parametres
function afficherUser({ nom, age, ville = 'Inconnue' }) {
  console.log(\`\${nom}, \${age} ans, \${ville}\`);
}
afficherUser({ nom: 'Morvin', age: 25, ville: 'Compiegne' });
\`\`\`

### Scope (portee des variables)

\`\`\`javascript
const globale = 'Je suis globale';

function exemple() {
  const locale = 'Je suis locale';
  console.log(globale);  // Accessible
  console.log(locale);   // Accessible

  if (true) {
    const bloc = 'Je suis dans le bloc';
    console.log(bloc);    // Accessible
  }
  // console.log(bloc);  // ERREUR : bloc n'est pas defini ici
}
// console.log(locale);  // ERREUR : locale n'est pas definie ici
\`\`\`

### Fonctions de rappel (callbacks)

Un **callback** est une fonction passee en argument a une autre fonction :

\`\`\`javascript
function executerApresDelai(callback, delai) {
  setTimeout(callback, delai);
}
executerApresDelai(() => {
  console.log('Execute apres 2 secondes');
}, 2000);

// Callbacks dans les methodes de tableau
const nombres = [1, 2, 3, 4, 5];
nombres.forEach(n => console.log(n));
const doubles = nombres.map(n => n * 2);     // [2, 4, 6, 8, 10]
const pairs = nombres.filter(n => n % 2 === 0); // [2, 4]
const somme = nombres.reduce((acc, n) => acc + n, 0); // 15
\`\`\`

> **Bonne pratique :** Ecrivez des fonctions **courtes** (< 20 lignes), avec un **nom descriptif** (verbe + nom : \`calculerTotal\`, \`validerEmail\`) et un **seul objectif**. Si votre fonction fait "et... et...", coupez-la en deux.`
      },
      {
        title: 'Fonctions avancees et closures',
        content: `Au-dela des bases, JavaScript offre des concepts fonctionnels avances : closures, higher-order functions et recursion.

### Les closures

Une **closure** est une fonction qui "se souvient" de son environnement de creation :

\`\`\`javascript
function creerCompteur() {
  let count = 0;  // Variable privee
  return {
    incrementer: () => ++count,
    decrementer: () => --count,
    valeur: () => count
  };
}

const compteur = creerCompteur();
console.log(compteur.incrementer()); // 1
console.log(compteur.incrementer()); // 2
console.log(compteur.decrementer()); // 1
console.log(compteur.valeur());      // 1
\`\`\`

### Cas d'usage des closures

\`\`\`javascript
// Fonctions usines (factory)
function creerMultiplicateur(facteur) {
  return (nombre) => nombre * facteur;
}
const doubler = creerMultiplicateur(2);
const tripler = creerMultiplicateur(3);
console.log(doubler(5));   // 10
console.log(tripler(5));   // 15

// Debounce (limiter la frequence d'appel)
function debounce(fn, delai) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delai);
  };
}
const rechercherDebounced = debounce((terme) => {
  console.log(\`Recherche : \${terme}\`);
}, 300);
\`\`\`

### Higher-order functions

Une **higher-order function** recoit une fonction en parametre ou retourne une fonction :

\`\`\`javascript
const etudiants = [
  { nom: 'Alice', score: 85 },
  { nom: 'Bob', score: 62 },
  { nom: 'Claire', score: 91 },
  { nom: 'David', score: 45 },
];

// Chainer les operations (programmation fonctionnelle)
const resultat = etudiants
  .filter(e => e.score >= 70)
  .map(e => ({ ...e, mention: e.score >= 90 ? 'TB' : 'B' }))
  .sort((a, b) => b.score - a.score);
\`\`\`

### La recursion

Une fonction **recursive** s'appelle elle-meme :

\`\`\`javascript
// Factorielle : n! = n * (n-1) * ... * 1
function factorielle(n) {
  if (n <= 1) return 1;        // Cas de base
  return n * factorielle(n - 1); // Appel recursif
}
console.log(factorielle(5)); // 120

// Aplatir un tableau imbrique
function aplatir(arr) {
  return arr.reduce((acc, val) => {
    return acc.concat(Array.isArray(val) ? aplatir(val) : val);
  }, []);
}
console.log(aplatir([1, [2, [3, [4]], 5]])); // [1, 2, 3, 4, 5]
// Note : Array.flat(Infinity) fait la meme chose nativement
\`\`\`

> **Attention :** La recursion peut provoquer un **stack overflow** si le cas de base est mal defini. En JavaScript, la pile d'appels est limitee a environ 10 000 niveaux. Pour les grandes structures, preferez les solutions iteratives.`
      }
    ]
  },
  {
    id: 210,
    slug: 'javascript-tableaux-objets',
    title: 'Tableaux et Objets',
    subtitle: 'Manipuler les structures de donnees fondamentales de JavaScript',
    icon: 'Box',
    color: '#f59e0b',
    duration: '45 min',
    level: 'Intermediaire',
    videoId: 'aApN62yAuWk',
    sections: [
      {
        title: 'Les tableaux (Arrays)',
        content: `Les **tableaux** (arrays) sont des structures de donnees ordonnees qui stockent une collection d'elements.

### Creation et acces

\`\`\`javascript
const fruits = ['Pomme', 'Banane', 'Orange'];
const nombres = [1, 2, 3, 4, 5];

console.log(fruits[0]);      // 'Pomme'
console.log(fruits.at(-1));  // 'Orange' (dernier element)
console.log(fruits.length);  // 3

// Array.from (creer a partir d'un iterable)
const chiffres = Array.from({ length: 10 }, (_, i) => i);
// [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
\`\`\`

### Methodes de mutation (modifient le tableau)

\`\`\`javascript
const arr = [1, 2, 3];

arr.push(4);          // Fin    [1, 2, 3, 4]
arr.unshift(0);       // Debut  [0, 1, 2, 3, 4]
arr.pop();            // Retire la fin    [0, 1, 2, 3]
arr.shift();          // Retire le debut  [1, 2, 3]

// Splice (ajouter/supprimer a n'importe quel index)
arr.splice(1, 1);     // Supprime 1 element a l'index 1
arr.splice(1, 0, 2);  // Insere 2 a l'index 1

// Trier
const nums = [10, 5, 25, 1];
nums.sort((a, b) => a - b); // [1, 5, 10, 25] — croissant
nums.sort((a, b) => b - a); // [25, 10, 5, 1] — decroissant
\`\`\`

### Methodes non-mutantes

\`\`\`javascript
const original = [1, 2, 3, 4, 5];

const copie = [...original];              // Spread operator
const fusion = [...original, 6, 7, 8];
const extrait = original.slice(1, 3);     // [2, 3]
const derniers = original.slice(-2);      // [4, 5]

const imbrique = [1, [2, 3], [4, [5]]];
console.log(imbrique.flat(Infinity)); // [1, 2, 3, 4, 5]
\`\`\`

### Methodes de recherche

\`\`\`javascript
const nombres = [10, 20, 30, 40, 50];

console.log(nombres.includes(30));     // true
console.log(nombres.indexOf(30));      // 2

console.log(nombres.find(n => n > 25));      // 30
console.log(nombres.findIndex(n => n > 25)); // 2

console.log(nombres.some(n => n > 40));  // true (au moins un)
console.log(nombres.every(n => n > 5));  // true (tous)
\`\`\`

> **Immutabilite :** Privilegiez les methodes non-mutantes (\`map\`, \`filter\`, \`slice\`, spread \`...\`). L'immutabilite evite les bugs et est une exigence de React et d'autres frameworks.`
      },
      {
        title: 'Methodes fonctionnelles des tableaux',
        content: `Les methodes **map**, **filter**, **reduce**, et **forEach** sont les outils les plus importants pour manipuler les tableaux.

### forEach — parcourir

\`\`\`javascript
const fruits = ['Pomme', 'Banane', 'Orange'];
fruits.forEach((fruit, index) => {
  console.log(\`\${index + 1}. \${fruit}\`);
});
\`\`\`

### map — transformer

\`\`\`javascript
const nombres = [1, 2, 3, 4, 5];
const doubles = nombres.map(n => n * 2);
// [2, 4, 6, 8, 10]

const utilisateurs = [
  { prenom: 'Alice', nom: 'Dupont' },
  { prenom: 'Bob', nom: 'Martin' },
];
const nomsComplets = utilisateurs.map(u => \`\${u.prenom} \${u.nom}\`);
// ['Alice Dupont', 'Bob Martin']
\`\`\`

### filter — filtrer

\`\`\`javascript
const nombres = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const pairs = nombres.filter(n => n % 2 === 0);
// [2, 4, 6, 8, 10]

const etudiants = [
  { nom: 'Alice', score: 85, actif: true },
  { nom: 'Bob', score: 45, actif: false },
  { nom: 'Claire', score: 92, actif: true },
];
const reussis = etudiants.filter(e => e.score >= 70 && e.actif);

// Dedoublonnage
const avecDoublons = [1, 2, 2, 3, 3, 3, 4];
const uniques = [...new Set(avecDoublons)];  // [1, 2, 3, 4]
\`\`\`

### reduce — reduire a une seule valeur

\`\`\`javascript
const nombres = [1, 2, 3, 4, 5];

// Somme
const somme = nombres.reduce((acc, n) => acc + n, 0); // 15

// Compter les occurrences
const mots = ['chat', 'chien', 'chat', 'oiseau', 'chat', 'chien'];
const compteur = mots.reduce((acc, mot) => {
  acc[mot] = (acc[mot] || 0) + 1;
  return acc;
}, {});
// { chat: 3, chien: 2, oiseau: 1 }
\`\`\`

### Chainer les methodes

\`\`\`javascript
const commandes = [
  { produit: 'Clavier', prix: 80, quantite: 2 },
  { produit: 'Souris', prix: 30, quantite: 5 },
  { produit: 'Ecran', prix: 300, quantite: 1 },
  { produit: 'Cable', prix: 5, quantite: 10 },
];

const totalGrandesCommandes = commandes
  .map(c => ({ ...c, total: c.prix * c.quantite }))
  .filter(c => c.total > 50)
  .reduce((somme, c) => somme + c.total, 0);

console.log(totalGrandesCommandes); // 610
\`\`\`

> **Performance :** Evitez de chainer trop de \`map\` et \`filter\` sur de grands tableaux. Chaque methode cree un tableau intermediaire. Si les performances sont critiques, utilisez une seule boucle \`reduce\` ou \`for...of\`.`
      },
      {
        title: 'Les objets',
        content: `Les **objets** stockent des paires **cle-valeur** et representent des entites avec des proprietes et des methodes.

### Creation et acces

\`\`\`javascript
const utilisateur = {
  prenom: 'Morvin',
  nom: 'Quernel',
  age: 25,
  competences: ['JavaScript', 'React', 'PHP'],
  adresse: { ville: 'Compiegne', pays: 'France' },
  sePresenter() {
    return \`Je suis \${this.prenom} \${this.nom}\`;
  }
};

// Notation pointee
console.log(utilisateur.prenom);     // 'Morvin'

// Notation crochets (pour les cles dynamiques)
const champ = 'age';
console.log(utilisateur[champ]);     // 25

// Optional chaining
console.log(utilisateur?.adresse?.ville);  // 'Compiegne'
console.log(utilisateur?.contact?.tel);    // undefined
\`\`\`

### Methodes utilitaires

\`\`\`javascript
const config = { theme: 'dark', langue: 'fr', debug: false };

console.log(Object.keys(config));    // ['theme', 'langue', 'debug']
console.log(Object.values(config));  // ['dark', 'fr', false]
console.log(Object.entries(config)); // [['theme','dark'], ...]

// Iterer sur un objet
for (const [cle, valeur] of Object.entries(config)) {
  console.log(\`\${cle}: \${valeur}\`);
}

// Fusionner des objets
const defaut = { theme: 'light', langue: 'en', debug: false };
const perso = { theme: 'dark', langue: 'fr' };
const final = { ...defaut, ...perso };
// { theme: 'dark', langue: 'fr', debug: false }

// Geler un objet
const constantes = Object.freeze({ PI: 3.14159, E: 2.71828 });
\`\`\`

### Copie d'objets

\`\`\`javascript
const original = {
  nom: 'Morvin',
  scores: [85, 90, 78],
  profil: { ville: 'Compiegne' }
};

// Copie SUPERFICIELLE (shallow copy)
const copie1 = { ...original };
// PROBLEME : les objets imbriques sont partages !

// Copie PROFONDE (deep copy)
const copie3 = structuredClone(original);  // Methode native (moderne)
\`\`\`

> **Regle d'or :** Utilisez \`structuredClone()\` pour les copies profondes. Evitez \`JSON.parse(JSON.stringify(obj))\` qui ne gere pas les \`Date\`, \`Map\`, \`Set\` et fonctions.`
      },
      {
        title: 'Destructuring et spread',
        content: `Le **destructuring** et l'operateur **spread** (\`...\`) simplifient la manipulation des tableaux et des objets. Ils sont omnipresents dans le code JavaScript moderne et React.

### Destructuring d'objets

\`\`\`javascript
const utilisateur = {
  prenom: 'Morvin',
  nom: 'Quernel',
  age: 25,
  ville: 'Compiegne'
};

// Extraction
const { prenom, nom, age } = utilisateur;

// Renommage
const { prenom: firstName, nom: lastName } = utilisateur;

// Valeur par defaut
const { email = 'non renseigne' } = utilisateur;

// Rest (recuperer le reste)
const { prenom: p, ...reste } = utilisateur;
\`\`\`

### Destructuring de tableaux

\`\`\`javascript
const coordonnees = [48.8566, 2.3522, 'Paris'];

const [latitude, longitude, ville] = coordonnees;

// Ignorer des elements
const [, , troisieme] = coordonnees;

// Echange de variables
let x = 1, y = 2;
[x, y] = [y, x];
\`\`\`

### L'operateur Spread (...)

\`\`\`javascript
// Copier un tableau
const copie = [...original];

// Fusionner
const a = [1, 2];
const b = [3, 4];
const c = [...a, ...b, 5]; // [1, 2, 3, 4, 5]

// Mise a jour immutable d'un objet (pattern React)
const user = { nom: 'Morvin', age: 25, ville: 'Paris' };
const updated = { ...user, ville: 'Compiegne' };

// Passer comme arguments
const nombres = [5, 3, 8, 1, 9];
console.log(Math.max(...nombres)); // 9
\`\`\`

### Destructuring dans les fonctions

\`\`\`javascript
function afficherProfil({ prenom, nom, age = 0, ville = 'Inconnue' }) {
  console.log(\`\${prenom} \${nom}, \${age} ans, \${ville}\`);
}

// Retourner plusieurs valeurs
function diviser(a, b) {
  return { quotient: Math.floor(a / b), reste: a % b };
}
const { quotient, reste } = diviser(17, 5);

// Destructuring dans les callbacks
const utilisateurs = [
  { nom: 'Alice', score: 85 },
  { nom: 'Bob', score: 62 },
];
const noms = utilisateurs.map(({ nom }) => nom);
// ['Alice', 'Bob']
\`\`\`

### Map et Set

\`\`\`javascript
// Map — objet avec n'importe quel type de cle
const map = new Map();
map.set('nom', 'Morvin');
map.set(42, 'la reponse');
console.log(map.get('nom'));  // 'Morvin'
console.log(map.size);        // 2

// Set — collection de valeurs UNIQUES
const set = new Set([1, 2, 2, 3, 3, 3]);
console.log(set);       // Set(3) {1, 2, 3}
console.log(set.size);  // 3

// Cas d'usage : dedoublonnage rapide
const uniques = [...new Set([1, 2, 2, 3, 3, 4])]; // [1, 2, 3, 4]
\`\`\`

> **Pattern React :** Le spread est utilise constamment en React pour mettre a jour l'etat de maniere immutable : \`setUser(prev => ({ ...prev, nom: 'Nouveau' }))\`. Le destructuring est utilise pour extraire les props : \`function Button({ label, onClick, variant = 'primary' })\`.`
      }
    ]
  },
  {
    id: 211,
    slug: 'javascript-dom-evenements',
    title: 'DOM et Evenements',
    subtitle: 'Manipuler le Document Object Model et reagir aux actions de l\'utilisateur',
    icon: 'MousePointer',
    color: '#f59e0b',
    duration: '60 min',
    level: 'Intermediaire',
    videoId: 'TTfltG0zWus',
    sections: [
      {
        title: 'Le DOM (Document Object Model)',
        content: `Le **DOM** est une representation arborescente du document HTML. Chaque element HTML devient un **noeud** dans cet arbre, et JavaScript peut lire et modifier n'importe quel noeud.

### Selectionner des elements

\`\`\`javascript
// querySelector — le PREMIER element correspondant (selecteur CSS)
const titre = document.querySelector('#titre');
const intro = document.querySelector('.intro');
const premierLi = document.querySelector('ul li');

// querySelectorAll — TOUS les elements correspondants
const tousLesLi = document.querySelectorAll('ul li');
const paragraphes = document.querySelectorAll('p');

// Convertir NodeList en Array
const liArray = [...tousLesLi];
\`\`\`

### Lire et modifier le contenu

\`\`\`javascript
const titre = document.querySelector('#titre');

// Lire le contenu
console.log(titre.textContent);  // Texte brut

// Modifier le contenu (securise contre le XSS)
titre.textContent = 'Nouveau titre';

// SECURITE : toujours utiliser textContent pour du contenu utilisateur
// car cela n'interprete pas les balises HTML et empeche les attaques XSS
\`\`\`

### Modifier les attributs

\`\`\`javascript
const lien = document.querySelector('a');

lien.setAttribute('href', 'https://example.com');
console.log(lien.getAttribute('href'));
lien.removeAttribute('target');

// Attributs data-*
const card = document.querySelector('.card');
card.dataset.id = '42';
console.log(card.dataset.id);     // '42'
\`\`\`

### Modifier les classes CSS

\`\`\`javascript
const element = document.querySelector('.card');

element.classList.add('active');
element.classList.remove('hidden');
element.classList.toggle('open');
element.classList.replace('old', 'new');
console.log(element.classList.contains('active')); // true
\`\`\`

> **Bonne pratique :** Utilisez \`classList\` au lieu de \`className\`. Ne manipulez le DOM que quand c'est necessaire — les lectures/ecritures DOM sont couteuses en performance.`
      },
      {
        title: 'Les evenements',
        content: `Les **evenements** sont des actions dans le navigateur : un clic, une frappe clavier, un scroll. JavaScript permet d'ecouter ces evenements et d'y reagir.

### addEventListener

\`\`\`javascript
const bouton = document.querySelector('#monBouton');

bouton.addEventListener('click', function(event) {
  console.log('Bouton clique !');
  console.log(event.target);  // L'element clique
});

// Avec une arrow function
bouton.addEventListener('click', (e) => {
  console.log('Clique a la position :', e.clientX, e.clientY);
});

// Retirer un ecouteur (necessite une fonction nommee)
function handleClick(e) { console.log('Click !'); }
bouton.addEventListener('click', handleClick);
bouton.removeEventListener('click', handleClick);
\`\`\`

### Les evenements les plus courants

| Categorie | Evenements |
|-----------|-----------|
| **Souris** | \`click\`, \`dblclick\`, \`mousedown\`, \`mouseover\`, \`mousemove\` |
| **Clavier** | \`keydown\`, \`keyup\` |
| **Formulaire** | \`submit\`, \`input\`, \`change\`, \`focus\`, \`blur\` |
| **Document** | \`DOMContentLoaded\`, \`load\`, \`scroll\`, \`resize\` |

### L'objet Event

\`\`\`javascript
element.addEventListener('click', (e) => {
  e.type;          // 'click'
  e.target;        // L'element qui a declenche l'evenement
  e.currentTarget; // L'element sur lequel l'ecouteur est attache
  e.preventDefault();    // Empeche le comportement par defaut
  e.stopPropagation();   // Arrete la propagation
});

// Evenement clavier
document.addEventListener('keydown', (e) => {
  console.log(e.key);       // 'Enter', 'Escape', 'a'
  console.log(e.ctrlKey);   // true si Ctrl presse

  // Raccourci clavier
  if (e.ctrlKey && e.key === 's') {
    e.preventDefault();
    console.log('Sauvegarde !');
  }
});
\`\`\`

### Evenements de formulaire

\`\`\`javascript
const form = document.querySelector('form');

form.addEventListener('submit', (e) => {
  e.preventDefault();  // Empeche le rechargement

  const formData = new FormData(form);
  const donnees = Object.fromEntries(formData);
  console.log('Soumis :', donnees);
});

// Saisie en temps reel
const input = document.querySelector('#email');
input.addEventListener('input', (e) => {
  console.log('Valeur actuelle :', e.target.value);
});
\`\`\`

> **Bonne pratique :** Utilisez \`input\` au lieu de \`keyup\` pour suivre la saisie en temps reel. L'evenement \`input\` se declenche aussi pour le collage (Ctrl+V) et l'autocompletion.`
      },
      {
        title: 'Propagation et delegation d\'evenements',
        content: `La **propagation** des evenements et la **delegation** sont des concepts essentiels pour ecrire du code performant.

### Les 3 phases de propagation

Quand un evenement se produit, il traverse 3 phases :

\`\`\`
Phase 1: CAPTURE  — document vers l'element cible (descendant)
Phase 2: TARGET   — sur l'element cible
Phase 3: BUBBLING — de l'element cible vers document (remontant) — DEFAUT
\`\`\`

\`\`\`javascript
// Par defaut, addEventListener ecoute en phase BUBBLING
parent.addEventListener('click', () => console.log('Parent'));
enfant.addEventListener('click', () => console.log('Enfant'));
// Clic sur enfant : "Enfant" puis "Parent" (bubbling)
\`\`\`

### La delegation d'evenements

Au lieu d'attacher un ecouteur a **chaque element enfant**, on en attache un seul au **parent** et on utilise \`event.target\` :

\`\`\`javascript
// MAUVAIS : un ecouteur par element
document.querySelectorAll('.item').forEach(item => {
  item.addEventListener('click', () => console.log('Item clique'));
});

// BON : delegation (un seul ecouteur sur le parent)
const liste = document.querySelector('.liste');
liste.addEventListener('click', (e) => {
  const item = e.target.closest('.item');
  if (!item) return;
  console.log('Item clique :', item.textContent);
});
\`\`\`

Avantages :
1. **Performance** — un seul ecouteur au lieu de N
2. **Elements dynamiques** — fonctionne avec les elements ajoutes apres le chargement
3. **Memoire** — moins d'ecouteurs = moins de memoire

### Options de addEventListener

\`\`\`javascript
element.addEventListener('click', handler, {
  once: true,       // Se declenche une seule fois
  passive: true,    // Promet de ne pas appeler preventDefault
  capture: true,    // Ecoute en phase de capture
  signal: controller.signal // Permet l'annulation
});

// AbortController pour annuler les ecouteurs
const controller = new AbortController();
element.addEventListener('click', handler, { signal: controller.signal });
controller.abort(); // Supprime l'ecouteur
\`\`\`

> **Regle pratique :** Utilisez la delegation par defaut. Attachez les ecouteurs au parent le plus proche commun, pas au \`document\`. Utilisez \`closest()\` pour identifier l'element cible.`
      },
      {
        title: 'Manipulation du DOM',
        content: `JavaScript permet de **creer**, **deplacer** et **supprimer** des elements du DOM.

### Creer des elements

\`\`\`javascript
const div = document.createElement('div');
div.className = 'card';
div.id = 'card-1';
div.textContent = 'Nouvelle carte';
div.setAttribute('data-id', '1');
div.style.padding = '1rem';
\`\`\`

### Inserer des elements

\`\`\`javascript
const parent = document.querySelector('.container');
const nouvelElement = document.createElement('div');
nouvelElement.textContent = 'Nouveau';

parent.appendChild(nouvelElement);   // A la fin
parent.prepend(nouvelElement);       // Au debut

// insertAdjacentElement pour un placement precis
parent.insertAdjacentElement('beforeend', nouvelElement);
\`\`\`

### Supprimer et remplacer

\`\`\`javascript
const element = document.querySelector('.a-supprimer');
element.remove();

const ancien = document.querySelector('.ancien');
const nouveau = document.createElement('div');
nouveau.textContent = 'Remplacement';
ancien.replaceWith(nouveau);
\`\`\`

### Les templates HTML

\`\`\`html
<template id="card-template">
  <div class="card">
    <h3 class="card-title"></h3>
    <p class="card-description"></p>
  </div>
</template>
\`\`\`

\`\`\`javascript
const template = document.querySelector('#card-template');
const container = document.querySelector('.cards-container');

function creerCarte(titre, description) {
  const clone = template.content.cloneNode(true);
  clone.querySelector('.card-title').textContent = titre;
  clone.querySelector('.card-description').textContent = description;
  container.appendChild(clone);
}

const donnees = [
  { titre: 'HTML', desc: 'Structure des pages' },
  { titre: 'CSS', desc: 'Presentation visuelle' },
  { titre: 'JS', desc: 'Interactivite' },
];
donnees.forEach(d => creerCarte(d.titre, d.desc));
\`\`\`

### Modifier les styles

\`\`\`javascript
const element = document.querySelector('.box');
element.style.backgroundColor = '#8b5cf6';
element.style.padding = '1rem';

// Lire les styles calcules
const styles = getComputedStyle(element);
console.log(styles.width);

// Modifier une variable CSS
document.documentElement.style.setProperty('--color-primary', '#6366f1');
\`\`\`

> **Performance DOM :** Les operations DOM sont couteuses. Regroupez les modifications : utilisez \`DocumentFragment\` ou construisez le HTML en string avant de l'inserer avec des methodes securisees comme \`textContent\`. C'est pour ces raisons que React utilise un Virtual DOM.`
      }
    ]
  },
  {
    id: 212,
    slug: 'javascript-dom-avance',
    title: 'Usages Avances du DOM',
    subtitle: 'Delegation avancee, formulaires dynamiques, stockage local et cookies',
    icon: 'Puzzle',
    color: '#f59e0b',
    duration: '45 min',
    level: 'Intermediaire',
    videoId: 'KnRXWZ5Q1d4',
    sections: [
      {
        title: 'Formulaires dynamiques et validation',
        content: `La validation et la manipulation dynamique des formulaires sont des competences essentielles pour tout developpeur web.

### Validation en temps reel

\`\`\`javascript
const emailInput = document.querySelector('#email');

emailInput.addEventListener('input', (e) => {
  const email = e.target.value;
  const errorSpan = document.querySelector('#email-error');

  if (!email) { errorSpan.textContent = ''; return; }

  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  if (!emailRegex.test(email)) {
    errorSpan.textContent = 'Format email invalide';
    errorSpan.style.color = 'red';
  } else {
    errorSpan.textContent = 'Email valide';
    errorSpan.style.color = 'green';
  }
});
\`\`\`

### Verification de la force du mot de passe

\`\`\`javascript
passwordInput.addEventListener('input', (e) => {
  const password = e.target.value;
  const strength = document.querySelector('#password-strength');
  let score = 0;

  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const labels = ['Tres faible', 'Faible', 'Moyen', 'Fort', 'Tres fort'];
  const colors = ['#ef4444', '#f97316', '#f59e0b', '#22c55e', '#10b981'];

  strength.textContent = labels[score - 1] || '';
  strength.style.color = colors[score - 1] || '';
});
\`\`\`

### FormData API

\`\`\`javascript
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const donnees = Object.fromEntries(formData);
  console.log(donnees);

  // Envoyer avec fetch
  fetch('/api/inscription', {
    method: 'POST',
    body: formData
  });
});
\`\`\`

### Formulaires dynamiques

\`\`\`javascript
const container = document.querySelector('#competences-container');
const addBtn = document.querySelector('#add-competence');
let compteur = 0;

addBtn.addEventListener('click', () => {
  compteur++;
  const div = document.createElement('div');
  div.className = 'competence-row';

  const input = document.createElement('input');
  input.type = 'text';
  input.name = 'competence_' + compteur;
  input.placeholder = 'Competence ' + compteur;
  input.required = true;

  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.className = 'remove-btn';
  removeBtn.textContent = 'X';

  div.appendChild(input);
  div.appendChild(removeBtn);
  container.appendChild(div);
});

// Delegation pour la suppression
container.addEventListener('click', (e) => {
  if (e.target.closest('.remove-btn')) {
    e.target.closest('.competence-row').remove();
  }
});
\`\`\`

> **Securite :** La validation JavaScript ameliore l'UX mais ne remplace JAMAIS la validation cote serveur. Un utilisateur peut desactiver JavaScript ou modifier les requetes HTTP.`
      },
      {
        title: 'localStorage et sessionStorage',
        content: `Le **Web Storage API** permet de stocker des donnees dans le navigateur de l'utilisateur.

### localStorage vs sessionStorage

| Caracteristique | localStorage | sessionStorage |
|-----------------|-------------|----------------|
| **Duree de vie** | Permanente | Jusqu'a la fermeture de l'onglet |
| **Portee** | Meme origine | Meme onglet |
| **Capacite** | ~5-10 Mo | ~5-10 Mo |

### Operations de base

\`\`\`javascript
localStorage.setItem('theme', 'dark');
const theme = localStorage.getItem('theme');  // 'dark'
localStorage.removeItem('lang');
localStorage.clear();
\`\`\`

### Stocker des objets et des tableaux

Le localStorage ne stocke que des **strings**. Utilisez \`JSON.stringify\` et \`JSON.parse\` :

\`\`\`javascript
const preferences = { theme: 'dark', langue: 'fr', fontSize: 16 };
localStorage.setItem('preferences', JSON.stringify(preferences));

const stored = localStorage.getItem('preferences');
const prefs = stored ? JSON.parse(stored) : null;
\`\`\`

### Helper functions reutilisables

\`\`\`javascript
const storage = {
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('localStorage plein ou indisponible:', e);
    }
  },
  remove(key) { localStorage.removeItem(key); },
  has(key) { return localStorage.getItem(key) !== null; }
};

storage.set('user', { nom: 'Morvin', score: 85 });
const user = storage.get('user');
\`\`\`

### Cas d'usage courants

\`\`\`javascript
// Preference de theme
function toggleTheme() {
  const current = storage.get('theme', 'light');
  const newTheme = current === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', newTheme);
  storage.set('theme', newTheme);
}

// Restaurer au chargement
const savedTheme = storage.get('theme', 'light');
document.documentElement.setAttribute('data-theme', savedTheme);
\`\`\`

> **Limitations :** Le localStorage est synchrone et peut bloquer le thread principal. Ne stockez pas plus de quelques centaines de Ko. Pour des besoins plus importants, utilisez **IndexedDB**.`
      },
      {
        title: 'Cookies et timers',
        content: `Les **cookies** sont de petits fichiers texte envoyes automatiquement avec chaque requete HTTP au serveur.

### Cookies vs localStorage

| Caracteristique | Cookies | localStorage |
|-----------------|---------|-------------|
| **Envoye au serveur** | Oui | Non |
| **Capacite** | ~4 Ko | ~5-10 Mo |
| **Expiration** | Configurable | Permanente |
| **Cas d'usage** | Auth, tracking | Preferences UI |

### Manipuler les cookies

\`\`\`javascript
const cookies = {
  get(name) {
    const match = document.cookie.match(
      new RegExp('(^| )' + name + '=([^;]+)')
    );
    return match ? decodeURIComponent(match[2]) : null;
  },
  set(name, value, days = 365) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = name + '=' + encodeURIComponent(value)
      + '; expires=' + expires + '; path=/; samesite=lax';
  },
  delete(name) {
    document.cookie = name + '=; path=/; max-age=0';
  }
};

cookies.set('user_pref', 'dark-mode', 30);
console.log(cookies.get('user_pref'));
cookies.delete('user_pref');
\`\`\`

### Timers : setTimeout et setInterval

\`\`\`javascript
// setTimeout — execute UNE fois apres un delai
const timerId = setTimeout(() => {
  console.log('Execute apres 2 secondes');
}, 2000);
clearTimeout(timerId); // Annuler

// setInterval — execute A CHAQUE intervalle
let secondes = 0;
const intervalId = setInterval(() => {
  secondes++;
  console.log(secondes + 's ecoulees');
  if (secondes >= 10) {
    clearInterval(intervalId);
  }
}, 1000);

// requestAnimationFrame — pour les animations (60fps)
function animer() {
  // Mettre a jour l'animation
  requestAnimationFrame(animer);
}
requestAnimationFrame(animer);
\`\`\`

> **Securite des cookies :** Les cookies sensibles (session, JWT) doivent etre definis cote serveur avec les flags \`HttpOnly\` (inaccessible en JS), \`Secure\` (HTTPS uniquement) et \`SameSite=Strict\`. Ne stockez JAMAIS de tokens d'authentification dans le localStorage ou dans des cookies accessibles en JavaScript.`
      }
    ]
  },
  {
    id: 213,
    slug: 'javascript-poo',
    title: 'JavaScript Oriente Objet',
    subtitle: 'Classes, heritage, encapsulation et patterns de conception en JavaScript',
    icon: 'Blocks',
    color: '#f59e0b',
    duration: '60 min',
    level: 'Avance',
    videoId: 'KjXBPJZPmYU',
    sections: [
      {
        title: 'Les classes JavaScript',
        content: `Les **classes** en JavaScript (introduites en ES6) fournissent une syntaxe claire pour la programmation orientee objet.

### Declarer une classe

\`\`\`javascript
class Utilisateur {
  constructor(prenom, nom, email) {
    this.prenom = prenom;
    this.nom = nom;
    this.email = email;
    this.points = 0;
  }

  getNomComplet() {
    return \`\${this.prenom} \${this.nom}\`;
  }

  ajouterPoints(n) {
    this.points += n;
    return this;  // Permet le chainage
  }
}

const user = new Utilisateur('Morvin', 'Quernel', 'morvin@example.com');
user.ajouterPoints(10).ajouterPoints(20);
console.log(user.points);  // 30
\`\`\`

### Proprietes et methodes statiques

\`\`\`javascript
class MathUtils {
  static PI = 3.14159265;

  static carre(n) { return n ** 2; }

  static aleatoire(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}

console.log(MathUtils.PI);
console.log(MathUtils.carre(5));     // 25
\`\`\`

### Getters et Setters

\`\`\`javascript
class Produit {
  constructor(nom, prixHT) {
    this.nom = nom;
    this._prixHT = prixHT;
  }

  get prixTTC() { return this._prixHT * 1.20; }
  get prixHT() { return this._prixHT; }

  set prixHT(valeur) {
    if (valeur < 0) throw new Error('Le prix ne peut pas etre negatif');
    this._prixHT = valeur;
  }
}

const produit = new Produit('Clavier', 50);
console.log(produit.prixTTC);  // 60
produit.prixHT = 75;
\`\`\`

### Proprietes privees (vraies)

\`\`\`javascript
class CompteBancaire {
  #solde;
  #historique = [];

  constructor(titulaire, soldeInitial = 0) {
    this.titulaire = titulaire;
    this.#solde = soldeInitial;
  }

  get solde() { return this.#solde; }

  deposer(montant) {
    if (montant <= 0) throw new Error('Montant invalide');
    this.#solde += montant;
    this.#historique.push({ type: 'depot', montant, date: new Date() });
  }

  retirer(montant) {
    if (montant > this.#solde) throw new Error('Solde insuffisant');
    this.#solde -= montant;
    this.#historique.push({ type: 'retrait', montant, date: new Date() });
  }

  getHistorique() { return [...this.#historique]; }
}

const compte = new CompteBancaire('Morvin', 1000);
compte.deposer(500);
console.log(compte.solde);  // 1500
// compte.#solde  => SyntaxError : propriete privee
\`\`\`

> **Convention :** Utilisez \`#\` pour les proprietes privees, \`_\` pour les proprietes "protegees". Les getters/setters controlent l'acces et la validation.`
      },
      {
        title: 'Heritage et polymorphisme',
        content: `L'**heritage** permet a une classe d'heriter des proprietes et methodes d'une autre classe.

### extends et super

\`\`\`javascript
class Animal {
  constructor(nom, type) {
    this.nom = nom;
    this.type = type;
    this.energie = 100;
  }

  manger(nourriture) {
    this.energie += 10;
    return \`\${this.nom} mange \${nourriture}. Energie : \${this.energie}\`;
  }

  dormir() {
    this.energie += 20;
    return \`\${this.nom} dort. Energie : \${this.energie}\`;
  }
}

class Chien extends Animal {
  constructor(nom, race) {
    super(nom, 'Chien');  // Appel du constructeur parent
    this.race = race;
  }

  aboyer() {
    this.energie -= 5;
    return \`\${this.nom} aboie ! Energie : \${this.energie}\`;
  }
}

const rex = new Chien('Rex', 'Berger Allemand');
console.log(rex.manger('croquettes'));  // Methode heritee
console.log(rex.aboyer());             // Methode propre

console.log(rex instanceof Chien);   // true
console.log(rex instanceof Animal);  // true
\`\`\`

### Polymorphisme

\`\`\`javascript
class Forme {
  aire() { throw new Error('Methode aire() a implementer'); }
  perimetre() { throw new Error('Methode perimetre() a implementer'); }

  description() {
    return \`\${this.constructor.name} — Aire: \${this.aire().toFixed(2)}\`;
  }
}

class Cercle extends Forme {
  constructor(rayon) { super(); this.rayon = rayon; }
  aire() { return Math.PI * this.rayon ** 2; }
  perimetre() { return 2 * Math.PI * this.rayon; }
}

class Rectangle extends Forme {
  constructor(largeur, hauteur) { super(); this.largeur = largeur; this.hauteur = hauteur; }
  aire() { return this.largeur * this.hauteur; }
  perimetre() { return 2 * (this.largeur + this.hauteur); }
}

// Meme interface, comportement different
const formes = [new Cercle(5), new Rectangle(4, 6)];
formes.forEach(f => console.log(f.description()));
\`\`\`

### Composition vs Heritage

\`\`\`javascript
// Composition : construire un objet a partir de modules
const avecLogger = (base) => ({
  ...base,
  log(message) { console.log(\`[\${base.nom}] \${message}\`); }
});

const avecValidation = (base) => ({
  ...base,
  valider(data) {
    return Object.values(data).every(v => v !== null && v !== '');
  }
});

const service = avecValidation(avecLogger({
  nom: 'UserService',
  creer(data) {
    if (!this.valider(data)) { this.log('Donnees invalides'); return null; }
    this.log('Utilisateur cree');
    return { id: Date.now(), ...data };
  }
}));
\`\`\`

> **Principe :** "Favor composition over inheritance". L'heritage cree un couplage fort. La composition est plus flexible : vous assemblez des comportements au lieu de les heriter.`
      },
      {
        title: 'Prototypes et patterns avances',
        content: `Les classes JavaScript utilisent le systeme de **prototypes** en interne. Comprendre les prototypes et les design patterns est important pour le code professionnel.

### La chaine de prototypes

\`\`\`javascript
class Animal { manger() { return 'mange'; } }
class Chien extends Animal { aboyer() { return 'wouf'; } }
const rex = new Chien();

// rex -> Chien.prototype -> Animal.prototype -> Object.prototype -> null
console.log(rex.aboyer());  // Trouve sur Chien.prototype
console.log(rex.manger());  // Trouve sur Animal.prototype
\`\`\`

### Pattern Module (closures)

\`\`\`javascript
const CartModule = (() => {
  let articles = [];  // Variable privee

  return {
    ajouter(article) { articles.push(article); },
    supprimer(index) { articles.splice(index, 1); },
    getTotal() {
      return articles.reduce((sum, a) => sum + a.prix * a.quantite, 0);
    },
    getListe() { return [...articles]; },
    get count() { return articles.length; }
  };
})();

CartModule.ajouter({ nom: 'Clavier', prix: 80, quantite: 1 });
console.log(CartModule.getTotal());  // 80
\`\`\`

### Pattern Observer

\`\`\`javascript
class EventEmitter {
  #listeners = new Map();

  on(event, callback) {
    if (!this.#listeners.has(event)) this.#listeners.set(event, []);
    this.#listeners.get(event).push(callback);
    return this;
  }

  off(event, callback) {
    const callbacks = this.#listeners.get(event);
    if (callbacks) {
      this.#listeners.set(event, callbacks.filter(cb => cb !== callback));
    }
    return this;
  }

  emit(event, ...args) {
    const callbacks = this.#listeners.get(event) || [];
    callbacks.forEach(cb => cb(...args));
    return this;
  }
}

const store = new EventEmitter();
store.on('userLogin', (user) => console.log(user.nom + ' connecte'));
store.emit('userLogin', { nom: 'Morvin' });
\`\`\`

### Iterateurs et generateurs

\`\`\`javascript
class Range {
  constructor(debut, fin, pas = 1) {
    this.debut = debut; this.fin = fin; this.pas = pas;
  }

  [Symbol.iterator]() {
    let current = this.debut;
    const fin = this.fin;
    const pas = this.pas;
    return {
      next() {
        if (current <= fin) {
          const value = current;
          current += pas;
          return { value, done: false };
        }
        return { done: true };
      }
    };
  }
}

for (const n of new Range(1, 10, 2)) {
  console.log(n);  // 1, 3, 5, 7, 9
}

// Generateur (syntaxe simplifiee)
function* rangeGenerator(debut, fin, pas = 1) {
  for (let i = debut; i <= fin; i += pas) {
    yield i;
  }
}
\`\`\`

> **En resume :** Les classes sont du "sucre syntaxique" au-dessus des prototypes. En pratique, utilisez les classes pour la POO classique, les closures pour l'encapsulation, et la composition pour la flexibilite.`
      }
    ]
  },
  {
    id: 214,
    slug: 'javascript-modules-json',
    title: 'Modules et JSON',
    subtitle: 'Organiser son code avec les modules ES et manipuler les donnees JSON',
    icon: 'Package',
    color: '#f59e0b',
    duration: '45 min',
    level: 'Avance',
    videoId: 'DJewHNOFqD0',
    sections: [
      {
        title: 'Les modules JavaScript',
        content: `Les **modules ES** (ESM) permettent de decouper un programme en fichiers independants avec des imports et exports explicites.

### Activer les modules

\`\`\`html
<script type="module" src="main.js"></script>
<!-- Scope isole, mode strict, charge en defer -->
\`\`\`

### Export nomme

\`\`\`javascript
// utils.js
export const PI = 3.14159;
export function calculerAire(rayon) { return PI * rayon ** 2; }
export class Cercle {
  constructor(rayon) { this.rayon = rayon; }
  get aire() { return calculerAire(this.rayon); }
}
\`\`\`

### Import nomme

\`\`\`javascript
// main.js
import { calculerAire, PI } from './utils.js';
import { calculerAire as aire } from './utils.js';  // Renommage
import * as MathUtils from './utils.js';  // Namespace
\`\`\`

### Export par defaut

\`\`\`javascript
// Utilisateur.js
export default class Utilisateur {
  constructor(nom, email) { this.nom = nom; this.email = email; }
}

// main.js — Le nom a l'import est libre
import Utilisateur from './Utilisateur.js';
\`\`\`

### Re-exports (barrel files)

\`\`\`javascript
// components/index.js
export { default as Button } from './Button.js';
export { default as Card } from './Card.js';
export { Header, Footer } from './Layout.js';

// main.js — un seul import
import { Button, Card, Header } from './components/index.js';
\`\`\`

> **Bonne pratique :** Preferez les **named exports** aux default exports. Les named exports sont refactorisables et le tree-shaking fonctionne mieux.`
      },
      {
        title: 'JSON : format de donnees universel',
        content: `**JSON** (JavaScript Object Notation) est le format standard pour l'echange de donnees sur le Web.

### Syntaxe JSON

\`\`\`json
{
  "nom": "Morvin Quernel",
  "age": 25,
  "estActif": true,
  "adresse": null,
  "competences": ["JavaScript", "React", "PHP"],
  "experience": {
    "entreprise": "Quernel Intelligence",
    "annees": 2
  }
}
\`\`\`

### JSON.stringify() et JSON.parse()

\`\`\`javascript
const utilisateur = { nom: 'Morvin', age: 25, competences: ['JS', 'React'] };

// Objet vers JSON
const json = JSON.stringify(utilisateur);
const jsonPretty = JSON.stringify(utilisateur, null, 2);  // Indente

// Avec un replacer (filtrer les proprietes)
const jsonSafe = JSON.stringify(utilisateur, ['nom', 'age'], 2);

// JSON vers Objet
const obj = JSON.parse(json);
console.log(obj.nom);  // 'Morvin'

// Gestion d'erreur
function parseJsonSafe(str) {
  try {
    return JSON.parse(str);
  } catch (error) {
    console.error('JSON invalide :', error.message);
    return null;
  }
}
\`\`\`

### Regles du JSON vs JavaScript

| Regle | JSON | JavaScript |
|-------|------|------------|
| Cles | Guillemets doubles obligatoires | Optionnels |
| Strings | Guillemets doubles uniquement | Simple, double, backtick |
| Virgule finale | Interdit | Autorise |
| Commentaires | Interdit | Autorises |
| undefined, Function | Non supporte | Supporte |

### Methode toJSON personnalisee

\`\`\`javascript
class Utilisateur {
  constructor(nom, email, motDePasse) {
    this.nom = nom;
    this.email = email;
    this.motDePasse = motDePasse;
  }

  toJSON() {
    return { nom: this.nom, email: this.email };
    // motDePasse exclu de la serialisation
  }
}

const user = new Utilisateur('Morvin', 'morvin@example.com', 'secret');
console.log(JSON.stringify(user));
// '{"nom":"Morvin","email":"morvin@example.com"}'
\`\`\`

> **Securite :** Ne deserializez JAMAIS du JSON provenant d'une source non fiable sans validation. Validez toujours la structure et les types des donnees parsees.`
      },
      {
        title: 'Organisation du code en modules',
        content: `Un projet JavaScript reel necessite une **architecture de fichiers** claire.

### Structure de projet recommandee

\`\`\`
projet/
├── index.html
├── src/
│   ├── main.js              # Point d'entree
│   ├── config.js             # Configuration
│   ├── utils/
│   │   ├── dom.js            # Utilitaires DOM
│   │   ├── validation.js     # Validation
│   │   ├── storage.js        # localStorage helpers
│   │   └── index.js          # Barrel file
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Modal.js
│   │   └── index.js
│   ├── services/
│   │   ├── api.js            # Client HTTP
│   │   └── auth.js
│   └── models/
│       └── User.js
├── package.json
\`\`\`

### Exemple de code modulaire

\`\`\`javascript
// src/config.js
export const API_BASE_URL = 'https://api.example.com';
export const STORAGE_KEYS = {
  TOKEN: 'auth_token',
  THEME: 'user_theme'
};

// src/utils/storage.js
export function getItem(key, defaultValue = null) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch { return defaultValue; }
}

export function setItem(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// src/services/api.js
import { API_BASE_URL, STORAGE_KEYS } from '../config.js';
import { getItem } from '../utils/storage.js';

async function request(endpoint, options = {}) {
  const token = getItem(STORAGE_KEYS.TOKEN);
  const response = await fetch(API_BASE_URL + endpoint, {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': 'Bearer ' + token })
    },
    ...options
  });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response.json();
}

export const api = {
  get: (endpoint) => request(endpoint),
  post: (endpoint, data) => request(endpoint, {
    method: 'POST', body: JSON.stringify(data)
  }),
  delete: (endpoint) => request(endpoint, { method: 'DELETE' })
};
\`\`\`

### Import dynamique (lazy loading)

\`\`\`javascript
// Charger un module uniquement quand necessaire
document.querySelector('#open-modal').addEventListener('click', async () => {
  const { Modal } = await import('./components/Modal.js');
  const modal = new Modal({ title: 'Confirmation' });
  modal.open();
});
\`\`\`

### npm et les modules tiers

\`\`\`bash
npm init -y
npm install date-fns   # Manipulation de dates
npm install -D vite    # Bundler
\`\`\`

\`\`\`javascript
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
const date = format(new Date(), 'dd MMMM yyyy', { locale: fr });
// '02 avril 2026'
\`\`\`

> **Bundler :** En production, utilisez un bundler (Vite, Webpack) qui regroupe vos modules en fichiers optimises avec tree-shaking et minification.`
      }
    ]
  },
  {
    id: 215,
    slug: 'javascript-fetch-api',
    title: 'Fetch et les APIs',
    subtitle: 'Communiquer avec des serveurs via fetch, les Promises et async/await',
    icon: 'Wifi',
    color: '#f59e0b',
    duration: '60 min',
    level: 'Avance',
    videoId: 'o5qsUz2vnzg',
    sections: [
      {
        title: 'Les Promises',
        content: `Les **Promises** sont le mecanisme JavaScript pour gerer les operations **asynchrones** — operations qui prennent du temps (requetes HTTP, timers).

### Le probleme de l'asynchrone

JavaScript est **mono-thread**. Les operations longues sont non-bloquantes :

\`\`\`javascript
console.log('1. Debut');
setTimeout(() => console.log('2. Apres 2 secondes'), 2000);
console.log('3. Fin');
// Affiche : 1 -> 3 -> 2 (le code ne s'arrete pas a setTimeout)
\`\`\`

### Creer et consommer une Promise

\`\`\`javascript
const maPromise = new Promise((resolve, reject) => {
  const succes = true;
  if (succes) resolve('Operation reussie !');
  else reject(new Error('Operation echouee'));
});

maPromise
  .then(resultat => console.log(resultat))
  .catch(erreur => console.error(erreur))
  .finally(() => console.log('Termine'));
\`\`\`

### Promise.all et Promise.allSettled

\`\`\`javascript
const p1 = fetch('/api/users').then(r => r.json());
const p2 = fetch('/api/products').then(r => r.json());
const p3 = fetch('/api/orders').then(r => r.json());

// Promise.all — attend TOUTES (echoue si une echoue)
Promise.all([p1, p2, p3])
  .then(([users, products, orders]) => {
    console.log('Tous charges !');
  });

// Promise.allSettled — attend toutes, meme les echecs
Promise.allSettled([p1, p2, p3])
  .then(results => {
    results.forEach(r => {
      if (r.status === 'fulfilled') console.log('Succes:', r.value);
      else console.log('Erreur:', r.reason);
    });
  });
\`\`\`

> **A retenir :** Les Promises sont le fondement de l'asynchrone en JavaScript. \`fetch\`, \`import()\`, et la plupart des APIs modernes retournent des Promises.`
      },
      {
        title: 'async/await',
        content: `**async/await** est une syntaxe qui permet d'ecrire du code asynchrone de maniere **synchrone**. C'est du sucre syntaxique au-dessus des Promises.

### Syntaxe de base

\`\`\`javascript
async function chargerUtilisateurs() {
  const response = await fetch('/api/users');
  const data = await response.json();
  return data;
}

const users = await chargerUtilisateurs();
\`\`\`

### Gestion d'erreurs avec try/catch

\`\`\`javascript
async function chargerDonnees(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Erreur HTTP ' + response.status);
    }
    return await response.json();
  } catch (error) {
    if (error instanceof TypeError) {
      console.error('Erreur reseau');
    } else {
      console.error('Erreur :', error.message);
    }
    return null;
  }
}
\`\`\`

### Requetes en parallele

\`\`\`javascript
// MAUVAIS : sequentiel (lent)
const users = await fetch('/api/users').then(r => r.json());     // 500ms
const products = await fetch('/api/products').then(r => r.json()); // 500ms
// Total : ~1000ms

// BON : parallele (rapide)
const [users, products] = await Promise.all([
  fetch('/api/users').then(r => r.json()),
  fetch('/api/products').then(r => r.json()),
]);
// Total : ~500ms
\`\`\`

### Boucles et async/await

\`\`\`javascript
const urls = ['/api/user/1', '/api/user/2', '/api/user/3'];

// ATTENTION : forEach ne fonctionne PAS avec await

// BON : for...of sequentiel
for (const url of urls) {
  const data = await fetch(url).then(r => r.json());
  console.log(data);
}

// BON : Promise.all pour le parallele
const results = await Promise.all(
  urls.map(url => fetch(url).then(r => r.json()))
);
\`\`\`

> **Regle d'or :** Utilisez async/await pour la lisibilite. Mais n'oubliez pas que \`await\` met en pause l'execution — lancez les requetes independantes en parallele avec \`Promise.all()\`.`
      },
      {
        title: 'L\'API Fetch',
        content: `**Fetch** est l'API native pour effectuer des requetes HTTP. Elle remplace l'ancien XMLHttpRequest.

### Requete GET

\`\`\`javascript
const response = await fetch('https://jsonplaceholder.typicode.com/users');
console.log(response.status);  // 200
console.log(response.ok);      // true
const users = await response.json();
\`\`\`

### Requete POST

\`\`\`javascript
const response = await fetch('/api/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer eyJhbGciOi...'
  },
  body: JSON.stringify({ nom: 'Morvin', email: 'test@example.com' })
});

if (!response.ok) {
  const error = await response.json();
  throw new Error(error.message || 'Erreur ' + response.status);
}
const createdUser = await response.json();
\`\`\`

### Client HTTP reutilisable

\`\`\`javascript
class ApiClient {
  #baseURL;
  #headers;

  constructor(baseURL) {
    this.#baseURL = baseURL;
    this.#headers = { 'Content-Type': 'application/json' };
  }

  setToken(token) {
    this.#headers['Authorization'] = 'Bearer ' + token;
  }

  async #request(endpoint, options = {}) {
    const url = this.#baseURL + endpoint;
    const response = await fetch(url, {
      headers: { ...this.#headers, ...options.headers },
      ...options
    });

    if (response.status === 401) {
      window.location.href = '/login';
      return;
    }
    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.message || 'HTTP ' + response.status);
    }
    if (response.status === 204) return null;
    return response.json();
  }

  get(endpoint) { return this.#request(endpoint); }
  post(endpoint, data) {
    return this.#request(endpoint, {
      method: 'POST', body: JSON.stringify(data)
    });
  }
  put(endpoint, data) {
    return this.#request(endpoint, {
      method: 'PUT', body: JSON.stringify(data)
    });
  }
  delete(endpoint) {
    return this.#request(endpoint, { method: 'DELETE' });
  }
}

export const api = new ApiClient('/api');
\`\`\`

> **Piege de fetch :** Contrairement a axios, \`fetch\` ne rejette PAS la Promise sur une erreur HTTP (404, 500). Il faut verifier \`response.ok\` manuellement.`
      },
      {
        title: 'APIs REST et bonnes pratiques',
        content: `Une **API REST** est une interface client-serveur utilisant les methodes HTTP standard.

### Les principes REST

| Methode | Action | URL | Description |
|---------|--------|-----|------------|
| **GET** | Read | \`/api/users\` | Lister les utilisateurs |
| **GET** | Read | \`/api/users/42\` | Obtenir l'utilisateur 42 |
| **POST** | Create | \`/api/users\` | Creer un utilisateur |
| **PUT** | Update | \`/api/users/42\` | Remplacer l'utilisateur 42 |
| **PATCH** | Partial | \`/api/users/42\` | Modifier un champ |
| **DELETE** | Delete | \`/api/users/42\` | Supprimer l'utilisateur 42 |

### Application CRUD complete

\`\`\`javascript
import { api } from './services/api.js';

const taskList = document.querySelector('#task-list');
const taskForm = document.querySelector('#task-form');

// LIRE
async function loadTasks() {
  try {
    const tasks = await api.get('/tasks');
    renderTasks(tasks);
  } catch (error) {
    showError('Impossible de charger les taches');
  }
}

// CREER
taskForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData(taskForm);
  const task = Object.fromEntries(formData);

  try {
    const newTask = await api.post('/tasks', task);
    appendTask(newTask);
    taskForm.reset();
  } catch (error) {
    showError(error.message);
  }
});

// MODIFIER
async function toggleTask(id, completed) {
  await api.patch('/tasks/' + id, { completed });
}

// SUPPRIMER
async function deleteTask(id) {
  if (!confirm('Supprimer cette tache ?')) return;
  await api.delete('/tasks/' + id);
  document.querySelector('[data-id="' + id + '"]').remove();
}

loadTasks();
\`\`\`

### AbortController : annuler une requete

\`\`\`javascript
let currentController = null;

async function search(query) {
  // Annuler la requete precedente
  if (currentController) currentController.abort();
  currentController = new AbortController();

  try {
    const response = await fetch('/api/search?q=' + query, {
      signal: currentController.signal
    });
    const results = await response.json();
    renderResults(results);
  } catch (error) {
    if (error.name !== 'AbortError') {
      showError(error.message);
    }
  }
}

// Utilisation avec debounce
const searchInput = document.querySelector('#search');
searchInput.addEventListener('input', debounce((e) => {
  if (e.target.value.length >= 3) search(e.target.value);
}, 300));
\`\`\`

### Gestion d'erreurs centralisee

\`\`\`javascript
function handleApiError(error, status) {
  switch (status) {
    case 400: showError('Donnees invalides'); break;
    case 401:
      showError('Session expiree');
      window.location.href = '/login';
      break;
    case 403: showError('Acces refuse'); break;
    case 404: showError('Ressource introuvable'); break;
    case 429: showError('Trop de requetes, patientez'); break;
    default: showError('Erreur serveur, reessayez plus tard');
  }
}
\`\`\`

> **Conseil final :** Creez toujours un client API centralise. Cela permet de gerer le token JWT, les erreurs et le base URL en un seul endroit. Ne faites jamais de \`fetch\` brut dans vos composants.`
      }
    ]
  }
]
