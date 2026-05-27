import { registerFormation } from '../stores/formationStore'

registerFormation({
  id: 'webdev',
  name: 'Developpeur Web Full-Stack',
  nameEn: 'Full-Stack Web Developer',
  accent: '#8b5cf6',
  accentHover: '#7c3aed',
  accentGlow: 'rgba(139, 92, 246, 0.1)',
  accentLight: '#7c3aed',
  accentHoverLight: '#6d28d9',
  accentGlowLight: 'rgba(124, 58, 237, 0.08)',
  icon: 'Code2',
  description: '45 chapitres couvrant HTML, CSS, JavaScript, React, PHP, Symfony, Docker et le deploiement — de debutant a developpeur professionnel',
  descriptionEn: '45 chapters covering HTML, CSS, JavaScript, React, PHP, Symfony, Docker and deployment — from beginner to professional developer',
  cliSimulatorType: 'terminal' as const,
  defaultFirstChapterSlug: 'introduction-developpement-web',
  programs: [
    // Programme 1: Fondamentaux Web (8 chapters, id 200-207)
    { id: 'webdev-1', name: 'Fondamentaux du Web', nameEn: 'Web Fundamentals', color: '#8b5cf6', description: 'HTML, CSS et les bases du developpement web', descriptionEn: 'HTML, CSS and web development basics', chapterCount: 8 },
    // Programme 2: JavaScript Avance (8 chapters, id 208-215)
    { id: 'webdev-2', name: 'JavaScript Avance', nameEn: 'Advanced JavaScript', color: '#3b82f6', description: 'DOM, POO, modules, fetch et patterns avances', descriptionEn: 'DOM, OOP, modules, fetch and advanced patterns', chapterCount: 8 },
    // Programme 3: Frontend Moderne (7 chapters, id 216-222)
    { id: 'webdev-3', name: 'Frontend Moderne', nameEn: 'Modern Frontend', color: '#06b6d4', description: 'React, SCSS, Bootstrap, Figma et responsive design', descriptionEn: 'React, SCSS, Bootstrap, Figma and responsive design', chapterCount: 7 },
    // Programme 4: PHP & Bases de Donnees (7 chapters, id 223-229)
    { id: 'webdev-4', name: 'PHP & Bases de Donnees', nameEn: 'PHP & Databases', color: '#f59e0b', description: 'PHP, POO, MySQL, PDO et modelisation Merise', descriptionEn: 'PHP, OOP, MySQL, PDO and Merise modeling', chapterCount: 7 },
    // Programme 5: Symfony (8 chapters, id 230-237)
    { id: 'webdev-5', name: 'Symfony', nameEn: 'Symfony Framework', color: '#10b981', description: 'Framework Symfony complet : routing, formulaires, authentification, services', descriptionEn: 'Complete Symfony framework: routing, forms, authentication, services', chapterCount: 8 },
    // Programme 6: DevOps & Deploiement (7 chapters, id 238-244)
    { id: 'webdev-6', name: 'DevOps & Deploiement', nameEn: 'DevOps & Deployment', color: '#ef4444', description: 'Git, Docker, tests automatises, API et mise en production', descriptionEn: 'Git, Docker, automated testing, APIs and production deployment', chapterCount: 7 },
  ],
  tools: [
    { path: 'flashcards', labelFr: 'Flashcards', labelEn: 'Flashcards', icon: 'Layers', descriptionFr: 'Cartes de revision HTML, CSS, JS, PHP, Symfony', descriptionEn: 'Review cards for HTML, CSS, JS, PHP, Symfony' },
    { path: 'simulateur-cli', labelFr: 'Simulateur Terminal', labelEn: 'Terminal Simulator', icon: 'Terminal', descriptionFr: 'Exercices bash, git, docker, composer', descriptionEn: 'Bash, git, docker, composer exercises' },
    { path: 'glossaire', labelFr: 'Glossaire Dev Web', labelEn: 'Web Dev Glossary', icon: 'BookOpen', descriptionFr: 'Termes et definitions du developpement web', descriptionEn: 'Web development terms and definitions' },
    { path: 'editeur-live', labelFr: 'Editeur de Code Live', labelEn: 'Live Code Editor', icon: 'Play', descriptionFr: 'HTML/CSS/JS en direct, comme un mini CodePen', descriptionEn: 'Live HTML/CSS/JS editor, like a mini CodePen' },
    { path: 'fiches-pdf', labelFr: 'Fiches PDF', labelEn: 'PDF Sheets', icon: 'FileText', descriptionFr: 'Fiches de revision par chapitre', descriptionEn: 'Chapter revision sheets' },
    { path: 'quiz-aleatoire', labelFr: 'Quiz Aleatoire', labelEn: 'Random Quiz', icon: 'Shuffle', descriptionFr: 'Generateur de quiz personnalises', descriptionEn: 'Custom quiz generator' },
    { path: 'revision-espacee', labelFr: 'Revision Espacee', labelEn: 'Spaced Repetition', icon: 'Clock', descriptionFr: 'Algorithme SM-2 pour une memorisation optimale', descriptionEn: 'SM-2 algorithm for optimal memorization' },
    { path: 'schemas-reseau', labelFr: 'Schemas Architecture', labelEn: 'Architecture Diagrams', icon: 'GitBranch', descriptionFr: 'Diagrammes MVC, client-serveur, REST', descriptionEn: 'MVC, client-server, REST diagrams' },
  ],
  games: [
    { id: 'debug-the-code', titleFr: 'Debug the Code', titleEn: 'Debug the Code', descriptionFr: 'Trouve le bug dans le code HTML/CSS/JS/PHP', descriptionEn: 'Find the bug in HTML/CSS/JS/PHP code', icon: 'Bug', path: 'mini-jeux/debug-code', difficulty: '10 niveaux', difficultyEn: '10 levels', color: '#ef4444', storageKey: 'nr_minigame_debug' },
    { id: 'match-the-tag', titleFr: 'Match the Tag', titleEn: 'Match the Tag', descriptionFr: 'Associe les balises HTML a leur fonction', descriptionEn: 'Match HTML tags to their function', icon: 'Tags', path: 'mini-jeux/match-tag', difficulty: '3 niveaux', difficultyEn: '3 levels', color: '#f59e0b', storageKey: 'nr_minigame_matchtag' },
    { id: 'css-battle', titleFr: 'CSS Battle', titleEn: 'CSS Battle', descriptionFr: 'Reproduis le design avec le moins de CSS possible', descriptionEn: 'Reproduce the design with minimal CSS', icon: 'Palette', path: 'mini-jeux/css-battle', difficulty: '5 niveaux', difficultyEn: '5 levels', color: '#06b6d4', storageKey: 'nr_minigame_cssbattle' },
    { id: 'flexbox-froggy', titleFr: 'Flexbox Froggy', titleEn: 'Flexbox Froggy', descriptionFr: 'Apprends Flexbox en placant les grenouilles sur les nenufars', descriptionEn: 'Learn Flexbox by placing frogs on lily pads', icon: 'LayoutDashboard', path: 'mini-jeux/flexbox-froggy', difficulty: '12 niveaux', difficultyEn: '12 levels', color: '#10b981', storageKey: 'nr_minigame_flexbox' },
    { id: 'grid-garden', titleFr: 'Grid Garden', titleEn: 'Grid Garden', descriptionFr: 'Apprends CSS Grid en cultivant ton jardin virtuel', descriptionEn: 'Learn CSS Grid by tending your virtual garden', icon: 'Grid3x3', path: 'mini-jeux/grid-garden', difficulty: '12 niveaux', difficultyEn: '12 levels', color: '#8b5cf6', storageKey: 'nr_minigame_grid' },
  ],
  features: [
    { path: 'parcours', labelFr: 'Parcours Adaptatif', labelEn: 'Adaptive Path', icon: 'Compass' },
    { path: 'defis', labelFr: 'Defis Hebdo', labelEn: 'Weekly Challenges', icon: 'Target' },
    { path: 'formateur', labelFr: 'Formateur', labelEn: 'Trainer', icon: 'Users' },
    { path: 'quiz-communautaire', labelFr: 'Quiz Communautaire', labelEn: 'Community Quiz', icon: 'Users' },
  ],
  heroVisualItems: [
    { icon: 'Code2', label: 'Frontend', sub: '23 chapitres', subEn: '23 chapters', color: '#8b5cf6' },
    { icon: 'Server', label: 'Backend', sub: '22 chapitres', subEn: '22 chapters', color: '#f59e0b' },
    { icon: 'Gamepad2', label: 'Jeux', sub: '5 mini-jeux', subEn: '5 mini-games', color: '#10b981' },
    { icon: 'Terminal', label: 'Labs', sub: 'Exercices pratiques', subEn: 'Hands-on labs', color: '#ef4444' },
  ],
  stats: [
    { value: '45', labelFr: 'chapitres', labelEn: 'chapters' },
    { value: '450+', labelFr: 'questions', labelEn: 'questions' },
    { value: '30h+', labelFr: 'de contenu', labelEn: 'of content' },
    { value: 'Freemium', labelFr: 'avec essai gratuit', labelEn: 'with free trial' },
  ],
})
