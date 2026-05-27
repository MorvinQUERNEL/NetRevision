export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

export const quizzes: Record<number, QuizQuestion[]> = {
  // Chapitre 200 : Fondamentaux du web, HTTP, client-serveur
  200: [
    {
      id: 'q200_1',
      question: 'Quel protocole est utilisé pour transférer des pages web ?',
      options: ['FTP', 'HTTP', 'SMTP', 'SSH'],
      correct: 1,
      explanation: 'HTTP (HyperText Transfer Protocol) est le protocole standard pour le transfert de pages web entre un serveur et un navigateur.'
    },
    {
      id: 'q200_2',
      question: 'Dans le modèle client-serveur, quel rôle joue le navigateur ?',
      options: ['Serveur', 'Client', 'Proxy', 'Routeur'],
      correct: 1,
      explanation: 'Le navigateur agit comme client : il envoie des requêtes au serveur et affiche les réponses reçues (pages HTML, CSS, JS).'
    },
    {
      id: 'q200_3',
      question: 'Quelle est la différence principale entre HTTP et HTTPS ?',
      options: ['HTTPS est plus rapide', 'HTTPS chiffre les données échangées', 'HTTPS utilise un port différent uniquement', 'HTTPS ne fonctionne qu\'avec les API'],
      correct: 1,
      explanation: 'HTTPS ajoute une couche de chiffrement TLS/SSL aux échanges HTTP, protégeant les données en transit contre l\'interception.'
    },
    {
      id: 'q200_4',
      question: 'Que signifie un code de statut HTTP 404 ?',
      options: ['Requête réussie', 'Redirection temporaire', 'Ressource non trouvée', 'Erreur interne du serveur'],
      correct: 2,
      explanation: 'Le code 404 indique que le serveur n\'a pas trouvé la ressource demandée. C\'est une erreur côté client (l\'URL est incorrecte ou la page n\'existe plus).'
    },
    {
      id: 'q200_5',
      question: 'Quelle méthode HTTP est utilisée pour envoyer des données de formulaire au serveur ?',
      options: ['GET', 'POST', 'DELETE', 'HEAD'],
      correct: 1,
      explanation: 'POST envoie les données dans le corps de la requête, ce qui est adapté pour soumettre des formulaires car les données ne sont pas visibles dans l\'URL et il n\'y a pas de limite de taille.'
    },
    {
      id: 'q200_6',
      question: 'Un développeur observe qu\'une requête GET inclut les paramètres dans l\'URL. Quel risque cela pose-t-il pour des données sensibles ?',
      options: ['Aucun risque, GET est sécurisé', 'Les paramètres sont visibles dans l\'historique du navigateur et les logs serveur', 'Les données sont automatiquement chiffrées', 'GET ne peut pas transmettre de paramètres'],
      correct: 1,
      explanation: 'Les paramètres d\'une requête GET apparaissent dans l\'URL, donc dans l\'historique du navigateur, les signets et les logs serveur. C\'est pourquoi on utilise POST pour les données sensibles comme les mots de passe.'
    },
    {
      id: 'q200_7',
      question: 'Quel est le rôle du DNS dans le fonctionnement du web ?',
      options: ['Chiffrer les communications', 'Traduire un nom de domaine en adresse IP', 'Compresser les fichiers HTML', 'Gérer les sessions utilisateur'],
      correct: 1,
      explanation: 'Le DNS (Domain Name System) convertit les noms de domaine lisibles (ex: google.com) en adresses IP numériques que les machines utilisent pour se localiser sur le réseau.'
    },
    {
      id: 'q200_8',
      question: 'Quelle est la plage de codes HTTP qui indique une erreur côté serveur ?',
      options: ['200-299', '300-399', '400-499', '500-599'],
      correct: 3,
      explanation: 'Les codes 5xx indiquent des erreurs serveur (ex: 500 Internal Server Error, 503 Service Unavailable). Les codes 4xx sont des erreurs client, 3xx des redirections et 2xx des succès.'
    },
    {
      id: 'q200_9',
      question: 'Un site web met en cache une ressource avec l\'en-tête Cache-Control: max-age=3600. Que se passe-t-il si l\'utilisateur revisite la page après 30 minutes ?',
      options: ['Le navigateur redemande la ressource au serveur', 'Le navigateur utilise la version en cache sans contacter le serveur', 'Le serveur envoie un code 304', 'La ressource est supprimée du cache'],
      correct: 1,
      explanation: 'Avec max-age=3600, la ressource est considérée valide pendant 1 heure. Après 30 minutes, le navigateur la sert directement depuis son cache sans envoyer de requête au serveur.'
    },
    {
      id: 'q200_10',
      question: 'Quelle est la différence fondamentale entre une requête GET et une requête PUT ?',
      options: ['GET crée une ressource, PUT la lit', 'GET lit une ressource, PUT la remplace entièrement', 'GET et PUT sont identiques', 'PUT est utilisé uniquement pour supprimer'],
      correct: 1,
      explanation: 'GET est idempotent et sert à récupérer une ressource. PUT est également idempotent mais sert à remplacer entièrement une ressource existante sur le serveur (ou la créer si elle n\'existe pas).'
    }
  ],

  // Chapitre 201 : Structure HTML, balises sémantiques
  201: [
    {
      id: 'q201_1',
      question: 'Quelle balise HTML définit le titre de la page affiché dans l\'onglet du navigateur ?',
      options: ['<h1>', '<header>', '<title>', '<meta>'],
      correct: 2,
      explanation: 'La balise <title>, placée dans le <head>, définit le titre affiché dans l\'onglet du navigateur et utilisé par les moteurs de recherche.'
    },
    {
      id: 'q201_2',
      question: 'Quelle est la structure minimale correcte d\'un document HTML5 ?',
      options: ['<html><body>contenu</body></html>', '<!DOCTYPE html><html><head></head><body></body></html>', '<head><body></body></head>', '<!DOCTYPE html><body></body>'],
      correct: 1,
      explanation: 'Un document HTML5 valide commence par <!DOCTYPE html>, suivi de <html> contenant un <head> (métadonnées) et un <body> (contenu visible).'
    },
    {
      id: 'q201_3',
      question: 'Quelle balise sémantique représente le contenu principal d\'une page ?',
      options: ['<div id="main">', '<section>', '<main>', '<article>'],
      correct: 2,
      explanation: 'La balise <main> indique le contenu principal unique de la page. Contrairement à <div>, elle a une signification sémantique que les lecteurs d\'écran et moteurs de recherche comprennent.'
    },
    {
      id: 'q201_4',
      question: 'Quelle est la différence entre <section> et <article> ?',
      options: ['Aucune différence, ils sont interchangeables', '<article> est un contenu autonome redistribuable, <section> est un regroupement thématique', '<section> est toujours à l\'intérieur d\'un <article>', '<article> ne peut contenir que du texte'],
      correct: 1,
      explanation: '<article> représente un contenu indépendant et redistribuable (un article de blog, un commentaire). <section> regroupe du contenu par thème au sein d\'une page, sans notion d\'autonomie.'
    },
    {
      id: 'q201_5',
      question: 'Pourquoi est-il déconseillé d\'utiliser plusieurs balises <h1> dans une même page ?',
      options: ['C\'est interdit par le standard HTML5', 'Cela provoque des erreurs d\'affichage', 'Cela nuit à la hiérarchie sémantique et au référencement', 'Le navigateur ignore les <h1> supplémentaires'],
      correct: 2,
      explanation: 'Bien que techniquement valide en HTML5, utiliser plusieurs <h1> brouille la hiérarchie du document pour les moteurs de recherche et les technologies d\'assistance. Un seul <h1> par page est la bonne pratique SEO.'
    },
    {
      id: 'q201_6',
      question: 'Quel attribut est obligatoire sur une balise <img> pour l\'accessibilité ?',
      options: ['src', 'alt', 'title', 'width'],
      correct: 1,
      explanation: 'L\'attribut alt fournit un texte alternatif décrivant l\'image. Il est essentiel pour les utilisateurs de lecteurs d\'écran et s\'affiche si l\'image ne charge pas.'
    },
    {
      id: 'q201_7',
      question: 'Quelle balise est la plus appropriée pour un menu de navigation principal ?',
      options: ['<div class="nav">', '<nav>', '<menu>', '<ul>'],
      correct: 1,
      explanation: 'La balise <nav> est spécifiquement conçue pour les blocs de navigation importants. Elle aide les technologies d\'assistance à identifier rapidement la navigation du site.'
    },
    {
      id: 'q201_8',
      question: 'Un développeur utilise <div> pour structurer toute sa page. Quel problème principal cela pose-t-il ?',
      options: ['La page sera plus lente à charger', 'Les styles CSS ne s\'appliqueront pas', 'Le code perd toute signification sémantique pour les machines et l\'accessibilité', 'Le JavaScript ne pourra pas cibler les éléments'],
      correct: 2,
      explanation: 'Les <div> sont des conteneurs génériques sans signification sémantique. Les remplacer par des balises sémantiques (<header>, <nav>, <main>, <footer>) améliore l\'accessibilité, le SEO et la maintenabilité du code.'
    },
    {
      id: 'q201_9',
      question: 'Quelle balise est utilisée pour marquer une citation courte en ligne ?',
      options: ['<cite>', '<q>', '<blockquote>', '<em>'],
      correct: 1,
      explanation: '<q> est utilisée pour les citations courtes en ligne. Le navigateur ajoute automatiquement des guillemets. <blockquote> est réservé aux citations longues (bloc), et <cite> référence le titre d\'une oeuvre.'
    },
    {
      id: 'q201_10',
      question: 'Quel est le rôle de l\'attribut lang sur la balise <html> ?',
      options: ['Définir la police de caractères', 'Indiquer la langue du document pour les navigateurs et lecteurs d\'écran', 'Activer la traduction automatique', 'Choisir l\'encodage des caractères'],
      correct: 1,
      explanation: 'L\'attribut lang (ex: <html lang="fr">) indique la langue principale du document. Les lecteurs d\'écran l\'utilisent pour choisir la bonne prononciation, et les moteurs de recherche pour le référencement géolocalisé.'
    }
  ],

  // Chapitre 202 : Formulaires, multimédia, validation
  202: [
    {
      id: 'q202_1',
      question: 'Quel type d\'input HTML5 affiche automatiquement un sélecteur de date ?',
      options: ['type="text"', 'type="date"', 'type="calendar"', 'type="datetime"'],
      correct: 1,
      explanation: 'L\'input type="date" affiche un sélecteur de date natif dans les navigateurs modernes, sans avoir besoin de librairie JavaScript externe.'
    },
    {
      id: 'q202_2',
      question: 'Quel attribut HTML5 rend un champ de formulaire obligatoire sans JavaScript ?',
      options: ['mandatory', 'required', 'validate', 'notempty'],
      correct: 1,
      explanation: 'L\'attribut required empêche la soumission du formulaire si le champ est vide. C\'est une validation côté client native HTML5, sans écrire de JavaScript.'
    },
    {
      id: 'q202_3',
      question: 'Quelle balise permet d\'associer un label à un champ de formulaire ?',
      options: ['<caption>', '<label>', '<legend>', '<title>'],
      correct: 1,
      explanation: '<label> associe un texte descriptif à un champ via l\'attribut for (correspondant à l\'id du champ). Cliquer sur le label active le champ, améliorant l\'accessibilité et l\'ergonomie.'
    },
    {
      id: 'q202_4',
      question: 'Un formulaire utilise l\'attribut pattern="[A-Za-z]{3,}" sur un input. Que valide-t-il ?',
      options: ['Au moins 3 chiffres', 'Au moins 3 lettres sans chiffres ni caractères spéciaux', 'Exactement 3 caractères', 'Un email valide'],
      correct: 1,
      explanation: 'L\'expression régulière [A-Za-z]{3,} accepte uniquement des lettres (majuscules et minuscules) avec un minimum de 3 caractères. L\'attribut pattern permet de définir des règles de validation personnalisées.'
    },
    {
      id: 'q202_5',
      question: 'Quelle est la différence entre les balises <audio> et <video> en termes de fonctionnement ?',
      options: ['<audio> ne supporte pas les contrôles natifs', 'Elles fonctionnent de la même manière mais <audio> n\'a pas de zone d\'affichage visuelle', '<video> ne peut pas lire de son', '<audio> nécessite obligatoirement JavaScript'],
      correct: 1,
      explanation: 'Les deux balises partagent les mêmes attributs (controls, autoplay, loop, src) et API JavaScript. La seule différence est que <audio> n\'affiche pas de zone visuelle, uniquement les contrôles de lecture.'
    },
    {
      id: 'q202_6',
      question: 'Pourquoi est-il recommandé de spécifier plusieurs formats dans une balise <video> avec <source> ?',
      options: ['Pour accélérer le chargement', 'Pour que le navigateur choisisse le format qu\'il supporte', 'Pour afficher plusieurs vidéos en même temps', 'C\'est obligatoire en HTML5'],
      correct: 1,
      explanation: 'Tous les navigateurs ne supportent pas les mêmes codecs vidéo. En fournissant plusieurs <source> (MP4, WebM, Ogg), le navigateur sélectionne le premier format compatible.'
    },
    {
      id: 'q202_7',
      question: 'Quel attribut de <input> permet de proposer des suggestions de saisie automatique à partir d\'une liste prédéfinie ?',
      options: ['autocomplete', 'list', 'suggestions', 'datalist'],
      correct: 1,
      explanation: 'L\'attribut list sur un <input> le lie à un élément <datalist> contenant des <option>. Le navigateur affiche ces options comme suggestions tout en permettant la saisie libre.'
    },
    {
      id: 'q202_8',
      question: 'Un développeur veut empêcher un utilisateur de saisir plus de 100 caractères dans un champ texte. Quelle solution native HTML est la plus appropriée ?',
      options: ['pattern=".{0,100}"', 'maxlength="100"', 'size="100"', 'limit="100"'],
      correct: 1,
      explanation: 'maxlength limite directement le nombre de caractères saisissables. L\'attribut size ne contrôle que la largeur visuelle du champ, pas la longueur du contenu.'
    },
    {
      id: 'q202_9',
      question: 'Quelle balise HTML5 permet d\'intégrer un contenu externe comme une carte Google Maps ?',
      options: ['<embed>', '<iframe>', '<object>', '<frame>'],
      correct: 1,
      explanation: '<iframe> crée un cadre intégré qui charge un document HTML externe. C\'est la méthode standard pour intégrer des cartes, des vidéos YouTube ou d\'autres contenus tiers.'
    },
    {
      id: 'q202_10',
      question: 'La validation HTML5 côté client est-elle suffisante pour sécuriser un formulaire ?',
      options: ['Oui, elle empêche toute donnée invalide', 'Non, car elle peut être contournée en modifiant le HTML ou en envoyant des requêtes directes', 'Oui, si on utilise l\'attribut required et pattern', 'Oui, mais uniquement en HTTPS'],
      correct: 1,
      explanation: 'La validation côté client améliore l\'expérience utilisateur mais ne sécurise rien. Un utilisateur peut désactiver JavaScript, modifier le DOM ou envoyer des requêtes HTTP directement. La validation côté serveur est indispensable.'
    }
  ],

  // Chapitre 203 : Sélecteurs CSS, box model, spécificité
  203: [
    {
      id: 'q203_1',
      question: 'Quel sélecteur CSS cible tous les éléments avec la classe "active" ?',
      options: ['#active', '.active', 'active', '*active'],
      correct: 1,
      explanation: 'Le point (.) est le préfixe des sélecteurs de classe en CSS. #active cible un ID, et active sans préfixe cible une balise HTML nommée "active".'
    },
    {
      id: 'q203_2',
      question: 'Dans le box model CSS, que représente le padding ?',
      options: ['L\'espace entre la bordure et les éléments voisins', 'L\'espace entre le contenu et la bordure', 'La largeur de la bordure', 'L\'espace entre deux éléments frères'],
      correct: 1,
      explanation: 'Le padding est l\'espace intérieur entre le contenu de l\'élément et sa bordure. Le margin est l\'espace extérieur entre la bordure et les éléments voisins.'
    },
    {
      id: 'q203_3',
      question: 'Quelle propriété CSS modifie le calcul de la taille d\'un élément pour inclure padding et bordure dans la largeur définie ?',
      options: ['display: block', 'overflow: hidden', 'box-sizing: border-box', 'position: relative'],
      correct: 2,
      explanation: 'Avec box-sizing: border-box, la largeur (width) inclut le padding et la bordure. Par défaut (content-box), width ne concerne que le contenu, et padding/border s\'ajoutent en plus.'
    },
    {
      id: 'q203_4',
      question: 'Un élément a les styles suivants : un sélecteur de classe lui donne color: blue, et un sélecteur d\'ID lui donne color: red. Quelle couleur sera appliquée ?',
      options: ['blue, car il est déclaré en premier', 'red, car l\'ID a une spécificité plus élevée', 'La dernière déclaration dans le fichier CSS', 'Aucune, il y a un conflit'],
      correct: 1,
      explanation: 'En CSS, la spécificité détermine quelle règle l\'emporte. Un ID (spécificité 1,0,0) est plus spécifique qu\'une classe (0,1,0). Le sélecteur d\'ID gagne toujours contre un sélecteur de classe.'
    },
    {
      id: 'q203_5',
      question: 'Quel sélecteur cible les éléments <p> qui sont enfants directs d\'un <div> ?',
      options: ['div p', 'div > p', 'div + p', 'div ~ p'],
      correct: 1,
      explanation: 'Le combinateur > sélectionne uniquement les enfants directs. "div p" sélectionne tous les <p> descendants (même imbriqués profondément). "div + p" cible le frère adjacent suivant.'
    },
    {
      id: 'q203_6',
      question: 'Quelle est la spécificité du sélecteur "div.container #main p.text" ?',
      options: ['0,1,3', '0,2,2', '1,2,2', '0,1,2'],
      correct: 2,
      explanation: 'On compte : 1 ID (#main) = 1,0,0 + 2 classes (.container, .text) = 0,2,0 + 2 éléments (div, p) = 0,0,2. Total : 1,2,2. Les IDs pèsent le plus dans le calcul.'
    },
    {
      id: 'q203_7',
      question: 'Quelle propriété CSS contrôle l\'espace entre la bordure d\'un élément et les éléments adjacents ?',
      options: ['padding', 'margin', 'border-spacing', 'gap'],
      correct: 1,
      explanation: 'Le margin définit l\'espace extérieur autour d\'un élément, entre sa bordure et les éléments voisins. Le padding est l\'espace intérieur.'
    },
    {
      id: 'q203_8',
      question: 'Que se passe-t-il quand deux éléments blocs adjacents ont respectivement margin-bottom: 20px et margin-top: 30px ?',
      options: ['L\'espace total est 50px', 'L\'espace total est 30px (fusion des marges)', 'L\'espace total est 20px', 'Cela provoque une erreur'],
      correct: 1,
      explanation: 'Les marges verticales adjacentes fusionnent (margin collapsing) : seule la plus grande est appliquée. Ici 30px. Ce comportement ne se produit pas avec les marges horizontales ni avec flexbox/grid.'
    },
    {
      id: 'q203_9',
      question: 'Quel sélecteur CSS cible le premier élément <li> d\'une liste ?',
      options: ['li:first', 'li:first-child', 'li:nth(1)', 'li:initial'],
      correct: 1,
      explanation: ':first-child est une pseudo-classe qui cible le premier enfant de son parent. li:first-child sélectionne tout <li> qui est le premier enfant de son parent.'
    },
    {
      id: 'q203_10',
      question: 'Un développeur applique !important à une règle CSS. Pourquoi cette pratique est-elle déconseillée ?',
      options: ['Elle ralentit le rendu de la page', 'Elle casse le système de spécificité et rend le CSS difficile à maintenir', 'Elle n\'est pas supportée par tous les navigateurs', 'Elle ne fonctionne qu\'avec les IDs'],
      correct: 1,
      explanation: '!important force l\'application d\'une règle en ignorant la spécificité normale. Cela rend le CSS imprévisible et difficile à déboguer. La solution est de structurer ses sélecteurs avec une spécificité appropriée.'
    }
  ],

  // Chapitre 204 : Position, display, flexbox
  204: [
    {
      id: 'q204_1',
      question: 'Quelle valeur de display permet d\'aligner des éléments sur un axe principal avec flexbox ?',
      options: ['display: block', 'display: inline', 'display: flex', 'display: table'],
      correct: 2,
      explanation: 'display: flex crée un conteneur flex dont les enfants sont disposés sur un axe principal (horizontal par défaut). C\'est la base de toute mise en page flexbox.'
    },
    {
      id: 'q204_2',
      question: 'Quelle est la différence entre position: relative et position: absolute ?',
      options: ['relative retire l\'élément du flux, absolute non', 'relative positionne par rapport à sa position d\'origine, absolute par rapport à l\'ancêtre positionné le plus proche', 'Aucune différence', 'absolute positionne toujours par rapport au viewport'],
      correct: 1,
      explanation: 'Un élément relative reste dans le flux et se décale par rapport à sa position normale. Un élément absolute est retiré du flux et se positionne par rapport à l\'ancêtre positionné le plus proche (ou le viewport si aucun).'
    },
    {
      id: 'q204_3',
      question: 'Comment centrer verticalement et horizontalement un élément avec flexbox ?',
      options: ['text-align: center et vertical-align: middle', 'justify-content: center et align-items: center', 'margin: auto sur l\'enfant uniquement', 'flex-center: true'],
      correct: 1,
      explanation: 'Sur un conteneur flex, justify-content: center centre sur l\'axe principal (horizontal par défaut) et align-items: center centre sur l\'axe secondaire (vertical par défaut).'
    },
    {
      id: 'q204_4',
      question: 'Un élément avec position: fixed disparaît quand on scrolle. Vrai ou faux ?',
      options: ['Vrai, il reste à sa position initiale', 'Faux, il reste visible et fixé par rapport au viewport', 'Vrai, sauf avec z-index élevé', 'Faux, il suit le scroll comme un élément normal'],
      correct: 1,
      explanation: 'Un élément position: fixed est positionné par rapport au viewport (la fenêtre du navigateur) et reste en place même quand l\'utilisateur fait défiler la page.'
    },
    {
      id: 'q204_5',
      question: 'Quelle propriété flexbox permet de faire passer les éléments à la ligne quand il n\'y a plus de place ?',
      options: ['flex-direction: column', 'flex-wrap: wrap', 'flex-grow: 1', 'overflow: auto'],
      correct: 1,
      explanation: 'Par défaut, les éléments flex restent sur une ligne (flex-wrap: nowrap). Avec flex-wrap: wrap, ils passent à la ligne suivante quand le conteneur est trop étroit.'
    },
    {
      id: 'q204_6',
      question: 'Quelle est la valeur par défaut de la propriété display pour un élément <span> ?',
      options: ['block', 'inline', 'inline-block', 'flex'],
      correct: 1,
      explanation: '<span> est un élément inline par défaut : il s\'inscrit dans le flux du texte, ne prend que la largeur de son contenu, et n\'accepte pas de width/height.'
    },
    {
      id: 'q204_7',
      question: 'Un conteneur flex a flex-direction: column. Quel axe est contrôlé par justify-content ?',
      options: ['L\'axe horizontal', 'L\'axe vertical', 'Les deux axes', 'Aucun axe'],
      correct: 1,
      explanation: 'justify-content agit toujours sur l\'axe principal. Avec flex-direction: column, l\'axe principal devient vertical. Donc justify-content contrôle la distribution verticale des éléments.'
    },
    {
      id: 'q204_8',
      question: 'Quelle propriété CSS permet à un élément inline d\'accepter des dimensions (width/height) tout en restant sur la même ligne que ses voisins ?',
      options: ['display: block', 'display: inline-block', 'display: flex', 'float: left'],
      correct: 1,
      explanation: 'display: inline-block combine les caractéristiques de inline (reste sur la ligne) et block (accepte width, height, margin, padding vertical). C\'est utile pour les boutons et badges.'
    },
    {
      id: 'q204_9',
      question: 'Que fait la propriété flex: 1 appliquée à un enfant flex ?',
      options: ['L\'élément prend exactement 1px de largeur', 'L\'élément prend tout l\'espace disponible restant dans le conteneur', 'L\'élément est positionné en premier', 'L\'élément a une opacité de 1'],
      correct: 1,
      explanation: 'flex: 1 est un raccourci pour flex-grow: 1, flex-shrink: 1, flex-basis: 0%. L\'élément s\'étend pour occuper tout l\'espace libre disponible dans le conteneur flex.'
    },
    {
      id: 'q204_10',
      question: 'Un élément avec position: sticky se comporte comme quel type de positionnement tant que son seuil n\'est pas atteint ?',
      options: ['fixed', 'absolute', 'relative', 'static'],
      correct: 2,
      explanation: 'position: sticky agit comme relative dans le flux normal. Quand le seuil de défilement (ex: top: 0) est atteint, il se comporte comme fixed et reste collé à cette position.'
    }
  ],

  // Chapitre 205 : Animations, transitions, pseudo-éléments, variables CSS
  205: [
    {
      id: 'q205_1',
      question: 'Quelle propriété CSS permet de créer une animation de changement progressif lors du survol ?',
      options: ['animation', 'transition', 'transform', 'keyframes'],
      correct: 1,
      explanation: 'transition crée un changement progressif entre deux états (ex: survol). Animation et @keyframes permettent des animations plus complexes avec plusieurs étapes.'
    },
    {
      id: 'q205_2',
      question: 'Comment déclare-t-on une variable CSS personnalisée ?',
      options: ['$maVariable: valeur', '@maVariable: valeur', '--ma-variable: valeur', 'var(maVariable): valeur'],
      correct: 2,
      explanation: 'Les variables CSS (custom properties) se déclarent avec le préfixe -- (ex: --ma-variable: #ff0000) et s\'utilisent avec var() (ex: color: var(--ma-variable)).'
    },
    {
      id: 'q205_3',
      question: 'Quel pseudo-élément permet d\'ajouter du contenu décoratif avant le contenu d\'un élément ?',
      options: [':before', '::before', '::first-line', '::placeholder'],
      correct: 1,
      explanation: '::before insère du contenu généré avant le contenu réel de l\'élément via la propriété content. La notation :: (double deux-points) distingue les pseudo-éléments des pseudo-classes.'
    },
    {
      id: 'q205_4',
      question: 'Quelle propriété CSS est nécessaire pour que ::before et ::after s\'affichent ?',
      options: ['display: block', 'content', 'visibility: visible', 'position: relative'],
      correct: 1,
      explanation: 'Sans la propriété content (même vide : content: ""), les pseudo-éléments ::before et ::after ne sont pas générés et n\'apparaissent pas dans le DOM.'
    },
    {
      id: 'q205_5',
      question: 'Comment créer une animation CSS multi-étapes ?',
      options: ['Avec transition et plusieurs valeurs', 'Avec @keyframes et animation', 'Avec transform uniquement', 'Avec :hover et delay'],
      correct: 1,
      explanation: '@keyframes définit les étapes de l\'animation (from/to ou pourcentages), et la propriété animation l\'applique à un élément avec durée, timing et répétition.'
    },
    {
      id: 'q205_6',
      question: 'Quelle fonction CSS permet de transformer un élément en le faisant pivoter de 45 degrés ?',
      options: ['transform: rotate(45deg)', 'animation: rotate(45deg)', 'transition: rotate(45deg)', 'position: rotate(45deg)'],
      correct: 0,
      explanation: 'transform: rotate(45deg) applique une rotation de 45 degrés. transform accepte aussi translate(), scale(), skew() et peut combiner plusieurs transformations.'
    },
    {
      id: 'q205_7',
      question: 'Où déclare-t-on généralement les variables CSS pour qu\'elles soient accessibles dans tout le document ?',
      options: ['Dans le body', 'Dans le :root', 'Dans le html', 'Dans le head'],
      correct: 1,
      explanation: ':root correspond à l\'élément racine du document (<html>) mais avec une spécificité plus élevée. Déclarer les variables dans :root les rend disponibles partout dans le CSS.'
    },
    {
      id: 'q205_8',
      question: 'Un développeur applique transition: all 0.3s ease. Quel est l\'inconvénient potentiel ?',
      options: ['La transition ne fonctionnera pas', 'Toutes les propriétés animables seront animées, causant des transitions involontaires et des problèmes de performance', 'ease n\'est pas une valeur valide', '0.3s est trop rapide'],
      correct: 1,
      explanation: 'Utiliser "all" anime chaque propriété qui change (y compris celles qu\'on ne veut pas animer), ce qui peut causer des effets inattendus. Il est préférable de cibler les propriétés spécifiques (ex: transition: color 0.3s ease, background 0.3s ease).'
    },
    {
      id: 'q205_9',
      question: 'Quelle propriété animation CSS permet de garder l\'état final de l\'animation après son exécution ?',
      options: ['animation-direction: normal', 'animation-fill-mode: forwards', 'animation-iteration-count: 1', 'animation-play-state: paused'],
      correct: 1,
      explanation: 'animation-fill-mode: forwards conserve les styles du dernier keyframe après la fin de l\'animation. Sans cela, l\'élément revient à son état initial.'
    },
    {
      id: 'q205_10',
      question: 'Quelle est la différence entre ::before et :hover ?',
      options: ['Les deux sont des pseudo-éléments', '::before est un pseudo-élément qui génère du contenu, :hover est une pseudo-classe qui réagit à une interaction', '::before réagit au clic, :hover au survol', 'Aucune différence syntaxique'],
      correct: 1,
      explanation: 'Les pseudo-éléments (::) créent des éléments virtuels dans le DOM (::before, ::after, ::first-line). Les pseudo-classes (:) sélectionnent des éléments dans un état particulier (:hover, :focus, :first-child).'
    }
  ],

  // Chapitre 206 : Responsive design, media queries, mobile-first
  206: [
    {
      id: 'q206_1',
      question: 'Quelle balise meta est indispensable pour un affichage responsive sur mobile ?',
      options: ['<meta charset="UTF-8">', '<meta name="viewport" content="width=device-width, initial-scale=1.0">', '<meta name="responsive" content="true">', '<meta http-equiv="X-UA-Compatible">'],
      correct: 1,
      explanation: 'La balise meta viewport indique au navigateur mobile d\'adapter la largeur de la page à celle de l\'écran. Sans elle, le mobile affiche la version desktop en miniature.'
    },
    {
      id: 'q206_2',
      question: 'Qu\'est-ce que l\'approche mobile-first en CSS ?',
      options: ['Concevoir d\'abord pour desktop puis adapter au mobile', 'Écrire les styles de base pour mobile et utiliser des media queries min-width pour les écrans plus grands', 'Utiliser uniquement des pourcentages', 'Cacher le contenu sur mobile'],
      correct: 1,
      explanation: 'En mobile-first, les styles par défaut ciblent les petits écrans. On ajoute ensuite des media queries avec min-width pour enrichir progressivement l\'affichage sur les écrans plus grands.'
    },
    {
      id: 'q206_3',
      question: 'Quelle unité CSS est relative à la largeur du viewport ?',
      options: ['em', 'rem', 'vw', '%'],
      correct: 2,
      explanation: 'vw (viewport width) représente 1% de la largeur du viewport. 100vw = toute la largeur. C\'est utile pour créer des éléments qui s\'adaptent exactement à la taille de l\'écran.'
    },
    {
      id: 'q206_4',
      question: 'Dans une approche mobile-first, quelle media query est correcte pour cibler les écrans de tablette et plus ?',
      options: ['@media (max-width: 768px)', '@media (min-width: 768px)', '@media screen and (width: 768px)', '@media mobile(768px)'],
      correct: 1,
      explanation: 'En mobile-first, on utilise min-width : les styles s\'appliquent à partir de 768px et au-delà. max-width est l\'approche desktop-first (les styles s\'appliquent en dessous de la valeur).'
    },
    {
      id: 'q206_5',
      question: 'Quelle propriété CSS permet de rendre une image responsive en l\'empêchant de dépasser son conteneur ?',
      options: ['width: 100%', 'max-width: 100%', 'object-fit: cover', 'overflow: hidden'],
      correct: 1,
      explanation: 'max-width: 100% empêche l\'image de dépasser la largeur de son conteneur tout en lui permettant d\'être plus petite. width: 100% forcerait l\'image à toujours prendre 100% même si elle est plus petite.'
    },
    {
      id: 'q206_6',
      question: 'Quelle est la différence entre les unités em et rem ?',
      options: ['em et rem sont identiques', 'em est relatif au parent, rem est relatif à la racine (html)', 'rem est relatif au parent, em est relatif à la racine', 'em est en pixels, rem en pourcentage'],
      correct: 1,
      explanation: 'em est relatif à la taille de police de l\'élément parent (composable). rem est relatif à la taille de police de l\'élément racine <html> (prévisible). rem est généralement préféré pour la cohérence.'
    },
    {
      id: 'q206_7',
      question: 'Un développeur constate qu\'un texte est illisible sur mobile car la police est trop petite. Quelle unité CSS permet de créer une taille de texte qui s\'adapte au viewport ?',
      options: ['px', 'em', 'clamp()', '%'],
      correct: 2,
      explanation: 'clamp(min, preferred, max) permet de définir une taille fluide entre un minimum et un maximum. Ex: font-size: clamp(1rem, 2.5vw, 2rem) crée un texte qui grandit avec l\'écran sans devenir trop petit ou trop grand.'
    },
    {
      id: 'q206_8',
      question: 'Pourquoi l\'approche mobile-first est-elle considérée comme une bonne pratique ?',
      options: ['Le mobile a moins d\'utilisateurs', 'Elle force à prioriser le contenu essentiel et améliore les performances sur mobile', 'Elle est obligatoire pour le SEO', 'Elle est plus rapide à développer'],
      correct: 1,
      explanation: 'En mobile-first, on commence par le contenu essentiel et les styles légers pour mobile. On enrichit ensuite pour les grands écrans. Le mobile charge moins de CSS inutile, améliorant les performances.'
    },
    {
      id: 'q206_9',
      question: 'Quelle propriété CSS permet d\'afficher un élément sur desktop mais de le masquer sur mobile ?',
      options: ['visibility: hidden dans une media query', 'display: none dans une media query max-width', 'opacity: 0 par défaut', 'Il faut utiliser JavaScript'],
      correct: 1,
      explanation: 'En mobile-first, on peut utiliser display: none par défaut (mobile) et display: block dans une media query min-width (desktop). Ou en desktop-first, display: none dans une media query max-width.'
    },
    {
      id: 'q206_10',
      question: 'Un site utilise des breakpoints à 576px, 768px, 992px et 1200px. Ces valeurs correspondent à quoi ?',
      options: ['Des tailles de police', 'Des largeurs d\'écran standards pour différents types d\'appareils', 'Des résolutions d\'images', 'Des vitesses de connexion'],
      correct: 1,
      explanation: 'Ces breakpoints correspondent aux largeurs standards : mobile (< 576px), petit tablet (576px), tablet (768px), desktop (992px), grand écran (1200px). Ce sont les breakpoints utilisés par Bootstrap.'
    }
  ],

  // Chapitre 207 : SCSS, variables, mixins, nesting
  207: [
    {
      id: 'q207_1',
      question: 'Quelle est la syntaxe correcte pour déclarer une variable en SCSS ?',
      options: ['--ma-variable: valeur', '@ma-variable: valeur', '$ma-variable: valeur', 'var ma-variable = valeur'],
      correct: 2,
      explanation: 'En SCSS, les variables utilisent le préfixe $ (ex: $couleur-primaire: #3498db). C\'est différent des variables CSS natives (--) et des variables Less (@).'
    },
    {
      id: 'q207_2',
      question: 'Quel est l\'avantage principal du nesting (imbrication) en SCSS ?',
      options: ['Il rend le CSS plus performant', 'Il reflète la structure HTML et améliore la lisibilité', 'Il remplace les media queries', 'Il génère moins de code CSS compilé'],
      correct: 1,
      explanation: 'Le nesting SCSS permet d\'imbriquer les sélecteurs comme la structure HTML, rendant le code plus lisible et organisé. Attention cependant à ne pas imbriquer trop profondément (maximum 3-4 niveaux).'
    },
    {
      id: 'q207_3',
      question: 'Qu\'est-ce qu\'un mixin en SCSS ?',
      options: ['Une variable contenant plusieurs valeurs', 'Un bloc de styles réutilisable pouvant accepter des paramètres', 'Un sélecteur spécial', 'Un fichier SCSS importé'],
      correct: 1,
      explanation: 'Un mixin est défini avec @mixin et inclus avec @include. Il permet de réutiliser des groupes de déclarations CSS avec ou sans paramètres, évitant la duplication de code.'
    },
    {
      id: 'q207_4',
      question: 'Quelle est la syntaxe correcte pour inclure un mixin nommé "respond-to" avec un paramètre ?',
      options: ['@use respond-to(tablet)', '@include respond-to(tablet)', '@mixin respond-to(tablet)', '@extend respond-to(tablet)'],
      correct: 1,
      explanation: '@include appelle un mixin défini avec @mixin. @mixin sert à déclarer le mixin, @extend hérite d\'un sélecteur, et @use importe un module SCSS.'
    },
    {
      id: 'q207_5',
      question: 'Que fait le caractère & dans le nesting SCSS ?',
      options: ['Il crée un nouveau sélecteur', 'Il référence le sélecteur parent', 'Il ajoute un espace entre les sélecteurs', 'Il commente le code'],
      correct: 1,
      explanation: '& représente le sélecteur parent. Exemple : .btn { &:hover { } } compile en .btn:hover { }. Sans &, .btn { :hover { } } compilerait en .btn :hover { } (avec espace, ciblant les enfants).'
    },
    {
      id: 'q207_6',
      question: 'Quelle est la différence entre @extend et @mixin en SCSS ?',
      options: ['Aucune différence', '@extend hérite des styles d\'un sélecteur existant, @mixin copie un bloc de styles paramétrable', '@mixin est plus performant', '@extend accepte des paramètres'],
      correct: 1,
      explanation: '@extend regroupe les sélecteurs partageant les mêmes styles (moins de duplication CSS). @mixin copie les styles à chaque @include (permet les paramètres). @extend ne supporte pas les paramètres.'
    },
    {
      id: 'q207_7',
      question: 'Comment importer un fichier partiel SCSS nommé _variables.scss ?',
      options: ['@import "variables"', '@use "variables"', 'Les deux sont valides mais @use est recommandé', 'require("variables")'],
      correct: 2,
      explanation: '@import et @use peuvent tous deux importer un partiel (le _ et l\'extension sont optionnels). Cependant @use est recommandé car il encapsule les variables et évite les conflits de noms globaux. @import est déprécié.'
    },
    {
      id: 'q207_8',
      question: 'Un fichier SCSS commence par un underscore (_reset.scss). Que signifie cette convention ?',
      options: ['C\'est un fichier privé', 'C\'est un fichier partiel qui ne sera pas compilé seul mais importé dans d\'autres fichiers', 'C\'est un fichier de configuration', 'Le fichier est désactivé'],
      correct: 1,
      explanation: 'Le préfixe _ indique un fichier partiel SCSS. Le compilateur ne génère pas de fichier CSS séparé pour les partiels ; ils sont destinés à être importés dans d\'autres fichiers SCSS.'
    },
    {
      id: 'q207_9',
      question: 'SCSS supporte les opérations mathématiques. Quel résultat donne $base: 16px; font-size: $base * 1.5 ?',
      options: ['16px', '24px', '1.5px', 'Erreur de compilation'],
      correct: 1,
      explanation: 'SCSS peut effectuer des calculs : 16px * 1.5 = 24px. Les opérations sur les unités sont supportées. Pour les calculs impliquant des unités différentes, on utilise la fonction calc() CSS.'
    },
    {
      id: 'q207_10',
      question: 'Pourquoi est-il déconseillé d\'imbriquer plus de 3-4 niveaux en SCSS ?',
      options: ['SCSS ne le permet pas techniquement', 'Les sélecteurs CSS générés deviennent trop spécifiques et difficiles à surcharger', 'Cela provoque des erreurs de compilation', 'Le fichier devient trop volumineux'],
      correct: 1,
      explanation: 'Un nesting profond génère des sélecteurs CSS très longs et spécifiques (ex: .header .nav .list .item .link). Cela rend le CSS difficile à maintenir et à surcharger, et nuit aux performances du navigateur.'
    }
  ]
}
