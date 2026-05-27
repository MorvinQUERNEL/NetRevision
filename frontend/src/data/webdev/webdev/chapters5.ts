import type { Chapter } from '../chapters'

export const chapters: Chapter[] = [
  {
    id: 230,
    slug: 'symfony-introduction',
    title: 'Introduction a Symfony',
    subtitle: 'Decouvrez le framework PHP le plus utilise en entreprise : architecture, Flex, bundles et structure de projet.',
    icon: 'Blocks',
    color: '#10b981',
    duration: '60 min',
    level: 'Intermediaire',
    videoId: 'ZBNE_xWm_yA',
    sections: [
      {
        title: 'Qu\'est-ce que Symfony ?',
        content: `Symfony est un framework PHP open-source cree par SensioLabs en 2005. Aujourd'hui en version 7, il est devenu la reference pour le developpement d'applications web professionnelles en PHP. Symfony repose sur le pattern MVC (Modele-Vue-Controleur) et propose une architecture modulaire basee sur des composants reutilisables.

### Pourquoi choisir Symfony ?

Symfony se distingue par plusieurs atouts majeurs :

- **Stabilite et perennite** : chaque version LTS (Long Term Support) est maintenue pendant 4 ans. Symfony 7.x requiert PHP 8.2 minimum et tire pleinement parti des fonctionnalites modernes du langage (enums, fibers, types d'intersection).
- **Ecosysteme riche** : des centaines de bundles communautaires couvrent tous les besoins (authentification, envoi d'emails, API, administration).
- **Performance** : le conteneur de services compile, le cache HTTP integre et le profiler permettent d'optimiser finement les performances.
- **Communaute active** : documentation exhaustive, conferences (SymfonyCon, SymfonyLive), et milliers de contributeurs sur GitHub.

### Symfony vs Laravel

La question revient souvent : pourquoi Symfony plutot que Laravel ? Les deux frameworks sont excellents, mais ils ciblent des besoins differents :

| Critere | Symfony | Laravel |
|---------|---------|---------|
| Courbe d'apprentissage | Plus raide | Plus douce |
| Flexibilite | Maximale | Conventions fortes |
| Entreprise | Standard en France/Europe | Populaire aux US |
| Composants | Reutilisables independamment | Lies au framework |
| Configuration | Explicite (YAML/PHP) | Convention over config |

En entreprise francaise, Symfony reste le choix dominant. Laravel utilise d'ailleurs plusieurs composants Symfony (Console, HttpFoundation, Routing).

### Installation de Symfony 7

Pour demarrer un projet Symfony 7, vous avez besoin de PHP 8.2+, Composer et du CLI Symfony :

\`\`\`bash
# Installer le CLI Symfony
curl -1sLf 'https://dl.cloudsmith.io/public/symfony/stable/setup.deb.sh' | sudo -E bash
sudo apt install symfony-cli

# Verifier les prerequis
symfony check:requirements

# Creer un nouveau projet web complet
symfony new mon-projet --version="7.2" --webapp

# Ou un microservice / API
symfony new mon-api --version="7.2"
\`\`\`

L'option \`--webapp\` installe tous les paquets necessaires pour une application web complete (Twig, Doctrine, Security, Mailer, etc.). Sans cette option, vous obtenez une installation minimale adaptee aux API ou microservices.`
      },
      {
        title: 'Symfony Flex et le systeme de recettes',
        content: `Symfony Flex est le plugin Composer qui revolutionne la gestion des dependances dans Symfony. Au lieu de configurer manuellement chaque bundle, Flex applique automatiquement des "recettes" qui configurent tout pour vous.

### Comment fonctionne Flex ?

Quand vous installez un paquet avec Composer, Flex intercepte l'installation et :

1. Telecharge la recette associee depuis le serveur de recettes Symfony
2. Cree les fichiers de configuration necessaires
3. Ajoute les variables d'environnement au fichier \`.env\`
4. Met a jour les fichiers existants si necessaire (bundles.php, routes, etc.)

\`\`\`bash
# Installer Twig avec Flex
composer require twig

# Flex cree automatiquement :
# - config/packages/twig.yaml
# - templates/base.html.twig
# - Ajoute TwigBundle dans config/bundles.php
\`\`\`

### Les alias Flex

Flex introduit des alias courts pour les paquets courants. Plus besoin de retenir les noms complets :

\`\`\`bash
composer require orm        # symfony/orm-pack (Doctrine)
composer require security   # symfony/security-bundle
composer require mailer     # symfony/mailer
composer require debug      # symfony/debug-bundle + profiler
composer require maker      # symfony/maker-bundle
composer require test       # symfony/test-pack (PHPUnit)
composer require api        # api-platform/api-pack
\`\`\`

### Le serveur de recettes

Les recettes sont stockees dans deux depots GitHub :

- **symfony/recipes** : recettes officielles, maintenues par l'equipe Symfony
- **symfony/recipes-contrib** : recettes communautaires, verifiees mais non officielles

Vous pouvez consulter les recettes disponibles :

\`\`\`bash
# Lister les recettes installees
composer recipes

# Voir le detail d'une recette
composer recipes symfony/twig-bundle

# Reinstaller une recette (utile apres une mise a jour)
composer recipes:install symfony/twig-bundle --force
\`\`\`

### Packs vs Bundles

Symfony distingue deux types de paquets :

- **Bundle** : un paquet qui fournit des fonctionnalites (TwigBundle, SecurityBundle). Il s'enregistre dans \`config/bundles.php\`.
- **Pack** : un meta-paquet qui regroupe plusieurs dependances. Par exemple, \`orm-pack\` installe Doctrine ORM, DBAL, et le MakerBundle pour les entites.

\`\`\`php
// config/bundles.php - genere automatiquement par Flex
return [
    Symfony\\Bundle\\FrameworkBundle\\FrameworkBundle::class => ['all' => true],
    Symfony\\Bundle\\TwigBundle\\TwigBundle::class => ['all' => true],
    Doctrine\\Bundle\\DoctrineBundle\\DoctrineBundle::class => ['all' => true],
    Symfony\\Bundle\\SecurityBundle\\SecurityBundle::class => ['all' => true],
    Symfony\\Bundle\\MakerBundle\\MakerBundle::class => ['dev' => true],
];
\`\`\`

L'array associe chaque bundle a ses environnements d'execution. Le MakerBundle n'est charge qu'en developpement (\`dev\`), car il ne sert qu'a generer du code.`
      },
      {
        title: 'Structure d\'un projet Symfony 7',
        content: `Comprendre la structure de fichiers d'un projet Symfony est essentiel pour travailler efficacement. Chaque dossier a un role precis et bien defini.

### Arborescence standard

\`\`\`
mon-projet/
├── bin/
│   └── console              # CLI Symfony (commandes artisan-like)
├── config/
│   ├── bundles.php           # Bundles enregistres
│   ├── packages/             # Configuration par bundle
│   │   ├── doctrine.yaml
│   │   ├── security.yaml
│   │   ├── twig.yaml
│   │   └── ...
│   ├── routes/               # Definition des routes
│   │   └── annotations.yaml
│   ├── routes.yaml           # Routes globales
│   └── services.yaml         # Configuration du conteneur de services
├── migrations/               # Migrations Doctrine
├── public/
│   └── index.php             # Point d'entree unique (front controller)
├── src/
│   ├── Controller/           # Controleurs
│   ├── Entity/               # Entites Doctrine
│   ├── Form/                 # Types de formulaires
│   ├── Repository/           # Repositories Doctrine
│   ├── Security/             # Voters, authenticators
│   └── Kernel.php            # Noyau de l'application
├── templates/                # Templates Twig
├── tests/                    # Tests PHPUnit
├── translations/             # Fichiers de traduction
├── var/
│   ├── cache/                # Cache compile
│   └── log/                  # Logs applicatifs
├── vendor/                   # Dependances Composer
├── .env                      # Variables d'environnement
├── .env.local                # Surcharges locales (non commite)
├── composer.json
└── symfony.lock              # Verrouillage des recettes Flex
\`\`\`

### Les dossiers cles en detail

**\`config/\`** : toute la configuration de l'application. Les fichiers YAML dans \`packages/\` sont organises par bundle et peuvent etre surcharges par environnement grace aux sous-dossiers \`dev/\`, \`prod/\`, \`test/\`.

\`\`\`yaml
# config/packages/twig.yaml
twig:
    default_path: '%kernel.project_dir%/templates'

# config/packages/dev/twig.yaml (surcharge en dev uniquement)
twig:
    strict_variables: true
\`\`\`

**\`src/\`** : tout votre code PHP. Grace a l'autoloading PSR-4, le namespace \`App\\\` correspond au dossier \`src/\`. Donc \`App\\Controller\\HomeController\` se trouve dans \`src/Controller/HomeController.php\`.

**\`public/\`** : le seul dossier accessible par le serveur web. Il contient le front controller \`index.php\` et les assets publics (images, CSS compiles, JS).

**\`var/\`** : fichiers generes automatiquement. Le cache contient le conteneur de services compile, les templates Twig compiles, et les metadonnees des routes. Ce dossier est ignore par Git.

### Le fichier .env

Symfony utilise des variables d'environnement pour la configuration sensible :

\`\`\`bash
# .env - valeurs par defaut (commite dans Git)
APP_ENV=dev
APP_SECRET=change_me_in_production
DATABASE_URL="mysql://user:pass@127.0.0.1:3306/mydb?charset=utf8mb4"
MAILER_DSN=smtp://localhost

# .env.local - surcharges locales (NON commite)
DATABASE_URL="mysql://root:root@127.0.0.1:3306/mydb_dev"
\`\`\`

L'ordre de chargement est : \`.env\` -> \`.env.local\` -> \`.env.$APP_ENV\` -> \`.env.$APP_ENV.local\`. Les fichiers \`.local\` ne sont jamais commites dans Git.`
      },
      {
        title: 'MakerBundle : generer du code',
        content: `Le MakerBundle est l'outil de scaffolding de Symfony. Il genere du code boilerplate de qualite pour vous faire gagner du temps. C'est l'equivalent des generateurs Artisan de Laravel ou des CLI Angular/React.

### Installation et utilisation

\`\`\`bash
# Installation (deja inclus avec --webapp)
composer require --dev symfony/maker-bundle

# Lister toutes les commandes disponibles
php bin/console list make
\`\`\`

### Les commandes essentielles

\`\`\`bash
# Creer un controleur
php bin/console make:controller ProductController
# Genere : src/Controller/ProductController.php
#          templates/product/index.html.twig

# Creer une entite Doctrine
php bin/console make:entity Product
# Mode interactif : ajouter des proprietes une par une
# Genere : src/Entity/Product.php
#          src/Repository/ProductRepository.php

# Creer un formulaire
php bin/console make:form ProductType Product
# Genere : src/Form/ProductType.php

# Creer un CRUD complet
php bin/console make:crud Product
# Genere : Controller + templates (index, show, new, edit, _form, _delete_form)

# Creer un systeme d'authentification
php bin/console make:auth
# Genere : Authenticator, LoginController, login.html.twig, SecurityController

# Creer un voter
php bin/console make:voter ProductVoter

# Creer une commande console
php bin/console make:command app:import-data

# Creer un test
php bin/console make:test WebTestCase ProductControllerTest
\`\`\`

### Exemple concret : creer un CRUD

Voyons le workflow complet pour creer un CRUD de produits :

\`\`\`bash
# 1. Creer l'entite
php bin/console make:entity Product
# Ajouter : name (string, 255), price (float), description (text, nullable)

# 2. Creer et executer la migration
php bin/console make:migration
php bin/console doctrine:migrations:migrate

# 3. Generer le CRUD
php bin/console make:crud Product
\`\`\`

Le MakerBundle genere alors un controleur complet :

\`\`\`php
<?php

namespace App\\Controller;

use App\\Entity\\Product;
use App\\Form\\ProductType;
use App\\Repository\\ProductRepository;
use Doctrine\\ORM\\EntityManagerInterface;
use Symfony\\Bundle\\FrameworkBundle\\Controller\\AbstractController;
use Symfony\\Component\\HttpFoundation\\Request;
use Symfony\\Component\\HttpFoundation\\Response;
use Symfony\\Component\\Routing\\Attribute\\Route;

#[Route('/product')]
class ProductController extends AbstractController
{
    #[Route('/', name: 'app_product_index', methods: ['GET'])]
    public function index(ProductRepository $repository): Response
    {
        return $this->render('product/index.html.twig', [
            'products' => $repository->findAll(),
        ]);
    }

    #[Route('/new', name: 'app_product_new', methods: ['GET', 'POST'])]
    public function new(Request $request, EntityManagerInterface $em): Response
    {
        $product = new Product();
        $form = $this->createForm(ProductType::class, $product);
        $form->handleRequest($request);

        if ($form->isSubmitted() && $form->isValid()) {
            $em->persist($product);
            $em->flush();

            return $this->redirectToRoute('app_product_index');
        }

        return $this->render('product/new.html.twig', [
            'product' => $product,
            'form' => $form,
        ]);
    }
}
\`\`\`

### Le serveur de developpement

Symfony fournit un serveur de developpement local performant :

\`\`\`bash
# Demarrer le serveur (avec HTTPS automatique)
symfony server:start

# En arriere-plan
symfony server:start -d

# Arreter
symfony server:stop

# Voir les logs en temps reel
symfony server:log
\`\`\`

Le serveur Symfony gere automatiquement les certificats SSL locaux, le support de PHP-FPM, et l'integration avec Docker pour les services (base de donnees, Redis, etc.).`
      },
      {
        title: 'La console Symfony et les commandes utiles',
        content: `La console Symfony (\`bin/console\`) est l'interface en ligne de commande de votre application. Elle donne acces a des dizaines de commandes pour le developpement, le debug et la maintenance.

### Commandes de debug

Ces commandes sont indispensables pour comprendre le fonctionnement de votre application :

\`\`\`bash
# Lister toutes les routes de l'application
php bin/console debug:router

# Voir le detail d'une route
php bin/console debug:router app_product_index

# Lister tous les services du conteneur
php bin/console debug:container

# Chercher un service specifique
php bin/console debug:container --tag=doctrine.event_listener

# Voir la configuration d'un bundle
php bin/console debug:config twig

# Voir les variables d'environnement
php bin/console debug:dotenv

# Lister les evenements et leurs listeners
php bin/console debug:event-dispatcher

# Verifier les mappings Doctrine
php bin/console doctrine:schema:validate
\`\`\`

### Gestion du cache

Le cache est crucial en Symfony. En production, le conteneur de services et les templates sont compiles pour maximiser les performances :

\`\`\`bash
# Vider le cache
php bin/console cache:clear

# Prechauffer le cache (utile en production)
php bin/console cache:warmup

# Vider le cache de prod specifiquement
php bin/console cache:clear --env=prod
\`\`\`

### Commandes Doctrine

\`\`\`bash
# Creer la base de donnees
php bin/console doctrine:database:create

# Generer une migration apres modification d'entite
php bin/console make:migration

# Executer les migrations en attente
php bin/console doctrine:migrations:migrate

# Voir le statut des migrations
php bin/console doctrine:migrations:status

# Charger les fixtures (donnees de test)
php bin/console doctrine:fixtures:load

# Voir le SQL genere sans l'executer
php bin/console doctrine:schema:update --dump-sql
\`\`\`

### Le Profiler Symfony

Le Profiler est l'outil de debug le plus puissant de Symfony. Accessible uniquement en environnement \`dev\`, il affiche une barre d'outils en bas de chaque page avec :

- Le temps d'execution et la memoire utilisee
- Les requetes SQL executees (nombre, temps, doublons)
- Les logs et messages flash
- Les informations de routing et de securite
- Les emails envoyes (interceptes en dev)
- Les formulaires et leur validation

Pour y acceder, rendez-vous sur \`/_profiler\` dans votre navigateur.

\`\`\`bash
# Installer le profiler
composer require --dev symfony/profiler-pack

# Ou plus simplement
composer require --dev debug
\`\`\`

### Creer des commandes personnalisees

Vous pouvez creer vos propres commandes console pour des taches recurrentes :

\`\`\`php
<?php

namespace App\\Command;

use Symfony\\Component\\Console\\Attribute\\AsCommand;
use Symfony\\Component\\Console\\Command\\Command;
use Symfony\\Component\\Console\\Input\\InputInterface;
use Symfony\\Component\\Console\\Output\\OutputInterface;
use Symfony\\Component\\Console\\Style\\SymfonyStyle;

#[AsCommand(
    name: 'app:daily-report',
    description: 'Genere le rapport quotidien des ventes',
)]
class DailyReportCommand extends Command
{
    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $io = new SymfonyStyle($input, $output);

        $io->title('Generation du rapport quotidien');

        // Logique metier ici...
        $io->progressStart(100);
        for ($i = 0; $i < 100; $i++) {
            // Traitement...
            $io->progressAdvance();
        }
        $io->progressFinish();

        $io->success('Rapport genere avec succes !');

        return Command::SUCCESS;
    }
}
\`\`\`

\`\`\`bash
# Executer votre commande
php bin/console app:daily-report
\`\`\`

Le SymfonyStyle fournit des methodes utilitaires pour formatter la sortie console : tableaux, listes, barres de progression, questions interactives, et messages colores.`
      }
    ]
  },
  {
    id: 231,
    slug: 'symfony-routing-controllers',
    title: 'Routing et Controllers',
    subtitle: 'Maitrisez le systeme de routing et les controleurs de Symfony pour gerer les requetes HTTP.',
    icon: 'Route',
    color: '#10b981',
    duration: '45 min',
    level: 'Intermediaire',
    videoId: '2b8aybStHiQ',
    sections: [
      {
        title: 'Le systeme de routing',
        content: `Le routing est le mecanisme qui associe une URL a une action dans un controleur. Symfony 7 utilise les attributs PHP 8 (anciennement annotations) pour definir les routes directement dans les controleurs.

### Definir une route avec les attributs

\`\`\`php
<?php

namespace App\\Controller;

use Symfony\\Bundle\\FrameworkBundle\\Controller\\AbstractController;
use Symfony\\Component\\HttpFoundation\\Response;
use Symfony\\Component\\Routing\\Attribute\\Route;

class HomeController extends AbstractController
{
    #[Route('/', name: 'app_home')]
    public function index(): Response
    {
        return $this->render('home/index.html.twig');
    }

    #[Route('/about', name: 'app_about')]
    public function about(): Response
    {
        return $this->render('home/about.html.twig');
    }
}
\`\`\`

Chaque route a deux elements essentiels :
- **Le chemin** (\`/\`, \`/about\`) : l'URL a laquelle elle repond
- **Le nom** (\`app_home\`, \`app_about\`) : un identifiant unique utilise pour generer des URLs dans le code

### Configuration des routes en YAML

Bien que les attributs soient la methode recommandee, vous pouvez aussi definir les routes en YAML :

\`\`\`yaml
# config/routes.yaml
app_home:
    path: /
    controller: App\\Controller\\HomeController::index

app_about:
    path: /about
    controller: App\\Controller\\HomeController::about
    methods: [GET]
\`\`\`

### Methodes HTTP

Par defaut, une route repond a toutes les methodes HTTP. Vous pouvez restreindre cela :

\`\`\`php
// Repondre uniquement aux GET
#[Route('/articles', name: 'article_list', methods: ['GET'])]
public function list(): Response { /* ... */ }

// Repondre aux POST uniquement
#[Route('/articles', name: 'article_create', methods: ['POST'])]
public function create(): Response { /* ... */ }

// Repondre aux GET et POST
#[Route('/articles/new', name: 'article_new', methods: ['GET', 'POST'])]
public function new(): Response { /* ... */ }
\`\`\`

### Prefixe de route sur un controleur

Vous pouvez definir un prefixe commun a toutes les routes d'un controleur :

\`\`\`php
#[Route('/admin')]
class AdminController extends AbstractController
{
    #[Route('/dashboard', name: 'admin_dashboard')]
    // URL finale : /admin/dashboard
    public function dashboard(): Response { /* ... */ }

    #[Route('/users', name: 'admin_users')]
    // URL finale : /admin/users
    public function users(): Response { /* ... */ }
}
\`\`\`

### Priorite et ordre des routes

Quand plusieurs routes peuvent correspondre a une URL, Symfony choisit la premiere trouvee. L'attribut \`priority\` permet de forcer l'ordre :

\`\`\`php
#[Route('/blog/{slug}', name: 'blog_show', priority: -1)]
public function show(string $slug): Response { /* ... */ }

#[Route('/blog/featured', name: 'blog_featured', priority: 10)]
public function featured(): Response { /* ... */ }
\`\`\`

Sans priorite, \`/blog/featured\` serait capture par la route \`/blog/{slug}\` avec \`slug = "featured"\`. La priorite garantit que la route statique est evaluee en premier.`
      },
      {
        title: 'Parametres de route et contraintes',
        content: `Les parametres de route permettent de capturer des segments dynamiques de l'URL. C'est la base pour creer des pages de detail, des filtres, ou toute URL variable.

### Parametres simples

\`\`\`php
#[Route('/article/{id}', name: 'article_show')]
public function show(int $id): Response
{
    // $id contient la valeur capturee dans l'URL
    // /article/42 => $id = 42
    return new Response("Article #$id");
}

#[Route('/blog/{year}/{month}', name: 'blog_archive')]
public function archive(int $year, int $month): Response
{
    return new Response("Archives $month/$year");
}
\`\`\`

### Parametres optionnels

Un parametre peut avoir une valeur par defaut, le rendant optionnel dans l'URL :

\`\`\`php
#[Route('/blog/{page}', name: 'blog_list', defaults: ['page' => 1])]
public function list(int $page): Response
{
    // /blog => $page = 1
    // /blog/3 => $page = 3
    return new Response("Page $page");
}

// Syntaxe alternative avec la valeur par defaut dans la signature
#[Route('/blog/{page}', name: 'blog_list')]
public function list(int $page = 1): Response
{
    return new Response("Page $page");
}
\`\`\`

### Contraintes avec requirements

Les \`requirements\` definissent des expressions regulieres que les parametres doivent respecter :

\`\`\`php
#[Route('/article/{id}', name: 'article_show', requirements: ['id' => '\\d+'])]
public function show(int $id): Response
{
    // Seuls les nombres sont acceptes
    // /article/42 => OK
    // /article/abc => 404
    return new Response("Article #$id");
}

#[Route('/blog/{slug}', name: 'blog_show', requirements: ['slug' => '[a-z0-9\\-]+'])]
public function show(string $slug): Response
{
    // /blog/mon-article-2024 => OK
    // /blog/Mon Article => 404
    return new Response("Article : $slug");
}

#[Route(
    '/archive/{year}/{month}',
    name: 'blog_archive',
    requirements: ['year' => '\\d{4}', 'month' => '\\d{2}']
)]
public function archive(int $year, int $month): Response
{
    return new Response("Archives $month/$year");
}
\`\`\`

### Le ParamConverter avec MapEntity

Symfony peut automatiquement convertir un parametre de route en entite Doctrine. C'est le ParamConverter, remplace en Symfony 7 par l'attribut \`MapEntity\` :

\`\`\`php
use App\\Entity\\Article;
use Symfony\\Bridge\\Doctrine\\Attribute\\MapEntity;

// Conversion automatique par ID
#[Route('/article/{id}', name: 'article_show')]
public function show(Article $article): Response
{
    // Symfony cherche automatiquement Article avec l'id de l'URL
    // Si non trouve => 404 automatique
    return $this->render('article/show.html.twig', [
        'article' => $article,
    ]);
}

// Conversion par slug
#[Route('/article/{slug}', name: 'article_show_slug')]
public function showBySlug(
    #[MapEntity(mapping: ['slug' => 'slug'])]
    Article $article
): Response {
    return $this->render('article/show.html.twig', [
        'article' => $article,
    ]);
}
\`\`\`

### Parametres speciaux

Symfony reserve certains noms de parametres :

- \`_controller\` : le controleur a appeler (utilise en YAML)
- \`_format\` : le format de la reponse (html, json, xml)
- \`_locale\` : la locale pour l'internationalisation

\`\`\`php
#[Route('/articles.{_format}', name: 'article_list', defaults: ['_format' => 'html'])]
public function list(string $_format): Response
{
    // /articles => format html
    // /articles.json => format json
    if ($_format === 'json') {
        return $this->json($articles);
    }
    return $this->render('article/list.html.twig', ['articles' => $articles]);
}
\`\`\``
      },
      {
        title: 'Les controleurs en profondeur',
        content: `Un controleur est une fonction PHP qui recoit une requete HTTP et retourne une reponse HTTP. Dans Symfony, les controleurs heritent generalement de \`AbstractController\` qui fournit des methodes utilitaires.

### Creer un controleur

\`\`\`php
<?php

namespace App\\Controller;

use Symfony\\Bundle\\FrameworkBundle\\Controller\\AbstractController;
use Symfony\\Component\\HttpFoundation\\Response;
use Symfony\\Component\\HttpFoundation\\JsonResponse;
use Symfony\\Component\\Routing\\Attribute\\Route;

class ProductController extends AbstractController
{
    #[Route('/products', name: 'product_list')]
    public function index(): Response
    {
        $products = [
            ['id' => 1, 'name' => 'Clavier mecanique', 'price' => 89.99],
            ['id' => 2, 'name' => 'Souris gaming', 'price' => 59.99],
        ];

        return $this->render('product/index.html.twig', [
            'products' => $products,
        ]);
    }
}
\`\`\`

### Methodes heritees d'AbstractController

AbstractController fournit des raccourcis essentiels :

\`\`\`php
class ProductController extends AbstractController
{
    // Rendre un template Twig
    #[Route('/products', name: 'product_list')]
    public function index(): Response
    {
        return $this->render('product/index.html.twig', [
            'title' => 'Nos produits',
        ]);
    }

    // Retourner du JSON
    #[Route('/api/products', name: 'api_products')]
    public function apiList(): JsonResponse
    {
        return $this->json([
            'products' => [],
            'total' => 0,
        ]);
    }

    // Rediriger vers une autre route
    #[Route('/old-page', name: 'old_page')]
    public function oldPage(): Response
    {
        return $this->redirectToRoute('product_list');
        // Ou avec des parametres :
        // return $this->redirectToRoute('product_show', ['id' => 42]);
    }

    // Rediriger vers une URL externe
    #[Route('/external', name: 'external_redirect')]
    public function externalRedirect(): Response
    {
        return $this->redirect('https://symfony.com');
    }

    // Generer une URL
    #[Route('/test', name: 'test')]
    public function test(): Response
    {
        $url = $this->generateUrl('product_list');
        // $url = "/products"

        $absoluteUrl = $this->generateUrl('product_list', [], 0);
        // $absoluteUrl = "https://monsite.com/products"

        return new Response("URL : $url");
    }

    // Lever une 404
    #[Route('/product/{id}', name: 'product_show')]
    public function show(int $id): Response
    {
        $product = null; // Simulons un produit non trouve

        if (!$product) {
            throw $this->createNotFoundException("Produit #$id introuvable");
        }

        return $this->render('product/show.html.twig', [
            'product' => $product,
        ]);
    }

    // Acceder a l'utilisateur connecte
    #[Route('/profile', name: 'user_profile')]
    public function profile(): Response
    {
        $user = $this->getUser();

        if (!$user) {
            throw $this->createAccessDeniedException('Vous devez etre connecte.');
        }

        return $this->render('user/profile.html.twig', [
            'user' => $user,
        ]);
    }

    // Ajouter un message flash
    #[Route('/product/{id}/delete', name: 'product_delete', methods: ['POST'])]
    public function delete(int $id): Response
    {
        // ... logique de suppression ...

        $this->addFlash('success', 'Produit supprime avec succes !');
        $this->addFlash('warning', 'Cette action est irreversible.');

        return $this->redirectToRoute('product_list');
    }
}
\`\`\`

### Acceder a la requete

L'objet \`Request\` contient toutes les informations de la requete HTTP :

\`\`\`php
use Symfony\\Component\\HttpFoundation\\Request;

#[Route('/search', name: 'product_search')]
public function search(Request $request): Response
{
    // Parametres GET (?q=clavier&page=2)
    $query = $request->query->get('q', '');
    $page = $request->query->getInt('page', 1);

    // Parametres POST
    $email = $request->request->get('email');

    // Headers
    $contentType = $request->headers->get('Content-Type');
    $isAjax = $request->isXmlHttpRequest();

    // Methode HTTP
    $method = $request->getMethod(); // GET, POST, PUT, DELETE

    // IP du client
    $ip = $request->getClientIp();

    // Cookies
    $token = $request->cookies->get('session_token');

    // Fichiers uploades
    $file = $request->files->get('document');

    return $this->render('product/search.html.twig', [
        'query' => $query,
        'page' => $page,
    ]);
}
\`\`\``
      },
      {
        title: 'Reponses HTTP et generation d\'URLs',
        content: `Symfony offre plusieurs types de reponses HTTP pour couvrir tous les cas d'utilisation : pages HTML, API JSON, telechargements de fichiers, redirections, et streaming.

### Les types de reponses

\`\`\`php
use Symfony\\Component\\HttpFoundation\\Response;
use Symfony\\Component\\HttpFoundation\\JsonResponse;
use Symfony\\Component\\HttpFoundation\\RedirectResponse;
use Symfony\\Component\\HttpFoundation\\BinaryFileResponse;
use Symfony\\Component\\HttpFoundation\\StreamedResponse;

class DownloadController extends AbstractController
{
    // Reponse simple avec code et headers personnalises
    #[Route('/status', name: 'api_status')]
    public function status(): Response
    {
        return new Response(
            'Service operationnel',
            Response::HTTP_OK,
            ['Content-Type' => 'text/plain']
        );
    }

    // Reponse JSON avec headers
    #[Route('/api/data', name: 'api_data')]
    public function apiData(): JsonResponse
    {
        $response = $this->json([
            'status' => 'success',
            'data' => ['users' => 150],
        ]);

        // Ajouter des headers de cache
        $response->setMaxAge(3600);
        $response->setPublic();

        return $response;
    }

    // Telecharger un fichier
    #[Route('/download/{filename}', name: 'file_download')]
    public function download(string $filename): BinaryFileResponse
    {
        $filePath = $this->getParameter('kernel.project_dir') . '/var/files/' . $filename;

        return $this->file($filePath, 'document.pdf');
    }

    // Reponse streamee (pour les gros fichiers ou exports CSV)
    #[Route('/export', name: 'csv_export')]
    public function export(): StreamedResponse
    {
        $response = new StreamedResponse(function () {
            $handle = fopen('php://output', 'w');
            fputcsv($handle, ['ID', 'Nom', 'Email']);

            // Simulons des donnees
            for ($i = 1; $i <= 10000; $i++) {
                fputcsv($handle, [$i, "User $i", "user$i@example.com"]);

                if ($i % 100 === 0) {
                    flush();
                }
            }

            fclose($handle);
        });

        $response->headers->set('Content-Type', 'text/csv');
        $response->headers->set('Content-Disposition', 'attachment; filename="export.csv"');

        return $response;
    }
}
\`\`\`

### Generation d'URLs

Generer des URLs au lieu de les ecrire en dur est essentiel pour la maintenabilite. Si vous changez un chemin de route, toutes les URLs generees se mettent a jour automatiquement.

\`\`\`php
// Dans un controleur
$url = $this->generateUrl('product_show', ['id' => 42]);
// => "/product/42"

// URL absolue
use Symfony\\Component\\Routing\\Generator\\UrlGeneratorInterface;
$absoluteUrl = $this->generateUrl('product_show', ['id' => 42], UrlGeneratorInterface::ABSOLUTE_URL);
// => "https://monsite.com/product/42"
\`\`\`

\`\`\`twig
{# Dans un template Twig #}
<a href="{{ path('product_show', {id: product.id}) }}">
    {{ product.name }}
</a>

{# URL absolue (pour les emails par exemple) #}
<a href="{{ url('product_show', {id: product.id}) }}">
    Voir le produit
</a>
\`\`\`

### Gestion des erreurs et pages d'erreur

Symfony gere les erreurs HTTP automatiquement :

\`\`\`php
// Lever une 404
throw $this->createNotFoundException('Page introuvable');

// Lever une 403
throw $this->createAccessDeniedException('Acces refuse');

// Lever une erreur HTTP quelconque
throw new HttpException(503, 'Service temporairement indisponible');
\`\`\`

Pour personnaliser les pages d'erreur, creez des templates dans \`templates/bundles/TwigBundle/Exception/\` :

\`\`\`twig
{# templates/bundles/TwigBundle/Exception/error404.html.twig #}
{% extends 'base.html.twig' %}

{% block title %}Page introuvable{% endblock %}

{% block body %}
    <h1>404 - Page introuvable</h1>
    <p>La page que vous cherchez n'existe pas ou a ete deplacee.</p>
    <a href="{{ path('app_home') }}">Retour a l'accueil</a>
{% endblock %}
\`\`\`

\`\`\`bash
# Tester les pages d'erreur en dev
# Acceder a /_error/404 ou /_error/500 dans le navigateur
\`\`\``
      }
    ]
  },
  {
    id: 232,
    slug: 'symfony-twig',
    title: 'Twig : Le Moteur de Templates',
    subtitle: 'Apprenez Twig pour creer des vues dynamiques, maintenables et securisees dans Symfony.',
    icon: 'FileCode',
    color: '#10b981',
    duration: '45 min',
    level: 'Intermediaire',
    videoId: 'qfK7MVgBT2k',
    sections: [
      {
        title: 'Syntaxe de base de Twig',
        content: `Twig est le moteur de templates par defaut de Symfony. Il offre une syntaxe claire, securisee (echappement automatique des variables) et performante (templates compiles en PHP). Twig separe strictement la logique de presentation de la logique metier.

### Les trois types de delimiteurs

\`\`\`twig
{# Ceci est un commentaire Twig - invisible dans le HTML genere #}

{{ variable }}              {# Afficher une variable (avec echappement auto) #}

{% if condition %}          {# Executer de la logique (conditions, boucles) #}
{% endif %}
\`\`\`

### Afficher des variables

\`\`\`twig
{# Variables simples #}
<h1>{{ title }}</h1>
<p>Bonjour {{ user.firstName }} {{ user.lastName }}</p>

{# Proprietes d'objet - Twig essaie dans l'ordre : #}
{# 1. $user->firstName (propriete publique) #}
{# 2. $user->getFirstName() (getter) #}
{# 3. $user->isFirstName() (pour les booleens) #}
{# 4. $user->hasFirstName() (pour les booleens) #}
{{ user.firstName }}

{# Acces a un tableau associatif #}
{{ product['price'] }}
{{ product.price }}  {# syntaxe point equivalente #}

{# Concatenation #}
{{ 'Bonjour ' ~ user.name ~ ' !' }}

{# Operateurs mathematiques #}
{{ price * 1.2 }}
{{ total / count }}
{{ 2 ** 10 }}  {# puissance : 1024 #}
\`\`\`

### Structures de controle

\`\`\`twig
{# Condition if/elseif/else #}
{% if user.isAdmin %}
    <span class="badge">Administrateur</span>
{% elseif user.isModerator %}
    <span class="badge">Moderateur</span>
{% else %}
    <span class="badge">Utilisateur</span>
{% endif %}

{# Operateur ternaire #}
{{ user.isActive ? 'Actif' : 'Inactif' }}

{# Null coalescing (valeur par defaut) #}
{{ user.nickname ?? user.firstName ?? 'Anonyme' }}

{# Boucle for #}
<ul>
{% for product in products %}
    <li>{{ product.name }} - {{ product.price }} EUR</li>
{% else %}
    <li>Aucun produit disponible.</li>
{% endfor %}
</ul>

{# Variables de boucle #}
{% for item in items %}
    {{ loop.index }}      {# Compteur a partir de 1 #}
    {{ loop.index0 }}     {# Compteur a partir de 0 #}
    {{ loop.first }}      {# true pour le premier element #}
    {{ loop.last }}       {# true pour le dernier element #}
    {{ loop.length }}     {# Nombre total d'elements #}
{% endfor %}

{# Boucle avec cle #}
{% for key, value in data %}
    <dt>{{ key }}</dt>
    <dd>{{ value }}</dd>
{% endfor %}
\`\`\`

### Tests Twig

Les tests permettent de verifier les proprietes d'une variable :

\`\`\`twig
{# Verifier si une variable est definie #}
{% if user is defined %}...{% endif %}

{# Verifier si une variable est vide (null, false, '', 0, []) #}
{% if products is not empty %}...{% endif %}

{# Verifier le type #}
{% if age is even %}...{% endif %}
{% if count is odd %}...{% endif %}
{% if value is null %}...{% endif %}

{# Verifier si un element est dans un iterable #}
{% if 'admin' in user.roles %}...{% endif %}

{# Verifier avec starts with / ends with #}
{% if name starts with 'Pro' %}...{% endif %}
{% if file ends with '.pdf' %}...{% endif %}
\`\`\``
      },
      {
        title: 'Filtres et fonctions',
        content: `Twig fournit des dizaines de filtres et de fonctions pour transformer les donnees directement dans les templates, sans avoir a modifier le controleur.

### Filtres de texte

Les filtres s'appliquent avec le caractere pipe \`|\` :

\`\`\`twig
{# Majuscules / minuscules #}
{{ 'bonjour'|upper }}        {# BONJOUR #}
{{ 'BONJOUR'|lower }}        {# bonjour #}
{{ 'bonjour monde'|capitalize }}  {# Bonjour monde #}
{{ 'bonjour monde'|title }}       {# Bonjour Monde #}

{# Tronquer un texte #}
{{ description|u.truncate(100, '...') }}

{# Remplacer #}
{{ 'Bonjour %name%'|replace({'%name%': user.name}) }}

{# Supprimer les balises HTML #}
{{ htmlContent|striptags }}

{# Encodage URL #}
{{ 'recherche avec espaces'|url_encode }}

{# Echappement (active par defaut, mais utile pour changer le contexte) #}
{{ variable|e('html') }}
{{ variable|e('js') }}
{{ variable|e('css') }}

{# Afficher du HTML brut (ATTENTION : risque XSS !) #}
{{ trustedHtml|raw }}
\`\`\`

### Filtres de nombre et date

\`\`\`twig
{# Formater un nombre #}
{{ 1234567.89|number_format(2, ',', ' ') }}
{# Affiche : 1 234 567,89 #}

{# Formater une date #}
{{ article.createdAt|date('d/m/Y') }}
{# Affiche : 15/03/2026 #}

{{ article.createdAt|date('d F Y', 'Europe/Paris') }}
{# Affiche : 15 mars 2026 #}

{# Date relative #}
{{ article.createdAt|date_modify('+1 day')|date('d/m/Y') }}

{# Arrondir #}
{{ 3.7|round }}          {# 4 #}
{{ 3.7|round(1, 'floor') }}  {# 3.7 => 3 #}
\`\`\`

### Filtres de tableau

\`\`\`twig
{# Nombre d'elements #}
{{ products|length }}

{# Joindre les elements #}
{{ tags|join(', ') }}
{# Affiche : PHP, Symfony, Docker #}

{# Premier / dernier element #}
{{ items|first }}
{{ items|last }}

{# Trier #}
{% for product in products|sort %}...{% endfor %}

{# Fusionner des tableaux #}
{% set allItems = items1|merge(items2) %}

{# Filtrer (Twig 3+) #}
{% set activeUsers = users|filter(u => u.isActive) %}

{# Mapper (transformer chaque element) #}
{% set names = users|map(u => u.name) %}

{# Extraire une colonne #}
{% set names = users|column('name') %}

{# Supprimer les doublons #}
{% set unique = items|unique %}

{# Decouper (slice) #}
{% set firstThree = items|slice(0, 3) %}
\`\`\`

### Fonctions Twig

\`\`\`twig
{# Generer une URL vers une route #}
<a href="{{ path('product_show', {id: product.id}) }}">Voir</a>

{# URL absolue #}
<a href="{{ url('product_show', {id: product.id}) }}">Voir</a>

{# Inclure un asset (CSS, JS, image) #}
<link rel="stylesheet" href="{{ asset('css/app.css') }}">
<img src="{{ asset('images/logo.png') }}" alt="Logo">

{# Generer un token CSRF #}
<input type="hidden" name="_token" value="{{ csrf_token('delete-item') }}">

{# Verifier si l'utilisateur a un role #}
{% if is_granted('ROLE_ADMIN') %}
    <a href="{{ path('admin_dashboard') }}">Administration</a>
{% endif %}

{# Dumper une variable en dev #}
{{ dump(product) }}

{# Plage de nombres #}
{% for i in range(1, 10) %}
    {{ i }}
{% endfor %}

{# Ou avec la syntaxe raccourcie #}
{% for i in 1..10 %}
    {{ i }}
{% endfor %}
\`\`\``
      },
      {
        title: 'Heritage de templates et blocs',
        content: `L'heritage de templates est la fonctionnalite la plus puissante de Twig. Il permet de definir un layout de base puis de surcharger des sections specifiques dans les pages enfants, eliminant ainsi toute duplication de code HTML.

### Le template de base

\`\`\`twig
{# templates/base.html.twig #}
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{% block title %}NetRevision{% endblock %}</title>

    {% block stylesheets %}
        <link rel="stylesheet" href="{{ asset('css/app.css') }}">
    {% endblock %}

    {% block head_js %}{% endblock %}
</head>
<body>
    {% block navbar %}
        <nav class="navbar">
            <a href="{{ path('app_home') }}">Accueil</a>
            <a href="{{ path('product_list') }}">Produits</a>
            {% if is_granted('ROLE_ADMIN') %}
                <a href="{{ path('admin_dashboard') }}">Admin</a>
            {% endif %}
        </nav>
    {% endblock %}

    {% block flash_messages %}
        {% for label, messages in app.flashes %}
            {% for message in messages %}
                <div class="alert alert-{{ label }}">
                    {{ message }}
                </div>
            {% endfor %}
        {% endfor %}
    {% endblock %}

    <main>
        {% block body %}{% endblock %}
    </main>

    {% block footer %}
        <footer>
            <p>&copy; {{ 'now'|date('Y') }} NetRevision</p>
        </footer>
    {% endblock %}

    {% block javascripts %}
        <script src="{{ asset('js/app.js') }}"></script>
    {% endblock %}
</body>
</html>
\`\`\`

### Un template enfant

\`\`\`twig
{# templates/product/index.html.twig #}
{% extends 'base.html.twig' %}

{% block title %}Nos Produits - {{ parent() }}{% endblock %}

{% block body %}
    <h1>Catalogue de produits</h1>

    <div class="products-grid">
        {% for product in products %}
            <div class="product-card">
                <h2>{{ product.name }}</h2>
                <p class="price">{{ product.price|number_format(2, ',', ' ') }} EUR</p>
                <p>{{ product.description|u.truncate(150, '...') }}</p>
                <a href="{{ path('product_show', {id: product.id}) }}" class="btn">
                    Voir le detail
                </a>
            </div>
        {% else %}
            <p>Aucun produit disponible pour le moment.</p>
        {% endfor %}
    </div>
{% endblock %}

{% block javascripts %}
    {{ parent() }}
    <script src="{{ asset('js/product-filter.js') }}"></script>
{% endblock %}
\`\`\`

### La fonction parent()

\`parent()\` permet d'inclure le contenu du bloc parent au lieu de le remplacer entierement. C'est particulierement utile pour les blocs de CSS et JavaScript :

\`\`\`twig
{# Le bloc title affichera : "Nos Produits - NetRevision" #}
{% block title %}Nos Produits - {{ parent() }}{% endblock %}

{# Le bloc javascripts inclura app.js + product-filter.js #}
{% block javascripts %}
    {{ parent() }}
    <script src="{{ asset('js/product-filter.js') }}"></script>
{% endblock %}
\`\`\`

### Heritage multi-niveaux

Vous pouvez creer plusieurs niveaux d'heritage pour des layouts specialises :

\`\`\`twig
{# templates/admin/base.html.twig - layout admin #}
{% extends 'base.html.twig' %}

{% block navbar %}
    <nav class="admin-navbar">
        <a href="{{ path('admin_dashboard') }}">Dashboard</a>
        <a href="{{ path('admin_users') }}">Utilisateurs</a>
        <a href="{{ path('admin_products') }}">Produits</a>
    </nav>
{% endblock %}

{% block body %}
    <div class="admin-layout">
        <aside class="sidebar">
            {% block sidebar %}{% endblock %}
        </aside>
        <section class="content">
            {% block admin_content %}{% endblock %}
        </section>
    </div>
{% endblock %}
\`\`\`

\`\`\`twig
{# templates/admin/users/index.html.twig #}
{% extends 'admin/base.html.twig' %}

{% block title %}Gestion des utilisateurs{% endblock %}

{% block sidebar %}
    <ul>
        <li><a href="{{ path('admin_users') }}">Liste</a></li>
        <li><a href="{{ path('admin_users_create') }}">Creer</a></li>
    </ul>
{% endblock %}

{% block admin_content %}
    <h1>Utilisateurs ({{ users|length }})</h1>
    {# ... #}
{% endblock %}
\`\`\``
      },
      {
        title: 'Include, embed et macros',
        content: `Twig propose trois mecanismes pour reutiliser du code de template : \`include\` pour inserer un fragment, \`embed\` pour inserer et surcharger, et les \`macros\` pour creer des fonctions de template reutilisables.

### Include : inserer un fragment

\`include\` insere le contenu d'un autre template. Le template inclus a acces a toutes les variables du template parent :

\`\`\`twig
{# templates/product/index.html.twig #}
{% for product in products %}
    {{ include('product/_card.html.twig') }}
{% endfor %}

{# Ou en passant des variables specifiques (et en isolant le contexte) #}
{{ include('product/_card.html.twig', {product: product}, with_context: false) }}
\`\`\`

\`\`\`twig
{# templates/product/_card.html.twig (fragment reutilisable) #}
<div class="card">
    <h3>{{ product.name }}</h3>
    <p class="price">{{ product.price|number_format(2, ',', ' ') }} EUR</p>
    {% if product.isOnSale %}
        <span class="badge-sale">Promotion</span>
    {% endif %}
</div>
\`\`\`

Convention : les fichiers de fragment commencent par un underscore (\`_card.html.twig\`).

### Embed : inclure avec surcharge

\`embed\` combine \`include\` et l'heritage. Il permet d'inserer un template tout en surchargeant certains de ses blocs :

\`\`\`twig
{# templates/components/_modal.html.twig #}
<div class="modal" id="{{ modal_id|default('modal') }}">
    <div class="modal-header">
        {% block modal_title %}
            <h2>Modal</h2>
        {% endblock %}
    </div>
    <div class="modal-body">
        {% block modal_body %}{% endblock %}
    </div>
    <div class="modal-footer">
        {% block modal_footer %}
            <button class="btn" onclick="closeModal()">Fermer</button>
        {% endblock %}
    </div>
</div>
\`\`\`

\`\`\`twig
{# Utilisation avec surcharge des blocs #}
{% embed 'components/_modal.html.twig' with {modal_id: 'delete-modal'} %}
    {% block modal_title %}
        <h2>Confirmer la suppression</h2>
    {% endblock %}

    {% block modal_body %}
        <p>Voulez-vous vraiment supprimer cet element ?</p>
    {% endblock %}

    {% block modal_footer %}
        <button class="btn btn-danger">Supprimer</button>
        <button class="btn" onclick="closeModal()">Annuler</button>
    {% endblock %}
{% endembed %}
\`\`\`

### Macros : fonctions de template

Les macros sont des fonctions reutilisables definies dans Twig. Elles sont ideales pour les elements d'interface repetes avec des variations :

\`\`\`twig
{# templates/macros/forms.html.twig #}
{% macro input(name, value, type, placeholder) %}
    <div class="form-group">
        <label for="{{ name }}">{{ name|capitalize }}</label>
        <input
            type="{{ type|default('text') }}"
            id="{{ name }}"
            name="{{ name }}"
            value="{{ value|default('') }}"
            placeholder="{{ placeholder|default('') }}"
            class="form-control"
        >
    </div>
{% endmacro %}

{% macro select(name, options, selected) %}
    <div class="form-group">
        <label for="{{ name }}">{{ name|capitalize }}</label>
        <select id="{{ name }}" name="{{ name }}" class="form-control">
            {% for value, label in options %}
                <option value="{{ value }}" {{ value == selected ? 'selected' }}>
                    {{ label }}
                </option>
            {% endfor %}
        </select>
    </div>
{% endmacro %}

{% macro alert(message, type) %}
    <div class="alert alert-{{ type|default('info') }}" role="alert">
        {{ message }}
    </div>
{% endmacro %}
\`\`\`

\`\`\`twig
{# Utilisation dans un template #}
{% from 'macros/forms.html.twig' import input, select, alert %}

{{ alert('Formulaire envoye avec succes !', 'success') }}

<form method="post">
    {{ input('email', '', 'email', 'votre@email.com') }}
    {{ input('password', '', 'password', 'Mot de passe') }}
    {{ select('role', {admin: 'Administrateur', user: 'Utilisateur'}, 'user') }}
    <button type="submit" class="btn btn-primary">Valider</button>
</form>
\`\`\`

### Bonnes pratiques Twig

1. **Jamais de logique metier** dans les templates. Les calculs complexes, les requetes BDD, et la logique d'affaires doivent rester dans les services et controleurs.
2. **Echappement automatique** : ne desactivez pas l'echappement avec \`|raw\` sauf si vous etes certain que le contenu est sur.
3. **Convention de nommage** : \`templates/controleur/action.html.twig\` pour les pages, \`_fragment.html.twig\` pour les includes.
4. **Garder les templates simples** : si un template depasse 100 lignes, decoupez-le en fragments avec \`include\`.`
      }
    ]
  },
  {
    id: 233,
    slug: 'symfony-doctrine-orm',
    title: 'Doctrine ORM',
    subtitle: 'Gerez votre base de donnees avec Doctrine : entites, migrations, relations et requetes avancees.',
    icon: 'Database',
    color: '#10b981',
    duration: '60 min',
    level: 'Avance',
    videoId: 'lfAVnWHi3ic',
    sections: [
      {
        title: 'Introduction a Doctrine ORM',
        content: `Doctrine est l'ORM (Object-Relational Mapping) par defaut de Symfony. Il permet de manipuler la base de donnees en utilisant des objets PHP au lieu d'ecrire des requetes SQL manuellement. Chaque table est representee par une classe PHP appelee "entite".

### Configuration de la base de donnees

La connexion se configure dans le fichier \`.env\` :

\`\`\`bash
# MySQL / MariaDB
DATABASE_URL="mysql://user:password@127.0.0.1:3306/mydb?serverVersion=8.0&charset=utf8mb4"

# PostgreSQL
DATABASE_URL="postgresql://user:password@127.0.0.1:5432/mydb?serverVersion=16&charset=utf8"

# SQLite (pour le developpement)
DATABASE_URL="sqlite:///%kernel.project_dir%/var/data.db"
\`\`\`

\`\`\`bash
# Creer la base de donnees
php bin/console doctrine:database:create

# Supprimer la base (ATTENTION !)
php bin/console doctrine:database:drop --force
\`\`\`

### Creer une entite

\`\`\`bash
php bin/console make:entity Product
\`\`\`

Le MakerBundle pose des questions interactives pour chaque propriete. Voici le resultat genere :

\`\`\`php
<?php

namespace App\\Entity;

use App\\Repository\\ProductRepository;
use Doctrine\\DBAL\\Types\\Types;
use Doctrine\\ORM\\Mapping as ORM;

#[ORM\\Entity(repositoryClass: ProductRepository::class)]
#[ORM\\Table(name: 'products')]
#[ORM\\HasLifecycleCallbacks]
class Product
{
    #[ORM\\Id]
    #[ORM\\GeneratedValue]
    #[ORM\\Column]
    private ?int $id = null;

    #[ORM\\Column(length: 255)]
    private ?string $name = null;

    #[ORM\\Column(type: Types::TEXT, nullable: true)]
    private ?string $description = null;

    #[ORM\\Column(type: Types::DECIMAL, precision: 10, scale: 2)]
    private ?string $price = null;

    #[ORM\\Column]
    private ?bool $isActive = true;

    #[ORM\\Column]
    private ?\\DateTimeImmutable $createdAt = null;

    #[ORM\\Column(nullable: true)]
    private ?\\DateTimeImmutable $updatedAt = null;

    public function __construct()
    {
        $this->createdAt = new \\DateTimeImmutable();
    }

    #[ORM\\PreUpdate]
    public function onPreUpdate(): void
    {
        $this->updatedAt = new \\DateTimeImmutable();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getName(): ?string
    {
        return $this->name;
    }

    public function setName(string $name): static
    {
        $this->name = $name;
        return $this;
    }

    public function getDescription(): ?string
    {
        return $this->description;
    }

    public function setDescription(?string $description): static
    {
        $this->description = $description;
        return $this;
    }

    public function getPrice(): ?string
    {
        return $this->price;
    }

    public function setPrice(string $price): static
    {
        $this->price = $price;
        return $this;
    }

    public function isActive(): ?bool
    {
        return $this->isActive;
    }

    public function setIsActive(bool $isActive): static
    {
        $this->isActive = $isActive;
        return $this;
    }

    public function getCreatedAt(): ?\\DateTimeImmutable
    {
        return $this->createdAt;
    }
}
\`\`\`

Les attributs PHP 8 (\`#[ORM\\Column]\`, \`#[ORM\\Entity]\`) remplacent les anciennes annotations Doctrine. Chaque propriete est mappee a une colonne de la table, avec son type SQL, sa longueur, et sa nullabilite.`
      },
      {
        title: 'Migrations et schema',
        content: `Les migrations permettent de versionner les modifications de schema de base de donnees. Au lieu de modifier la BDD manuellement avec des requetes SQL, vous generez des fichiers de migration qui peuvent etre rejoues dans n'importe quel environnement.

### Workflow des migrations

\`\`\`bash
# 1. Modifier une entite (ajouter/modifier des proprietes)
php bin/console make:entity Product
# Ajouter : stock (integer), slug (string, 255, unique)

# 2. Generer la migration
php bin/console make:migration
# Cree un fichier dans migrations/ avec le SQL necessaire

# 3. Verifier le SQL genere
cat migrations/Version20260315120000.php

# 4. Executer la migration
php bin/console doctrine:migrations:migrate

# 5. Verifier le statut
php bin/console doctrine:migrations:status
\`\`\`

### Anatomie d'une migration

\`\`\`php
<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\\DBAL\\Schema\\Schema;
use Doctrine\\Migrations\\AbstractMigration;

final class Version20260315120000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Ajout des colonnes stock et slug a la table products';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE products ADD stock INT NOT NULL DEFAULT 0');
        $this->addSql('ALTER TABLE products ADD slug VARCHAR(255) NOT NULL');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_B3BA5A5A989D9B62 ON products (slug)');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP INDEX UNIQ_B3BA5A5A989D9B62 ON products');
        $this->addSql('ALTER TABLE products DROP stock');
        $this->addSql('ALTER TABLE products DROP slug');
    }
}
\`\`\`

La methode \`up()\` contient les modifications a appliquer, et \`down()\` les modifications pour revenir en arriere.

### Commandes de gestion des migrations

\`\`\`bash
# Voir les migrations en attente
php bin/console doctrine:migrations:status

# Lister toutes les migrations
php bin/console doctrine:migrations:list

# Executer toutes les migrations en attente
php bin/console doctrine:migrations:migrate

# Revenir a une migration specifique
php bin/console doctrine:migrations:migrate 'DoctrineMigrations\\Version20260315100000'

# Revenir en arriere d'une migration
php bin/console doctrine:migrations:migrate prev

# Executer une seule migration (sans changer la version)
php bin/console doctrine:migrations:execute 'DoctrineMigrations\\Version20260315120000' --up

# Generer une migration vide (pour du SQL personnalise)
php bin/console doctrine:migrations:generate
\`\`\`

### Types de colonnes courants

\`\`\`php
use Doctrine\\DBAL\\Types\\Types;

#[ORM\\Column]                                    // integer (auto-detecte par le type PHP)
private ?int $id = null;

#[ORM\\Column(length: 255)]                       // varchar(255)
private ?string $name = null;

#[ORM\\Column(type: Types::TEXT)]                  // text (long texte)
private ?string $content = null;

#[ORM\\Column(type: Types::DECIMAL, precision: 10, scale: 2)]  // decimal(10,2)
private ?string $price = null;

#[ORM\\Column]                                    // boolean
private ?bool $isActive = null;

#[ORM\\Column]                                    // datetime_immutable
private ?\\DateTimeImmutable $createdAt = null;

#[ORM\\Column(type: Types::DATE_MUTABLE)]         // date
private ?\\DateTime $birthDate = null;

#[ORM\\Column(type: Types::JSON)]                 // json
private array $roles = [];

#[ORM\\Column(type: Types::SIMPLE_ARRAY)]         // simple_array (stocke en CSV)
private array $tags = [];

#[ORM\\Column(length: 255, unique: true)]         // varchar(255) unique
private ?string $email = null;

#[ORM\\Column(type: Types::BLOB)]                 // blob (donnees binaires)
private $file = null;
\`\`\``
      },
      {
        title: 'Relations entre entites',
        content: `Doctrine gere quatre types de relations entre entites, correspondant aux relations classiques des bases de donnees relationnelles.

### ManyToOne / OneToMany (le plus courant)

Un produit appartient a une categorie, une categorie contient plusieurs produits :

\`\`\`php
// src/Entity/Category.php
#[ORM\\Entity]
class Category
{
    #[ORM\\Id]
    #[ORM\\GeneratedValue]
    #[ORM\\Column]
    private ?int $id = null;

    #[ORM\\Column(length: 100)]
    private ?string $name = null;

    #[ORM\\OneToMany(targetEntity: Product::class, mappedBy: 'category', cascade: ['persist'])]
    private Collection $products;

    public function __construct()
    {
        $this->products = new ArrayCollection();
    }

    public function addProduct(Product $product): static
    {
        if (!$this->products->contains($product)) {
            $this->products->add($product);
            $product->setCategory($this);
        }
        return $this;
    }

    public function removeProduct(Product $product): static
    {
        if ($this->products->removeElement($product)) {
            if ($product->getCategory() === $this) {
                $product->setCategory(null);
            }
        }
        return $this;
    }
}
\`\`\`

\`\`\`php
// src/Entity/Product.php
#[ORM\\Entity]
class Product
{
    // ... autres proprietes ...

    #[ORM\\ManyToOne(targetEntity: Category::class, inversedBy: 'products')]
    #[ORM\\JoinColumn(nullable: false)]
    private ?Category $category = null;

    public function getCategory(): ?Category
    {
        return $this->category;
    }

    public function setCategory(?Category $category): static
    {
        $this->category = $category;
        return $this;
    }
}
\`\`\`

### ManyToMany

Un article peut avoir plusieurs tags, un tag peut etre sur plusieurs articles :

\`\`\`php
// src/Entity/Article.php
#[ORM\\Entity]
class Article
{
    #[ORM\\ManyToMany(targetEntity: Tag::class, inversedBy: 'articles', cascade: ['persist'])]
    #[ORM\\JoinTable(name: 'article_tag')]
    private Collection $tags;

    public function __construct()
    {
        $this->tags = new ArrayCollection();
    }

    public function addTag(Tag $tag): static
    {
        if (!$this->tags->contains($tag)) {
            $this->tags->add($tag);
        }
        return $this;
    }

    public function removeTag(Tag $tag): static
    {
        $this->tags->removeElement($tag);
        return $this;
    }
}
\`\`\`

\`\`\`php
// src/Entity/Tag.php
#[ORM\\Entity]
class Tag
{
    #[ORM\\Id]
    #[ORM\\GeneratedValue]
    #[ORM\\Column]
    private ?int $id = null;

    #[ORM\\Column(length: 50, unique: true)]
    private ?string $name = null;

    #[ORM\\ManyToMany(targetEntity: Article::class, mappedBy: 'tags')]
    private Collection $articles;

    public function __construct()
    {
        $this->articles = new ArrayCollection();
    }
}
\`\`\`

### OneToOne

Un utilisateur a un profil :

\`\`\`php
#[ORM\\Entity]
class User
{
    #[ORM\\OneToOne(targetEntity: Profile::class, mappedBy: 'user', cascade: ['persist', 'remove'])]
    private ?Profile $profile = null;
}

#[ORM\\Entity]
class Profile
{
    #[ORM\\OneToOne(targetEntity: User::class, inversedBy: 'profile')]
    #[ORM\\JoinColumn(nullable: false)]
    private ?User $user = null;
}
\`\`\`

### Cascade et orphanRemoval

\`\`\`php
// cascade : propager les operations de l'entite parente
#[ORM\\OneToMany(targetEntity: Comment::class, mappedBy: 'article',
    cascade: ['persist', 'remove'])]
// persist : sauvegarder les commentaires quand on sauvegarde l'article
// remove : supprimer les commentaires quand on supprime l'article

// orphanRemoval : supprimer les entites orphelines
#[ORM\\OneToMany(targetEntity: Comment::class, mappedBy: 'article',
    orphanRemoval: true)]
// Si on fait $article->removeComment($comment), le commentaire est supprime de la BDD
\`\`\`

### Fetch strategies

\`\`\`php
// LAZY (defaut) : les relations sont chargees uniquement quand on y accede
#[ORM\\ManyToOne(fetch: 'LAZY')]

// EAGER : les relations sont toujours chargees avec l'entite parente
#[ORM\\ManyToOne(fetch: 'EAGER')]
\`\`\`

Preferez toujours LAZY et utilisez les JOIN dans vos requetes DQL quand vous avez besoin des relations, pour eviter le probleme N+1.`
      },
      {
        title: 'Repositories et requetes',
        content: `Les repositories sont les classes responsables de la lecture des donnees depuis la base de donnees. Chaque entite a son propre repository avec des methodes de recherche predefinies et la possibilite d'ajouter des requetes personnalisees.

### Methodes predefinies

\`\`\`php
use App\\Repository\\ProductRepository;

class ProductController extends AbstractController
{
    #[Route('/products', name: 'product_list')]
    public function index(ProductRepository $repo): Response
    {
        // Tous les produits
        $products = $repo->findAll();

        // Un produit par son ID
        $product = $repo->find(42);

        // Chercher par criteres
        $activeProducts = $repo->findBy(
            ['isActive' => true],           // Criteres WHERE
            ['createdAt' => 'DESC'],        // ORDER BY
            10,                             // LIMIT
            0                               // OFFSET
        );

        // Chercher un seul resultat
        $product = $repo->findOneBy(['slug' => 'mon-produit']);

        // Compter
        $count = $repo->count(['isActive' => true]);

        return $this->render('product/index.html.twig', [
            'products' => $activeProducts,
        ]);
    }
}
\`\`\`

### QueryBuilder : requetes fluentes

Le QueryBuilder permet de construire des requetes complexes de maniere programmatique :

\`\`\`php
// src/Repository/ProductRepository.php
class ProductRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Product::class);
    }

    /**
     * Recherche de produits avec filtres
     * @return Product[]
     */
    public function findByFilters(
        ?string $search = null,
        ?int $categoryId = null,
        ?float $minPrice = null,
        ?float $maxPrice = null,
        int $page = 1,
        int $limit = 20
    ): array {
        $qb = $this->createQueryBuilder('p')
            ->andWhere('p.isActive = :active')
            ->setParameter('active', true)
            ->orderBy('p.createdAt', 'DESC');

        if ($search) {
            $qb->andWhere('p.name LIKE :search OR p.description LIKE :search')
               ->setParameter('search', '%' . $search . '%');
        }

        if ($categoryId) {
            $qb->andWhere('p.category = :catId')
               ->setParameter('catId', $categoryId);
        }

        if ($minPrice !== null) {
            $qb->andWhere('p.price >= :minPrice')
               ->setParameter('minPrice', $minPrice);
        }

        if ($maxPrice !== null) {
            $qb->andWhere('p.price <= :maxPrice')
               ->setParameter('maxPrice', $maxPrice);
        }

        return $qb
            ->setFirstResult(($page - 1) * $limit)
            ->setMaxResults($limit)
            ->getQuery()
            ->getResult();
    }

    /**
     * Produits avec leur categorie (JOIN pour eviter N+1)
     */
    public function findAllWithCategory(): array
    {
        return $this->createQueryBuilder('p')
            ->leftJoin('p.category', 'c')
            ->addSelect('c')
            ->orderBy('p.name', 'ASC')
            ->getQuery()
            ->getResult();
    }

    /**
     * Statistiques par categorie
     */
    public function getStatsByCategory(): array
    {
        return $this->createQueryBuilder('p')
            ->select('c.name AS category')
            ->addSelect('COUNT(p.id) AS productCount')
            ->addSelect('AVG(p.price) AS avgPrice')
            ->addSelect('SUM(p.stock) AS totalStock')
            ->leftJoin('p.category', 'c')
            ->groupBy('c.id')
            ->orderBy('productCount', 'DESC')
            ->getQuery()
            ->getResult();
    }
}
\`\`\`

### DQL : Doctrine Query Language

Le DQL est similaire au SQL mais travaille sur les entites au lieu des tables :

\`\`\`php
// Dans un repository
public function findExpensiveProducts(float $minPrice): array
{
    $dql = 'SELECT p FROM App\\Entity\\Product p
            WHERE p.price > :minPrice
            AND p.isActive = true
            ORDER BY p.price DESC';

    return $this->getEntityManager()
        ->createQuery($dql)
        ->setParameter('minPrice', $minPrice)
        ->setMaxResults(10)
        ->getResult();
}
\`\`\`

### Persister et supprimer des entites

\`\`\`php
use Doctrine\\ORM\\EntityManagerInterface;

class ProductController extends AbstractController
{
    #[Route('/product/new', name: 'product_new', methods: ['POST'])]
    public function create(EntityManagerInterface $em): Response
    {
        $product = new Product();
        $product->setName('Nouveau produit');
        $product->setPrice('29.99');
        $product->setIsActive(true);

        $em->persist($product);  // Dire a Doctrine de suivre l'objet
        $em->flush();            // Executer les requetes SQL

        return $this->redirectToRoute('product_show', ['id' => $product->getId()]);
    }

    #[Route('/product/{id}/delete', name: 'product_delete', methods: ['POST'])]
    public function delete(Product $product, EntityManagerInterface $em): Response
    {
        $em->remove($product);
        $em->flush();

        $this->addFlash('success', 'Produit supprime.');
        return $this->redirectToRoute('product_list');
    }
}
\`\`\``
      },
      {
        title: 'Fixtures et donnees de test',
        content: `Les fixtures sont des jeux de donnees predefinies qui permettent de remplir la base de donnees pour le developpement et les tests. Elles garantissent que chaque developpeur travaille avec les memes donnees.

### Installation

\`\`\`bash
composer require --dev orm-fixtures
# Installe doctrine/doctrine-fixtures-bundle
\`\`\`

### Creer une fixture

\`\`\`bash
php bin/console make:fixture ProductFixtures
\`\`\`

\`\`\`php
<?php

namespace App\\DataFixtures;

use App\\Entity\\Category;
use App\\Entity\\Product;
use Doctrine\\Bundle\\FixturesBundle\\Fixture;
use Doctrine\\Persistence\\ObjectManager;

class ProductFixtures extends Fixture
{
    public function load(ObjectManager $manager): void
    {
        // Creer des categories
        $categories = [];
        $categoryNames = ['Electronique', 'Vetements', 'Alimentation', 'Sport', 'Maison'];

        foreach ($categoryNames as $name) {
            $category = new Category();
            $category->setName($name);
            $manager->persist($category);
            $categories[] = $category;
        }

        // Creer des produits
        $faker = ['Clavier sans fil', 'Ecran 27 pouces', 'Casque audio',
                   'T-shirt coton bio', 'Jean slim', 'Basket running',
                   'Cafe moulu', 'The vert', 'Tapis de yoga', 'Lampe LED'];

        foreach ($faker as $i => $name) {
            $product = new Product();
            $product->setName($name);
            $product->setDescription("Description detaillee du produit $name avec ses caracteristiques.");
            $product->setPrice((string) (mt_rand(999, 29999) / 100));
            $product->setIsActive(mt_rand(0, 10) > 1);
            $product->setStock(mt_rand(0, 200));
            $product->setCategory($categories[array_rand($categories)]);

            $manager->persist($product);

            // Stocker une reference pour d'autres fixtures
            $this->addReference('product_' . $i, $product);
        }

        $manager->flush();
    }
}
\`\`\`

### Ordre de chargement avec DependentFixtureInterface

Quand une fixture depend d'une autre (ex: les produits ont besoin de categories), utilisez les dependances :

\`\`\`php
<?php

namespace App\\DataFixtures;

use App\\Entity\\Product;
use Doctrine\\Bundle\\FixturesBundle\\Fixture;
use Doctrine\\Common\\DataFixtures\\DependentFixtureInterface;
use Doctrine\\Persistence\\ObjectManager;

class ProductFixtures extends Fixture implements DependentFixtureInterface
{
    public function load(ObjectManager $manager): void
    {
        for ($i = 0; $i < 50; $i++) {
            $product = new Product();
            $product->setName("Produit #$i");
            $product->setPrice((string) mt_rand(500, 50000) / 100);

            // Recuperer une categorie creee dans CategoryFixtures
            $categoryIndex = mt_rand(0, 4);
            $product->setCategory($this->getReference("category_$categoryIndex", Category::class));

            $manager->persist($product);
        }

        $manager->flush();
    }

    public function getDependencies(): array
    {
        return [
            CategoryFixtures::class,
        ];
    }
}
\`\`\`

### Utiliser Faker pour des donnees realistes

\`\`\`bash
composer require --dev fakerphp/faker
\`\`\`

\`\`\`php
use Faker\\Factory;

class UserFixtures extends Fixture
{
    public function load(ObjectManager $manager): void
    {
        $faker = Factory::create('fr_FR');

        for ($i = 0; $i < 30; $i++) {
            $user = new User();
            $user->setEmail($faker->unique()->safeEmail());
            $user->setFirstName($faker->firstName());
            $user->setLastName($faker->lastName());
            $user->setPhone($faker->phoneNumber());
            $user->setAddress($faker->address());
            $user->setCreatedAt(\\DateTimeImmutable::createFromMutable($faker->dateTimeBetween('-1 year')));

            $manager->persist($user);
        }

        $manager->flush();
    }
}
\`\`\`

### Charger les fixtures

\`\`\`bash
# Charger toutes les fixtures (ATTENTION : vide la base !)
php bin/console doctrine:fixtures:load

# Sans demander confirmation
php bin/console doctrine:fixtures:load --no-interaction

# Ajouter des donnees sans vider (append)
php bin/console doctrine:fixtures:load --append

# Charger un groupe specifique
php bin/console doctrine:fixtures:load --group=product
\`\`\`

Les fixtures sont un outil indispensable pour le developpement. Elles permettent de tester rapidement l'application avec des donnees coherentes, et servent de base pour les tests automatises.`
      }
    ]
  },
  {
    id: 234,
    slug: 'symfony-formulaires',
    title: 'Les Formulaires Symfony',
    subtitle: 'Creez, validez et personnalisez des formulaires robustes avec le composant Form de Symfony.',
    icon: 'FormInput',
    color: '#10b981',
    duration: '60 min',
    level: 'Avance',
    videoId: '_cgZheTv-FQ',
    sections: [
      {
        title: 'Creer un formulaire avec FormType',
        content: `Le composant Form de Symfony permet de creer des formulaires robustes, securises (protection CSRF integree) et facilement maintenables. Chaque formulaire est defini dans une classe FormType separee du controleur.

### Generer un FormType

\`\`\`bash
php bin/console make:form ProductType Product
\`\`\`

\`\`\`php
<?php

namespace App\\Form;

use App\\Entity\\Product;
use App\\Entity\\Category;
use Symfony\\Bridge\\Doctrine\\Form\\Type\\EntityType;
use Symfony\\Component\\Form\\AbstractType;
use Symfony\\Component\\Form\\Extension\\Core\\Type\\CheckboxType;
use Symfony\\Component\\Form\\Extension\\Core\\Type\\IntegerType;
use Symfony\\Component\\Form\\Extension\\Core\\Type\\MoneyType;
use Symfony\\Component\\Form\\Extension\\Core\\Type\\TextareaType;
use Symfony\\Component\\Form\\Extension\\Core\\Type\\TextType;
use Symfony\\Component\\Form\\FormBuilderInterface;
use Symfony\\Component\\OptionsResolver\\OptionsResolver;

class ProductType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder
            ->add('name', TextType::class, [
                'label' => 'Nom du produit',
                'attr' => [
                    'placeholder' => 'Ex: Clavier mecanique',
                    'class' => 'form-control',
                ],
                'help' => 'Le nom doit etre unique et descriptif.',
            ])
            ->add('description', TextareaType::class, [
                'label' => 'Description',
                'required' => false,
                'attr' => [
                    'rows' => 5,
                    'placeholder' => 'Decrivez le produit en detail...',
                ],
            ])
            ->add('price', MoneyType::class, [
                'label' => 'Prix',
                'currency' => 'EUR',
                'divisor' => 100,
            ])
            ->add('stock', IntegerType::class, [
                'label' => 'Quantite en stock',
                'attr' => ['min' => 0],
            ])
            ->add('category', EntityType::class, [
                'class' => Category::class,
                'choice_label' => 'name',
                'label' => 'Categorie',
                'placeholder' => 'Choisir une categorie',
            ])
            ->add('isActive', CheckboxType::class, [
                'label' => 'Produit actif',
                'required' => false,
            ])
        ;
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults([
            'data_class' => Product::class,
        ]);
    }
}
\`\`\`

### Utiliser le formulaire dans un controleur

\`\`\`php
#[Route('/product/new', name: 'product_new', methods: ['GET', 'POST'])]
public function new(Request $request, EntityManagerInterface $em): Response
{
    $product = new Product();
    $form = $this->createForm(ProductType::class, $product);
    $form->handleRequest($request);

    if ($form->isSubmitted() && $form->isValid()) {
        $em->persist($product);
        $em->flush();

        $this->addFlash('success', 'Produit cree avec succes !');
        return $this->redirectToRoute('product_show', ['id' => $product->getId()]);
    }

    return $this->render('product/new.html.twig', [
        'form' => $form,
    ]);
}

#[Route('/product/{id}/edit', name: 'product_edit', methods: ['GET', 'POST'])]
public function edit(Product $product, Request $request, EntityManagerInterface $em): Response
{
    $form = $this->createForm(ProductType::class, $product);
    $form->handleRequest($request);

    if ($form->isSubmitted() && $form->isValid()) {
        $em->flush();  // Pas besoin de persist() car l'entite est deja geree

        $this->addFlash('success', 'Produit modifie.');
        return $this->redirectToRoute('product_show', ['id' => $product->getId()]);
    }

    return $this->render('product/edit.html.twig', [
        'form' => $form,
        'product' => $product,
    ]);
}
\`\`\`

### Rendu du formulaire dans Twig

\`\`\`twig
{# templates/product/new.html.twig #}
{% extends 'base.html.twig' %}

{% block body %}
    <h1>Nouveau produit</h1>

    {{ form_start(form) }}
        {{ form_errors(form) }}

        {# Rendu automatique de tout le formulaire #}
        {{ form_widget(form) }}

        <button type="submit" class="btn btn-primary">Creer</button>
    {{ form_end(form) }}
{% endblock %}
\`\`\`

\`\`\`twig
{# Rendu champ par champ (plus de controle) #}
{{ form_start(form, {attr: {class: 'product-form', novalidate: 'novalidate'}}) }}
    <div class="row">
        <div class="col-md-8">
            {{ form_row(form.name) }}
            {{ form_row(form.description) }}
        </div>
        <div class="col-md-4">
            {{ form_row(form.price) }}
            {{ form_row(form.stock) }}
            {{ form_row(form.category) }}
        </div>
    </div>

    {{ form_row(form.isActive) }}

    <button type="submit" class="btn btn-primary">Enregistrer</button>
{{ form_end(form) }}
\`\`\`

Les fonctions de rendu Twig sont : \`form_start()\`, \`form_end()\`, \`form_row()\` (label + widget + errors), \`form_label()\`, \`form_widget()\`, \`form_errors()\`, et \`form_help()\`.`
      },
      {
        title: 'Validation des donnees',
        content: `La validation dans Symfony se fait via des contraintes (constraints) appliquees directement sur les entites avec des attributs PHP. Le composant Validator verifie automatiquement ces contraintes quand un formulaire est soumis.

### Contraintes de validation sur les entites

\`\`\`php
<?php

namespace App\\Entity;

use Symfony\\Component\\Validator\\Constraints as Assert;
use Symfony\\Bridge\\Doctrine\\Validator\\Constraints\\UniqueEntity;

#[ORM\\Entity]
#[UniqueEntity(fields: ['email'], message: 'Cette adresse email est deja utilisee.')]
#[UniqueEntity(fields: ['slug'], message: 'Ce slug existe deja.')]
class User
{
    #[ORM\\Column(length: 255, unique: true)]
    #[Assert\\NotBlank(message: 'L\\'email est obligatoire.')]
    #[Assert\\Email(message: 'L\\'adresse "{{ value }}" n\\'est pas valide.')]
    private ?string $email = null;

    #[ORM\\Column(length: 100)]
    #[Assert\\NotBlank]
    #[Assert\\Length(
        min: 2,
        max: 100,
        minMessage: 'Le nom doit contenir au moins {{ limit }} caracteres.',
        maxMessage: 'Le nom ne peut pas depasser {{ limit }} caracteres.'
    )]
    private ?string $name = null;

    #[ORM\\Column(length: 255)]
    #[Assert\\NotBlank]
    #[Assert\\Length(min: 8, minMessage: 'Le mot de passe doit faire au moins {{ limit }} caracteres.')]
    #[Assert\\Regex(
        pattern: '/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)/',
        message: 'Le mot de passe doit contenir au moins une majuscule, une minuscule et un chiffre.'
    )]
    private ?string $password = null;

    #[ORM\\Column]
    #[Assert\\NotNull]
    #[Assert\\Range(
        min: 18,
        max: 120,
        notInRangeMessage: 'L\\'age doit etre entre {{ min }} et {{ max }} ans.'
    )]
    private ?int $age = null;

    #[ORM\\Column(length: 20, nullable: true)]
    #[Assert\\Regex(
        pattern: '/^(\\+33|0)[1-9](\\d{2}){4}$/',
        message: 'Le numero de telephone n\\'est pas valide.'
    )]
    private ?string $phone = null;

    #[ORM\\Column(length: 255, nullable: true)]
    #[Assert\\Url(message: 'L\\'URL "{{ value }}" n\\'est pas valide.')]
    private ?string $website = null;

    #[ORM\\Column(type: Types::JSON)]
    #[Assert\\Count(
        min: 1,
        minMessage: 'L\\'utilisateur doit avoir au moins {{ limit }} role.'
    )]
    private array $roles = [];

    #[ORM\\Column(nullable: true)]
    #[Assert\\LessThanOrEqual('today', message: 'La date de naissance ne peut pas etre dans le futur.')]
    private ?\\DateTimeImmutable $birthDate = null;
}
\`\`\`

### Contraintes courantes

| Contrainte | Usage |
|-----------|-------|
| \`NotBlank\` | Le champ ne doit pas etre vide |
| \`NotNull\` | Le champ ne doit pas etre null |
| \`Length\` | Longueur min/max d'une chaine |
| \`Range\` | Valeur min/max d'un nombre |
| \`Email\` | Format email valide |
| \`Url\` | Format URL valide |
| \`Regex\` | Correspond a une expression reguliere |
| \`Choice\` | Valeur parmi une liste |
| \`Type\` | Type de donnee (int, float, bool) |
| \`Valid\` | Valider les objets imbriques |
| \`UniqueEntity\` | Valeur unique en base de donnees |
| \`PasswordStrength\` | Force du mot de passe (Symfony 7) |

### Groupes de validation

Les groupes permettent d'appliquer differentes regles selon le contexte :

\`\`\`php
class User
{
    #[Assert\\NotBlank(groups: ['registration'])]
    #[Assert\\Length(min: 8, groups: ['registration', 'password_change'])]
    private ?string $password = null;

    #[Assert\\NotBlank(groups: ['registration', 'profile_edit'])]
    private ?string $name = null;
}
\`\`\`

\`\`\`php
// Dans le FormType
public function configureOptions(OptionsResolver $resolver): void
{
    $resolver->setDefaults([
        'data_class' => User::class,
        'validation_groups' => ['registration'],
    ]);
}
\`\`\`

### Validation personnalisee avec Callback

\`\`\`php
use Symfony\\Component\\Validator\\Constraints as Assert;
use Symfony\\Component\\Validator\\Context\\ExecutionContextInterface;

class Product
{
    #[Assert\\Callback]
    public function validate(ExecutionContextInterface $context): void
    {
        if ($this->price <= 0 && $this->isActive) {
            $context->buildViolation('Un produit actif doit avoir un prix superieur a 0.')
                ->atPath('price')
                ->addViolation();
        }

        if ($this->stock === 0 && $this->isActive) {
            $context->buildViolation('Un produit sans stock ne peut pas etre actif.')
                ->atPath('isActive')
                ->addViolation();
        }
    }
}
\`\`\``
      },
      {
        title: 'Types de champs avances',
        content: `Symfony fournit des dizaines de types de champs pour couvrir tous les cas d'utilisation : selection d'entites Doctrine, upload de fichiers, champs repetes, collections dynamiques, et plus encore.

### EntityType : selectionner une entite Doctrine

\`\`\`php
use Symfony\\Bridge\\Doctrine\\Form\\Type\\EntityType;
use App\\Entity\\Category;

$builder
    ->add('category', EntityType::class, [
        'class' => Category::class,
        'choice_label' => 'name',
        'placeholder' => 'Choisir une categorie',
        'label' => 'Categorie',

        // Filtrer les choix
        'query_builder' => function (CategoryRepository $repo) {
            return $repo->createQueryBuilder('c')
                ->where('c.isActive = true')
                ->orderBy('c.name', 'ASC');
        },
    ])

    // Selection multiple (checkboxes)
    ->add('tags', EntityType::class, [
        'class' => Tag::class,
        'choice_label' => 'name',
        'multiple' => true,
        'expanded' => true,  // checkboxes au lieu de select multiple
    ])
;
\`\`\`

### Upload de fichiers

\`\`\`php
use Symfony\\Component\\Form\\Extension\\Core\\Type\\FileType;
use Symfony\\Component\\Validator\\Constraints\\File;

$builder
    ->add('photo', FileType::class, [
        'label' => 'Photo du produit (JPEG ou PNG)',
        'mapped' => false,  // Ce champ n'est pas lie a une propriete de l'entite
        'required' => false,
        'constraints' => [
            new File([
                'maxSize' => '5M',
                'mimeTypes' => ['image/jpeg', 'image/png', 'image/webp'],
                'mimeTypesMessage' => 'Veuillez uploader une image JPEG, PNG ou WebP.',
            ]),
        ],
    ])
;
\`\`\`

\`\`\`php
// Dans le controleur, gerer l'upload
if ($form->isSubmitted() && $form->isValid()) {
    /** @var UploadedFile $photoFile */
    $photoFile = $form->get('photo')->getData();

    if ($photoFile) {
        $newFilename = uniqid() . '.' . $photoFile->guessExtension();

        $photoFile->move(
            $this->getParameter('photos_directory'),
            $newFilename
        );

        $product->setPhotoFilename($newFilename);
    }

    $em->persist($product);
    $em->flush();
}
\`\`\`

\`\`\`yaml
# config/services.yaml
parameters:
    photos_directory: '%kernel.project_dir%/public/uploads/photos'
\`\`\`

### CollectionType : champs dynamiques

Le CollectionType permet d'ajouter et supprimer des sous-formulaires dynamiquement. C'est utile pour les relations OneToMany editees dans le meme formulaire :

\`\`\`php
// ArticleType.php
use Symfony\\Component\\Form\\Extension\\Core\\Type\\CollectionType;

$builder
    ->add('title', TextType::class)
    ->add('images', CollectionType::class, [
        'entry_type' => ImageType::class,
        'entry_options' => ['label' => false],
        'allow_add' => true,
        'allow_delete' => true,
        'by_reference' => false,  // Appelle addImage() / removeImage()
        'prototype' => true,
        'label' => 'Images de l\\'article',
    ])
;
\`\`\`

\`\`\`twig
{# Rendu avec JavaScript pour ajouter/supprimer dynamiquement #}
{{ form_start(form) }}
    {{ form_row(form.title) }}

    <h3>Images</h3>
    <div id="images-container"
         data-prototype="{{ form_widget(form.images.vars.prototype)|e('html_attr') }}"
         data-index="{{ form.images|length }}">

        {% for imageForm in form.images %}
            <div class="image-item">
                {{ form_widget(imageForm) }}
                <button type="button" class="btn-remove">Supprimer</button>
            </div>
        {% endfor %}
    </div>

    <button type="button" id="add-image" class="btn btn-secondary">
        Ajouter une image
    </button>

    <button type="submit" class="btn btn-primary">Enregistrer</button>
{{ form_end(form) }}
\`\`\`

### Autres types de champs utiles

\`\`\`php
use Symfony\\Component\\Form\\Extension\\Core\\Type\\ChoiceType;
use Symfony\\Component\\Form\\Extension\\Core\\Type\\DateType;
use Symfony\\Component\\Form\\Extension\\Core\\Type\\PasswordType;
use Symfony\\Component\\Form\\Extension\\Core\\Type\\RepeatedType;

$builder
    // Liste deroulante
    ->add('status', ChoiceType::class, [
        'choices' => [
            'Brouillon' => 'draft',
            'Publie' => 'published',
            'Archive' => 'archived',
        ],
    ])

    // Selecteur de date
    ->add('publishedAt', DateType::class, [
        'widget' => 'single_text',  // Input HTML5 date
        'input' => 'datetime_immutable',
    ])

    // Mot de passe avec confirmation
    ->add('password', RepeatedType::class, [
        'type' => PasswordType::class,
        'first_options' => ['label' => 'Mot de passe'],
        'second_options' => ['label' => 'Confirmer le mot de passe'],
        'invalid_message' => 'Les mots de passe ne correspondent pas.',
    ])
;
\`\`\``
      },
      {
        title: 'Themes de formulaires et personnalisation',
        content: `Symfony permet de personnaliser completement le rendu HTML des formulaires grace aux themes. Vous pouvez utiliser les themes integres (Bootstrap, Tailwind) ou creer le votre.

### Themes integres

\`\`\`yaml
# config/packages/twig.yaml
twig:
    form_themes:
        - 'bootstrap_5_layout.html.twig'
        # Autres options :
        # - 'bootstrap_5_horizontal_layout.html.twig'
        # - 'tailwind_2_layout.html.twig'
        # - 'foundation_6_layout.html.twig'
\`\`\`

Avec le theme Bootstrap 5, tous les formulaires sont automatiquement rendus avec les classes CSS de Bootstrap : \`form-control\`, \`form-label\`, \`form-check\`, \`invalid-feedback\`, etc.

### Theme personnalise

Vous pouvez creer votre propre theme en surchargeant les blocs Twig :

\`\`\`twig
{# templates/form/custom_theme.html.twig #}

{# Surcharger le rendu d'une ligne de formulaire #}
{% block form_row %}
    <div class="form-group mb-4">
        {{ form_label(form) }}
        {{ form_widget(form) }}
        {{ form_help(form) }}
        {{ form_errors(form) }}
    </div>
{% endblock %}

{# Surcharger le rendu des labels #}
{% block form_label %}
    {% if label is not same as(false) %}
        <label for="{{ id }}" class="form-label font-semibold text-gray-700">
            {{ label|trans }}
            {% if required %}
                <span class="text-red-500">*</span>
            {% endif %}
        </label>
    {% endif %}
{% endblock %}

{# Surcharger le rendu des champs texte #}
{% block text_widget %}
    <input type="text"
           id="{{ id }}"
           name="{{ full_name }}"
           value="{{ value }}"
           class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500
                  {% if errors|length > 0 %}border-red-500{% else %}border-gray-300{% endif %}"
           {% for attrname, attrvalue in attr %}{{ attrname }}="{{ attrvalue }}" {% endfor %}
    >
{% endblock %}

{# Surcharger le rendu des erreurs #}
{% block form_errors %}
    {% if errors|length > 0 %}
        {% for error in errors %}
            <p class="mt-1 text-sm text-red-600">{{ error.message }}</p>
        {% endfor %}
    {% endif %}
{% endblock %}

{# Surcharger le rendu du help text #}
{% block form_help %}
    {% if help is not empty %}
        <p class="mt-1 text-sm text-gray-500">{{ help|trans }}</p>
    {% endif %}
{% endblock %}
\`\`\`

\`\`\`yaml
# config/packages/twig.yaml
twig:
    form_themes:
        - 'form/custom_theme.html.twig'
\`\`\`

### Appliquer un theme a un formulaire specifique

\`\`\`twig
{# Appliquer un theme uniquement a ce formulaire #}
{% form_theme form 'form/custom_theme.html.twig' %}

{{ form_start(form) }}
    {{ form_widget(form) }}
    <button type="submit">Valider</button>
{{ form_end(form) }}
\`\`\`

### Personnaliser un champ specifique

Vous pouvez cibler un champ precis dans un formulaire par son nom :

\`\`\`twig
{# Surcharger uniquement le widget du champ "description" dans ProductType #}
{% form_theme form _self %}

{% block _product_description_widget %}
    <textarea id="{{ id }}" name="{{ full_name }}"
              class="editor-wysiwyg" rows="10">{{ value }}</textarea>
{% endblock %}

{{ form_start(form) }}
    {{ form_row(form.name) }}
    {{ form_row(form.description) }}
    <button type="submit">Enregistrer</button>
{{ form_end(form) }}
\`\`\`

Le nom du bloc suit la convention : \`_nomduformulaire_nomduchamp_widget\` (ou \`_row\`, \`_label\`, \`_errors\`).

### Protection CSRF

Symfony integre automatiquement un token CSRF dans chaque formulaire. C'est une protection contre les attaques de type Cross-Site Request Forgery :

\`\`\`php
// La protection CSRF est activee par defaut
// Pour la desactiver sur un formulaire specifique (deconseille) :
public function configureOptions(OptionsResolver $resolver): void
{
    $resolver->setDefaults([
        'data_class' => Product::class,
        'csrf_protection' => true,  // true par defaut
        'csrf_field_name' => '_token',
        'csrf_token_id' => 'product_form',
    ]);
}
\`\`\`

Le token est genere automatiquement et valide a la soumission. Si le token est invalide ou manquant, le formulaire est rejete avec une erreur.`
      }
    ]
  },
  {
    id: 235,
    slug: 'symfony-authentification',
    title: 'Authentification avec Symfony',
    subtitle: 'Implementez un systeme d\'authentification complet : login, register, remember me et securite.',
    icon: 'Lock',
    color: '#10b981',
    duration: '60 min',
    level: 'Avance',
    videoId: 'T68yHpjDl3M',
    sections: [
      {
        title: 'Configuration du Security Bundle',
        content: `Le composant Security de Symfony gere l'authentification (qui est l'utilisateur ?) et l'autorisation (qu'a-t-il le droit de faire ?). La configuration se fait dans le fichier \`config/packages/security.yaml\`.

### Installation

\`\`\`bash
composer require security
# Installe symfony/security-bundle
\`\`\`

### La classe User

La premiere etape est de creer l'entite User qui implemente \`UserInterface\` :

\`\`\`bash
php bin/console make:user
# Repond aux questions :
# - Nom de la classe : User
# - Stocker en BDD : oui
# - Propriete unique (login) : email
# - Hasher les mots de passe : oui
\`\`\`

\`\`\`php
<?php

namespace App\\Entity;

use App\\Repository\\UserRepository;
use Doctrine\\ORM\\Mapping as ORM;
use Symfony\\Component\\Security\\Core\\User\\PasswordAuthenticatedUserInterface;
use Symfony\\Component\\Security\\Core\\User\\UserInterface;

#[ORM\\Entity(repositoryClass: UserRepository::class)]
#[ORM\\Table(name: 'app_user')]
class User implements UserInterface, PasswordAuthenticatedUserInterface
{
    #[ORM\\Id]
    #[ORM\\GeneratedValue]
    #[ORM\\Column]
    private ?int $id = null;

    #[ORM\\Column(length: 180, unique: true)]
    private ?string $email = null;

    #[ORM\\Column(type: 'json')]
    private array $roles = [];

    #[ORM\\Column]
    private ?string $password = null;

    #[ORM\\Column(length: 100)]
    private ?string $firstName = null;

    #[ORM\\Column(length: 100)]
    private ?string $lastName = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getEmail(): ?string
    {
        return $this->email;
    }

    public function setEmail(string $email): static
    {
        $this->email = $email;
        return $this;
    }

    public function getUserIdentifier(): string
    {
        return (string) $this->email;
    }

    public function getRoles(): array
    {
        $roles = $this->roles;
        $roles[] = 'ROLE_USER';
        return array_unique($roles);
    }

    public function setRoles(array $roles): static
    {
        $this->roles = $roles;
        return $this;
    }

    public function getPassword(): ?string
    {
        return $this->password;
    }

    public function setPassword(string $password): static
    {
        $this->password = $password;
        return $this;
    }

    public function eraseCredentials(): void
    {
        // Nettoyer les donnees sensibles temporaires
    }

    public function getFullName(): string
    {
        return $this->firstName . ' ' . $this->lastName;
    }
}
\`\`\`

### Configuration security.yaml

\`\`\`yaml
# config/packages/security.yaml
security:
    password_hashers:
        Symfony\\Component\\Security\\Core\\User\\PasswordAuthenticatedUserInterface:
            algorithm: auto

    providers:
        app_user_provider:
            entity:
                class: App\\Entity\\User
                property: email

    firewalls:
        dev:
            pattern: ^/(_(profiler|wdt)|css|images|js)/
            security: false

        main:
            lazy: true
            provider: app_user_provider
            form_login:
                login_path: app_login
                check_path: app_login
                default_target_path: app_home
                enable_csrf: true
            logout:
                path: app_logout
                target: app_home
            remember_me:
                secret: '%kernel.secret%'
                lifetime: 604800
                path: /

    role_hierarchy:
        ROLE_ADMIN: ROLE_USER
        ROLE_SUPER_ADMIN: [ROLE_ADMIN, ROLE_ALLOWED_TO_SWITCH]

    access_control:
        - { path: ^/admin, roles: ROLE_ADMIN }
        - { path: ^/profile, roles: ROLE_USER }
\`\`\`

Le firewall \`main\` est le point d'entree principal. Il definit comment les utilisateurs s'authentifient (\`form_login\`), comment ils se deconnectent (\`logout\`), et comment le systeme se souvient d'eux (\`remember_me\`).`
      },
      {
        title: 'Login et deconnexion',
        content: `Symfony propose un generateur pour creer rapidement un systeme de login complet.

### Generer l'authentification

\`\`\`bash
php bin/console make:auth
# Choisir : Login form authenticator
# Nom de la classe : LoginFormAuthenticator
# Nom du controleur : SecurityController
# Generer /logout : oui
\`\`\`

### Le controleur de securite

\`\`\`php
<?php

namespace App\\Controller;

use Symfony\\Bundle\\FrameworkBundle\\Controller\\AbstractController;
use Symfony\\Component\\HttpFoundation\\Response;
use Symfony\\Component\\Routing\\Attribute\\Route;
use Symfony\\Component\\Security\\Http\\Authentication\\AuthenticationUtils;

class SecurityController extends AbstractController
{
    #[Route('/login', name: 'app_login')]
    public function login(AuthenticationUtils $authenticationUtils): Response
    {
        if ($this->getUser()) {
            return $this->redirectToRoute('app_home');
        }

        $error = $authenticationUtils->getLastAuthenticationError();
        $lastUsername = $authenticationUtils->getLastUsername();

        return $this->render('security/login.html.twig', [
            'last_username' => $lastUsername,
            'error' => $error,
        ]);
    }

    #[Route('/logout', name: 'app_logout')]
    public function logout(): void
    {
        // Symfony intercepte la route et gere la deconnexion automatiquement
        throw new \\LogicException('This should never be reached.');
    }
}
\`\`\`

### Le template de login

\`\`\`twig
{# templates/security/login.html.twig #}
{% extends 'base.html.twig' %}

{% block title %}Connexion{% endblock %}

{% block body %}
<div class="login-container">
    <div class="login-card">
        <h1>Connexion</h1>

        {% if error %}
            <div class="alert alert-danger">
                {{ error.messageKey|trans(error.messageData, 'security') }}
            </div>
        {% endif %}

        <form method="post" action="{{ path('app_login') }}">
            <div class="form-group">
                <label for="inputEmail">Email</label>
                <input type="email"
                       id="inputEmail"
                       name="email"
                       value="{{ last_username }}"
                       class="form-control"
                       autocomplete="email"
                       required
                       autofocus>
            </div>

            <div class="form-group">
                <label for="inputPassword">Mot de passe</label>
                <input type="password"
                       id="inputPassword"
                       name="password"
                       class="form-control"
                       autocomplete="current-password"
                       required>
            </div>

            <div class="form-check">
                <input type="checkbox"
                       id="rememberMe"
                       name="_remember_me"
                       class="form-check-input">
                <label for="rememberMe" class="form-check-label">
                    Se souvenir de moi
                </label>
            </div>

            <input type="hidden" name="_csrf_token"
                   value="{{ csrf_token('authenticate') }}">

            <button type="submit" class="btn btn-primary btn-block">
                Se connecter
            </button>
        </form>

        <div class="login-footer">
            <a href="{{ path('app_register') }}">Creer un compte</a>
        </div>
    </div>
</div>
{% endblock %}
\`\`\`

### Navigation avec authentification

\`\`\`twig
{# templates/base.html.twig - dans la navbar #}
<nav>
    <a href="{{ path('app_home') }}">Accueil</a>

    {% if app.user %}
        <span>Bonjour {{ app.user.fullName }}</span>

        {% if is_granted('ROLE_ADMIN') %}
            <a href="{{ path('admin_dashboard') }}">Administration</a>
        {% endif %}

        <a href="{{ path('app_profile') }}">Mon profil</a>
        <a href="{{ path('app_logout') }}">Deconnexion</a>
    {% else %}
        <a href="{{ path('app_login') }}">Connexion</a>
        <a href="{{ path('app_register') }}">Inscription</a>
    {% endif %}
</nav>
\`\`\`

La variable \`app.user\` est disponible dans tous les templates Twig et contient l'objet User connecte, ou \`null\` si personne n'est connecte.`
      },
      {
        title: 'Inscription et hashage des mots de passe',
        content: `Le processus d'inscription implique la creation d'un formulaire, le hashage securise du mot de passe, et la persistence de l'utilisateur en base de donnees.

### Le formulaire d'inscription

\`\`\`bash
php bin/console make:registration-form
\`\`\`

\`\`\`php
<?php

namespace App\\Form;

use App\\Entity\\User;
use Symfony\\Component\\Form\\AbstractType;
use Symfony\\Component\\Form\\Extension\\Core\\Type\\CheckboxType;
use Symfony\\Component\\Form\\Extension\\Core\\Type\\EmailType;
use Symfony\\Component\\Form\\Extension\\Core\\Type\\PasswordType;
use Symfony\\Component\\Form\\Extension\\Core\\Type\\RepeatedType;
use Symfony\\Component\\Form\\Extension\\Core\\Type\\TextType;
use Symfony\\Component\\Form\\FormBuilderInterface;
use Symfony\\Component\\OptionsResolver\\OptionsResolver;
use Symfony\\Component\\Validator\\Constraints as Assert;

class RegistrationFormType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder
            ->add('email', EmailType::class, [
                'label' => 'Adresse email',
                'attr' => ['autocomplete' => 'email'],
            ])
            ->add('firstName', TextType::class, [
                'label' => 'Prenom',
            ])
            ->add('lastName', TextType::class, [
                'label' => 'Nom',
            ])
            ->add('plainPassword', RepeatedType::class, [
                'type' => PasswordType::class,
                'mapped' => false,
                'first_options' => [
                    'label' => 'Mot de passe',
                    'attr' => ['autocomplete' => 'new-password'],
                ],
                'second_options' => [
                    'label' => 'Confirmer le mot de passe',
                    'attr' => ['autocomplete' => 'new-password'],
                ],
                'invalid_message' => 'Les mots de passe ne correspondent pas.',
                'constraints' => [
                    new Assert\\NotBlank(['message' => 'Le mot de passe est obligatoire.']),
                    new Assert\\Length([
                        'min' => 8,
                        'minMessage' => 'Le mot de passe doit faire au moins {{ limit }} caracteres.',
                        'max' => 4096,
                    ]),
                    new Assert\\PasswordStrength([
                        'minScore' => Assert\\PasswordStrength::STRENGTH_MEDIUM,
                        'message' => 'Le mot de passe est trop faible. Ajoutez des majuscules, chiffres et caracteres speciaux.',
                    ]),
                ],
            ])
            ->add('agreeTerms', CheckboxType::class, [
                'mapped' => false,
                'label' => 'J\\'accepte les conditions d\\'utilisation',
                'constraints' => [
                    new Assert\\IsTrue(['message' => 'Vous devez accepter les conditions d\\'utilisation.']),
                ],
            ])
        ;
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults([
            'data_class' => User::class,
        ]);
    }
}
\`\`\`

### Le controleur d'inscription

\`\`\`php
<?php

namespace App\\Controller;

use App\\Entity\\User;
use App\\Form\\RegistrationFormType;
use Doctrine\\ORM\\EntityManagerInterface;
use Symfony\\Bundle\\FrameworkBundle\\Controller\\AbstractController;
use Symfony\\Component\\HttpFoundation\\Request;
use Symfony\\Component\\HttpFoundation\\Response;
use Symfony\\Component\\PasswordHasher\\Hasher\\UserPasswordHasherInterface;
use Symfony\\Component\\Routing\\Attribute\\Route;
use Symfony\\Component\\Security\\Http\\Authentication\\UserAuthenticatorInterface;
use App\\Security\\LoginFormAuthenticator;

class RegistrationController extends AbstractController
{
    #[Route('/register', name: 'app_register')]
    public function register(
        Request $request,
        UserPasswordHasherInterface $passwordHasher,
        EntityManagerInterface $em,
        UserAuthenticatorInterface $userAuthenticator,
        LoginFormAuthenticator $authenticator,
    ): Response {
        if ($this->getUser()) {
            return $this->redirectToRoute('app_home');
        }

        $user = new User();
        $form = $this->createForm(RegistrationFormType::class, $user);
        $form->handleRequest($request);

        if ($form->isSubmitted() && $form->isValid()) {
            $hashedPassword = $passwordHasher->hashPassword(
                $user,
                $form->get('plainPassword')->getData()
            );
            $user->setPassword($hashedPassword);

            $em->persist($user);
            $em->flush();

            return $userAuthenticator->authenticateUser(
                $user,
                $authenticator,
                $request
            );
        }

        return $this->render('registration/register.html.twig', [
            'registrationForm' => $form,
        ]);
    }
}
\`\`\`

### Le hashage de mot de passe

Symfony utilise le composant PasswordHasher pour hasher les mots de passe de maniere securisee. L'algorithme \`auto\` choisit automatiquement le meilleur algorithme disponible :

\`\`\`php
use Symfony\\Component\\PasswordHasher\\Hasher\\UserPasswordHasherInterface;

class UserService
{
    public function __construct(
        private UserPasswordHasherInterface $passwordHasher
    ) {}

    public function changePassword(User $user, string $newPlainPassword): void
    {
        $hashedPassword = $this->passwordHasher->hashPassword($user, $newPlainPassword);
        $user->setPassword($hashedPassword);
    }

    public function verifyPassword(User $user, string $plainPassword): bool
    {
        return $this->passwordHasher->isPasswordValid($user, $plainPassword);
    }
}
\`\`\`

Le mot de passe en clair n'est JAMAIS stocke en base de donnees. Seul le hash est persiste. Symfony gere automatiquement la migration entre algorithmes (ex: bcrypt vers argon2) lors de la verification.`
      },
      {
        title: 'Voters et controle d\'acces avance',
        content: `Les Voters sont le mecanisme avance d'autorisation de Symfony. Ils permettent de definir des regles d'acces complexes basees sur la logique metier, au-dela des simples verifications de roles.

### Pourquoi les Voters ?

Les roles (\`ROLE_USER\`, \`ROLE_ADMIN\`) sont limites : ils ne permettent pas de repondre a des questions comme "l'utilisateur peut-il modifier CET article ?" (seul l'auteur devrait pouvoir). Les Voters comblent cette lacune.

### Creer un Voter

\`\`\`bash
php bin/console make:voter ArticleVoter
\`\`\`

\`\`\`php
<?php

namespace App\\Security\\Voter;

use App\\Entity\\Article;
use App\\Entity\\User;
use Symfony\\Component\\Security\\Core\\Authentication\\Token\\TokenInterface;
use Symfony\\Component\\Security\\Core\\Authorization\\Voter\\Voter;
use Symfony\\Bundle\\SecurityBundle\\Security;

class ArticleVoter extends Voter
{
    public const EDIT = 'ARTICLE_EDIT';
    public const DELETE = 'ARTICLE_DELETE';
    public const VIEW = 'ARTICLE_VIEW';

    public function __construct(
        private Security $security
    ) {}

    protected function supports(string $attribute, mixed $subject): bool
    {
        return in_array($attribute, [self::EDIT, self::DELETE, self::VIEW])
            && $subject instanceof Article;
    }

    protected function voteOnAttribute(string $attribute, mixed $subject, TokenInterface $token): bool
    {
        $user = $token->getUser();

        if ($this->security->isGranted('ROLE_ADMIN')) {
            return true;
        }

        /** @var Article $article */
        $article = $subject;

        return match ($attribute) {
            self::VIEW => $this->canView($article, $user),
            self::EDIT => $this->canEdit($article, $user),
            self::DELETE => $this->canDelete($article, $user),
            default => false,
        };
    }

    private function canView(Article $article, ?User $user): bool
    {
        if ($article->isPublished()) {
            return true;
        }

        return $user instanceof User && $article->getAuthor() === $user;
    }

    private function canEdit(Article $article, ?User $user): bool
    {
        if (!$user instanceof User) {
            return false;
        }

        return $article->getAuthor() === $user;
    }

    private function canDelete(Article $article, ?User $user): bool
    {
        if (!$user instanceof User) {
            return false;
        }

        return $article->getAuthor() === $user && !$article->isPublished();
    }
}
\`\`\`

### Utiliser les Voters dans les controleurs

\`\`\`php
use Symfony\\Component\\Security\\Http\\Attribute\\IsGranted;

class ArticleController extends AbstractController
{
    #[Route('/article/{id}/edit', name: 'article_edit')]
    #[IsGranted('ARTICLE_EDIT', subject: 'article')]
    public function edit(Article $article): Response
    {
        return $this->render('article/edit.html.twig', [
            'article' => $article,
        ]);
    }

    #[Route('/article/{id}/delete', name: 'article_delete', methods: ['POST'])]
    public function delete(Article $article, EntityManagerInterface $em): Response
    {
        $this->denyAccessUnlessGranted('ARTICLE_DELETE', $article,
            'Vous ne pouvez pas supprimer cet article.');

        $em->remove($article);
        $em->flush();

        $this->addFlash('success', 'Article supprime.');
        return $this->redirectToRoute('article_list');
    }
}
\`\`\`

### Utiliser les Voters dans Twig

\`\`\`twig
{% if is_granted('ARTICLE_EDIT', article) %}
    <a href="{{ path('article_edit', {id: article.id}) }}" class="btn">
        Modifier
    </a>
{% endif %}

{% if is_granted('ARTICLE_DELETE', article) %}
    <form method="post" action="{{ path('article_delete', {id: article.id}) }}">
        <input type="hidden" name="_token" value="{{ csrf_token('delete' ~ article.id) }}">
        <button type="submit" class="btn btn-danger">Supprimer</button>
    </form>
{% endif %}
\`\`\`

### Remember Me

Le "Remember Me" permet aux utilisateurs de rester connectes entre les sessions navigateur :

\`\`\`yaml
# config/packages/security.yaml
security:
    firewalls:
        main:
            remember_me:
                secret: '%kernel.secret%'
                lifetime: 2592000  # 30 jours
                path: /
                always_remember_me: false
\`\`\`

Le checkbox \`_remember_me\` dans le formulaire de login active cette fonctionnalite. Un cookie securise est stocke dans le navigateur pour re-authentifier l'utilisateur automatiquement.`
      }
    ]
  },
  {
    id: 236,
    slug: 'symfony-acces-roles',
    title: 'Controle des Acces et Roles',
    subtitle: 'Gerez les permissions avec les roles, la hierarchie, access_control et l\'attribut IsGranted.',
    icon: 'Shield',
    color: '#10b981',
    duration: '45 min',
    level: 'Avance',
    videoId: '-xDGPaxond8',
    sections: [
      {
        title: 'Systeme de roles dans Symfony',
        content: `Les roles sont le mecanisme de base pour gerer les permissions dans Symfony. Chaque utilisateur possede un ou plusieurs roles qui determinent ce qu'il peut faire dans l'application.

### Roles par defaut

Symfony attribue automatiquement le role \`ROLE_USER\` a tout utilisateur connecte. Vous pouvez definir des roles supplementaires selon vos besoins :

\`\`\`php
// src/Entity/User.php
class User implements UserInterface
{
    #[ORM\\Column(type: 'json')]
    private array $roles = [];

    public function getRoles(): array
    {
        $roles = $this->roles;
        $roles[] = 'ROLE_USER';
        return array_unique($roles);
    }

    public function setRoles(array $roles): static
    {
        $this->roles = $roles;
        return $this;
    }
}
\`\`\`

### Convention de nommage

Tous les roles doivent commencer par \`ROLE_\`. C'est une convention obligatoire dans Symfony :

\`\`\`php
// Roles courants
'ROLE_USER'          // Utilisateur standard
'ROLE_ADMIN'         // Administrateur
'ROLE_SUPER_ADMIN'   // Super administrateur
'ROLE_MODERATOR'     // Moderateur
'ROLE_EDITOR'        // Editeur de contenu
'ROLE_PREMIUM'       // Utilisateur premium
'ROLE_API'           // Acces API
\`\`\`

### Hierarchie des roles

La hierarchie permet de definir des relations d'heritage entre les roles. Un admin herite automatiquement de tous les droits d'un utilisateur standard :

\`\`\`yaml
# config/packages/security.yaml
security:
    role_hierarchy:
        ROLE_MODERATOR: ROLE_USER
        ROLE_EDITOR: ROLE_USER
        ROLE_ADMIN: [ROLE_MODERATOR, ROLE_EDITOR]
        ROLE_SUPER_ADMIN: [ROLE_ADMIN, ROLE_ALLOWED_TO_SWITCH]
\`\`\`

Avec cette hierarchie :
- Un \`ROLE_ADMIN\` a aussi les droits de \`ROLE_MODERATOR\`, \`ROLE_EDITOR\`, et \`ROLE_USER\`
- Un \`ROLE_SUPER_ADMIN\` a tous les droits, plus la capacite de se connecter en tant qu'un autre utilisateur (\`ROLE_ALLOWED_TO_SWITCH\`)

### Assigner des roles

\`\`\`php
class AdminController extends AbstractController
{
    #[Route('/admin/user/{id}/promote', name: 'admin_promote', methods: ['POST'])]
    public function promoteUser(User $user, EntityManagerInterface $em): Response
    {
        $roles = $user->getRoles();

        if (!in_array('ROLE_ADMIN', $roles)) {
            $roles[] = 'ROLE_ADMIN';
            $user->setRoles($roles);
            $em->flush();

            $this->addFlash('success', $user->getFullName() . ' est maintenant administrateur.');
        }

        return $this->redirectToRoute('admin_users');
    }

    #[Route('/admin/user/{id}/demote', name: 'admin_demote', methods: ['POST'])]
    public function demoteUser(User $user, EntityManagerInterface $em): Response
    {
        $roles = array_filter($user->getRoles(), fn($role) => $role !== 'ROLE_ADMIN');
        $user->setRoles(array_values($roles));
        $em->flush();

        $this->addFlash('success', 'Role administrateur retire.');
        return $this->redirectToRoute('admin_users');
    }
}
\`\`\`

### Verifier les roles dans le code

\`\`\`php
// Dans un controleur
if ($this->isGranted('ROLE_ADMIN')) {
    // L'utilisateur est admin
}

// Lever une 403 si pas le bon role
$this->denyAccessUnlessGranted('ROLE_ADMIN', null, 'Acces reserve aux administrateurs.');

// Dans un service (injecter Security)
use Symfony\\Bundle\\SecurityBundle\\Security;

class ReportService
{
    public function __construct(private Security $security) {}

    public function generateReport(): array
    {
        $data = ['basic_stats' => $this->getBasicStats()];

        if ($this->security->isGranted('ROLE_ADMIN')) {
            $data['detailed_stats'] = $this->getDetailedStats();
            $data['financial_data'] = $this->getFinancialData();
        }

        return $data;
    }
}
\`\`\``
      },
      {
        title: 'Access control et protection des routes',
        content: `L'access_control dans \`security.yaml\` permet de proteger des URL entieres par des patterns. C'est la premiere ligne de defense pour securiser votre application.

### Configuration access_control

\`\`\`yaml
# config/packages/security.yaml
security:
    access_control:
        # Routes publiques
        - { path: ^/login$, roles: PUBLIC_ACCESS }
        - { path: ^/register, roles: PUBLIC_ACCESS }
        - { path: ^/forgot-password, roles: PUBLIC_ACCESS }

        # API publique
        - { path: ^/api/public, roles: PUBLIC_ACCESS }

        # Zone API authentifiee
        - { path: ^/api, roles: ROLE_API }

        # Zone admin
        - { path: ^/admin, roles: ROLE_ADMIN }

        # Zone utilisateur connecte
        - { path: ^/profile, roles: ROLE_USER }
        - { path: ^/dashboard, roles: ROLE_USER }

        # Zone premium
        - { path: ^/premium, roles: ROLE_PREMIUM }

        # Restriction par methode HTTP
        - { path: ^/articles, roles: ROLE_USER, methods: [POST, PUT, DELETE] }
\`\`\`

### Ordre de priorite

L'access_control est evalue de haut en bas. La **premiere regle** qui correspond est appliquee. L'ordre est donc crucial :

\`\`\`yaml
# CORRECT : les regles specifiques avant les generales
access_control:
    - { path: ^/admin/login, roles: PUBLIC_ACCESS }
    - { path: ^/admin, roles: ROLE_ADMIN }

# INCORRECT : la regle generale bloque tout
access_control:
    - { path: ^/admin, roles: ROLE_ADMIN }       # Bloque aussi /admin/login !
    - { path: ^/admin/login, roles: PUBLIC_ACCESS } # Jamais atteint
\`\`\`

### Protection au niveau des controleurs avec IsGranted

L'attribut \`#[IsGranted]\` permet de proteger un controleur entier ou une methode specifique :

\`\`\`php
use Symfony\\Component\\Security\\Http\\Attribute\\IsGranted;

// Proteger tout le controleur
#[IsGranted('ROLE_ADMIN')]
#[Route('/admin')]
class AdminController extends AbstractController
{
    #[Route('/dashboard', name: 'admin_dashboard')]
    public function dashboard(): Response
    {
        return $this->render('admin/dashboard.html.twig');
    }

    // Surcharger pour une methode specifique
    #[Route('/danger-zone', name: 'admin_danger')]
    #[IsGranted('ROLE_SUPER_ADMIN')]
    public function dangerZone(): Response
    {
        return $this->render('admin/danger.html.twig');
    }
}

// Proteger une seule methode
class ArticleController extends AbstractController
{
    #[Route('/articles', name: 'article_list')]
    public function list(): Response
    {
        return $this->render('article/list.html.twig');
    }

    #[Route('/articles/new', name: 'article_new')]
    #[IsGranted('ROLE_EDITOR', message: 'Vous devez etre editeur pour creer un article.')]
    public function new(): Response
    {
        return $this->render('article/new.html.twig');
    }
}
\`\`\`

### Protection dans Twig

\`\`\`twig
{# Verifier un role #}
{% if is_granted('ROLE_ADMIN') %}
    <a href="{{ path('admin_dashboard') }}">Panneau d'administration</a>
{% endif %}

{# Verifier si l'utilisateur est connecte #}
{% if app.user %}
    <p>Connecte en tant que {{ app.user.email }}</p>
{% endif %}

{# Menu conditionnel selon les roles #}
<nav>
    <a href="{{ path('app_home') }}">Accueil</a>

    {% if is_granted('ROLE_USER') %}
        <a href="{{ path('app_dashboard') }}">Tableau de bord</a>
    {% endif %}

    {% if is_granted('ROLE_EDITOR') %}
        <a href="{{ path('article_new') }}">Nouvel article</a>
    {% endif %}

    {% if is_granted('ROLE_ADMIN') %}
        <a href="{{ path('admin_users') }}">Gestion utilisateurs</a>
    {% endif %}
</nav>
\`\`\``
      },
      {
        title: 'Impersonation et bonnes pratiques',
        content: `L'impersonation (switch user) permet a un administrateur de se connecter en tant qu'un autre utilisateur pour diagnostiquer des problemes ou tester l'experience utilisateur, sans connaitre son mot de passe.

### Activer le switch user

\`\`\`yaml
# config/packages/security.yaml
security:
    firewalls:
        main:
            switch_user: true

    role_hierarchy:
        ROLE_SUPER_ADMIN: [ROLE_ADMIN, ROLE_ALLOWED_TO_SWITCH]
\`\`\`

### Utiliser le switch user

Pour se connecter en tant qu'un autre utilisateur, ajoutez le parametre \`_switch_user\` a n'importe quelle URL :

\`\`\`
https://monsite.com/dashboard?_switch_user=john@example.com
\`\`\`

Pour revenir a votre compte original :

\`\`\`
https://monsite.com/dashboard?_switch_user=_exit
\`\`\`

### Interface d'impersonation

\`\`\`twig
{% if is_granted('IS_IMPERSONATOR') %}
    <div class="impersonation-banner">
        Vous etes connecte en tant que <strong>{{ app.user.email }}</strong>
        <a href="{{ path('app_home', {_switch_user: '_exit'}) }}">
            Revenir a mon compte
        </a>
    </div>
{% endif %}

{% if is_granted('ROLE_ALLOWED_TO_SWITCH') %}
    <a href="{{ path('app_home', {_switch_user: user.email}) }}" class="btn btn-sm btn-warning">
        Se connecter en tant que {{ user.fullName }}
    </a>
{% endif %}
\`\`\`

### Securiser les operations sensibles en mode impersonation

\`\`\`php
class UserController extends AbstractController
{
    #[Route('/profile/change-password', name: 'change_password')]
    public function changePassword(Security $security): Response
    {
        if ($security->isGranted('IS_IMPERSONATOR')) {
            throw $this->createAccessDeniedException(
                'Impossible de changer le mot de passe en mode impersonation.'
            );
        }

        // ...
    }
}
\`\`\`

### Bonnes pratiques de securite

1. **Principe du moindre privilege** : donnez a chaque utilisateur uniquement les roles dont il a besoin. Ne rendez pas tout le monde admin.

2. **Utiliser la hierarchie** : au lieu de verifier plusieurs roles, utilisez la hierarchie pour simplifier les verifications.

3. **Voters pour la logique metier** : utilisez les Voters pour les permissions complexes (l'utilisateur peut-il modifier CE contenu ?), pas les roles.

4. **Access control pour les zones** : utilisez \`access_control\` pour bloquer des zones entieres (\`/admin\`, \`/api\`), et \`IsGranted\` pour le controle fin.

5. **Logger les changements de roles** : tracez toutes les modifications de roles pour l'audit de securite.

\`\`\`php
class RoleService
{
    public function __construct(
        private EntityManagerInterface $em,
        private LoggerInterface $logger,
        private Security $security,
    ) {}

    public function grantRole(User $target, string $role): void
    {
        $admin = $this->security->getUser();

        $roles = $target->getRoles();
        $roles[] = $role;
        $target->setRoles(array_unique($roles));

        $this->em->flush();

        $this->logger->info('Role accorde', [
            'admin' => $admin->getUserIdentifier(),
            'target' => $target->getUserIdentifier(),
            'role' => $role,
            'timestamp' => (new \\DateTimeImmutable())->format('c'),
        ]);
    }
}
\`\`\``
      }
    ]
  },
  {
    id: 237,
    slug: 'symfony-services-emails',
    title: 'Services et Envoi d\'Emails',
    subtitle: 'Maitrisez le conteneur de services et le composant Mailer pour envoyer des emails avec Symfony.',
    icon: 'Mail',
    color: '#10b981',
    duration: '45 min',
    level: 'Expert',
    videoId: 'XY6ozpAs7dA',
    sections: [
      {
        title: 'Le conteneur de services et l\'injection de dependances',
        content: `Le conteneur de services est le coeur de Symfony. Il gere la creation et l'injection de tous les objets (services) de votre application. Grace a l'autowiring, Symfony detecte automatiquement les dependances et les injecte sans configuration manuelle.

### Qu'est-ce qu'un service ?

Un service est simplement un objet PHP qui remplit une fonction specifique : envoyer un email, generer un PDF, calculer un prix, appeler une API externe. Dans Symfony, toute classe PHP dans \`src/\` est automatiquement enregistree comme service.

\`\`\`yaml
# config/services.yaml
services:
    _defaults:
        autowire: true
        autoconfigure: true

    App\\:
        resource: '../src/'
        exclude:
            - '../src/DependencyInjection/'
            - '../src/Entity/'
            - '../src/Kernel.php'
\`\`\`

### Injection de dependances par le constructeur

\`\`\`php
<?php

namespace App\\Service;

use App\\Repository\\ProductRepository;
use Psr\\Log\\LoggerInterface;

class PriceCalculator
{
    public function __construct(
        private ProductRepository $productRepository,
        private LoggerInterface $logger,
        private float $taxRate = 0.20,
    ) {}

    public function calculateTotal(array $productIds): float
    {
        $total = 0;

        foreach ($productIds as $id) {
            $product = $this->productRepository->find($id);

            if (!$product) {
                $this->logger->warning("Produit #$id introuvable");
                continue;
            }

            $total += (float) $product->getPrice();
        }

        $totalWithTax = $total * (1 + $this->taxRate);

        $this->logger->info("Total calcule : $totalWithTax EUR TTC");

        return $totalWithTax;
    }
}
\`\`\`

\`\`\`php
// Utilisation dans un controleur
class CartController extends AbstractController
{
    #[Route('/cart/total', name: 'cart_total')]
    public function total(PriceCalculator $calculator): Response
    {
        $productIds = [1, 3, 7];
        $total = $calculator->calculateTotal($productIds);

        return $this->json(['total' => $total]);
    }
}
\`\`\`

### Parametres du conteneur

Les parametres permettent de configurer les services sans modifier le code :

\`\`\`yaml
# config/services.yaml
parameters:
    app.tax_rate: 0.20
    app.upload_dir: '%kernel.project_dir%/public/uploads'
    app.items_per_page: 20
    app.support_email: 'support@example.com'

services:
    App\\Service\\PriceCalculator:
        arguments:
            $taxRate: '%app.tax_rate%'
\`\`\`

### Interfaces et alias

Pour decoupler votre code, injectez des interfaces plutot que des implementations concretes :

\`\`\`php
namespace App\\Service;

interface PaymentGatewayInterface
{
    public function charge(float $amount, string $currency): bool;
    public function refund(string $transactionId): bool;
}

class StripePaymentGateway implements PaymentGatewayInterface
{
    public function __construct(private string $apiKey) {}

    public function charge(float $amount, string $currency): bool
    {
        // Logique Stripe...
        return true;
    }

    public function refund(string $transactionId): bool
    {
        // Logique Stripe...
        return true;
    }
}
\`\`\`

\`\`\`yaml
# config/services.yaml
services:
    App\\Service\\PaymentGatewayInterface:
        alias: App\\Service\\StripePaymentGateway
\`\`\`

\`\`\`php
// Le controleur injecte l'interface, pas l'implementation
class PaymentController extends AbstractController
{
    #[Route('/pay', name: 'payment')]
    public function pay(PaymentGatewayInterface $gateway): Response
    {
        $success = $gateway->charge(49.99, 'EUR');
        // ...
    }
}
\`\`\`

Cela permet de changer d'implementation (ex: passer de Stripe a PayPal) en modifiant uniquement la configuration, sans toucher au code des controleurs.`
      },
      {
        title: 'Creer des services personnalises',
        content: `Les services personnalises encapsulent la logique metier de votre application. Un bon service est une classe avec une responsabilite unique, facilement testable et reutilisable.

### Exemple : service de notification

\`\`\`php
<?php

namespace App\\Service;

use App\\Entity\\User;
use App\\Entity\\Order;
use Psr\\Log\\LoggerInterface;
use Symfony\\Component\\Mailer\\MailerInterface;
use Symfony\\Component\\Mime\\Email;
use Twig\\Environment;

class NotificationService
{
    public function __construct(
        private MailerInterface $mailer,
        private Environment $twig,
        private LoggerInterface $logger,
        private string $fromEmail,
        private string $appName,
    ) {}

    public function sendOrderConfirmation(Order $order): void
    {
        $user = $order->getUser();

        $html = $this->twig->render('emails/order_confirmation.html.twig', [
            'order' => $order,
            'user' => $user,
        ]);

        $email = (new Email())
            ->from($this->fromEmail)
            ->to($user->getEmail())
            ->subject("$this->appName - Confirmation de commande #" . $order->getId())
            ->html($html);

        try {
            $this->mailer->send($email);
            $this->logger->info("Email de confirmation envoye", [
                'order_id' => $order->getId(),
                'user_email' => $user->getEmail(),
            ]);
        } catch (\\Exception $e) {
            $this->logger->error("Echec envoi email : " . $e->getMessage(), [
                'order_id' => $order->getId(),
            ]);
            throw $e;
        }
    }

    public function sendWelcomeEmail(User $user): void
    {
        $html = $this->twig->render('emails/welcome.html.twig', [
            'user' => $user,
        ]);

        $email = (new Email())
            ->from($this->fromEmail)
            ->to($user->getEmail())
            ->subject("Bienvenue sur $this->appName !")
            ->html($html);

        $this->mailer->send($email);
    }
}
\`\`\`

\`\`\`yaml
# config/services.yaml
parameters:
    app.from_email: 'noreply@monsite.com'
    app.name: 'MonSite'

services:
    App\\Service\\NotificationService:
        arguments:
            $fromEmail: '%app.from_email%'
            $appName: '%app.name%'
\`\`\`

### Service avec l'attribut #[Autowire]

Symfony 7 permet d'injecter des parametres directement avec l'attribut \`#[Autowire]\`, sans configuration YAML :

\`\`\`php
use Symfony\\Component\\DependencyInjection\\Attribute\\Autowire;

class FileUploader
{
    public function __construct(
        #[Autowire('%kernel.project_dir%/public/uploads')]
        private string $uploadDir,

        #[Autowire('%env(AWS_S3_BUCKET)%')]
        private string $s3Bucket,

        private LoggerInterface $logger,
    ) {}

    public function upload(UploadedFile $file): string
    {
        $filename = uniqid() . '.' . $file->guessExtension();
        $file->move($this->uploadDir, $filename);

        $this->logger->info("Fichier uploade : $filename");

        return $filename;
    }
}
\`\`\`

### Service avec configuration depuis .env

\`\`\`php
<?php

namespace App\\Service;

use Symfony\\Contracts\\HttpClient\\HttpClientInterface;

class WeatherService
{
    public function __construct(
        private HttpClientInterface $httpClient,
        private string $apiKey,
        private string $apiUrl,
    ) {}

    public function getCurrentWeather(string $city): array
    {
        $response = $this->httpClient->request('GET', $this->apiUrl . '/current', [
            'query' => [
                'q' => $city,
                'key' => $this->apiKey,
                'lang' => 'fr',
            ],
        ]);

        return $response->toArray();
    }
}
\`\`\`

\`\`\`bash
# .env
WEATHER_API_KEY=votre_cle_api
WEATHER_API_URL=https://api.weatherapi.com/v1
\`\`\`

\`\`\`yaml
# config/services.yaml
services:
    App\\Service\\WeatherService:
        arguments:
            $apiKey: '%env(WEATHER_API_KEY)%'
            $apiUrl: '%env(WEATHER_API_URL)%'
\`\`\``
      },
      {
        title: 'Le composant Mailer',
        content: `Le composant Mailer de Symfony permet d'envoyer des emails via differents transports (SMTP, API, etc.) avec une API unifiee et des fonctionnalites avancees comme les templates, les pieces jointes et le rendu asynchrone.

### Configuration

\`\`\`bash
composer require mailer
\`\`\`

\`\`\`bash
# .env - Configuration du transport

# SMTP classique
MAILER_DSN=smtp://user:password@smtp.example.com:587

# Gmail
MAILER_DSN=gmail+smtp://user:password@default

# Mailgun API
MAILER_DSN=mailgun+api://KEY:DOMAIN@default

# Amazon SES
MAILER_DSN=ses+smtp://ACCESS_KEY:SECRET_KEY@default?region=eu-west-1

# En developpement : Mailtrap ou null transport
MAILER_DSN=smtp://user:password@sandbox.smtp.mailtrap.io:2525
# Ou ne pas envoyer du tout :
MAILER_DSN=null://null
\`\`\`

### Envoyer un email simple

\`\`\`php
use Symfony\\Component\\Mailer\\MailerInterface;
use Symfony\\Component\\Mime\\Email;
use Symfony\\Component\\Mime\\Address;

class ContactController extends AbstractController
{
    #[Route('/contact/send', name: 'contact_send', methods: ['POST'])]
    public function send(Request $request, MailerInterface $mailer): Response
    {
        $email = (new Email())
            ->from(new Address('noreply@monsite.com', 'MonSite'))
            ->to('contact@monsite.com')
            ->cc('manager@monsite.com')
            ->replyTo($request->request->get('email'))
            ->priority(Email::PRIORITY_HIGH)
            ->subject('Nouveau message de contact')
            ->text('Contenu en texte brut.')
            ->html('<h1>Nouveau message</h1><p>Contenu du message.</p>');

        $mailer->send($email);

        $this->addFlash('success', 'Message envoye !');
        return $this->redirectToRoute('contact');
    }
}
\`\`\`

### Emails avec templates Twig (TemplatedEmail)

\`\`\`php
use Symfony\\Bridge\\Twig\\Mime\\TemplatedEmail;

class OrderService
{
    public function __construct(
        private MailerInterface $mailer,
    ) {}

    public function sendInvoice(Order $order): void
    {
        $email = (new TemplatedEmail())
            ->from(new Address('facturation@monsite.com', 'MonSite'))
            ->to($order->getUser()->getEmail())
            ->subject('Facture #' . $order->getInvoiceNumber())
            ->htmlTemplate('emails/invoice.html.twig')
            ->context([
                'order' => $order,
                'user' => $order->getUser(),
                'invoiceDate' => new \\DateTimeImmutable(),
            ]);

        $this->mailer->send($email);
    }
}
\`\`\`

\`\`\`twig
{# templates/emails/invoice.html.twig #}
{% extends 'emails/base.html.twig' %}

{% block title %}Facture #{{ order.invoiceNumber }}{% endblock %}

{% block content %}
    <h1 style="color: #333;">Facture #{{ order.invoiceNumber }}</h1>

    <p>Bonjour {{ user.firstName }},</p>
    <p>Merci pour votre commande du {{ invoiceDate|date('d/m/Y') }}.</p>

    <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
        <thead>
            <tr style="background: #f5f5f5;">
                <th style="padding: 10px; text-align: left;">Produit</th>
                <th style="padding: 10px; text-align: right;">Prix</th>
            </tr>
        </thead>
        <tbody>
            {% for item in order.items %}
                <tr>
                    <td style="padding: 10px; border-bottom: 1px solid #eee;">
                        {{ item.product.name }} x{{ item.quantity }}
                    </td>
                    <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">
                        {{ (item.price * item.quantity)|number_format(2, ',', ' ') }} EUR
                    </td>
                </tr>
            {% endfor %}
        </tbody>
        <tfoot>
            <tr>
                <td style="padding: 10px; font-weight: bold;">Total TTC</td>
                <td style="padding: 10px; font-weight: bold; text-align: right;">
                    {{ order.total|number_format(2, ',', ' ') }} EUR
                </td>
            </tr>
        </tfoot>
    </table>

    <p>Cordialement,<br>L'equipe MonSite</p>
{% endblock %}
\`\`\`

### Pieces jointes

\`\`\`php
$email = (new Email())
    ->from('noreply@monsite.com')
    ->to('client@example.com')
    ->subject('Votre facture')
    ->html('<p>Veuillez trouver votre facture ci-jointe.</p>')

    // Fichier depuis le systeme de fichiers
    ->attachFromPath('/chemin/vers/facture.pdf', 'Facture-2026.pdf', 'application/pdf')

    // Fichier genere en memoire
    ->attach($pdfContent, 'rapport.pdf', 'application/pdf');
\`\`\``
      },
      {
        title: 'Emails asynchrones et evenements',
        content: `En production, l'envoi d'emails peut etre lent (1-5 secondes par email). Symfony propose l'envoi asynchrone via Messenger pour ne pas bloquer la reponse HTTP.

### Configurer l'envoi asynchrone

\`\`\`bash
composer require messenger
\`\`\`

\`\`\`yaml
# config/packages/messenger.yaml
framework:
    messenger:
        transports:
            async:
                dsn: '%env(MESSENGER_TRANSPORT_DSN)%'
                retry_strategy:
                    max_retries: 3
                    delay: 1000
                    multiplier: 2

        routing:
            'Symfony\\Component\\Mailer\\Messenger\\SendEmailMessage': async
\`\`\`

\`\`\`bash
# .env
MESSENGER_TRANSPORT_DSN=doctrine://default
\`\`\`

Avec cette configuration, l'appel a \`$mailer->send($email)\` ne bloque plus. L'email est mis en file d'attente et envoye par un worker en arriere-plan.

### Lancer le worker Messenger

\`\`\`bash
# Lancer le worker
php bin/console messenger:consume async

# En production avec supervisor
php bin/console messenger:consume async --time-limit=3600 --memory-limit=128M
\`\`\`

\`\`\`ini
# /etc/supervisor/conf.d/messenger-worker.conf
[program:messenger-worker]
command=php /var/www/monsite/bin/console messenger:consume async --time-limit=3600 --memory-limit=128M
user=www-data
numprocs=2
autostart=true
autorestart=true
process_name=%(program_name)s_%(process_num)02d
\`\`\`

### Intercepter les emails en developpement

En developpement, vous ne voulez pas envoyer de vrais emails. Symfony intercepte automatiquement les emails et les affiche dans le Profiler :

\`\`\`yaml
# config/packages/dev/mailer.yaml
framework:
    mailer:
        envelope:
            recipients: ['dev@monsite.com']
\`\`\`

### Evenements du Mailer

Symfony dispatche des evenements que vous pouvez ecouter pour personnaliser le comportement :

\`\`\`php
<?php

namespace App\\EventSubscriber;

use Symfony\\Component\\EventDispatcher\\EventSubscriberInterface;
use Symfony\\Component\\Mailer\\Event\\MessageEvent;
use Symfony\\Component\\Mime\\Email;
use Psr\\Log\\LoggerInterface;

class MailerSubscriber implements EventSubscriberInterface
{
    public function __construct(
        private LoggerInterface $logger,
        private string $environment,
    ) {}

    public static function getSubscribedEvents(): array
    {
        return [
            MessageEvent::class => 'onMessage',
        ];
    }

    public function onMessage(MessageEvent $event): void
    {
        $message = $event->getMessage();

        if (!$message instanceof Email) {
            return;
        }

        // Ajouter un header personnalise
        $message->getHeaders()->addTextHeader('X-App-Environment', $this->environment);

        // Logger tous les emails envoyes
        $to = array_map(fn($addr) => $addr->getAddress(), $message->getTo());
        $this->logger->info('Email envoye', [
            'to' => implode(', ', $to),
            'subject' => $message->getSubject(),
        ]);

        // En dev, ajouter un prefixe au sujet
        if ($this->environment === 'dev') {
            $message->subject('[DEV] ' . $message->getSubject());
        }
    }
}
\`\`\`

### Bonnes pratiques pour les emails

1. **Toujours envoyer de maniere asynchrone** en production pour ne pas ralentir les reponses HTTP.
2. **Utiliser des templates Twig** pour les emails HTML. Les styles doivent etre inline (attribut \`style\` sur chaque element) car les clients email ne supportent pas les CSS externes.
3. **Toujours fournir une version texte** en plus du HTML, pour les clients email qui ne supportent pas le HTML.
4. **Configurer SPF, DKIM et DMARC** sur votre domaine pour eviter le spam.
5. **Tester avec Mailtrap** en developpement pour eviter d'envoyer des emails reels.`
      }
    ]
  },
]
