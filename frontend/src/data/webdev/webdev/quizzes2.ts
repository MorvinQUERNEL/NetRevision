export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

export const quizzes: Record<number, QuizQuestion[]> = {
  // Chapitre 208 : JS basics, variables, types, opérateurs
  208: [
    {
      id: 'q208_1',
      question: 'Quelle est la différence entre let et const en JavaScript ?',
      options: ['let est global, const est local', 'let peut être réassigné, const ne peut pas être réassigné', 'const est plus rapide que let', 'Aucune différence'],
      correct: 1,
      explanation: 'let déclare une variable réassignable dans un scope de bloc. const déclare une variable dont la référence ne peut pas être réassignée. Attention : un objet déclaré avec const peut voir ses propriétés modifiées.'
    },
    {
      id: 'q208_2',
      question: 'Quel est le résultat de typeof null en JavaScript ?',
      options: ['"null"', '"undefined"', '"object"', '"boolean"'],
      correct: 2,
      explanation: 'typeof null retourne "object" à cause d\'un bug historique de JavaScript datant des origines du langage. C\'est un comportement connu et non corrigé pour des raisons de compatibilité.'
    },
    {
      id: 'q208_3',
      question: 'Que retourne l\'expression 0 == "" en JavaScript ?',
      options: ['true', 'false', 'undefined', 'TypeError'],
      correct: 0,
      explanation: 'L\'opérateur == effectue une coercition de type : "" est converti en 0, donc 0 == 0 retourne true. C\'est pourquoi on préfère === (comparaison stricte sans coercition).'
    },
    {
      id: 'q208_4',
      question: 'Pourquoi var est-il déconseillé au profit de let et const ?',
      options: ['var est plus lent', 'var a un scope de fonction (pas de bloc) et est hissé avec la valeur undefined, causant des bugs subtils', 'var ne fonctionne plus en ES6+', 'var ne supporte pas les chaînes de caractères'],
      correct: 1,
      explanation: 'var a un scope de fonction et est hoisted (hissé) avec la valeur undefined. let et const ont un scope de bloc et lèvent une erreur si on les utilise avant leur déclaration (temporal dead zone).'
    },
    {
      id: 'q208_5',
      question: 'Quel est le résultat de "5" + 3 en JavaScript ?',
      options: ['8', '"53"', 'NaN', 'TypeError'],
      correct: 1,
      explanation: 'L\'opérateur + avec une chaîne effectue une concaténation : "5" + 3 donne "53". Pour additionner, il faut convertir : Number("5") + 3 ou parseInt("5") + 3.'
    },
    {
      id: 'q208_6',
      question: 'Quelle est la différence entre undefined et null ?',
      options: ['Aucune, ils sont identiques', 'undefined signifie qu\'une variable n\'a pas été initialisée, null est une absence de valeur intentionnelle', 'null est pour les nombres, undefined pour les chaînes', 'undefined est une erreur, null est normal'],
      correct: 1,
      explanation: 'undefined est la valeur par défaut d\'une variable déclarée mais non initialisée. null est une valeur assignée explicitement pour représenter l\'absence intentionnelle de valeur.'
    },
    {
      id: 'q208_7',
      question: 'Quel opérateur vérifie l\'égalité sans coercition de type ?',
      options: ['==', '===', '!=', '>='],
      correct: 1,
      explanation: '=== est l\'opérateur d\'égalité stricte : il compare la valeur ET le type sans conversion. 1 === "1" retourne false. == fait une coercition de type : 1 == "1" retourne true.'
    },
    {
      id: 'q208_8',
      question: 'Que fait l\'opérateur ?? (nullish coalescing) ?',
      options: ['Compare deux valeurs', 'Retourne l\'opérande de droite si celui de gauche est null ou undefined', 'Retourne toujours la plus grande valeur', 'Convertit en booléen'],
      correct: 1,
      explanation: '?? retourne la valeur de droite uniquement si la gauche est null ou undefined. Contrairement à ||, il ne réagit pas aux valeurs falsy comme 0, "" ou false. Ex: 0 ?? 42 retourne 0, mais 0 || 42 retourne 42.'
    },
    {
      id: 'q208_9',
      question: 'Quel type de données JavaScript n\'existe PAS ?',
      options: ['symbol', 'bigint', 'float', 'undefined'],
      correct: 2,
      explanation: 'JavaScript n\'a pas de type "float" distinct. Tous les nombres sont de type "number" (flottants double précision IEEE 754). Les types primitifs sont : string, number, bigint, boolean, undefined, null et symbol.'
    },
    {
      id: 'q208_10',
      question: 'Un développeur écrit : let x; console.log(x). Que s\'affiche-t-il ?',
      options: ['null', 'undefined', '0', 'ReferenceError'],
      correct: 1,
      explanation: 'Une variable déclarée avec let sans initialisation a la valeur undefined par défaut. Ce n\'est pas une erreur, mais une indication que la variable existe sans avoir reçu de valeur.'
    }
  ],

  // Chapitre 209 : Conditions, boucles, fonctions, scope
  209: [
    {
      id: 'q209_1',
      question: 'Quelle est la différence entre une fonction déclarée (function declaration) et une expression de fonction (function expression) ?',
      options: ['Aucune différence', 'La déclaration est hoistée (utilisable avant sa définition), l\'expression ne l\'est pas', 'L\'expression est plus rapide', 'La déclaration ne peut pas prendre de paramètres'],
      correct: 1,
      explanation: 'function maFonction() {} est hoistée : on peut l\'appeler avant sa ligne de déclaration. const maFonction = function() {} ou const maFonction = () => {} ne sont pas hoistées et lèvent une erreur si appelées trop tôt.'
    },
    {
      id: 'q209_2',
      question: 'Que fait une boucle for...of en JavaScript ?',
      options: ['Elle itère sur les clés d\'un objet', 'Elle itère sur les valeurs d\'un itérable (tableau, string, Map...)', 'Elle itère un nombre fixe de fois', 'Elle itère en parallèle'],
      correct: 1,
      explanation: 'for...of itère sur les valeurs d\'un objet itérable. for...in itère sur les clés/propriétés énumérables. Pour un tableau [10, 20, 30], for...of donne 10, 20, 30 ; for...in donne "0", "1", "2" (les indices).'
    },
    {
      id: 'q209_3',
      question: 'Qu\'est-ce qu\'une closure (fermeture) en JavaScript ?',
      options: ['Une fonction qui se ferme automatiquement', 'Une fonction qui conserve l\'accès aux variables de son scope englobant même après que celui-ci a terminé son exécution', 'Un bloc try/catch', 'Un objet scellé'],
      correct: 1,
      explanation: 'Une closure est créée quand une fonction interne "capture" des variables de sa fonction parente. Même après le retour de la fonction parente, la fonction interne conserve l\'accès à ces variables via la closure.'
    },
    {
      id: 'q209_4',
      question: 'Quelle est la différence entre une arrow function et une function classique concernant this ?',
      options: ['Aucune différence', 'L\'arrow function n\'a pas son propre this, elle hérite du this du scope englobant', 'L\'arrow function a toujours this = window', 'L\'arrow function n\'a pas accès à this'],
      correct: 1,
      explanation: 'Les arrow functions n\'ont pas leur propre this : elles utilisent le this du contexte lexical dans lequel elles sont définies. Les fonctions classiques ont un this qui dépend de comment elles sont appelées.'
    },
    {
      id: 'q209_5',
      question: 'Que fait l\'instruction break dans une boucle ?',
      options: ['Passe à l\'itération suivante', 'Sort immédiatement de la boucle', 'Redémarre la boucle', 'Provoque une erreur'],
      correct: 1,
      explanation: 'break interrompt immédiatement la boucle en cours et passe à l\'instruction suivante après la boucle. continue, en revanche, saute le reste de l\'itération courante et passe à la suivante.'
    },
    {
      id: 'q209_6',
      question: 'Quel est le scope d\'une variable déclarée avec let à l\'intérieur d\'un bloc if ?',
      options: ['Global', 'Fonction', 'Bloc (entre les accolades du if)', 'Module'],
      correct: 2,
      explanation: 'let et const ont un scope de bloc : la variable n\'existe qu\'entre les accolades {} où elle est déclarée. En dehors du bloc if, elle n\'est pas accessible.'
    },
    {
      id: 'q209_7',
      question: 'Comment écrire une fonction qui retourne le double d\'un nombre avec une arrow function sur une seule ligne ?',
      options: ['const double = (n) => { return n * 2 }', 'const double = (n) => n * 2', 'Les deux syntaxes sont valides', 'function double = n => n * 2'],
      correct: 2,
      explanation: 'Les deux premières syntaxes sont valides. L\'arrow function avec retour implicite (sans accolades) est un raccourci : (n) => n * 2 équivaut à (n) => { return n * 2 }.'
    },
    {
      id: 'q209_8',
      question: 'Que retourne cette fonction si appelée sans argument : function greet(name = "invité") { return name } ?',
      options: ['undefined', '"invité"', 'null', 'TypeError'],
      correct: 1,
      explanation: 'Les paramètres par défaut (ES6) permettent de définir une valeur utilisée quand l\'argument n\'est pas fourni ou est undefined. Ici, greet() retourne "invité".'
    },
    {
      id: 'q209_9',
      question: 'Dans une boucle for (let i = 0; i < 5; i++), combien de fois le corps de la boucle s\'exécute-t-il ?',
      options: ['4 fois', '5 fois', '6 fois', 'Boucle infinie'],
      correct: 1,
      explanation: 'i commence à 0 et la condition est i < 5. La boucle s\'exécute pour i = 0, 1, 2, 3, 4, soit 5 fois. Quand i atteint 5, la condition est fausse et la boucle s\'arrête.'
    },
    {
      id: 'q209_10',
      question: 'Quel est le problème avec ce code : for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 100) } ?',
      options: ['Il affiche 0, 1, 2', 'Il affiche 3, 3, 3 car var n\'a pas de scope de bloc', 'Il provoque une erreur', 'Il n\'affiche rien'],
      correct: 1,
      explanation: 'Avec var, la variable i est partagée par toutes les itérations. Quand les callbacks setTimeout s\'exécutent, la boucle est terminée et i vaut 3. Avec let, chaque itération a sa propre copie de i, affichant 0, 1, 2.'
    }
  ],

  // Chapitre 210 : Tableaux, objets, destructuring, spread
  210: [
    {
      id: 'q210_1',
      question: 'Quelle méthode de tableau retourne un NOUVEAU tableau sans modifier l\'original ?',
      options: ['push()', 'splice()', 'map()', 'sort()'],
      correct: 2,
      explanation: 'map() crée et retourne un nouveau tableau en appliquant une fonction à chaque élément. push() et splice() modifient le tableau original (mutations). sort() modifie aussi l\'original.'
    },
    {
      id: 'q210_2',
      question: 'Que fait la syntaxe const { name, age } = person ?',
      options: ['Crée un nouvel objet', 'Extrait les propriétés name et age de l\'objet person dans des variables', 'Compare person avec un objet', 'Supprime name et age de person'],
      correct: 1,
      explanation: 'C\'est le destructuring d\'objet : il extrait les propriétés name et age de l\'objet person et les assigne à des variables portant le même nom. Cela évite d\'écrire const name = person.name; const age = person.age.'
    },
    {
      id: 'q210_3',
      question: 'Que fait l\'opérateur spread (...) appliqué à un tableau ?',
      options: ['Il supprime les doublons', 'Il étale les éléments du tableau individuellement', 'Il inverse le tableau', 'Il convertit en objet'],
      correct: 1,
      explanation: 'Le spread (...) étale les éléments d\'un itérable. [1, ...arr, 5] insère tous les éléments de arr entre 1 et 5. C\'est aussi utilisé pour copier un tableau : const copie = [...original].'
    },
    {
      id: 'q210_4',
      question: 'Quelle méthode permet de trouver le premier élément d\'un tableau qui remplit une condition ?',
      options: ['filter()', 'find()', 'indexOf()', 'search()'],
      correct: 1,
      explanation: 'find() retourne le premier élément qui satisfait la condition du callback, ou undefined. filter() retourne tous les éléments correspondants dans un nouveau tableau.'
    },
    {
      id: 'q210_5',
      question: 'Quel est le résultat de [...[1, 2], ...[3, 4]] ?',
      options: ['[[1, 2], [3, 4]]', '[1, 2, 3, 4]', 'Erreur', '[1, 2, [3, 4]]'],
      correct: 1,
      explanation: 'Le spread étale les éléments de chaque tableau dans le nouveau tableau, produisant un tableau plat [1, 2, 3, 4]. Sans spread, [[1, 2], [3, 4]] créerait un tableau imbriqué.'
    },
    {
      id: 'q210_6',
      question: 'Comment renommer une propriété lors du destructuring d\'un objet ?',
      options: ['const { name: prenom } = person', 'const { prenom = name } = person', 'const { name as prenom } = person', 'C\'est impossible'],
      correct: 0,
      explanation: 'La syntaxe { name: prenom } extrait la propriété name de l\'objet et l\'assigne à une variable nommée prenom. Le format est { cléOrigine: nouveauNom }.'
    },
    {
      id: 'q210_7',
      question: 'Quelle méthode de tableau réduit un tableau à une seule valeur (somme, produit, etc.) ?',
      options: ['map()', 'filter()', 'reduce()', 'flat()'],
      correct: 2,
      explanation: 'reduce() prend un accumulateur et un callback pour réduire le tableau à une valeur unique. Ex: [1, 2, 3].reduce((acc, val) => acc + val, 0) retourne 6.'
    },
    {
      id: 'q210_8',
      question: 'Que fait const { a, ...rest } = { a: 1, b: 2, c: 3 } ?',
      options: ['rest vaut { b: 2, c: 3 }', 'rest vaut [2, 3]', 'rest vaut undefined', 'Erreur de syntaxe'],
      correct: 0,
      explanation: 'Le rest parameter (...rest) dans le destructuring collecte les propriétés restantes dans un nouvel objet. Ici a vaut 1 et rest vaut { b: 2, c: 3 }.'
    },
    {
      id: 'q210_9',
      question: 'Pourquoi const copie = original ne crée-t-il pas une vraie copie d\'un objet ?',
      options: ['C\'est impossible de copier des objets', 'const empêche la copie', 'Les objets sont passés par référence : copie et original pointent vers le même objet en mémoire', 'const copie = original crée bien une copie'],
      correct: 2,
      explanation: 'En JavaScript, les objets et tableaux sont des types référence. Assigner un objet à une nouvelle variable copie la référence, pas l\'objet. Pour une copie superficielle : { ...original } ou Object.assign({}, original).'
    },
    {
      id: 'q210_10',
      question: 'Quelle est la différence entre [1, 2].map(x => x * 2) et [1, 2].forEach(x => x * 2) ?',
      options: ['Aucune différence', 'map retourne un nouveau tableau [2, 4], forEach retourne undefined', 'forEach est plus rapide', 'map modifie le tableau original'],
      correct: 1,
      explanation: 'map() retourne un nouveau tableau avec les valeurs transformées. forEach() exécute une action pour chaque élément mais retourne toujours undefined. Si vous avez besoin du résultat, utilisez map().'
    }
  ],

  // Chapitre 211 : DOM, événements, querySelector, addEventListener
  211: [
    {
      id: 'q211_1',
      question: 'Quelle méthode DOM est la plus versatile pour sélectionner un élément ?',
      options: ['getElementById()', 'getElementsByClassName()', 'querySelector()', 'getElementsByTagName()'],
      correct: 2,
      explanation: 'querySelector() accepte n\'importe quel sélecteur CSS valide (classe, ID, attribut, pseudo-classe...). C\'est la méthode la plus flexible et la plus utilisée en développement moderne.'
    },
    {
      id: 'q211_2',
      question: 'Quelle est la différence entre querySelector() et querySelectorAll() ?',
      options: ['querySelector est plus rapide', 'querySelector retourne le premier élément correspondant, querySelectorAll retourne tous les éléments', 'querySelectorAll ne fonctionne qu\'avec les classes', 'Aucune différence'],
      correct: 1,
      explanation: 'querySelector() retourne le premier élément qui correspond au sélecteur (ou null). querySelectorAll() retourne une NodeList de tous les éléments correspondants.'
    },
    {
      id: 'q211_3',
      question: 'Pourquoi addEventListener est-il préféré à onclick pour attacher un événement ?',
      options: ['onclick est déprécié', 'addEventListener permet d\'attacher plusieurs gestionnaires au même événement', 'addEventListener est plus rapide', 'onclick ne fonctionne pas sur mobile'],
      correct: 1,
      explanation: 'addEventListener permet d\'ajouter plusieurs écouteurs sur le même événement, de les retirer avec removeEventListener, et offre l\'option capture. onclick ne permet qu\'un seul gestionnaire (le dernier écrase les précédents).'
    },
    {
      id: 'q211_4',
      question: 'Que contient l\'objet event passé au callback d\'un addEventListener ?',
      options: ['Uniquement le type d\'événement', 'Des informations sur l\'événement : type, cible, position de la souris, touches pressées, etc.', 'Le contenu HTML de l\'élément', 'L\'historique des événements précédents'],
      correct: 1,
      explanation: 'L\'objet event contient toutes les informations contextuelles : event.target (élément cliqué), event.type, event.key (touche pressée), event.clientX/Y (position souris), event.preventDefault(), etc.'
    },
    {
      id: 'q211_5',
      question: 'Quelle est la différence entre event.target et event.currentTarget ?',
      options: ['Aucune différence', 'target est l\'élément qui a déclenché l\'événement, currentTarget est l\'élément sur lequel l\'écouteur est attaché', 'currentTarget est toujours le document', 'target est l\'élément parent'],
      correct: 1,
      explanation: 'event.target est l\'élément d\'origine (celui cliqué). event.currentTarget est l\'élément où addEventListener a été appelé. Ils diffèrent quand l\'événement se propage (bubbling) du fils vers le parent.'
    },
    {
      id: 'q211_6',
      question: 'Comment modifier le texte d\'un élément HTML via JavaScript ?',
      options: ['element.text = "..."', 'element.textContent = "..."', 'element.value = "..."', 'element.setText("...")'],
      correct: 1,
      explanation: 'textContent modifie le contenu texte d\'un élément. innerHTML modifie le contenu HTML (attention aux failles XSS). value est réservé aux éléments de formulaire (<input>, <textarea>).'
    },
    {
      id: 'q211_7',
      question: 'Que fait document.createElement("div") ?',
      options: ['Affiche un div dans la page', 'Crée un élément div en mémoire sans l\'ajouter au DOM', 'Sélectionne le premier div de la page', 'Crée un div et l\'ajoute automatiquement au body'],
      correct: 1,
      explanation: 'createElement crée un élément en mémoire. Pour l\'afficher, il faut l\'ajouter au DOM avec appendChild() ou insertBefore(). Cela permet de configurer l\'élément avant de l\'insérer.'
    },
    {
      id: 'q211_8',
      question: 'Que fait event.preventDefault() ?',
      options: ['Arrête la propagation de l\'événement', 'Empêche le comportement par défaut du navigateur (ex: soumission de formulaire, navigation d\'un lien)', 'Supprime l\'événement', 'Empêche tous les futurs événements'],
      correct: 1,
      explanation: 'preventDefault() bloque l\'action par défaut associée à l\'événement : la navigation d\'un <a>, la soumission d\'un <form>, etc. Pour arrêter la propagation, on utilise stopPropagation().'
    },
    {
      id: 'q211_9',
      question: 'Pourquoi place-t-on souvent la balise <script> juste avant </body> ?',
      options: ['C\'est obligatoire en HTML5', 'Pour que le script s\'exécute après le chargement du HTML, garantissant que les éléments DOM existent', 'Pour accélérer le chargement du CSS', 'Pour des raisons de sécurité'],
      correct: 1,
      explanation: 'En plaçant le script en fin de body, le HTML est déjà parsé et les éléments DOM existent. Alternative : utiliser l\'attribut defer (<script defer>) qui charge le script en parallèle et l\'exécute après le parsing HTML.'
    },
    {
      id: 'q211_10',
      question: 'Quelle méthode permet d\'ajouter une classe CSS à un élément sans écraser les classes existantes ?',
      options: ['element.className = "nouvelle"', 'element.classList.add("nouvelle")', 'element.style.class = "nouvelle"', 'element.addClass("nouvelle")'],
      correct: 1,
      explanation: 'classList.add() ajoute une classe sans toucher aux existantes. className = "..." remplace TOUTES les classes. classList offre aussi remove(), toggle() et contains().'
    }
  ],

  // Chapitre 212 : Délégation d'événements, localStorage, cookies
  212: [
    {
      id: 'q212_1',
      question: 'Qu\'est-ce que la délégation d\'événements ?',
      options: ['Attacher un écouteur à chaque élément enfant', 'Attacher un seul écouteur au parent et utiliser event.target pour identifier l\'enfant cliqué', 'Transférer un événement d\'un élément à un autre', 'Désactiver les événements sur certains éléments'],
      correct: 1,
      explanation: 'La délégation exploite le bubbling : un clic sur un enfant remonte au parent. On attache un seul écouteur au parent et on vérifie event.target. C\'est plus performant et fonctionne avec les éléments ajoutés dynamiquement.'
    },
    {
      id: 'q212_2',
      question: 'Quelle est la capacité de stockage approximative de localStorage ?',
      options: ['4 Ko', '1 Mo', '5 Mo', '100 Mo'],
      correct: 2,
      explanation: 'localStorage offre environ 5 Mo par origine (domaine + protocole + port). C\'est bien plus que les cookies (4 Ko) mais moins qu\'IndexedDB. Les données persistent même après fermeture du navigateur.'
    },
    {
      id: 'q212_3',
      question: 'Quelle est la différence entre localStorage et sessionStorage ?',
      options: ['Aucune différence', 'localStorage persiste indéfiniment, sessionStorage est effacé à la fermeture de l\'onglet', 'sessionStorage est plus rapide', 'localStorage nécessite HTTPS'],
      correct: 1,
      explanation: 'localStorage conserve les données indéfiniment (jusqu\'à suppression explicite). sessionStorage est limité à la durée de vie de l\'onglet : les données disparaissent quand on le ferme.'
    },
    {
      id: 'q212_4',
      question: 'Comment stocker un objet JavaScript dans localStorage ?',
      options: ['localStorage.setItem("data", monObjet)', 'localStorage.setItem("data", JSON.stringify(monObjet))', 'localStorage.setObject("data", monObjet)', 'localStorage.data = monObjet'],
      correct: 1,
      explanation: 'localStorage ne stocke que des chaînes. Pour stocker un objet, on le sérialise avec JSON.stringify(). Pour le récupérer, on utilise JSON.parse(localStorage.getItem("data")).'
    },
    {
      id: 'q212_5',
      question: 'Pourquoi la délégation d\'événements est-elle essentielle pour les éléments créés dynamiquement ?',
      options: ['Les éléments dynamiques ne supportent pas addEventListener', 'Un écouteur attaché avant la création de l\'élément ne fonctionnera pas sur cet élément', 'Les éléments dynamiques sont plus rapides avec la délégation', 'Ce n\'est pas essentiel, c\'est juste une optimisation'],
      correct: 1,
      explanation: 'Si on attache un écouteur à des éléments qui n\'existent pas encore, ils ne seront pas affectés. La délégation au parent (qui existe déjà) permet de gérer les clics sur les futurs enfants via event.target.'
    },
    {
      id: 'q212_6',
      question: 'Quels sont les principaux inconvénients des cookies par rapport à localStorage ?',
      options: ['Les cookies ne sont pas supportés par tous les navigateurs', 'Les cookies sont limités à 4 Ko et envoyés automatiquement avec chaque requête HTTP au serveur', 'Les cookies sont moins sécurisés', 'Les cookies ne peuvent stocker que des nombres'],
      correct: 1,
      explanation: 'Les cookies sont limités à ~4 Ko et sont inclus dans chaque requête HTTP vers le serveur, augmentant la bande passante. localStorage reste côté client (5 Mo) et n\'est jamais envoyé automatiquement au serveur.'
    },
    {
      id: 'q212_7',
      question: 'Quel attribut de cookie empêche l\'accès par JavaScript pour prévenir les attaques XSS ?',
      options: ['Secure', 'HttpOnly', 'SameSite', 'Path'],
      correct: 1,
      explanation: 'L\'attribut HttpOnly rend le cookie inaccessible à document.cookie en JavaScript. Seul le serveur peut le lire via les en-têtes HTTP. C\'est essentiel pour les cookies de session.'
    },
    {
      id: 'q212_8',
      question: 'Comment vérifier dans un écouteur délégué si l\'élément cliqué est un bouton ?',
      options: ['if (event.target === "button")', 'if (event.target.matches("button"))', 'if (event.target.type === "button")', 'if (event.delegate === "button")'],
      correct: 1,
      explanation: 'event.target.matches() vérifie si l\'élément correspond à un sélecteur CSS. C\'est la méthode standard pour filtrer les événements dans la délégation. On peut aussi utiliser closest() pour vérifier l\'élément ou ses ancêtres.'
    },
    {
      id: 'q212_9',
      question: 'Que se passe-t-il si on appelle localStorage.getItem("cléInexistante") ?',
      options: ['undefined', 'null', 'Erreur', 'Chaîne vide ""'],
      correct: 1,
      explanation: 'getItem() retourne null si la clé n\'existe pas dans localStorage. C\'est important de vérifier cette valeur avant d\'appeler JSON.parse() pour éviter une erreur.'
    },
    {
      id: 'q212_10',
      question: 'Un développeur veut supprimer toutes les données de localStorage pour son domaine. Quelle méthode utiliser ?',
      options: ['localStorage.deleteAll()', 'localStorage.clear()', 'localStorage.removeAll()', 'localStorage.reset()'],
      correct: 1,
      explanation: 'localStorage.clear() supprime toutes les paires clé-valeur de localStorage pour l\'origine courante. localStorage.removeItem("clé") supprime une seule entrée spécifique.'
    }
  ],

  // Chapitre 213 : Classes, héritage, prototypes, POO
  213: [
    {
      id: 'q213_1',
      question: 'Quelle syntaxe ES6 est utilisée pour déclarer une classe en JavaScript ?',
      options: ['function Classe() {}', 'class Classe {}', 'const Classe = new Object()', 'prototype Classe {}'],
      correct: 1,
      explanation: 'La syntaxe class est du sucre syntaxique introduit en ES6 au-dessus du système de prototypes. Elle offre une syntaxe claire pour la POO : class, constructor, méthodes, extends, super.'
    },
    {
      id: 'q213_2',
      question: 'Quel est le rôle de la méthode constructor() dans une classe ?',
      options: ['Elle est appelée à chaque appel de méthode', 'Elle initialise l\'objet lors de sa création avec new', 'Elle définit les méthodes statiques', 'Elle détruit l\'objet'],
      correct: 1,
      explanation: 'Le constructor() est automatiquement appelé quand on utilise new MaClasse(). Il sert à initialiser les propriétés de l\'instance (this.propriété = valeur).'
    },
    {
      id: 'q213_3',
      question: 'Comment une classe enfant hérite-t-elle d\'une classe parente en JavaScript ?',
      options: ['class Enfant inherits Parent', 'class Enfant extends Parent', 'class Enfant : Parent', 'class Enfant implements Parent'],
      correct: 1,
      explanation: 'Le mot-clé extends crée une relation d\'héritage. La classe enfant hérite de toutes les méthodes et propriétés du parent. implements est utilisé en TypeScript pour les interfaces.'
    },
    {
      id: 'q213_4',
      question: 'À quoi sert super() dans le constructeur d\'une classe enfant ?',
      options: ['À créer un nouvel objet parent', 'À appeler le constructeur de la classe parente pour initialiser ses propriétés', 'À remplacer la classe parente', 'À accéder aux méthodes statiques'],
      correct: 1,
      explanation: 'super() doit être appelé dans le constructeur de la classe enfant avant d\'utiliser this. Il exécute le constructeur du parent pour initialiser les propriétés héritées.'
    },
    {
      id: 'q213_5',
      question: 'Qu\'est-ce qu\'une méthode statique dans une classe ?',
      options: ['Une méthode qui ne peut pas être modifiée', 'Une méthode appelée sur la classe elle-même, pas sur une instance', 'Une méthode qui ne prend pas de paramètres', 'Une méthode privée'],
      correct: 1,
      explanation: 'Une méthode static appartient à la classe, pas aux instances. On l\'appelle avec NomClasse.methode(), pas instance.methode(). Exemple : Array.isArray() est une méthode statique de Array.'
    },
    {
      id: 'q213_6',
      question: 'Qu\'est-ce que la chaîne de prototypes (prototype chain) en JavaScript ?',
      options: ['Une liste chaînée de fonctions', 'Le mécanisme par lequel un objet hérite des propriétés de son prototype, qui lui-même peut avoir un prototype', 'Un pattern de design', 'L\'ordre d\'exécution des constructeurs'],
      correct: 1,
      explanation: 'Quand on accède à une propriété d\'un objet, JavaScript la cherche d\'abord sur l\'objet, puis sur son prototype, puis sur le prototype du prototype, etc., jusqu\'à Object.prototype (puis null).'
    },
    {
      id: 'q213_7',
      question: 'Comment déclarer un champ privé dans une classe JavaScript moderne ?',
      options: ['private nom', '_nom', '#nom', 'this.private.nom'],
      correct: 2,
      explanation: 'Le préfixe # déclare un champ véritablement privé (ES2022). #nom n\'est accessible que dans la classe. _nom est une convention qui n\'empêche pas l\'accès. private est la syntaxe TypeScript.'
    },
    {
      id: 'q213_8',
      question: 'Que retourne Object.getPrototypeOf([]) ?',
      options: ['null', 'Object.prototype', 'Array.prototype', 'undefined'],
      correct: 2,
      explanation: 'Un tableau hérite de Array.prototype qui contient les méthodes comme map, filter, reduce. Array.prototype hérite lui-même de Object.prototype, d\'où la chaîne de prototypes.'
    },
    {
      id: 'q213_9',
      question: 'Un développeur écrit : class Animal { speak() { return "..." } } class Dog extends Animal { speak() { return "Woof" } }. Comment appeler la méthode speak() du parent depuis Dog ?',
      options: ['parent.speak()', 'super.speak()', 'Animal.speak()', 'this.parent.speak()'],
      correct: 1,
      explanation: 'super.speak() appelle la méthode speak() de la classe parente (Animal) depuis la classe enfant (Dog). Cela permet de combiner le comportement du parent avec celui de l\'enfant.'
    },
    {
      id: 'q213_10',
      question: 'Pourquoi les classes JavaScript sont-elles qualifiées de "sucre syntaxique" ?',
      options: ['Elles ne fonctionnent que dans les navigateurs récents', 'Elles s\'appuient en interne sur le mécanisme de prototypes qui existait déjà, mais offrent une syntaxe plus claire', 'Elles sont moins performantes que les prototypes', 'Elles ne supportent pas l\'héritage'],
      correct: 1,
      explanation: 'Les classes ES6 ne changent pas le modèle d\'héritage de JavaScript. Sous le capot, elles utilisent toujours les prototypes. La syntaxe class rend simplement le code plus lisible et familier pour les développeurs venant d\'autres langages.'
    }
  ],

  // Chapitre 214 : ES modules, JSON, import/export
  214: [
    {
      id: 'q214_1',
      question: 'Quelle est la différence entre export default et export nommé ?',
      options: ['Aucune différence', 'Un module ne peut avoir qu\'un seul export default, mais autant d\'exports nommés que voulu', 'export default est plus rapide', 'export nommé ne fonctionne qu\'avec les fonctions'],
      correct: 1,
      explanation: 'export default exporte une valeur principale (une seule par module, importée sans accolades). Les exports nommés permettent d\'exporter plusieurs valeurs, importées avec accolades : import { a, b } from "...".'
    },
    {
      id: 'q214_2',
      question: 'Comment importer un export nommé en JavaScript ?',
      options: ['import maFonction from "./module"', 'import { maFonction } from "./module"', 'require("./module")', 'import * as maFonction from "./module"'],
      correct: 1,
      explanation: 'Les exports nommés s\'importent avec des accolades { }. Sans accolades, c\'est l\'import de l\'export default. import * as nom importe tout le module comme un objet.'
    },
    {
      id: 'q214_3',
      question: 'Que fait JSON.parse() ?',
      options: ['Convertit un objet JavaScript en chaîne JSON', 'Convertit une chaîne JSON en objet JavaScript', 'Valide la syntaxe JSON', 'Formate une chaîne JSON'],
      correct: 1,
      explanation: 'JSON.parse() désérialise une chaîne JSON en objet/tableau JavaScript. L\'opération inverse est JSON.stringify() qui sérialise un objet en chaîne JSON.'
    },
    {
      id: 'q214_4',
      question: 'Quel attribut faut-il ajouter à la balise <script> pour utiliser les ES modules dans le navigateur ?',
      options: ['type="module"', 'module="true"', 'src="module"', 'import="true"'],
      correct: 0,
      explanation: '<script type="module"> active les ES modules dans le navigateur : les imports/exports fonctionnent, le mode strict est activé par défaut, et le script est chargé en mode defer automatiquement.'
    },
    {
      id: 'q214_5',
      question: 'Quelles valeurs ne sont PAS supportées par le format JSON ?',
      options: ['Les tableaux et les objets imbriqués', 'Les fonctions, undefined et les dates en tant qu\'objets', 'Les nombres et les booléens', 'Les chaînes de caractères'],
      correct: 1,
      explanation: 'JSON ne supporte que : string, number, boolean, null, array et object. Les fonctions, undefined, Symbol, Date (en tant qu\'objet) et les valeurs spéciales (NaN, Infinity) ne sont pas valides en JSON.'
    },
    {
      id: 'q214_6',
      question: 'Que fait import * as Utils from "./utils" ?',
      options: ['Importe uniquement l\'export default', 'Importe tous les exports nommés du module dans un objet Utils', 'Exécute le module sans rien importer', 'Crée une copie du fichier utils'],
      correct: 1,
      explanation: 'import * as Utils importe tous les exports nommés et les regroupe dans l\'objet Utils. On accède ensuite aux exports via Utils.maFonction(), Utils.maVariable, etc.'
    },
    {
      id: 'q214_7',
      question: 'Pourquoi les modules ES utilisent-ils des chemins relatifs avec ./ ou ../ ?',
      options: ['C\'est une convention optionnelle', 'Le navigateur et les bundlers ont besoin du chemin exact pour résoudre le fichier', 'Pour des raisons de sécurité', 'C\'est obligatoire uniquement dans Node.js'],
      correct: 1,
      explanation: 'Contrairement à Node.js/CommonJS qui peut résoudre des noms de modules (node_modules), les ES modules dans le navigateur nécessitent des chemins explicites avec ./ ou ../ pour localiser les fichiers.'
    },
    {
      id: 'q214_8',
      question: 'Quel est le résultat de JSON.stringify({ a: undefined, b: function() {}, c: 42 }) ?',
      options: ['{"a":null,"b":null,"c":42}', '{"c":42}', 'Erreur', '{"a":"undefined","b":"function","c":42}'],
      correct: 1,
      explanation: 'JSON.stringify() ignore silencieusement les propriétés dont la valeur est undefined ou une fonction. Seules les valeurs JSON-compatibles sont incluses dans le résultat.'
    },
    {
      id: 'q214_9',
      question: 'Qu\'est-ce que l\'import dynamique import() en JavaScript ?',
      options: ['Une syntaxe alternative pour import statique', 'Une fonction qui retourne une Promise et charge le module à la demande (lazy loading)', 'Un moyen d\'importer des fichiers CSS', 'Un import qui fonctionne uniquement côté serveur'],
      correct: 1,
      explanation: 'import() est un import dynamique qui charge le module à l\'exécution et retourne une Promise. C\'est utile pour le code splitting et le lazy loading : le module n\'est téléchargé que quand il est nécessaire.'
    },
    {
      id: 'q214_10',
      question: 'Quelle est la différence entre require() (CommonJS) et import (ES modules) ?',
      options: ['Aucune différence, ce sont des alias', 'require est synchrone et s\'exécute au runtime, import est analysé statiquement par le moteur avant l\'exécution', 'import est plus lent', 'require est la version moderne'],
      correct: 1,
      explanation: 'require() est synchrone et évalué à l\'exécution (CommonJS, Node.js). import est statique et analysé avant l\'exécution, permettant au bundler de faire du tree-shaking (supprimer le code non utilisé).'
    }
  ],

  // Chapitre 215 : Fetch, promises, async/await, REST
  215: [
    {
      id: 'q215_1',
      question: 'Que retourne la méthode fetch() ?',
      options: ['Les données de la réponse directement', 'Une Promise qui se résout en un objet Response', 'Un objet XMLHttpRequest', 'undefined'],
      correct: 1,
      explanation: 'fetch() retourne une Promise<Response>. Il faut ensuite appeler response.json(), response.text(), etc. pour extraire les données du corps de la réponse (qui retourne aussi une Promise).'
    },
    {
      id: 'q215_2',
      question: 'Que fait le mot-clé await devant un appel asynchrone ?',
      options: ['Il rend la fonction synchrone', 'Il met en pause l\'exécution de la fonction async jusqu\'à ce que la Promise soit résolue', 'Il annule la requête si elle est trop longue', 'Il crée un nouveau thread'],
      correct: 1,
      explanation: 'await suspend l\'exécution de la fonction async courante en attendant la résolution de la Promise. Le reste du programme continue de s\'exécuter. await ne peut être utilisé que dans une fonction async.'
    },
    {
      id: 'q215_3',
      question: 'Dans une API REST, quelle méthode HTTP est conventionnellement utilisée pour supprimer une ressource ?',
      options: ['GET', 'POST', 'PUT', 'DELETE'],
      correct: 3,
      explanation: 'Les conventions REST : GET (lire), POST (créer), PUT (remplacer), PATCH (modifier partiellement), DELETE (supprimer). Chaque méthode correspond à une opération CRUD.'
    },
    {
      id: 'q215_4',
      question: 'Pourquoi fetch() ne rejette pas la Promise pour les réponses HTTP 404 ou 500 ?',
      options: ['C\'est un bug de fetch', 'fetch considère qu\'une réponse a été reçue, même si c\'est une erreur HTTP. Il ne rejette que pour les erreurs réseau', 'fetch ne supporte pas les codes d\'erreur', 'Il faut utiliser XMLHttpRequest pour les erreurs'],
      correct: 1,
      explanation: 'fetch rejette uniquement en cas d\'erreur réseau (pas de connexion). Un 404 ou 500 est une réponse valide du serveur. Il faut vérifier response.ok ou response.status pour détecter les erreurs HTTP.'
    },
    {
      id: 'q215_5',
      question: 'Quelle est la syntaxe correcte pour envoyer des données JSON avec fetch ?',
      options: [
        'fetch(url, { method: "POST", body: data })',
        'fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })',
        'fetch(url, { method: "POST", json: data })',
        'fetch(url).post(data)'
      ],
      correct: 1,
      explanation: 'Pour envoyer du JSON avec fetch, il faut : 1) spécifier la méthode POST, 2) définir l\'en-tête Content-Type à application/json, 3) sérialiser les données avec JSON.stringify().'
    },
    {
      id: 'q215_6',
      question: 'Comment gérer les erreurs dans une fonction async/await ?',
      options: ['.catch() uniquement', 'try/catch autour du await', 'if/else sur le résultat', 'Les erreurs sont ignorées automatiquement'],
      correct: 1,
      explanation: 'try/catch est la méthode standard pour gérer les erreurs avec async/await. Le catch capture les rejections de Promise et les exceptions. On peut aussi chaîner .catch() sur l\'appel de la fonction async.'
    },
    {
      id: 'q215_7',
      question: 'Qu\'est-ce que Promise.all() ?',
      options: ['Exécute les Promises une par une', 'Exécute plusieurs Promises en parallèle et attend que toutes soient résolues', 'Annule toutes les Promises en cours', 'Retourne la première Promise résolue'],
      correct: 1,
      explanation: 'Promise.all() prend un tableau de Promises et retourne une Promise qui se résout quand toutes sont terminées. Si une seule échoue, Promise.all rejette. Pour tolérer les échecs, utiliser Promise.allSettled().'
    },
    {
      id: 'q215_8',
      question: 'Quelle URL respecte les conventions REST pour récupérer l\'utilisateur avec l\'ID 42 ?',
      options: ['/getUser?id=42', '/api/users/42', '/api/user/get/42', '/api/fetchUser/42'],
      correct: 1,
      explanation: 'Les conventions REST utilisent des noms de ressources au pluriel et des IDs dans le chemin : /api/users (collection), /api/users/42 (ressource spécifique). Les verbes sont portés par la méthode HTTP, pas l\'URL.'
    },
    {
      id: 'q215_9',
      question: 'Que se passe-t-il si on oublie await devant un appel fetch() dans une fonction async ?',
      options: ['Erreur de syntaxe', 'La variable contiendra un objet Promise au lieu des données', 'Le fetch ne s\'exécute pas', 'Les données sont récupérées normalement'],
      correct: 1,
      explanation: 'Sans await, fetch() retourne immédiatement un objet Promise (non résolu). La variable contiendra la Promise elle-même, pas la Response. C\'est un bug courant difficile à détecter car il ne provoque pas d\'erreur.'
    },
    {
      id: 'q215_10',
      question: 'Quelle est la différence entre une API REST et une API GraphQL ?',
      options: ['REST est plus récent que GraphQL', 'REST utilise plusieurs endpoints avec des ressources fixes, GraphQL utilise un seul endpoint où le client spécifie exactement les données voulues', 'GraphQL est uniquement pour les bases de données', 'REST ne supporte pas JSON'],
      correct: 1,
      explanation: 'REST expose des ressources via des URLs distinctes (/users, /posts). GraphQL expose un seul endpoint où le client écrit une requête décrivant précisément les champs voulus, évitant le sur-fetching et le sous-fetching.'
    }
  ]
}
