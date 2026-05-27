export interface ExamQuestion {
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

export const finalExamQuestions: ExamQuestion[] = [
  {
    id: 'ex1_1',
    question: 'Que signifie l\'acronyme HTML ?',
    options: ['HyperText Markup Language', 'High Technical Modern Language', 'HyperTransfer Markup Logic', 'Home Tool Markup Language'],
    correct: 0,
    explanation: 'HTML signifie HyperText Markup Language. C\'est le langage de balisage standard utilisé pour structurer le contenu des pages web.'
  },
  {
    id: 'ex1_2',
    question: 'Quelle balise HTML est utilisée pour créer un lien hypertexte ?',
    options: ['<link>', '<href>', '<a>', '<url>'],
    correct: 2,
    explanation: 'La balise <a> (anchor) permet de créer des liens hypertextes. L\'attribut href définit l\'URL de destination.'
  },
  {
    id: 'ex1_3',
    question: 'Quelle est la différence entre les balises <div> et <span> ?',
    options: ['<div> est inline et <span> est block', '<div> est block et <span> est inline', 'Elles sont identiques', '<span> ne peut contenir que du texte'],
    correct: 1,
    explanation: '<div> est un élément de type block (prend toute la largeur) tandis que <span> est un élément inline (occupe seulement l\'espace nécessaire).'
  },
  {
    id: 'ex1_4',
    question: 'Quel attribut HTML rend une image accessible aux lecteurs d\'écran ?',
    options: ['title', 'alt', 'description', 'aria-text'],
    correct: 1,
    explanation: 'L\'attribut alt fournit un texte alternatif qui décrit l\'image. Il est lu par les lecteurs d\'écran et affiché si l\'image ne charge pas.'
  },
  {
    id: 'ex1_5',
    question: 'Quelle propriété CSS permet de changer la couleur du texte ?',
    options: ['text-color', 'font-color', 'color', 'foreground'],
    correct: 2,
    explanation: 'La propriété CSS color définit la couleur du texte d\'un élément. text-color et font-color n\'existent pas en CSS.'
  },
  {
    id: 'ex1_6',
    question: 'Quel sélecteur CSS cible un élément avec l\'id "header" ?',
    options: ['.header', '#header', 'header', '*header'],
    correct: 1,
    explanation: 'Le sélecteur # (dièse) cible un élément par son id. Le . (point) cible par classe, et le nom seul cible par balise.'
  },
  {
    id: 'ex1_7',
    question: 'Quelle est la bonne syntaxe pour inclure une feuille de style externe ?',
    options: ['<style src="style.css">', '<link rel="stylesheet" href="style.css">', '<css href="style.css">', '<stylesheet>style.css</stylesheet>'],
    correct: 1,
    explanation: 'La balise <link> avec rel="stylesheet" et href pointant vers le fichier CSS est la méthode standard pour lier une feuille de style externe.'
  },
  {
    id: 'ex1_8',
    question: 'Que fait la propriété CSS box-sizing: border-box ?',
    options: ['Ajoute une bordure automatiquement', 'Inclut padding et border dans la largeur/hauteur totale', 'Supprime les marges', 'Centre l\'élément dans sa boîte parente'],
    correct: 1,
    explanation: 'Avec border-box, le padding et la bordure sont inclus dans la largeur et la hauteur définies, ce qui simplifie le calcul des dimensions.'
  },
  {
    id: 'ex1_9',
    question: 'Quelle balise HTML5 définit une section de navigation ?',
    options: ['<navigation>', '<nav>', '<menu>', '<links>'],
    correct: 1,
    explanation: 'La balise sémantique <nav> définit un bloc de navigation contenant des liens vers d\'autres pages ou sections du site.'
  },
  {
    id: 'ex1_10',
    question: 'Comment centrer horizontalement un élément block avec CSS ?',
    options: ['text-align: center', 'margin: 0 auto', 'align: center', 'position: center'],
    correct: 1,
    explanation: 'margin: 0 auto applique des marges automatiques à gauche et à droite, centrant ainsi un élément block ayant une largeur définie.'
  },
  {
    id: 'ex1_11',
    question: 'Quelle unité CSS est relative à la taille de la police de l\'élément parent ?',
    options: ['px', 'rem', 'em', 'vh'],
    correct: 2,
    explanation: 'L\'unité em est relative à la taille de police de l\'élément parent. rem est relative à la taille de police de l\'élément racine (html).'
  },
  {
    id: 'ex1_12',
    question: 'Quelle propriété CSS crée un espace entre le contenu et la bordure ?',
    options: ['margin', 'padding', 'spacing', 'gap'],
    correct: 1,
    explanation: 'Le padding crée un espace intérieur entre le contenu et la bordure. Le margin crée un espace extérieur autour de l\'élément.'
  },
  {
    id: 'ex1_13',
    question: 'Quel est le rôle de la balise <meta charset="UTF-8"> ?',
    options: ['Définir le titre de la page', 'Spécifier l\'encodage des caractères', 'Activer le mode responsive', 'Lier un fichier JavaScript'],
    correct: 1,
    explanation: 'Cette balise spécifie l\'encodage UTF-8 qui supporte les caractères spéciaux et accentués de la plupart des langues.'
  },
  {
    id: 'ex1_14',
    question: 'Quelle propriété CSS permet d\'utiliser Flexbox ?',
    options: ['display: flex', 'display: grid', 'layout: flexbox', 'flex: enable'],
    correct: 0,
    explanation: 'display: flex active le modèle de mise en page Flexbox sur un conteneur, permettant d\'aligner et distribuer ses enfants.'
  },
  {
    id: 'ex1_15',
    question: 'En Flexbox, quelle propriété aligne les éléments sur l\'axe transversal ?',
    options: ['justify-content', 'align-items', 'flex-direction', 'flex-wrap'],
    correct: 1,
    explanation: 'align-items aligne les éléments sur l\'axe transversal (vertical par défaut). justify-content gère l\'axe principal (horizontal par défaut).'
  },
  {
    id: 'ex1_16',
    question: 'Quelle balise HTML est utilisée pour un champ de saisie de formulaire ?',
    options: ['<textfield>', '<input>', '<field>', '<form-input>'],
    correct: 1,
    explanation: 'La balise <input> permet de créer différents types de champs de formulaire selon l\'attribut type (text, email, password, etc.).'
  },
  {
    id: 'ex1_17',
    question: 'Que signifie SCSS ?',
    options: ['Simple CSS Script', 'Sassy CSS', 'Structured CSS Syntax', 'Super CSS'],
    correct: 1,
    explanation: 'SCSS (Sassy CSS) est une syntaxe du préprocesseur Sass qui étend CSS avec des variables, des mixins, des fonctions et l\'imbrication.'
  },
  {
    id: 'ex1_18',
    question: 'Comment déclare-t-on une variable en SCSS ?',
    options: ['var(--color)', '@color: red', '$color: red', 'let color = red'],
    correct: 2,
    explanation: 'En SCSS, les variables sont déclarées avec le symbole $ suivi du nom et de la valeur : $color: red. var(--) est pour les variables CSS natives.'
  },
  {
    id: 'ex1_19',
    question: 'Quelle directive SCSS permet de créer des blocs de code réutilisables ?',
    options: ['@function', '@mixin', '@extend', '@import'],
    correct: 1,
    explanation: 'Les @mixin permettent de définir des blocs de styles réutilisables qui peuvent accepter des paramètres et être inclus avec @include.'
  },
  {
    id: 'ex1_20',
    question: 'Quelle balise HTML5 définit le contenu principal de la page ?',
    options: ['<content>', '<main>', '<body>', '<section>'],
    correct: 1,
    explanation: 'La balise <main> identifie le contenu principal unique de la page. Il ne doit y avoir qu\'un seul élément <main> par page.'
  },
  {
    id: 'ex1_21',
    question: 'Quelle media query CSS active les styles pour les écrans de moins de 768px ?',
    options: ['@media (min-width: 768px)', '@media (max-width: 768px)', '@media screen (768px)', '@responsive (768px)'],
    correct: 1,
    explanation: '@media (max-width: 768px) applique les styles quand la largeur de l\'écran est inférieure ou égale à 768px, typiquement pour les tablettes et mobiles.'
  },
  {
    id: 'ex1_22',
    question: 'Quelle balise HTML permet d\'intégrer une vidéo ?',
    options: ['<media>', '<movie>', '<video>', '<embed>'],
    correct: 2,
    explanation: 'La balise <video> permet d\'intégrer du contenu vidéo avec des attributs comme controls, autoplay, loop et src.'
  },
  {
    id: 'ex1_23',
    question: 'Quelle propriété CSS rend un site responsive sans media queries ?',
    options: ['display: grid avec fr', 'width: auto', 'float: responsive', 'layout: adaptive'],
    correct: 0,
    explanation: 'CSS Grid avec l\'unité fr (fraction) permet de créer des mises en page flexibles qui s\'adaptent automatiquement à la taille de l\'écran.'
  },
  {
    id: 'ex1_24',
    question: 'Quel attribut HTML rend un champ de formulaire obligatoire ?',
    options: ['mandatory', 'required', 'validate', 'necessary'],
    correct: 1,
    explanation: 'L\'attribut required empêche la soumission du formulaire si le champ est vide. Le navigateur affiche un message d\'erreur natif.'
  },
  {
    id: 'ex1_25',
    question: 'Comment importer un fichier partiel SCSS nommé _variables.scss ?',
    options: ['@import "variables"', '@use "_variables.scss"', '@include "variables"', '@require "variables"'],
    correct: 0,
    explanation: 'En SCSS, @import "variables" importe le fichier partiel _variables.scss. Le underscore et l\'extension sont optionnels dans l\'import.'
  },
  {
    id: 'ex1_26',
    question: 'Quelle propriété CSS contrôle l\'ordre d\'empilement des éléments ?',
    options: ['order', 'z-index', 'stack', 'layer'],
    correct: 1,
    explanation: 'z-index contrôle l\'ordre d\'empilement des éléments positionnés. Un z-index plus élevé place l\'élément au-dessus des autres.'
  },
  {
    id: 'ex1_27',
    question: 'Quelle est la spécificité CSS d\'un sélecteur de classe ?',
    options: ['(0, 0, 1)', '(0, 1, 0)', '(1, 0, 0)', '(0, 0, 0)'],
    correct: 1,
    explanation: 'Un sélecteur de classe a une spécificité de (0, 1, 0). Un id a (1, 0, 0) et un élément a (0, 0, 1).'
  },
  {
    id: 'ex1_28',
    question: 'Quelle balise HTML crée un tableau ?',
    options: ['<grid>', '<table>', '<tab>', '<data>'],
    correct: 1,
    explanation: 'La balise <table> crée un tableau. Elle contient <tr> pour les lignes, <th> pour les en-têtes et <td> pour les cellules.'
  },
  {
    id: 'ex1_29',
    question: 'Que fait la propriété CSS position: sticky ?',
    options: ['L\'élément reste fixe en haut de la page', 'L\'élément se colle lors du défilement puis reste en place', 'L\'élément est retiré du flux normal', 'L\'élément est centré dans son parent'],
    correct: 1,
    explanation: 'position: sticky combine relative et fixed : l\'élément se comporte normalement puis se fixe quand il atteint un seuil de défilement défini par top, bottom, etc.'
  },
  {
    id: 'ex1_30',
    question: 'Quel est l\'avantage principal du responsive design ?',
    options: ['Améliorer la vitesse du site', 'Adapter l\'affichage à toutes les tailles d\'écran', 'Réduire la taille des images', 'Augmenter le référencement SEO uniquement'],
    correct: 1,
    explanation: 'Le responsive design permet à un site de s\'adapter automatiquement à la taille de l\'écran (mobile, tablette, desktop) pour une expérience optimale.'
  },
  {
    id: 'ex1_31',
    question: 'Quelle propriété CSS Grid définit les colonnes d\'une grille ?',
    options: ['grid-columns', 'grid-template-columns', 'columns', 'grid-col'],
    correct: 1,
    explanation: 'grid-template-columns définit le nombre et la taille des colonnes d\'une grille CSS. Exemple : grid-template-columns: 1fr 2fr 1fr.'
  },
  {
    id: 'ex1_32',
    question: 'Quelle est la différence entre display: none et visibility: hidden ?',
    options: ['Aucune différence', 'display: none retire l\'élément du flux, visibility: hidden le rend invisible mais garde l\'espace', 'visibility: hidden supprime l\'élément du DOM', 'display: none est temporaire, visibility: hidden est permanent'],
    correct: 1,
    explanation: 'display: none retire complètement l\'élément du flux (pas d\'espace occupé). visibility: hidden rend l\'élément invisible mais il conserve son espace dans la page.'
  },
  {
    id: 'ex1_33',
    question: 'Quel est le rôle de la balise <meta name="viewport"> ?',
    options: ['Définir la description SEO', 'Contrôler la mise à l\'échelle sur mobile', 'Activer JavaScript', 'Définir l\'icône du site'],
    correct: 1,
    explanation: 'La meta viewport contrôle comment la page est affichée sur les appareils mobiles (largeur, échelle initiale, zoom).'
  },
  {
    id: 'ex1_34',
    question: 'Comment écrire un commentaire en CSS ?',
    options: ['// commentaire', '<!-- commentaire -->', '/* commentaire */', '# commentaire'],
    correct: 2,
    explanation: 'En CSS, les commentaires s\'écrivent entre /* et */. La syntaxe // est acceptée en SCSS mais pas en CSS standard.'
  },
  {
    id: 'ex1_35',
    question: 'Quelle propriété CSS ajoute une ombre à un élément ?',
    options: ['shadow', 'box-shadow', 'element-shadow', 'drop-shadow'],
    correct: 1,
    explanation: 'box-shadow ajoute une ou plusieurs ombres à un élément. Syntaxe : box-shadow: offset-x offset-y blur spread color.'
  },
  {
    id: 'ex1_36',
    question: 'Quelle balise HTML5 représente un pied de page ?',
    options: ['<bottom>', '<footer>', '<foot>', '<end>'],
    correct: 1,
    explanation: 'La balise sémantique <footer> représente le pied de page d\'un document ou d\'une section, contenant souvent les informations de contact et les mentions légales.'
  },
  {
    id: 'ex1_37',
    question: 'Que fait l\'opérateur & en SCSS ?',
    options: ['Déclare une variable', 'Référence le sélecteur parent', 'Crée un mixin', 'Importe un fichier'],
    correct: 1,
    explanation: 'L\'opérateur & en SCSS référence le sélecteur parent dans l\'imbrication. Exemple : .btn { &:hover { } } compile en .btn:hover { }.'
  },
  {
    id: 'ex1_38',
    question: 'Quelle approche de design consiste à concevoir d\'abord pour mobile ?',
    options: ['Desktop first', 'Mobile first', 'Responsive first', 'Adaptive design'],
    correct: 1,
    explanation: 'L\'approche Mobile first consiste à concevoir d\'abord pour les petits écrans puis à ajouter des styles pour les écrans plus grands via min-width.'
  },
  {
    id: 'ex1_39',
    question: 'Quelle propriété CSS permet de créer des transitions animées ?',
    options: ['animation', 'transition', 'transform', 'motion'],
    correct: 1,
    explanation: 'La propriété transition permet d\'animer le changement d\'une propriété CSS sur une durée définie. Exemple : transition: color 0.3s ease.'
  },
  {
    id: 'ex1_40',
    question: 'Quel type d\'input HTML5 affiche un sélecteur de date ?',
    options: ['<input type="calendar">', '<input type="date">', '<input type="datetime">', '<input type="picker">'],
    correct: 1,
    explanation: 'Le type date affiche un sélecteur de date natif dans les navigateurs modernes, sans besoin de bibliothèque JavaScript externe.'
  },
  {
    id: 'ex1_41',
    question: 'Quelle fonction SCSS permet d\'éclaircir une couleur ?',
    options: ['bright($color, 10%)', 'lighten($color, 10%)', 'lighter($color, 10%)', 'tint($color, 10%)'],
    correct: 1,
    explanation: 'La fonction lighten() de SCSS éclaircit une couleur d\'un pourcentage donné. darken() fait l\'inverse.'
  },
  {
    id: 'ex1_42',
    question: 'Quel est le modèle de boîte CSS par défaut ?',
    options: ['border-box', 'content-box', 'padding-box', 'margin-box'],
    correct: 1,
    explanation: 'Par défaut, le modèle de boîte CSS est content-box : la largeur et la hauteur ne s\'appliquent qu\'au contenu, sans inclure padding ni border.'
  },
  {
    id: 'ex1_43',
    question: 'Quelle balise HTML regroupe les options d\'un menu déroulant ?',
    options: ['<dropdown>', '<select>', '<list>', '<options>'],
    correct: 1,
    explanation: 'La balise <select> crée un menu déroulant contenant des éléments <option> que l\'utilisateur peut sélectionner.'
  },
  {
    id: 'ex1_44',
    question: 'Que signifie l\'acronyme CSS ?',
    options: ['Computer Style Sheets', 'Cascading Style Sheets', 'Creative Style System', 'Content Styling Syntax'],
    correct: 1,
    explanation: 'CSS signifie Cascading Style Sheets (feuilles de style en cascade). Le terme cascade fait référence à la façon dont les styles sont appliqués par priorité.'
  },
  {
    id: 'ex1_45',
    question: 'Quelle propriété CSS empêche un élément de dépasser son conteneur ?',
    options: ['overflow: hidden', 'display: none', 'clip: auto', 'contain: strict'],
    correct: 0,
    explanation: 'overflow: hidden masque le contenu qui dépasse les limites du conteneur. Les autres valeurs possibles sont scroll, auto et visible.'
  },
  {
    id: 'ex1_46',
    question: 'Quel pseudo-élément CSS cible la première lettre d\'un texte ?',
    options: ['::first-char', '::first-letter', ':initial', '::start'],
    correct: 1,
    explanation: '::first-letter cible la première lettre d\'un bloc de texte, permettant d\'appliquer des styles comme une lettrine.'
  },
  {
    id: 'ex1_47',
    question: 'Quelle unité CSS est relative à la hauteur du viewport ?',
    options: ['%', 'vh', 'em', 'px'],
    correct: 1,
    explanation: 'L\'unité vh (viewport height) représente 1% de la hauteur de la fenêtre du navigateur. 100vh = toute la hauteur visible.'
  },
  {
    id: 'ex1_48',
    question: 'Comment créer une liste ordonnée en HTML ?',
    options: ['<ul>', '<ol>', '<list type="ordered">', '<numbered>'],
    correct: 1,
    explanation: 'La balise <ol> (ordered list) crée une liste ordonnée numérotée. <ul> crée une liste non ordonnée à puces.'
  },
  {
    id: 'ex1_49',
    question: 'Quelle directive SCSS permet l\'héritage de styles ?',
    options: ['@mixin', '@extend', '@inherit', '@copy'],
    correct: 1,
    explanation: '@extend permet à un sélecteur d\'hériter des styles d\'un autre sélecteur sans dupliquer le code CSS généré.'
  },
  {
    id: 'ex1_50',
    question: 'Quelle propriété CSS Flexbox permet le retour à la ligne des éléments ?',
    options: ['flex-break', 'flex-wrap', 'flex-line', 'flex-overflow'],
    correct: 1,
    explanation: 'flex-wrap: wrap permet aux éléments flex de passer à la ligne suivante quand il n\'y a plus assez d\'espace sur la ligne courante.'
  }
]
