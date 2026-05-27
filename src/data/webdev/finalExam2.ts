export interface ExamQuestion {
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

export const finalExamQuestions: ExamQuestion[] = [
  {
    id: 'ex2_1',
    question: 'Quelle est la différence entre let et var en JavaScript ?',
    options: ['Aucune différence', 'let a une portée de bloc, var a une portée de fonction', 'var a une portée de bloc, let a une portée de fonction', 'let est obsolète'],
    correct: 1,
    explanation: 'let a une portée de bloc (limitée aux accolades), tandis que var a une portée de fonction et est hoistée. let est préféré dans le JS moderne.'
  },
  {
    id: 'ex2_2',
    question: 'Que retourne typeof null en JavaScript ?',
    options: ['"null"', '"undefined"', '"object"', '"boolean"'],
    correct: 2,
    explanation: 'typeof null retourne "object", ce qui est un bug historique de JavaScript. null est en réalité un type primitif.'
  },
  {
    id: 'ex2_3',
    question: 'Quelle méthode JavaScript sélectionne un élément par son id ?',
    options: ['document.getElement("id")', 'document.getElementById("id")', 'document.select("#id")', 'document.find("id")'],
    correct: 1,
    explanation: 'document.getElementById() sélectionne un unique élément du DOM par son attribut id. C\'est l\'une des méthodes de sélection les plus anciennes et performantes.'
  },
  {
    id: 'ex2_4',
    question: 'Quelle est la sortie de console.log(0 == "0") ?',
    options: ['true', 'false', 'undefined', 'TypeError'],
    correct: 0,
    explanation: 'L\'opérateur == effectue une conversion de type (coercion). Le nombre 0 est converti en chaîne "0" (ou inversement), donc le résultat est true.'
  },
  {
    id: 'ex2_5',
    question: 'Comment déclarer une constante en JavaScript ?',
    options: ['var CONST = 5', 'let const = 5', 'const MAX = 5', 'constant MAX = 5'],
    correct: 2,
    explanation: 'Le mot-clé const déclare une variable dont la référence ne peut pas être réassignée. Elle doit être initialisée lors de la déclaration.'
  },
  {
    id: 'ex2_6',
    question: 'Quelle méthode de tableau ajoute un élément à la fin ?',
    options: ['append()', 'push()', 'add()', 'insert()'],
    correct: 1,
    explanation: 'La méthode push() ajoute un ou plusieurs éléments à la fin d\'un tableau et retourne la nouvelle longueur.'
  },
  {
    id: 'ex2_7',
    question: 'Que fait la méthode addEventListener() ?',
    options: ['Supprime un événement', 'Attache une fonction à un événement sur un élément', 'Déclenche un événement', 'Crée un nouvel événement'],
    correct: 1,
    explanation: 'addEventListener() attache une fonction (callback) qui sera exécutée quand un événement spécifique se produit sur l\'élément ciblé.'
  },
  {
    id: 'ex2_8',
    question: 'Quelle est la syntaxe d\'une arrow function sans paramètre ?',
    options: ['() => {}', '=> {}', 'function => {}', 'arrow() {}'],
    correct: 0,
    explanation: 'Les arrow functions utilisent la syntaxe () => {}. Les parenthèses vides indiquent l\'absence de paramètres.'
  },
  {
    id: 'ex2_9',
    question: 'Que retourne la méthode map() sur un tableau ?',
    options: ['Le tableau original modifié', 'Un nouveau tableau avec les résultats de la fonction', 'Un booléen', 'Le premier élément correspondant'],
    correct: 1,
    explanation: 'map() crée et retourne un nouveau tableau contenant les résultats de la fonction appliquée à chaque élément. Le tableau original n\'est pas modifié.'
  },
  {
    id: 'ex2_10',
    question: 'Comment accéder au contenu texte d\'un élément DOM ?',
    options: ['element.text', 'element.textContent', 'element.value', 'element.getText()'],
    correct: 1,
    explanation: 'textContent retourne ou définit le contenu texte d\'un élément et de tous ses descendants. innerHTML retourne le HTML, value est pour les inputs.'
  },
  {
    id: 'ex2_11',
    question: 'Que signifie DOM ?',
    options: ['Document Object Model', 'Data Object Management', 'Dynamic Output Method', 'Document Oriented Markup'],
    correct: 0,
    explanation: 'Le DOM (Document Object Model) est la représentation arborescente d\'un document HTML que JavaScript peut manipuler.'
  },
  {
    id: 'ex2_12',
    question: 'Quelle méthode convertit une chaîne JSON en objet JavaScript ?',
    options: ['JSON.parse()', 'JSON.stringify()', 'JSON.convert()', 'JSON.toObject()'],
    correct: 0,
    explanation: 'JSON.parse() analyse une chaîne JSON et retourne l\'objet JavaScript correspondant. JSON.stringify() fait l\'opération inverse.'
  },
  {
    id: 'ex2_13',
    question: 'Quel est le résultat de [1, 2, 3].filter(n => n > 1) ?',
    options: ['[1]', '[2, 3]', '[1, 2, 3]', '[true, true]'],
    correct: 1,
    explanation: 'filter() crée un nouveau tableau contenant uniquement les éléments pour lesquels la fonction retourne true. Ici, 2 et 3 sont supérieurs à 1.'
  },
  {
    id: 'ex2_14',
    question: 'Comment créer une classe en JavaScript ES6 ?',
    options: ['function Classe() {}', 'class Classe {}', 'new Class("Classe")', 'var Classe = class {}'],
    correct: 1,
    explanation: 'La syntaxe class introduite en ES6 permet de définir des classes avec un constructeur, des méthodes et l\'héritage via extends.'
  },
  {
    id: 'ex2_15',
    question: 'Que fait le mot-clé this dans une méthode d\'objet ?',
    options: ['Référence la fenêtre globale', 'Référence l\'objet qui possède la méthode', 'Référence la classe parente', 'N\'a pas de signification'],
    correct: 1,
    explanation: 'Dans une méthode d\'objet, this fait référence à l\'objet sur lequel la méthode est appelée. Son comportement varie selon le contexte d\'appel.'
  },
  {
    id: 'ex2_16',
    question: 'Quelle méthode supprime le dernier élément d\'un tableau ?',
    options: ['delete()', 'pop()', 'remove()', 'splice(-1)'],
    correct: 1,
    explanation: 'pop() supprime le dernier élément d\'un tableau et le retourne. shift() fait la même chose pour le premier élément.'
  },
  {
    id: 'ex2_17',
    question: 'Comment gérer une promesse avec async/await ?',
    options: ['await ne fonctionne que dans une boucle', 'await s\'utilise uniquement dans une fonction async', 'async remplace les callbacks', 'await bloque tout le programme'],
    correct: 1,
    explanation: 'Le mot-clé await ne peut être utilisé que dans une fonction déclarée async. Il suspend l\'exécution de la fonction jusqu\'à la résolution de la promesse.'
  },
  {
    id: 'ex2_18',
    question: 'Que fait fetch() en JavaScript ?',
    options: ['Télécharge un fichier sur le serveur', 'Effectue une requête HTTP et retourne une promesse', 'Lit un fichier local', 'Envoie un email'],
    correct: 1,
    explanation: 'fetch() est l\'API moderne pour effectuer des requêtes HTTP (GET, POST, etc.). Elle retourne une promesse qui se résout en un objet Response.'
  },
  {
    id: 'ex2_19',
    question: 'Quelle est la différence entre == et === ?',
    options: ['Aucune différence', '=== compare aussi le type', '== est plus strict', '=== ne fonctionne qu\'avec les nombres'],
    correct: 1,
    explanation: '=== (strict equality) compare la valeur ET le type sans conversion. == (loose equality) effectue une conversion de type avant la comparaison.'
  },
  {
    id: 'ex2_20',
    question: 'Que retourne document.querySelectorAll(".item") ?',
    options: ['Un tableau', 'Un NodeList', 'Un seul élément', 'Un HTMLCollection'],
    correct: 1,
    explanation: 'querySelectorAll() retourne un NodeList statique contenant tous les éléments correspondant au sélecteur CSS. Ce n\'est pas un tableau mais il est itérable.'
  },
  {
    id: 'ex2_21',
    question: 'Comment exporter une fonction depuis un module ES6 ?',
    options: ['module.exports = fn', 'export function fn() {}', 'exports.fn = fn', 'return fn'],
    correct: 1,
    explanation: 'En ES6, export function fn() {} est un export nommé. On peut aussi utiliser export default pour l\'export par défaut du module.'
  },
  {
    id: 'ex2_22',
    question: 'Comment importer un export par défaut d\'un module ?',
    options: ['import { default } from "./module"', 'import module from "./module"', 'require("./module")', 'import * from "./module"'],
    correct: 1,
    explanation: 'Un export par défaut s\'importe sans accolades : import nomChoisi from "./module". Le nom peut être différent de celui utilisé lors de l\'export.'
  },
  {
    id: 'ex2_23',
    question: 'Quelle méthode de tableau réduit tous les éléments en une seule valeur ?',
    options: ['compress()', 'reduce()', 'combine()', 'fold()'],
    correct: 1,
    explanation: 'reduce() exécute une fonction accumulatrice sur chaque élément du tableau, de gauche à droite, pour le réduire à une seule valeur.'
  },
  {
    id: 'ex2_24',
    question: 'Que fait event.preventDefault() ?',
    options: ['Supprime l\'événement', 'Empêche le comportement par défaut du navigateur', 'Arrête la propagation de l\'événement', 'Annule l\'événement précédent'],
    correct: 1,
    explanation: 'preventDefault() empêche le comportement par défaut associé à l\'événement (soumission de formulaire, navigation d\'un lien, etc.).'
  },
  {
    id: 'ex2_25',
    question: 'Comment cloner un objet en JavaScript (copie superficielle) ?',
    options: ['let copie = objet', 'let copie = {...objet}', 'let copie = objet.copy()', 'let copie = new Object(objet)'],
    correct: 1,
    explanation: 'L\'opérateur spread {...objet} crée une copie superficielle de l\'objet. Object.assign({}, objet) fait la même chose.'
  },
  {
    id: 'ex2_26',
    question: 'Quel est le résultat de typeof undefined ?',
    options: ['"null"', '"undefined"', '"void"', '"empty"'],
    correct: 1,
    explanation: 'typeof undefined retourne la chaîne "undefined". undefined est le type et la valeur des variables déclarées mais non initialisées.'
  },
  {
    id: 'ex2_27',
    question: 'Comment créer un élément DOM dynamiquement ?',
    options: ['DOM.insert("<div>")', 'document.createElement("div")', 'new Element("div")', 'document.addElement("div")'],
    correct: 1,
    explanation: 'document.createElement() crée un nouvel élément HTML. Il faut ensuite l\'ajouter au DOM avec appendChild() ou append().'
  },
  {
    id: 'ex2_28',
    question: 'Que fait la déstructuration d\'objet en JavaScript ?',
    options: ['Supprime les propriétés d\'un objet', 'Extrait des propriétés dans des variables séparées', 'Convertit un objet en tableau', 'Fusionne deux objets'],
    correct: 1,
    explanation: 'La déstructuration {nom, age} = personne extrait les propriétés d\'un objet directement dans des variables du même nom.'
  },
  {
    id: 'ex2_29',
    question: 'Quelle méthode permet de transformer un NodeList en tableau ?',
    options: ['NodeList.toArray()', 'Array.from(nodeList)', 'nodeList.asArray()', 'new Array(nodeList)'],
    correct: 1,
    explanation: 'Array.from() crée un nouveau tableau à partir d\'un itérable (NodeList, Set, etc.). L\'opérateur spread [...nodeList] fonctionne aussi.'
  },
  {
    id: 'ex2_30',
    question: 'Que fait la méthode forEach() sur un tableau ?',
    options: ['Retourne un nouveau tableau', 'Exécute une fonction sur chaque élément sans retourner de valeur', 'Filtre les éléments', 'Trie le tableau'],
    correct: 1,
    explanation: 'forEach() exécute une fonction callback pour chaque élément du tableau. Contrairement à map(), elle ne retourne rien (undefined).'
  },
  {
    id: 'ex2_31',
    question: 'Quel mot-clé est utilisé pour l\'héritage de classe en ES6 ?',
    options: ['inherits', 'extends', 'implements', 'prototype'],
    correct: 1,
    explanation: 'Le mot-clé extends permet à une classe d\'hériter d\'une autre. La classe enfant peut accéder aux méthodes du parent via super.'
  },
  {
    id: 'ex2_32',
    question: 'Que retourne fetch().then(response => response.json()) ?',
    options: ['Un objet JavaScript directement', 'Une promesse qui se résout en objet JavaScript', 'Une chaîne JSON', 'Un tableau'],
    correct: 1,
    explanation: 'response.json() retourne une promesse qui se résout avec le corps de la réponse parsé en JSON (objet ou tableau JavaScript).'
  },
  {
    id: 'ex2_33',
    question: 'Comment gérer les erreurs avec fetch() ?',
    options: ['fetch() lance automatiquement une erreur pour les status 404', 'Il faut vérifier response.ok manuellement', 'try/catch n\'est pas nécessaire', 'fetch() n\'a pas de gestion d\'erreurs'],
    correct: 1,
    explanation: 'fetch() ne rejette la promesse que pour les erreurs réseau. Pour les erreurs HTTP (404, 500), il faut vérifier response.ok ou response.status.'
  },
  {
    id: 'ex2_34',
    question: 'Que fait l\'opérateur spread (...) sur un tableau ?',
    options: ['Supprime les doublons', 'Étale les éléments du tableau', 'Inverse le tableau', 'Aplatit un tableau imbriqué'],
    correct: 1,
    explanation: 'L\'opérateur spread (...) étale les éléments d\'un tableau. Utile pour fusionner des tableaux, copier, ou passer des arguments.'
  },
  {
    id: 'ex2_35',
    question: 'Quelle est la portée d\'une variable déclarée avec const ?',
    options: ['Globale', 'Fonction', 'Bloc', 'Module'],
    correct: 2,
    explanation: 'const, comme let, a une portée de bloc (entre accolades). Elle ne peut pas être réassignée mais ses propriétés (si objet) peuvent être modifiées.'
  },
  {
    id: 'ex2_36',
    question: 'Que fait classList.toggle("active") ?',
    options: ['Ajoute toujours la classe', 'Ajoute la classe si absente, la retire si présente', 'Supprime toujours la classe', 'Remplace une classe par une autre'],
    correct: 1,
    explanation: 'toggle() bascule une classe CSS : elle l\'ajoute si l\'élément ne l\'a pas, et la retire si elle est déjà présente.'
  },
  {
    id: 'ex2_37',
    question: 'Quel concept OOP JavaScript permet de cacher des données internes ?',
    options: ['Héritage', 'Polymorphisme', 'Encapsulation', 'Abstraction'],
    correct: 2,
    explanation: 'L\'encapsulation consiste à cacher les données internes d\'un objet et à n\'exposer que les méthodes nécessaires. En JS moderne, on utilise les champs privés (#).'
  },
  {
    id: 'ex2_38',
    question: 'Que fait le mot-clé super dans un constructeur ?',
    options: ['Crée un nouvel objet', 'Appelle le constructeur de la classe parente', 'Déclare une méthode statique', 'Retourne l\'instance courante'],
    correct: 1,
    explanation: 'super() dans un constructeur de classe enfant appelle le constructeur de la classe parente. C\'est obligatoire avant d\'utiliser this.'
  },
  {
    id: 'ex2_39',
    question: 'Quelle méthode HTTP est utilisée par fetch() par défaut ?',
    options: ['POST', 'GET', 'PUT', 'PATCH'],
    correct: 1,
    explanation: 'Par défaut, fetch() effectue une requête GET. Pour utiliser POST, PUT ou DELETE, il faut le spécifier dans l\'objet options : fetch(url, {method: "POST"}).'
  },
  {
    id: 'ex2_40',
    question: 'Que sont les template literals en JavaScript ?',
    options: ['Des chaînes entre guillemets simples', 'Des chaînes entre backticks avec interpolation ${...}', 'Des modèles HTML', 'Des templates de design patterns'],
    correct: 1,
    explanation: 'Les template literals utilisent les backticks (`) et permettent l\'interpolation de variables avec ${variable} et les chaînes multi-lignes.'
  },
  {
    id: 'ex2_41',
    question: 'Comment stocker des données dans le navigateur de façon persistante ?',
    options: ['sessionStorage', 'localStorage', 'cookies uniquement', 'cache'],
    correct: 1,
    explanation: 'localStorage stocke des données sans date d\'expiration dans le navigateur. sessionStorage expire à la fermeture de l\'onglet.'
  },
  {
    id: 'ex2_42',
    question: 'Que fait la méthode find() sur un tableau ?',
    options: ['Retourne l\'index du premier élément trouvé', 'Retourne le premier élément qui satisfait la condition', 'Retourne tous les éléments correspondants', 'Retourne un booléen'],
    correct: 1,
    explanation: 'find() retourne le premier élément du tableau qui satisfait la fonction de test. Si aucun élément ne correspond, elle retourne undefined.'
  },
  {
    id: 'ex2_43',
    question: 'Comment définir un getter dans une classe JavaScript ?',
    options: ['function get nom() {}', 'get nom() {}', 'getter nom() {}', 'this.get("nom")'],
    correct: 1,
    explanation: 'Le mot-clé get devant une méthode de classe crée un getter, permettant d\'accéder à une propriété calculée comme un attribut normal.'
  },
  {
    id: 'ex2_44',
    question: 'Que retourne Promise.all() ?',
    options: ['La première promesse résolue', 'Un tableau des résultats de toutes les promesses', 'La promesse la plus rapide', 'Un booléen'],
    correct: 1,
    explanation: 'Promise.all() attend que toutes les promesses soient résolues et retourne un tableau de tous les résultats. Si une échoue, tout échoue.'
  },
  {
    id: 'ex2_45',
    question: 'Quelle est la bonne façon d\'envoyer du JSON avec fetch() ?',
    options: ['fetch(url, {body: data})', 'fetch(url, {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(data)})', 'fetch(url, {json: data})', 'fetch(url, {data: JSON.stringify(data)})'],
    correct: 1,
    explanation: 'Pour envoyer du JSON, il faut spécifier le Content-Type dans les headers et sérialiser les données avec JSON.stringify() dans le body.'
  },
  {
    id: 'ex2_46',
    question: 'Que fait event.stopPropagation() ?',
    options: ['Empêche le comportement par défaut', 'Arrête la propagation de l\'événement aux éléments parents', 'Supprime l\'écouteur d\'événement', 'Annule l\'événement'],
    correct: 1,
    explanation: 'stopPropagation() empêche l\'événement de remonter (bubbling) ou descendre (capturing) dans l\'arbre DOM vers les éléments parents ou enfants.'
  },
  {
    id: 'ex2_47',
    question: 'Quel est le résultat de "5" + 3 en JavaScript ?',
    options: ['8', '"53"', 'NaN', 'TypeError'],
    correct: 1,
    explanation: 'L\'opérateur + avec une chaîne effectue une concaténation. Le nombre 3 est converti en chaîne, donnant "53". Pour l\'addition, utiliser Number("5") + 3.'
  },
  {
    id: 'ex2_48',
    question: 'Comment définir une méthode statique dans une classe ?',
    options: ['function static nom() {}', 'static nom() {}', 'this.static.nom = function() {}', 'Class.nom = function() {}'],
    correct: 1,
    explanation: 'Le mot-clé static avant une méthode la rend statique : elle est appelée sur la classe elle-même, pas sur les instances.'
  },
  {
    id: 'ex2_49',
    question: 'Que fait l\'opérateur ?. (optional chaining) ?',
    options: ['Vérifie si une valeur est nulle', 'Accède à une propriété imbriquée sans erreur si un maillon est null/undefined', 'Crée une propriété si elle n\'existe pas', 'Assigne une valeur par défaut'],
    correct: 1,
    explanation: 'L\'optional chaining (?.) permet d\'accéder à des propriétés profondes sans risquer une erreur si une propriété intermédiaire est null ou undefined.'
  },
  {
    id: 'ex2_50',
    question: 'Quelle est la différence entre import et require ?',
    options: ['Aucune différence', 'import est ES6 (statique), require est CommonJS (dynamique)', 'require est plus récent', 'import ne fonctionne que dans Node.js'],
    correct: 1,
    explanation: 'import est la syntaxe ES6 modules (statique, analysée au chargement). require est CommonJS (dynamique, utilisé historiquement dans Node.js).'
  }
]
