export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

export const quizzes: Record<number, QuizQuestion[]> = {
  // Chapitre 216 : Bootstrap grid, containers, breakpoints
  216: [
    {
      id: 'q216_1',
      question: 'Combien de colonnes comporte la grille Bootstrap par défaut ?',
      options: ['8', '10', '12', '16'],
      correct: 2,
      explanation: 'La grille Bootstrap est basée sur 12 colonnes. Ce nombre est divisible par 2, 3, 4 et 6, offrant une grande flexibilité de mise en page (moitiés, tiers, quarts, sixièmes).'
    },
    {
      id: 'q216_2',
      question: 'Quelle est la différence entre .container et .container-fluid en Bootstrap ?',
      options: ['Aucune différence', '.container a une largeur maximale fixe par breakpoint, .container-fluid prend toujours 100% de la largeur', '.container-fluid est plus rapide', '.container ne fonctionne pas sur mobile'],
      correct: 1,
      explanation: '.container applique une largeur maximale qui change à chaque breakpoint (responsive par paliers). .container-fluid occupe toujours 100% de la largeur du viewport, quelle que soit la taille de l\'écran.'
    },
    {
      id: 'q216_3',
      question: 'Que signifie la classe col-md-6 en Bootstrap ?',
      options: ['6 pixels de largeur sur écran moyen', 'L\'élément occupe 6 colonnes (sur 12) à partir du breakpoint md (768px) et au-dessus', 'L\'élément a une marge de 6px', '6 éléments par ligne sur tablette'],
      correct: 1,
      explanation: 'col-md-6 signifie que l\'élément prend 6 colonnes sur 12 (soit 50% de la largeur) à partir de 768px (md). En dessous de md, il prend 100% par défaut. C\'est l\'approche mobile-first de Bootstrap.'
    },
    {
      id: 'q216_4',
      question: 'Quel est l\'ordre correct des breakpoints Bootstrap du plus petit au plus grand ?',
      options: ['sm, md, lg, xl, xxl', 'xs, sm, md, lg, xl', 'xs, sm, md, lg, xl, xxl', 'mobile, tablet, desktop, wide'],
      correct: 2,
      explanation: 'Les breakpoints Bootstrap 5 sont : xs (<576px, pas de préfixe), sm (>=576px), md (>=768px), lg (>=992px), xl (>=1200px), xxl (>=1400px).'
    },
    {
      id: 'q216_5',
      question: 'Un élément a les classes col-12 col-md-6 col-lg-4. Comment s\'affiche-t-il ?',
      options: ['Toujours en 4 colonnes', '100% sur mobile, 50% sur tablette, 33% sur desktop', '50% partout', 'Les classes se contredisent'],
      correct: 1,
      explanation: 'Mobile-first : col-12 (100%) par défaut, col-md-6 (50%) à partir de 768px, col-lg-4 (33.33%) à partir de 992px. Chaque classe s\'applique à partir de son breakpoint et remplace la précédente.'
    },
    {
      id: 'q216_6',
      question: 'Pourquoi faut-il placer les colonnes (.col-*) à l\'intérieur d\'un élément .row ?',
      options: ['C\'est facultatif', '.row applique un display: flex et des marges négatives qui compensent le padding des colonnes', 'Pour le SEO', '.row ajoute un fond coloré'],
      correct: 1,
      explanation: '.row crée un conteneur flex avec des marges négatives (-12px par défaut) qui annulent le padding des .col-*. Sans .row, les colonnes ont un padding supplémentaire et ne s\'alignent pas correctement.'
    },
    {
      id: 'q216_7',
      question: 'Comment créer un espace (gutter) entre les colonnes Bootstrap 5 ?',
      options: ['Avec margin sur les colonnes', 'Avec les classes utilitaires g-*, gx-*, gy-*', 'Avec padding-left et padding-right', 'Les gutters ne sont pas configurables'],
      correct: 1,
      explanation: 'Bootstrap 5 utilise les classes g-* (gutters horizontaux et verticaux), gx-* (horizontaux uniquement) et gy-* (verticaux uniquement). Les valeurs vont de 0 à 5. Exemple : g-3 pour un espacement moyen.'
    },
    {
      id: 'q216_8',
      question: 'Que fait la classe .offset-md-3 en Bootstrap ?',
      options: ['Réduit la largeur de 3 colonnes', 'Décale l\'élément de 3 colonnes vers la droite à partir du breakpoint md', 'Ajoute une marge de 3px', 'Cache l\'élément sur 3 colonnes'],
      correct: 1,
      explanation: '.offset-md-3 ajoute un margin-left de 25% (3/12) à partir du breakpoint md, décalant visuellement la colonne vers la droite. C\'est utile pour centrer ou positionner des colonnes.'
    },
    {
      id: 'q216_9',
      question: 'Quelle approche utilise Bootstrap pour son système de grille ?',
      options: ['CSS Grid', 'Flexbox', 'Float', 'Position absolute'],
      correct: 1,
      explanation: 'Bootstrap 5 utilise Flexbox pour son système de grille. Les .row sont des conteneurs flex et les .col-* sont des éléments flex. Cela permet l\'alignement vertical, la réorganisation et le dimensionnement flexible.'
    },
    {
      id: 'q216_10',
      question: 'Un développeur utilise .container-lg. Que se passe-t-il en dessous du breakpoint lg ?',
      options: ['La page ne s\'affiche pas', 'Le container prend 100% de la largeur (comme container-fluid)', 'Le container garde sa largeur fixe', 'Le container disparaît'],
      correct: 1,
      explanation: '.container-lg est fluide (100% de largeur) en dessous de 992px et applique une largeur maximale fixe à partir de lg (992px) et au-dessus. C\'est un compromis entre .container et .container-fluid.'
    }
  ],

  // Chapitre 217 : Bootstrap composants, navbar, cards, modals
  217: [
    {
      id: 'q217_1',
      question: 'Quelle classe Bootstrap crée un menu de navigation responsive qui se replie sur mobile ?',
      options: ['.nav', '.navbar', '.menu', '.navigation'],
      correct: 1,
      explanation: '.navbar crée une barre de navigation. Avec .navbar-expand-lg, elle affiche les liens en ligne sur desktop et un menu hamburger sur mobile. Il faut aussi un .navbar-toggler pour le bouton mobile.'
    },
    {
      id: 'q217_2',
      question: 'Comment créer une carte (card) Bootstrap avec une image en haut, un titre et du texte ?',
      options: ['.card > .card-header > .card-body', '.card > .card-img-top + .card-body > (.card-title + .card-text)', '.card > .card-content > .card-image', '.panel > .panel-body > img'],
      correct: 1,
      explanation: 'La structure d\'une card Bootstrap : .card contient .card-img-top (image), puis .card-body qui contient .card-title (titre) et .card-text (texte). Les cards sont des composants flexibles et extensibles.'
    },
    {
      id: 'q217_3',
      question: 'Quel attribut data-bs-* permet d\'ouvrir un modal Bootstrap sans JavaScript personnalisé ?',
      options: ['data-bs-open="modal"', 'data-bs-toggle="modal"', 'data-bs-show="modal"', 'data-bs-action="modal"'],
      correct: 1,
      explanation: 'data-bs-toggle="modal" sur un bouton, combiné avec data-bs-target="#monModal", ouvre le modal sans écrire de JavaScript. Bootstrap utilise ces attributs data-bs-* pour initialiser les composants automatiquement.'
    },
    {
      id: 'q217_4',
      question: 'Quelle est la structure correcte d\'un modal Bootstrap ?',
      options: ['.modal > .modal-content', '.modal > .modal-dialog > .modal-content > (.modal-header + .modal-body + .modal-footer)', '.modal > .modal-body', '.modal-wrapper > .modal > .modal-text'],
      correct: 1,
      explanation: 'Un modal Bootstrap a une structure en couches : .modal (overlay) > .modal-dialog (positionnement) > .modal-content (contenu) > .modal-header, .modal-body, .modal-footer (sections).'
    },
    {
      id: 'q217_5',
      question: 'Comment ajouter un badge "Nouveau" à côté d\'un texte avec Bootstrap ?',
      options: ['<span class="tag">Nouveau</span>', '<span class="badge bg-primary">Nouveau</span>', '<span class="label">Nouveau</span>', '<span class="chip">Nouveau</span>'],
      correct: 1,
      explanation: 'La classe .badge crée un petit indicateur. On y ajoute une classe de couleur (bg-primary, bg-danger, etc.). Les badges peuvent aussi être arrondis avec .rounded-pill.'
    },
    {
      id: 'q217_6',
      question: 'Quel composant Bootstrap permet d\'afficher des messages d\'alerte temporaires (succès, erreur, etc.) ?',
      options: ['.notification', '.alert', '.toast', '.message'],
      correct: 1,
      explanation: '.alert avec des variantes de couleur (.alert-success, .alert-danger, .alert-warning) crée des messages d\'alerte. On peut les rendre fermables avec .alert-dismissible et un bouton .btn-close.'
    },
    {
      id: 'q217_7',
      question: 'Comment rendre un bouton Bootstrap désactivé ?',
      options: ['class="btn btn-primary inactive"', 'class="btn btn-primary disabled" + attribut disabled', 'class="btn btn-primary off"', 'style="pointer-events: none"'],
      correct: 1,
      explanation: 'Pour les <button>, l\'attribut disabled suffit. Pour les <a>, on utilise la classe .disabled (car <a> ne supporte pas l\'attribut disabled). L\'ajout de aria-disabled="true" améliore l\'accessibilité.'
    },
    {
      id: 'q217_8',
      question: 'Quel composant Bootstrap affiche un menu déroulant de navigation ?',
      options: ['.nav-dropdown', '.dropdown', '.select-menu', '.popover'],
      correct: 1,
      explanation: '.dropdown est le conteneur avec un bouton .dropdown-toggle (data-bs-toggle="dropdown") et un .dropdown-menu contenant des .dropdown-item. Il se positionne automatiquement avec Popper.js.'
    },
    {
      id: 'q217_9',
      question: 'Un développeur veut empiler des cards de même hauteur sur une ligne. Quelle classe Bootstrap utiliser ?',
      options: ['.card-deck', '.card-group', '.row avec .col et .h-100 sur les cards', '.card-stack'],
      correct: 2,
      explanation: 'En Bootstrap 5, on utilise le système de grille (.row + .col-*) avec .h-100 sur la .card pour qu\'elles prennent toute la hauteur. .card-deck et .card-columns ont été supprimés en Bootstrap 5.'
    },
    {
      id: 'q217_10',
      question: 'Quel est le rôle de l\'attribut aria-label sur un bouton de fermeture d\'un modal Bootstrap ?',
      options: ['Il ajoute un tooltip', 'Il fournit un texte descriptif pour les lecteurs d\'écran (accessibilité)', 'Il change la langue du bouton', 'Il anime le bouton'],
      correct: 1,
      explanation: 'aria-label="Fermer" permet aux utilisateurs de lecteurs d\'écran de comprendre la fonction du bouton même s\'il n\'affiche qu\'une icône X. Les attributs ARIA sont essentiels pour l\'accessibilité web.'
    }
  ],

  // Chapitre 218 : Interface Figma, frames, composants
  218: [
    {
      id: 'q218_1',
      question: 'Qu\'est-ce qu\'un frame dans Figma ?',
      options: ['Un calque d\'image', 'Un conteneur redimensionnable servant de base pour les designs (pages, sections, composants)', 'Un outil de dessin', 'Un filtre visuel'],
      correct: 1,
      explanation: 'Un frame est le conteneur fondamental de Figma. Il peut représenter un écran (ex: 1440x900), une section ou un composant. Les frames supportent les contraintes, l\'auto-layout et le clipping.'
    },
    {
      id: 'q218_2',
      question: 'Quelle est la différence entre un composant et une instance dans Figma ?',
      options: ['Aucune différence', 'Le composant est le modèle original (source), l\'instance est une copie liée qui se met à jour quand le composant change', 'L\'instance est le modèle, le composant est la copie', 'Les instances sont des images statiques'],
      correct: 1,
      explanation: 'Un composant (losange violet) est le master. Ses instances (losange vide) héritent de ses propriétés. Modifier le composant met à jour toutes ses instances. Les instances peuvent surcharger certaines propriétés localement.'
    },
    {
      id: 'q218_3',
      question: 'À quoi sert l\'Auto Layout dans Figma ?',
      options: ['À animer les éléments', 'À disposer automatiquement les éléments enfants avec espacement et direction, similaire à Flexbox', 'À générer du code HTML', 'À redimensionner les images'],
      correct: 1,
      explanation: 'L\'Auto Layout fonctionne comme Flexbox en CSS : il organise les éléments enfants horizontalement ou verticalement avec un espacement uniforme, du padding et un redimensionnement automatique.'
    },
    {
      id: 'q218_4',
      question: 'Qu\'est-ce qu\'une variante (variant) de composant dans Figma ?',
      options: ['Une copie indépendante du composant', 'Un ensemble de versions d\'un même composant (ex: bouton primaire, secondaire, désactivé) regroupées dans un component set', 'Un plugin Figma', 'Un style de texte'],
      correct: 1,
      explanation: 'Les variantes permettent de regrouper les différents états d\'un composant (taille, couleur, état) dans un seul component set. On peut ensuite choisir la variante directement dans le panneau de propriétés.'
    },
    {
      id: 'q218_5',
      question: 'Comment créer un composant réutilisable dans Figma ?',
      options: ['Copier-coller l\'élément', 'Sélectionner l\'élément et utiliser le raccourci Ctrl/Cmd + Alt + K', 'Exporter en PNG', 'Verrouiller l\'élément'],
      correct: 1,
      explanation: 'On sélectionne un frame ou groupe et on le convertit en composant avec Ctrl/Cmd + Alt + K ou via le menu contextuel. L\'icône passe au losange violet, indiquant qu\'il est un composant master.'
    },
    {
      id: 'q218_6',
      question: 'Quel outil Figma permet de créer un prototype interactif avec des transitions entre pages ?',
      options: ['Design', 'Prototype', 'Inspect', 'Dev Mode'],
      correct: 1,
      explanation: 'L\'onglet Prototype permet de connecter des frames via des interactions (clic, survol, etc.) avec des transitions animées. On peut ensuite prévisualiser le flux avec le bouton Play.'
    },
    {
      id: 'q218_7',
      question: 'Quelle fonctionnalité Figma permet de partager des couleurs, typographies et effets entre plusieurs fichiers ?',
      options: ['Les pages', 'Les styles et les bibliothèques partagées', 'Les exports', 'Les commentaires'],
      correct: 1,
      explanation: 'Les styles (couleurs, textes, effets, grilles) et les bibliothèques de composants peuvent être publiés et partagés entre fichiers et équipes, garantissant la cohérence du design system.'
    },
    {
      id: 'q218_8',
      question: 'Quelle est la différence entre un groupe et un frame dans Figma ?',
      options: ['Aucune différence', 'Un frame a ses propres dimensions et peut clipper son contenu, un groupe s\'adapte à son contenu', 'Un groupe est plus performant', 'Un frame ne peut pas contenir d\'images'],
      correct: 1,
      explanation: 'Un frame a des dimensions propres et peut masquer le contenu qui dépasse (clip content). Un groupe s\'ajuste automatiquement à la taille de ses enfants et ne peut pas les clipper.'
    },
    {
      id: 'q218_9',
      question: 'Comment exporter les propriétés CSS d\'un élément depuis Figma ?',
      options: ['Clic droit > Copy CSS', 'Utiliser l\'onglet Inspect ou Dev Mode pour voir et copier les propriétés CSS', 'Exporter en HTML', 'Ce n\'est pas possible dans Figma'],
      correct: 1,
      explanation: 'L\'onglet Inspect (ou Dev Mode) affiche les propriétés CSS (dimensions, couleurs, typographie, espacement) d\'un élément sélectionné. Les développeurs peuvent copier directement le code CSS.'
    },
    {
      id: 'q218_10',
      question: 'Pourquoi est-il important d\'utiliser des contraintes (constraints) dans Figma ?',
      options: ['Pour verrouiller les calques', 'Pour définir comment un élément se repositionne quand son frame parent est redimensionné (comportement responsive)', 'Pour limiter les modifications', 'Pour optimiser les performances'],
      correct: 1,
      explanation: 'Les contraintes définissent l\'ancrage d\'un élément par rapport à son frame parent (gauche, droite, centre, stretch). Quand le frame est redimensionné, l\'élément suit les règles de contrainte, simulant le responsive.'
    }
  ],

  // Chapitre 219 : DevTools, Elements, Console, Network
  219: [
    {
      id: 'q219_1',
      question: 'Quel raccourci clavier ouvre les DevTools du navigateur (Chrome/Firefox) ?',
      options: ['Ctrl + D', 'F12 ou Ctrl + Shift + I', 'Ctrl + Alt + D', 'F5'],
      correct: 1,
      explanation: 'F12 ou Ctrl + Shift + I (Cmd + Option + I sur Mac) ouvre les DevTools. Ctrl + Shift + C permet d\'ouvrir directement l\'inspecteur d\'éléments avec le sélecteur actif.'
    },
    {
      id: 'q219_2',
      question: 'Dans l\'onglet Elements des DevTools, que peut-on modifier en direct ?',
      options: ['Uniquement le texte', 'Le HTML, le CSS, les attributs et la structure DOM en temps réel', 'Uniquement les couleurs', 'Rien, c\'est en lecture seule'],
      correct: 1,
      explanation: 'L\'onglet Elements permet de modifier le HTML (double-clic), les styles CSS (panneau Styles), les attributs, et même de supprimer ou déplacer des éléments. Les modifications sont temporaires (perdues au rechargement).'
    },
    {
      id: 'q219_3',
      question: 'Que montre l\'onglet Network des DevTools ?',
      options: ['La connexion Wi-Fi', 'Toutes les requêtes HTTP effectuées par la page (fichiers, API, images, scripts)', 'Les cookies uniquement', 'La bande passante disponible'],
      correct: 1,
      explanation: 'L\'onglet Network affiche chaque requête HTTP avec : URL, méthode, code de statut, taille, durée, en-têtes et corps de la réponse. C\'est essentiel pour déboguer les appels API et les problèmes de performance.'
    },
    {
      id: 'q219_4',
      question: 'Comment tester le rendu d\'une page sur différentes tailles d\'écran avec les DevTools ?',
      options: ['Redimensionner la fenêtre du navigateur', 'Activer le mode responsive/device toolbar (Ctrl + Shift + M)', 'Changer la résolution de l\'écran', 'Ce n\'est pas possible dans les DevTools'],
      correct: 1,
      explanation: 'La Device Toolbar (icône téléphone/tablette ou Ctrl + Shift + M) simule différents appareils : dimensions d\'écran, user agent et même le touch. On peut choisir des appareils prédéfinis ou des dimensions personnalisées.'
    },
    {
      id: 'q219_5',
      question: 'Quelle méthode de la Console permet d\'afficher des données sous forme de tableau ?',
      options: ['console.log()', 'console.table()', 'console.list()', 'console.format()'],
      correct: 1,
      explanation: 'console.table() affiche un tableau ou un objet sous forme de tableau interactif dans la console. C\'est beaucoup plus lisible que console.log() pour les données structurées.'
    },
    {
      id: 'q219_6',
      question: 'Comment identifier un fichier CSS ou JavaScript qui bloque le rendu de la page ?',
      options: ['Dans l\'onglet Elements', 'Dans l\'onglet Network en filtrant par type et en observant le waterfall', 'Dans l\'onglet Application', 'Ce n\'est pas possible'],
      correct: 1,
      explanation: 'L\'onglet Network montre le waterfall (cascade de chargement). Les fichiers CSS et JS sans defer/async bloquent le rendu. L\'onglet Performance peut aussi montrer les ressources render-blocking.'
    },
    {
      id: 'q219_7',
      question: 'À quoi sert le panneau "Computed" dans l\'onglet Elements des DevTools ?',
      options: ['À voir le JavaScript compilé', 'À voir les styles CSS finaux appliqués après cascade, héritage et spécificité (box model inclus)', 'À calculer les performances', 'À voir les animations'],
      correct: 1,
      explanation: 'Le panneau Computed montre les valeurs CSS réellement appliquées après résolution des conflits de cascade et spécificité. Il affiche aussi le box model visuel (content, padding, border, margin).'
    },
    {
      id: 'q219_8',
      question: 'Comment simuler un état :hover sur un élément dans les DevTools sans survoler avec la souris ?',
      options: ['Ce n\'est pas possible', 'Dans le panneau Styles, cliquer sur :hov pour forcer les pseudo-classes', 'Écrire du JavaScript dans la Console', 'Modifier le HTML'],
      correct: 1,
      explanation: 'Le bouton :hov (ou Force element state) dans le panneau Styles permet de forcer :hover, :active, :focus et :visited sur un élément sélectionné pour voir et modifier les styles associés.'
    },
    {
      id: 'q219_9',
      question: 'Un développeur voit une erreur CORS dans la Console. Que signifie-t-elle ?',
      options: ['Le CSS est invalide', 'Le serveur refuse la requête cross-origin car les en-têtes CORS ne sont pas configurés', 'Le JavaScript a une erreur de syntaxe', 'Le certificat SSL est expiré'],
      correct: 1,
      explanation: 'CORS (Cross-Origin Resource Sharing) est une politique de sécurité du navigateur. Si le serveur n\'inclut pas les en-têtes Access-Control-Allow-Origin appropriés, le navigateur bloque la réponse de la requête cross-origin.'
    },
    {
      id: 'q219_10',
      question: 'Comment utiliser les DevTools pour trouver pourquoi un élément n\'est pas visible à l\'écran ?',
      options: ['Regarder uniquement le HTML', 'Inspecter l\'élément et vérifier dans Computed : display, visibility, opacity, dimensions, overflow du parent, et position dans le layout', 'Désactiver tout le CSS', 'Ce n\'est pas possible'],
      correct: 1,
      explanation: 'Un élément invisible peut avoir : display: none, visibility: hidden, opacity: 0, des dimensions nulles, un overflow: hidden sur le parent, ou être positionné hors écran. Le panneau Computed permet de vérifier chacune de ces propriétés.'
    }
  ],

  // Chapitre 220 : Attributs data-*, dataset API
  220: [
    {
      id: 'q220_1',
      question: 'Quelle est la syntaxe correcte pour un attribut data personnalisé en HTML ?',
      options: ['custom-id="42"', 'data-id="42"', 'attr-id="42"', 'id-data="42"'],
      correct: 1,
      explanation: 'Les attributs personnalisés doivent commencer par data- suivi d\'au moins un caractère (ex: data-id, data-user-name, data-color). C\'est le standard HTML5 pour stocker des données sur les éléments.'
    },
    {
      id: 'q220_2',
      question: 'Comment accéder à la valeur de data-user-id="42" en JavaScript ?',
      options: ['element.data.userId', 'element.dataset.userId', 'element.getAttribute("userId")', 'element.userData.id'],
      correct: 1,
      explanation: 'Le dataset API convertit les noms data-kebab-case en camelCase : data-user-id devient element.dataset.userId. On peut aussi utiliser element.getAttribute("data-user-id") qui garde le format original.'
    },
    {
      id: 'q220_3',
      question: 'Pourquoi utiliser des attributs data-* plutôt que des attributs personnalisés inventés ?',
      options: ['C\'est plus rapide', 'C\'est le standard HTML5 : les attributs data-* sont valides, les autres provoquent des erreurs de validation', 'C\'est plus sécurisé', 'Aucune raison particulière'],
      correct: 1,
      explanation: 'Les attributs data-* sont le seul mécanisme standard HTML5 pour ajouter des données personnalisées aux éléments. Les attributs inventés ne sont pas valides et peuvent entrer en conflit avec de futurs attributs HTML.'
    },
    {
      id: 'q220_4',
      question: 'Quel est le type de la valeur retournée par element.dataset.prix quand data-prix="29.99" ?',
      options: ['number', 'float', 'string', 'object'],
      correct: 2,
      explanation: 'Les valeurs du dataset sont toujours des chaînes de caractères (comme tous les attributs HTML). Pour obtenir un nombre, il faut convertir : parseFloat(element.dataset.prix) ou Number(element.dataset.prix).'
    },
    {
      id: 'q220_5',
      question: 'Comment modifier un attribut data-* en JavaScript ?',
      options: ['element.dataset.role = "admin"', 'element.data.role = "admin"', 'element.setData("role", "admin")', 'data.element.role = "admin"'],
      correct: 0,
      explanation: 'On peut lire et écrire via dataset : element.dataset.role = "admin" ajoute ou modifie l\'attribut data-role="admin" sur l\'élément HTML. C\'est l\'approche la plus directe et lisible.'
    },
    {
      id: 'q220_6',
      question: 'Comment sélectionner tous les éléments ayant l\'attribut data-active="true" en CSS ?',
      options: ['.data-active', '#data-active', '[data-active="true"]', 'data-active:true'],
      correct: 2,
      explanation: 'Le sélecteur d\'attribut [data-active="true"] cible les éléments avec cet attribut et cette valeur. On peut aussi utiliser [data-active] pour cibler tous les éléments qui ont cet attribut, quelle que soit la valeur.'
    },
    {
      id: 'q220_7',
      question: 'Dans un contexte de délégation d\'événements, comment un attribut data-* est-il utile ?',
      options: ['Il accélère les événements', 'Il permet de stocker des informations sur chaque élément (ID, action, état) que le gestionnaire d\'événement peut lire via event.target.dataset', 'Il empêche la propagation', 'Il n\'est pas utile pour la délégation'],
      correct: 1,
      explanation: 'En délégation, on attache un seul écouteur au parent. Quand un enfant est cliqué, event.target.dataset permet de récupérer les données associées (ex: data-product-id, data-action) sans stocker d\'état en JavaScript.'
    },
    {
      id: 'q220_8',
      question: 'Peut-on stocker des données complexes (objets, tableaux) dans un attribut data-* ?',
      options: ['Oui, directement', 'Non, mais on peut stocker du JSON sérialisé et le parser avec JSON.parse()', 'Non, c\'est impossible', 'Oui, avec data-object'],
      correct: 1,
      explanation: 'Les attributs HTML sont toujours des chaînes. On peut y stocker du JSON : data-config=\'{"color":"red","size":3}\' puis JSON.parse(element.dataset.config). Attention aux guillemets et à la taille des données.'
    },
    {
      id: 'q220_9',
      question: 'Comment supprimer un attribut data-* d\'un élément en JavaScript ?',
      options: ['element.dataset.nom = null', 'delete element.dataset.nom', 'element.removeData("nom")', 'element.dataset.nom = undefined'],
      correct: 1,
      explanation: 'L\'opérateur delete supprime la propriété du dataset et retire l\'attribut data-nom de l\'élément HTML. On peut aussi utiliser element.removeAttribute("data-nom").'
    },
    {
      id: 'q220_10',
      question: 'Un développeur stocke des informations sensibles (token, mot de passe) dans des attributs data-*. Quel est le problème ?',
      options: ['Aucun problème', 'Les attributs data-* sont visibles dans le code source HTML et accessibles par n\'importe quel script sur la page, compromettant la sécurité', 'Les attributs data-* sont chiffrés', 'Le navigateur bloque l\'accès'],
      correct: 1,
      explanation: 'Les attributs data-* font partie du DOM et sont visibles dans le code source (Inspecter). N\'importe quel script (y compris malveillant via XSS) peut les lire. Ne jamais y stocker de données sensibles.'
    }
  ],

  // Chapitre 221 : React, JSX, props, state, hooks
  221: [
    {
      id: 'q221_1',
      question: 'Qu\'est-ce que JSX en React ?',
      options: ['Un langage de programmation différent de JavaScript', 'Une extension syntaxique de JavaScript qui permet d\'écrire du HTML dans le code JavaScript', 'Un framework CSS', 'Un format de données comme JSON'],
      correct: 1,
      explanation: 'JSX est une syntaxe qui ressemble au HTML mais qui est transformée en appels JavaScript (React.createElement). Elle permet d\'écrire l\'interface utilisateur de manière déclarative dans les composants React.'
    },
    {
      id: 'q221_2',
      question: 'Quelle est la différence entre props et state dans un composant React ?',
      options: ['Aucune différence', 'Les props sont passées par le parent et en lecture seule, le state est interne au composant et modifiable', 'Le state est passé par le parent', 'Les props sont modifiables par le composant'],
      correct: 1,
      explanation: 'Les props sont des données reçues du composant parent (immuables pour le composant enfant). Le state est un état interne géré par le composant lui-même via useState, qui déclenche un re-render quand il change.'
    },
    {
      id: 'q221_3',
      question: 'Que retourne le hook useState() ?',
      options: ['Uniquement la valeur de l\'état', 'Un tableau avec la valeur actuelle et une fonction pour la mettre à jour', 'Un objet avec get et set', 'Une Promise'],
      correct: 1,
      explanation: 'useState(initialValue) retourne [value, setValue]. On utilise le destructuring : const [count, setCount] = useState(0). setCount déclenche un re-render du composant avec la nouvelle valeur.'
    },
    {
      id: 'q221_4',
      question: 'Pourquoi chaque élément d\'une liste rendue avec .map() en React doit-il avoir une prop key unique ?',
      options: ['Pour le CSS', 'Pour que React puisse identifier efficacement quels éléments ont changé, été ajoutés ou supprimés', 'C\'est optionnel, juste une bonne pratique', 'Pour l\'accessibilité'],
      correct: 1,
      explanation: 'La prop key permet à React d\'optimiser le rendu en identifiant chaque élément de la liste de manière unique. Sans key stable, React doit recréer tous les éléments à chaque changement au lieu de mettre à jour seulement ceux qui ont changé.'
    },
    {
      id: 'q221_5',
      question: 'Quel hook React est utilisé pour exécuter des effets de bord (appel API, abonnement, manipulation du DOM) ?',
      options: ['useState', 'useEffect', 'useCallback', 'useMemo'],
      correct: 1,
      explanation: 'useEffect permet d\'exécuter du code après le rendu : appels API, abonnements, timers, manipulation directe du DOM. Le tableau de dépendances contrôle quand l\'effet se réexécute.'
    },
    {
      id: 'q221_6',
      question: 'Que se passe-t-il si on modifie le state directement (state.count = 5) au lieu d\'utiliser setState ?',
      options: ['La modification est appliquée normalement', 'React ne détecte pas le changement et ne re-render pas le composant', 'Une erreur est levée', 'Le composant est supprimé'],
      correct: 1,
      explanation: 'Modifier le state directement ne déclenche pas de re-render. React doit être notifié via setState/setCount pour comparer l\'ancien et le nouveau state et mettre à jour le DOM. C\'est un principe fondamental de React.'
    },
    {
      id: 'q221_7',
      question: 'Comment passer une fonction en prop à un composant enfant en React ?',
      options: ['<Enfant action="maFonction()" />', '<Enfant action={maFonction} />', '<Enfant action={maFonction()} />', '<Enfant action=maFonction />'],
      correct: 1,
      explanation: 'On passe la référence de la fonction sans les parenthèses : action={maFonction}. Avec les parenthèses {maFonction()}, la fonction serait exécutée immédiatement au rendu au lieu d\'être passée comme callback.'
    },
    {
      id: 'q221_8',
      question: 'Que fait useEffect avec un tableau de dépendances vide [] ?',
      options: ['L\'effet s\'exécute à chaque rendu', 'L\'effet s\'exécute uniquement au montage du composant (équivalent de componentDidMount)', 'L\'effet ne s\'exécute jamais', 'L\'effet s\'exécute au démontage uniquement'],
      correct: 1,
      explanation: 'Un tableau de dépendances vide [] signifie que l\'effet n\'a aucune dépendance : il s\'exécute une seule fois après le premier rendu. La fonction de cleanup (return) s\'exécute au démontage.'
    },
    {
      id: 'q221_9',
      question: 'Pourquoi React utilise-t-il className au lieu de class en JSX ?',
      options: ['C\'est une convention de nommage', 'Parce que class est un mot réservé en JavaScript pour déclarer des classes ES6', 'Pour des raisons de performance', 'class n\'est pas valide en HTML'],
      correct: 1,
      explanation: 'En JavaScript, class est un mot-clé réservé (class MaClasse {}). JSX étant du JavaScript, il utilise className pour l\'attribut HTML class. De même, for devient htmlFor.'
    },
    {
      id: 'q221_10',
      question: 'Un composant affiche un compteur mais le clic ne met pas à jour l\'affichage. Le code est : let count = 0; return <button onClick={() => count++}>{count}</button>. Quel est le problème ?',
      options: ['onClick est mal écrit', 'count devrait utiliser useState au lieu d\'une variable locale pour déclencher un re-render', 'Il manque un return', 'Le bouton est désactivé'],
      correct: 1,
      explanation: 'Une variable locale (let count) ne déclenche pas de re-render quand elle change. Il faut utiliser const [count, setCount] = useState(0) et setCount(count + 1). Seul le changement de state ou de props provoque un nouveau rendu.'
    }
  ],

  // Chapitre 222 : React Router, routes, params, navigation
  222: [
    {
      id: 'q222_1',
      question: 'Quel composant React Router enveloppe l\'application pour activer le routing ?',
      options: ['<Router>', '<BrowserRouter>', '<RouteProvider>', '<NavigationProvider>'],
      correct: 1,
      explanation: '<BrowserRouter> utilise l\'API History du navigateur pour gérer les URL propres (sans #). Il doit envelopper l\'ensemble de l\'application, généralement dans index.js ou App.js.'
    },
    {
      id: 'q222_2',
      question: 'Comment définir une route avec un paramètre dynamique dans React Router v6 ?',
      options: ['<Route path="/user/:id">', '<Route path="/user/{id}">', '<Route path="/user/$id">', '<Route path="/user/[id]">'],
      correct: 0,
      explanation: 'Le préfixe : définit un paramètre dynamique en React Router : /user/:id matche /user/42, /user/abc, etc. On récupère la valeur avec le hook useParams() : const { id } = useParams().'
    },
    {
      id: 'q222_3',
      question: 'Quel hook React Router permet de naviguer programmatiquement (sans clic sur un lien) ?',
      options: ['useHistory()', 'useNavigate()', 'useRedirect()', 'useRouter()'],
      correct: 1,
      explanation: 'En React Router v6, useNavigate() retourne une fonction navigate. Exemple : const navigate = useNavigate(); navigate("/dashboard"). useHistory() était utilisé en v5.'
    },
    {
      id: 'q222_4',
      question: 'Quelle est la différence entre <Link> et <a href> dans une application React ?',
      options: ['Aucune différence', '<Link> effectue une navigation côté client sans recharger la page, <a href> provoque un rechargement complet', '<a href> est plus rapide', '<Link> ne fonctionne pas avec les URL externes'],
      correct: 1,
      explanation: '<Link to="/page"> utilise le routing côté client : seul le composant change, pas de rechargement de page. <a href="/page"> provoque une requête HTTP complète et recharge toute l\'application, perdant le state React.'
    },
    {
      id: 'q222_5',
      question: 'Comment récupérer un paramètre d\'URL (ex: /product/42) dans un composant React Router v6 ?',
      options: ['this.props.params.id', 'const { id } = useParams()', 'const id = window.location.id', 'const id = Route.params.id'],
      correct: 1,
      explanation: 'useParams() est un hook qui retourne un objet contenant les paramètres dynamiques de la route. Si la route est /product/:id et l\'URL /product/42, useParams() retourne { id: "42" }.'
    },
    {
      id: 'q222_6',
      question: 'Comment créer une route "catch-all" pour une page 404 en React Router v6 ?',
      options: ['<Route path="404">', '<Route path="*" element={<NotFound />} />', '<Route default element={<NotFound />} />', '<Route path="error">'],
      correct: 1,
      explanation: 'path="*" correspond à toute URL qui ne matche aucune autre route définie. Il doit être placé en dernier dans la liste des routes pour servir de fallback (page 404).'
    },
    {
      id: 'q222_7',
      question: 'Comment créer des routes imbriquées (nested routes) en React Router v6 ?',
      options: ['En imbriquant des <BrowserRouter>', 'En plaçant des <Route> enfants et en utilisant <Outlet /> dans le composant parent pour afficher le contenu enfant', 'En utilisant des iframes', 'Les routes imbriquées ne sont pas supportées'],
      correct: 1,
      explanation: 'Les routes enfants sont définies à l\'intérieur d\'un <Route> parent. Le composant parent utilise <Outlet /> pour indiquer où le contenu de la route enfant doit être rendu. C\'est idéal pour les layouts partagés.'
    },
    {
      id: 'q222_8',
      question: 'Quel hook React Router permet de lire les query parameters (ex: /search?q=react) ?',
      options: ['useParams()', 'useSearchParams()', 'useQuery()', 'useLocation().query'],
      correct: 1,
      explanation: 'useSearchParams() retourne un objet URLSearchParams et une fonction pour le modifier. Exemple : const [searchParams] = useSearchParams(); searchParams.get("q") retourne "react".'
    },
    {
      id: 'q222_9',
      question: 'Comment protéger une route pour qu\'elle ne soit accessible qu\'aux utilisateurs connectés ?',
      options: ['Avec un attribut protected sur la route', 'En créant un composant wrapper qui vérifie l\'authentification et redirige sinon', 'React Router a un système d\'authentification intégré', 'En cachant le lien dans la navigation'],
      correct: 1,
      explanation: 'On crée un composant PrivateRoute/ProtectedRoute qui vérifie si l\'utilisateur est authentifié. Si oui, il affiche le contenu (children ou <Outlet />). Sinon, il redirige vers /login avec <Navigate to="/login" />.'
    },
    {
      id: 'q222_10',
      question: 'Quel composant React Router v6 effectue une redirection déclarative ?',
      options: ['<Redirect to="/login" />', '<Navigate to="/login" />', '<Forward to="/login" />', '<GoTo path="/login" />'],
      correct: 1,
      explanation: 'En React Router v6, <Navigate to="/login" /> remplace <Redirect> de la v5. Il peut être utilisé dans le JSX pour rediriger conditionnellement. L\'option replace empêche l\'ajout dans l\'historique.'
    }
  ]
}
