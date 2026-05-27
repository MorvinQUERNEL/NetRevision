import type { Chapter } from '../chapters'

export const chapters: Chapter[] = [
  {
    id: 238,
    slug: 'git-github',
    title: 'Git et GitHub',
    subtitle: 'Maitrisez le versionning de code avec Git et la collaboration sur GitHub.',
    icon: 'GitBranch',
    color: '#ef4444',
    duration: '60 min',
    level: 'Debutant',
    videoId: 'ZJAlPv5_QtM',
    sections: [
      {
        title: 'Introduction a Git',
        content: `Git est un systeme de controle de version distribue cree par Linus Torvalds en 2005 (le createur de Linux). Il permet de suivre l'historique de toutes les modifications apportees a un projet, de travailler a plusieurs sur le meme code, et de revenir a n'importe quelle version anterieure.

### Pourquoi utiliser Git ?

Sans Git, le developpement collaboratif ressemble a ceci : copier des fichiers, les renommer en "v1", "v2", "v2-final", "v2-final-vraiment-final"... Git resout ce probleme en tracant chaque modification avec precision.

Les avantages de Git :

- **Historique complet** : chaque modification est enregistree avec son auteur, sa date et son message descriptif
- **Travail collaboratif** : plusieurs developpeurs peuvent travailler simultanement sur le meme projet
- **Branches** : experimenter sans risquer de casser le code principal
- **Distribue** : chaque developpeur possede une copie complete du depot, pas besoin de connexion permanente
- **Securite** : chaque commit est identifie par un hash SHA-1 unique

### Installation

\`\`\`bash
# Linux (Debian/Ubuntu)
sudo apt install git

# macOS
brew install git

# Verifier l'installation
git --version
# git version 2.43.0
\`\`\`

### Configuration initiale

\`\`\`bash
# Identite (obligatoire avant le premier commit)
git config --global user.name "Morvin Quernel"
git config --global user.email "morvin@quernel-intelligence.com"

# Editeur par defaut
git config --global core.editor "code --wait"  # VS Code

# Branche par defaut
git config --global init.defaultBranch main

# Couleurs dans le terminal
git config --global color.ui auto

# Verifier la configuration
git config --list
\`\`\`

### Creer un depot Git

\`\`\`bash
# Initialiser un nouveau depot
mkdir mon-projet
cd mon-projet
git init
# Cree un dossier .git/ qui contient tout l'historique

# Ou cloner un depot existant
git clone https://github.com/user/repo.git
git clone git@github.com:user/repo.git  # Via SSH (recommande)
\`\`\`

### Le workflow de base

Git fonctionne avec trois zones :

1. **Working Directory** (repertoire de travail) : vos fichiers sur le disque
2. **Staging Area** (zone de preparation) : les modifications selectionnees pour le prochain commit
3. **Repository** (depot) : l'historique des commits

\`\`\`bash
# Voir l'etat des fichiers
git status

# Ajouter un fichier a la staging area
git add index.html
git add src/          # Ajouter tout un dossier
git add .             # Ajouter tous les fichiers modifies

# Creer un commit
git commit -m "feat: creation de la page d'accueil"

# Voir l'historique
git log
git log --oneline     # Version compacte
git log --graph       # Avec graphe des branches
\`\`\``
      },
      {
        title: 'Commits et historique',
        content: `Un commit est un instantane de votre projet a un moment donne. Chaque commit est identifie par un hash SHA-1 unique et contient les modifications apportees, l'auteur, la date et un message descriptif.

### Bien ecrire ses messages de commit

Un bon message de commit est essentiel pour comprendre l'historique du projet. La convention la plus repandue est le Conventional Commits :

\`\`\`bash
# Structure : type(scope): description
git commit -m "feat: ajout du formulaire de contact"
git commit -m "fix: correction du bug de connexion"
git commit -m "docs: mise a jour du README"
git commit -m "style: reformatage du CSS"
git commit -m "refactor: extraction du service de paiement"
git commit -m "test: ajout des tests unitaires pour UserService"
git commit -m "chore: mise a jour des dependances"
\`\`\`

Types courants :
- **feat** : nouvelle fonctionnalite
- **fix** : correction de bug
- **docs** : documentation
- **style** : formatage (pas de changement de logique)
- **refactor** : refactoring de code
- **test** : ajout ou correction de tests
- **chore** : taches de maintenance

### Gerer les modifications

\`\`\`bash
# Voir les modifications non commitees
git diff                    # Modifications dans le working directory
git diff --staged           # Modifications dans la staging area
git diff HEAD               # Toutes les modifications

# Voir les modifications d'un fichier specifique
git diff src/App.js

# Annuler les modifications d'un fichier (avant staging)
git checkout -- src/App.js
# En Symfony 7+ :
git restore src/App.js

# Retirer un fichier de la staging area
git reset HEAD src/App.js
# Ou :
git restore --staged src/App.js

# Modifier le dernier commit (message ou contenu)
git add fichier-oublie.js
git commit --amend -m "feat: ajout du formulaire de contact (avec validation)"
\`\`\`

### Naviguer dans l'historique

\`\`\`bash
# Voir l'historique detaille
git log

# Historique compact sur une ligne
git log --oneline

# Historique avec graphe des branches
git log --oneline --graph --all

# Historique d'un fichier specifique
git log -- src/Controller/ProductController.php

# Voir le contenu d'un commit
git show abc1234

# Voir qui a modifie chaque ligne d'un fichier
git blame src/Entity/User.php

# Chercher un mot dans l'historique
git log --grep="formulaire"

# Voir les modifications entre deux commits
git diff abc1234..def5678
\`\`\`

### Annuler des commits

\`\`\`bash
# Annuler le dernier commit (garder les modifications)
git reset --soft HEAD~1

# Annuler le dernier commit (supprimer les modifications de la staging area)
git reset --mixed HEAD~1

# Annuler le dernier commit (supprimer toutes les modifications) - DANGER
git reset --hard HEAD~1

# Creer un nouveau commit qui annule un commit precedent (plus sur)
git revert abc1234
# Cree un commit inverse sans modifier l'historique
\`\`\`

### Le fichier .gitignore

Le \`.gitignore\` indique a Git quels fichiers ne doivent PAS etre suivis :

\`\`\`bash
# .gitignore pour un projet Symfony
/vendor/
/var/
/public/bundles/
/.env.local
/.env.local.php
/.env.*.local

# IDE
/.idea/
/.vscode/
*.swp

# OS
.DS_Store
Thumbs.db

# Dependances front
/node_modules/
/public/build/

# Logs
*.log

# Fichiers sensibles
*.pem
*.key
credentials.json
\`\`\``
      },
      {
        title: 'Branches et fusion',
        content: `Les branches sont la fonctionnalite la plus puissante de Git. Elles permettent de travailler sur plusieurs fonctionnalites en parallele sans affecter la branche principale.

### Creer et naviguer entre les branches

\`\`\`bash
# Voir les branches existantes
git branch              # Branches locales
git branch -r           # Branches distantes
git branch -a           # Toutes les branches

# Creer une nouvelle branche
git branch feature/contact-form

# Basculer sur une branche
git checkout feature/contact-form
# Ou (Git 2.23+) :
git switch feature/contact-form

# Creer et basculer en une seule commande
git checkout -b feature/contact-form
# Ou :
git switch -c feature/contact-form

# Renommer une branche
git branch -m ancien-nom nouveau-nom

# Supprimer une branche (apres fusion)
git branch -d feature/contact-form

# Forcer la suppression (non fusionnee)
git branch -D feature/contact-form
\`\`\`

### Strategie de branches (Git Flow simplifie)

\`\`\`
main (production)
  |
  |--- develop (integration)
  |      |
  |      |--- feature/contact-form
  |      |--- feature/user-profile
  |      |--- feature/payment
  |      |
  |      |--- hotfix/critical-bug
  |
\`\`\`

- **main** : code en production, toujours stable
- **develop** : branche d'integration, recoit les features terminees
- **feature/*** : branches de fonctionnalites, creees depuis develop
- **hotfix/*** : corrections urgentes, creees depuis main

### Fusionner des branches (merge)

\`\`\`bash
# Fusionner feature/contact-form dans develop
git checkout develop
git merge feature/contact-form

# Si pas de conflit : Fast-forward ou merge commit automatique
# Si conflit : Git marque les fichiers et attend votre resolution
\`\`\`

### Resoudre les conflits

Quand deux branches modifient la meme ligne, Git signale un conflit :

\`\`\`bash
# Git indique les fichiers en conflit
git status
# modified: src/Controller/HomeController.php (both modified)
\`\`\`

Le fichier en conflit contient des marqueurs :

\`\`\`php
<<<<<<< HEAD
    // Votre code (branche actuelle)
    return $this->render('home/index.html.twig');
=======
    // Code de l'autre branche
    return $this->render('home/dashboard.html.twig');
>>>>>>> feature/contact-form
\`\`\`

Pour resoudre :

1. Editez le fichier pour garder le code souhaite (supprimez les marqueurs)
2. Ajoutez le fichier resolu : \`git add src/Controller/HomeController.php\`
3. Finalisez le merge : \`git commit\`

### Rebase (alternative au merge)

Le rebase replaye vos commits sur la pointe d'une autre branche, creant un historique lineaire :

\`\`\`bash
# Sur votre feature branch
git checkout feature/contact-form
git rebase develop

# Resultat : vos commits sont replaces apres les derniers commits de develop
# Historique lineaire et propre
\`\`\`

Regle d'or : ne jamais rebase une branche partagee avec d'autres developpeurs.`
      },
      {
        title: 'GitHub et collaboration',
        content: `GitHub est la plateforme de collaboration basee sur Git la plus populaire au monde. Elle ajoute des fonctionnalites essentielles : Pull Requests, Issues, Actions CI/CD, et Pages.

### Connexion a GitHub (SSH)

\`\`\`bash
# Generer une cle SSH
ssh-keygen -t ed25519 -C "morvin@quernel-intelligence.com"

# Copier la cle publique
cat ~/.ssh/id_ed25519.pub
# Coller dans GitHub > Settings > SSH and GPG keys > New SSH key

# Tester la connexion
ssh -T git@github.com
# Hi MorvinQUERNEL! You've successfully authenticated.
\`\`\`

### Travailler avec les remotes

\`\`\`bash
# Voir les depots distants
git remote -v

# Ajouter un remote
git remote add origin git@github.com:MorvinQUERNEL/mon-projet.git

# Pousser ses commits
git push origin main
git push -u origin main  # -u : definir le remote par defaut

# Recuperer les modifications distantes
git fetch origin          # Telecharger sans fusionner
git pull origin main      # Telecharger et fusionner

# Pousser une nouvelle branche
git push -u origin feature/contact-form
\`\`\`

### Pull Requests (PR)

Une Pull Request est une demande de fusion de votre branche dans la branche principale. C'est le mecanisme central de collaboration sur GitHub :

1. Creez une branche et commitez vos modifications
2. Poussez la branche sur GitHub
3. Ouvrez une Pull Request sur GitHub
4. L'equipe revoit le code (code review)
5. Apres validation, la branche est fusionnee

\`\`\`bash
# Workflow complet
git switch -c feature/user-profile
# ... faire des modifications ...
git add .
git commit -m "feat: ajout de la page profil utilisateur"
git push -u origin feature/user-profile

# Creer la PR avec le CLI GitHub
gh pr create --title "Ajout page profil" --body "Cette PR ajoute la page de profil utilisateur avec edition des informations personnelles."
\`\`\`

### Issues et Projects

Les Issues servent a tracker les bugs, fonctionnalites et taches :

\`\`\`bash
# Creer une issue avec le CLI GitHub
gh issue create --title "Bug: formulaire de contact ne fonctionne pas" --body "Le formulaire retourne une erreur 500 apres soumission."

# Lister les issues
gh issue list

# Fermer une issue via un commit
git commit -m "fix: correction du formulaire de contact

Closes #42"
\`\`\`

Le mot-cle \`Closes #42\` dans le message de commit ferme automatiquement l'issue #42 quand le commit est fusionne dans main.

### GitHub Actions (CI/CD)

Les GitHub Actions permettent d'automatiser les tests, le build et le deploiement :

\`\`\`yaml
# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  tests:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Setup PHP
        uses: shivammathur/setup-php@v2
        with:
          php-version: '8.3'
          extensions: pdo_mysql, intl

      - name: Install dependencies
        run: composer install --no-progress

      - name: Run tests
        run: php bin/phpunit

      - name: Run linter
        run: vendor/bin/php-cs-fixer fix --dry-run --diff
\`\`\`

Ce workflow s'execute automatiquement a chaque push et chaque PR. Il installe PHP, les dependances, execute les tests et verifie le formatage du code.`
      }
    ]
  },
  {
    id: 239,
    slug: 'introduction-docker',
    title: 'Introduction a Docker',
    subtitle: 'Comprenez les conteneurs, images et volumes pour deployer vos applications de maniere reproductible.',
    icon: 'Container',
    color: '#ef4444',
    duration: '60 min',
    level: 'Intermediaire',
    videoId: 'caXHwYC3tq8',
    sections: [
      {
        title: 'Conteneurs vs machines virtuelles',
        content: `Docker est une plateforme de conteneurisation qui permet de packager une application avec toutes ses dependances dans un conteneur leger et portable. Contrairement aux machines virtuelles, les conteneurs partagent le noyau du systeme hote, ce qui les rend beaucoup plus legers et rapides.

### Comparaison VM vs Conteneur

| Critere | Machine Virtuelle | Conteneur Docker |
|---------|-------------------|-----------------|
| Taille | Plusieurs Go | Quelques Mo |
| Demarrage | Minutes | Secondes |
| Isolation | Complete (OS entier) | Processus isole |
| Performance | Overhead important | Quasi-native |
| Portabilite | Dependante de l'hyperviseur | Fonctionne partout |

### Pourquoi Docker pour le developpement web ?

1. **"Ca marche sur ma machine"** : Docker garantit que l'environnement est identique partout (dev, staging, production)
2. **Pas d'installation complexe** : plus besoin d'installer PHP, MySQL, Redis, etc. sur votre machine
3. **Multi-projets** : chaque projet peut avoir sa propre version de PHP, sa propre base de donnees
4. **Onboarding rapide** : un nouveau developpeur demarre en 5 minutes avec \`docker compose up\`

### Installation de Docker

\`\`\`bash
# Linux (Ubuntu/Debian)
sudo apt update
sudo apt install docker.io docker-compose-v2
sudo usermod -aG docker $USER
# Se deconnecter/reconnecter pour appliquer le groupe

# Verifier l'installation
docker --version
docker compose version

# Tester avec Hello World
docker run hello-world
\`\`\`

### Concepts fondamentaux

- **Image** : un template en lecture seule contenant l'OS, les dependances et le code. C'est la "recette" du conteneur.
- **Conteneur** : une instance en cours d'execution d'une image. C'est le "gateau" fabrique a partir de la recette.
- **Dockerfile** : le fichier qui decrit comment construire une image.
- **Registry** : un depot d'images (Docker Hub, GitHub Container Registry).

\`\`\`bash
# Telecharger une image depuis Docker Hub
docker pull php:8.3-fpm

# Lister les images locales
docker images

# Lancer un conteneur
docker run -d --name mon-php php:8.3-fpm
# -d : detached (en arriere-plan)
# --name : nom du conteneur

# Lister les conteneurs en cours
docker ps

# Lister tous les conteneurs (y compris arretes)
docker ps -a

# Arreter un conteneur
docker stop mon-php

# Supprimer un conteneur
docker rm mon-php

# Supprimer une image
docker rmi php:8.3-fpm
\`\`\``
      },
      {
        title: 'Le Dockerfile',
        content: `Le Dockerfile est le fichier qui decrit etape par etape comment construire une image Docker. Chaque instruction cree une couche (layer) dans l'image.

### Structure d'un Dockerfile

\`\`\`dockerfile
# Image de base
FROM php:8.3-apache

# Metadonnees
LABEL maintainer="morvin@quernel-intelligence.com"
LABEL description="Application Symfony 7"

# Variables d'environnement
ENV APP_ENV=prod
ENV COMPOSER_ALLOW_SUPERUSER=1

# Installer les extensions PHP necessaires
RUN apt-get update && apt-get install -y \\
    git \\
    unzip \\
    libicu-dev \\
    libzip-dev \\
    libpng-dev \\
    && docker-php-ext-install \\
    pdo_mysql \\
    intl \\
    zip \\
    gd \\
    opcache \\
    && apt-get clean \\
    && rm -rf /var/lib/apt/lists/*

# Installer Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# Configurer Apache
RUN a2enmod rewrite
COPY docker/apache.conf /etc/apache2/sites-available/000-default.conf

# Definir le repertoire de travail
WORKDIR /var/www/html

# Copier les fichiers de dependances d'abord (pour le cache des layers)
COPY composer.json composer.lock ./
RUN composer install --no-dev --no-scripts --optimize-autoloader

# Copier le reste du code
COPY . .

# Finaliser l'installation
RUN composer run-script post-install-cmd
RUN php bin/console cache:clear --env=prod
RUN chown -R www-data:www-data var/

# Exposer le port
EXPOSE 80

# Commande de demarrage
CMD ["apache2-foreground"]
\`\`\`

### Instructions Dockerfile detaillees

| Instruction | Role |
|-------------|------|
| \`FROM\` | Image de base (obligatoire, premiere instruction) |
| \`RUN\` | Executer une commande pendant le build |
| \`COPY\` | Copier des fichiers depuis le host vers l'image |
| \`ADD\` | Comme COPY, mais supporte les URLs et archives tar |
| \`WORKDIR\` | Definir le repertoire de travail |
| \`ENV\` | Definir une variable d'environnement |
| \`EXPOSE\` | Documenter le port expose (informatif) |
| \`CMD\` | Commande par defaut au demarrage du conteneur |
| \`ENTRYPOINT\` | Point d'entree du conteneur (non surchargeable) |
| \`ARG\` | Variable de build (disponible uniquement pendant le build) |
| \`VOLUME\` | Declarer un point de montage |

### Optimiser le Dockerfile

L'ordre des instructions est crucial pour le cache des layers. Les fichiers qui changent rarement doivent etre copies en premier :

\`\`\`dockerfile
# BON : les dependances changent rarement
COPY composer.json composer.lock ./
RUN composer install --no-dev

# PUIS le code source qui change souvent
COPY . .

# MAUVAIS : tout est copie d'un coup, le cache est invalide a chaque changement
COPY . .
RUN composer install --no-dev
\`\`\`

### Construire et lancer

\`\`\`bash
# Construire l'image
docker build -t mon-app:1.0 .

# Construire sans cache (utile en cas de probleme)
docker build --no-cache -t mon-app:1.0 .

# Lancer le conteneur
docker run -d -p 8080:80 --name mon-app mon-app:1.0
# -p 8080:80 : mapper le port 8080 du host vers le port 80 du conteneur

# Ouvrir http://localhost:8080 dans le navigateur
\`\`\`

### Le fichier .dockerignore

Comme \`.gitignore\`, il exclut des fichiers de la copie dans l'image :

\`\`\`
.git
.env.local
node_modules
var/cache
var/log
vendor
docker-compose*.yml
Dockerfile
.idea
.vscode
tests
\`\`\``
      },
      {
        title: 'Volumes et persistance des donnees',
        content: `Par defaut, les donnees dans un conteneur sont ephemeres : quand le conteneur est supprime, les donnees disparaissent. Les volumes permettent de persister les donnees et de les partager entre conteneurs.

### Types de stockage Docker

\`\`\`bash
# 1. Volumes Docker (recommande pour la production)
docker volume create mysql-data
docker run -d -v mysql-data:/var/lib/mysql mysql:8.0
# Les donnees sont gerees par Docker dans /var/lib/docker/volumes/

# 2. Bind mounts (recommande pour le developpement)
docker run -d -v /chemin/local:/chemin/conteneur mon-app
# Monte un dossier du host directement dans le conteneur
# Les modifications sont visibles des deux cotes en temps reel

# 3. tmpfs mounts (donnees temporaires en memoire)
docker run -d --tmpfs /tmp mon-app
\`\`\`

### Volumes en pratique

\`\`\`bash
# Creer un volume
docker volume create postgres-data

# Lister les volumes
docker volume ls

# Inspecter un volume
docker volume inspect postgres-data

# Supprimer un volume
docker volume rm postgres-data

# Supprimer tous les volumes non utilises
docker volume prune
\`\`\`

### Exemple : base de donnees MySQL persistante

\`\`\`bash
docker run -d \\
    --name mysql-dev \\
    -e MYSQL_ROOT_PASSWORD=root_password \\
    -e MYSQL_DATABASE=myapp \\
    -e MYSQL_USER=app_user \\
    -e MYSQL_PASSWORD=app_password \\
    -p 3306:3306 \\
    -v mysql-data:/var/lib/mysql \\
    mysql:8.0
\`\`\`

Meme si le conteneur est supprime et recree, les donnees sont conservees dans le volume \`mysql-data\`.

### Bind mounts pour le developpement

En developpement, les bind mounts permettent de modifier le code sur votre machine et de voir les changements en temps reel dans le conteneur :

\`\`\`bash
docker run -d \\
    --name symfony-dev \\
    -p 8080:80 \\
    -v $(pwd):/var/www/html \\
    -v /var/www/html/vendor \\
    php:8.3-apache
\`\`\`

La deuxieme ligne \`-v /var/www/html/vendor\` cree un volume anonyme pour le dossier vendor, evitant de synchroniser les dependances PHP entre le host et le conteneur (ce qui serait lent sur macOS).

### Ports et reseaux

\`\`\`bash
# Mapper un port
docker run -p 8080:80 mon-app
# host:conteneur => localhost:8080 pointe vers le port 80 du conteneur

# Mapper plusieurs ports
docker run -p 8080:80 -p 443:443 mon-app

# Port aleatoire
docker run -P mon-app  # Docker choisit un port libre

# Lister les ports exposes
docker port mon-app

# Executer une commande dans un conteneur en cours
docker exec -it mysql-dev mysql -u root -p

# Voir les logs d'un conteneur
docker logs mon-app
docker logs -f mon-app  # Suivre en temps reel

# Copier un fichier depuis/vers un conteneur
docker cp mon-app:/var/log/apache2/error.log ./error.log
docker cp ./config.yml mon-app:/etc/app/config.yml
\`\`\``
      },
      {
        title: 'Images Docker pour PHP et Symfony',
        content: `Docker Hub propose des images officielles pour PHP avec differentes variantes adaptees a chaque usage. Comprendre ces variantes est essentiel pour choisir la bonne base.

### Variantes d'images PHP

\`\`\`bash
# CLI (pour les scripts et commandes)
FROM php:8.3-cli

# Apache integre (simple, tout-en-un)
FROM php:8.3-apache

# FPM (pour Nginx ou autre reverse proxy)
FROM php:8.3-fpm

# Alpine (image ultra-legere, ~50Mo vs ~400Mo)
FROM php:8.3-fpm-alpine
\`\`\`

### Dockerfile optimise pour Symfony

\`\`\`dockerfile
# Stage 1 : Builder (installation des dependances)
FROM composer:2 AS builder

WORKDIR /app
COPY composer.json composer.lock ./
RUN composer install --no-dev --no-scripts --prefer-dist --optimize-autoloader

COPY . .
RUN composer dump-autoload --optimize

# Stage 2 : Image finale
FROM php:8.3-fpm-alpine

# Extensions PHP pour Symfony
RUN apk add --no-cache \\
    icu-dev \\
    libzip-dev \\
    && docker-php-ext-install \\
    pdo_mysql \\
    intl \\
    zip \\
    opcache

# Configuration PHP pour la production
COPY docker/php.ini /usr/local/etc/php/conf.d/app.ini

# Copier le code depuis le builder
WORKDIR /var/www/html
COPY --from=builder /app .

# Permissions
RUN chown -R www-data:www-data var/

# Healthcheck
HEALTHCHECK --interval=30s --timeout=3s \\
    CMD php-fpm-healthcheck || exit 1

EXPOSE 9000
CMD ["php-fpm"]
\`\`\`

### Configuration PHP optimisee

\`\`\`ini
; docker/php.ini
[PHP]
; Production settings
display_errors = Off
display_startup_errors = Off
error_reporting = E_ALL & ~E_DEPRECATED & ~E_STRICT
log_errors = On

; Performance
memory_limit = 256M
max_execution_time = 30
upload_max_filesize = 10M
post_max_size = 12M

; OPcache (crucial en production)
opcache.enable = 1
opcache.memory_consumption = 256
opcache.max_accelerated_files = 20000
opcache.validate_timestamps = 0
opcache.preload = /var/www/html/config/preload.php
opcache.preload_user = www-data

; Realpath cache
realpath_cache_size = 4096K
realpath_cache_ttl = 600

; Sessions
session.save_handler = redis
session.save_path = "tcp://redis:6379"
\`\`\`

### Multi-stage builds

Les multi-stage builds permettent de creer des images finales plus legeres en separant le build de l'execution :

\`\`\`dockerfile
# Stage 1 : installer les dependances Node (pour les assets)
FROM node:20-alpine AS assets
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2 : installer les dependances PHP
FROM composer:2 AS vendor
WORKDIR /app
COPY composer.json composer.lock ./
RUN composer install --no-dev --prefer-dist --optimize-autoloader
COPY . .
RUN composer dump-autoload --optimize

# Stage 3 : image finale
FROM php:8.3-fpm-alpine
WORKDIR /var/www/html
COPY --from=vendor /app .
COPY --from=assets /app/public/build public/build/
RUN chown -R www-data:www-data var/ public/build/
\`\`\`

L'image finale ne contient ni Node, ni Composer, ni les outils de build. Elle est legere et securisee.

### Commandes utiles pour le debug

\`\`\`bash
# Entrer dans un conteneur en cours d'execution
docker exec -it mon-conteneur sh

# Voir les processus dans un conteneur
docker top mon-conteneur

# Voir l'utilisation des ressources
docker stats

# Inspecter un conteneur (config, reseaux, volumes)
docker inspect mon-conteneur

# Voir les layers d'une image
docker history mon-image:latest
\`\`\``
      }
    ]
  },
  {
    id: 240,
    slug: 'docker-compose',
    title: 'Docker Compose',
    subtitle: 'Orchestrez des applications multi-conteneurs avec Docker Compose pour PHP, MySQL et plus.',
    icon: 'Layers',
    color: '#ef4444',
    duration: '45 min',
    level: 'Intermediaire',
    videoId: 'MfxKDC3RR-U',
    sections: [
      {
        title: 'Introduction a Docker Compose',
        content: `Docker Compose est l'outil qui permet de definir et gerer des applications multi-conteneurs. Au lieu de lancer chaque conteneur manuellement avec de longues commandes \`docker run\`, vous decrivez toute votre infrastructure dans un fichier YAML et la demarrez en une seule commande.

### Pourquoi Docker Compose ?

Une application web typique a besoin de plusieurs services :
- PHP-FPM pour executer le code
- Nginx ou Apache comme serveur web
- MySQL ou PostgreSQL comme base de donnees
- Redis pour le cache et les sessions
- Mailpit pour tester les emails en dev

Sans Docker Compose, il faudrait lancer chaque conteneur separement, configurer les reseaux manuellement, et gerer les dependances entre services. Docker Compose automatise tout cela.

### Installation

Docker Compose est inclus dans Docker Desktop (macOS, Windows). Sur Linux :

\`\`\`bash
# Docker Compose v2 (plugin Docker)
sudo apt install docker-compose-v2

# Verifier
docker compose version
# Docker Compose version v2.24.0
\`\`\`

### Structure du fichier compose.yaml

\`\`\`yaml
# compose.yaml (ou docker-compose.yml)
services:
  php:
    build: .
    volumes:
      - .:/var/www/html
    depends_on:
      - database
      - redis

  nginx:
    image: nginx:alpine
    ports:
      - "8080:80"
    volumes:
      - .:/var/www/html
      - ./docker/nginx.conf:/etc/nginx/conf.d/default.conf
    depends_on:
      - php

  database:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: myapp
    volumes:
      - db-data:/var/lib/mysql
    ports:
      - "3306:3306"

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  db-data:
\`\`\`

### Commandes essentielles

\`\`\`bash
# Demarrer tous les services
docker compose up

# En arriere-plan
docker compose up -d

# Arreter tous les services
docker compose down

# Arreter et supprimer les volumes (ATTENTION : supprime les donnees)
docker compose down -v

# Reconstruire les images
docker compose build

# Demarrer avec rebuild
docker compose up -d --build

# Voir les logs
docker compose logs
docker compose logs -f php    # Suivre les logs d'un service specifique

# Voir l'etat des services
docker compose ps

# Executer une commande dans un service
docker compose exec php php bin/console cache:clear
docker compose exec database mysql -u root -p

# Redemarrer un service
docker compose restart php
\`\`\``
      },
      {
        title: 'Configuration complete pour Symfony',
        content: `Voici une configuration Docker Compose complete et optimisee pour un projet Symfony 7 avec PHP 8.3, Nginx, MySQL, Redis et Mailpit.

### Le fichier compose.yaml

\`\`\`yaml
# compose.yaml
services:
  # PHP-FPM
  php:
    build:
      context: .
      dockerfile: docker/php/Dockerfile
    volumes:
      - .:/var/www/html
      - vendor-data:/var/www/html/vendor
    environment:
      APP_ENV: dev
      DATABASE_URL: "mysql://app:secret@database:3306/symfony?charset=utf8mb4"
      REDIS_URL: "redis://redis:6379"
      MAILER_DSN: "smtp://mailpit:1025"
    depends_on:
      database:
        condition: service_healthy
      redis:
        condition: service_started
    networks:
      - app-network

  # Nginx
  nginx:
    image: nginx:1.25-alpine
    ports:
      - "8080:80"
    volumes:
      - .:/var/www/html:ro
      - ./docker/nginx/default.conf:/etc/nginx/conf.d/default.conf:ro
    depends_on:
      - php
    networks:
      - app-network

  # MySQL
  database:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: root_password
      MYSQL_DATABASE: symfony
      MYSQL_USER: app
      MYSQL_PASSWORD: secret
    volumes:
      - db-data:/var/lib/mysql
      - ./docker/mysql/init.sql:/docker-entrypoint-initdb.d/init.sql:ro
    ports:
      - "3306:3306"
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost", "-u", "root", "-proot_password"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks:
      - app-network

  # Redis
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis-data:/data
    networks:
      - app-network

  # Mailpit (intercepteur d'emails en dev)
  mailpit:
    image: axllent/mailpit:latest
    ports:
      - "8025:8025"   # Interface web
      - "1025:1025"   # SMTP
    networks:
      - app-network

volumes:
  db-data:
  redis-data:
  vendor-data:

networks:
  app-network:
    driver: bridge
\`\`\`

### Dockerfile PHP pour le developpement

\`\`\`dockerfile
# docker/php/Dockerfile
FROM php:8.3-fpm

# Extensions PHP
RUN apt-get update && apt-get install -y \\
    git \\
    unzip \\
    libicu-dev \\
    libzip-dev \\
    libpng-dev \\
    libjpeg-dev \\
    libfreetype6-dev \\
    && docker-php-ext-configure gd --with-freetype --with-jpeg \\
    && docker-php-ext-install \\
    pdo_mysql \\
    intl \\
    zip \\
    gd \\
    opcache \\
    && pecl install redis xdebug \\
    && docker-php-ext-enable redis xdebug \\
    && apt-get clean && rm -rf /var/lib/apt/lists/*

# Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# Symfony CLI
RUN curl -1sLf 'https://dl.cloudsmith.io/public/symfony/stable/setup.deb.sh' | bash \\
    && apt-get install -y symfony-cli

# Configuration PHP dev
COPY docker/php/php-dev.ini /usr/local/etc/php/conf.d/app.ini

# Utilisateur non-root
RUN useradd -ms /bin/bash appuser
USER appuser

WORKDIR /var/www/html
\`\`\`

### Configuration Nginx

\`\`\`nginx
# docker/nginx/default.conf
server {
    listen 80;
    server_name localhost;
    root /var/www/html/public;

    location / {
        try_files $uri /index.php$is_args$args;
    }

    location ~ ^/index\\.php(/|$) {
        fastcgi_pass php:9000;
        fastcgi_split_path_info ^(.+\\.php)(/.*)$;
        include fastcgi_params;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        fastcgi_param DOCUMENT_ROOT $realpath_root;
        internal;
    }

    location ~ \\.php$ {
        return 404;
    }

    error_log /var/log/nginx/error.log;
    access_log /var/log/nginx/access.log;
}
\`\`\``
      },
      {
        title: 'Variables d\'environnement et .env',
        content: `Docker Compose propose plusieurs mecanismes pour gerer les variables d'environnement, permettant de separer la configuration du code et de gerer differents environnements (dev, staging, production).

### Fichier .env pour Docker Compose

\`\`\`bash
# .env (lu automatiquement par Docker Compose)
COMPOSE_PROJECT_NAME=mon-projet
MYSQL_VERSION=8.0
PHP_VERSION=8.3
NGINX_PORT=8080
MYSQL_PORT=3306
MYSQL_ROOT_PASSWORD=root_password
MYSQL_DATABASE=symfony
MYSQL_USER=app
MYSQL_PASSWORD=secret
\`\`\`

\`\`\`yaml
# compose.yaml - utiliser les variables
services:
  database:
    image: mysql:\${MYSQL_VERSION}
    environment:
      MYSQL_ROOT_PASSWORD: \${MYSQL_ROOT_PASSWORD}
      MYSQL_DATABASE: \${MYSQL_DATABASE}
      MYSQL_USER: \${MYSQL_USER}
      MYSQL_PASSWORD: \${MYSQL_PASSWORD}
    ports:
      - "\${MYSQL_PORT}:3306"
\`\`\`

### Fichier env_file

Pour les services qui ont beaucoup de variables, utilisez un fichier dedie :

\`\`\`yaml
services:
  php:
    build: .
    env_file:
      - .env
      - .env.local
\`\`\`

### Surcharger la configuration par environnement

Docker Compose supporte les fichiers de surcharge pour adapter la configuration :

\`\`\`yaml
# compose.yaml - configuration de base
services:
  php:
    build: .
    volumes:
      - .:/var/www/html
\`\`\`

\`\`\`yaml
# compose.override.yaml - surcharges dev (charge automatiquement)
services:
  php:
    environment:
      APP_ENV: dev
      XDEBUG_MODE: debug
    volumes:
      - .:/var/www/html
\`\`\`

\`\`\`yaml
# compose.prod.yaml - surcharges production
services:
  php:
    build:
      context: .
      dockerfile: docker/php/Dockerfile.prod
    environment:
      APP_ENV: prod
    restart: always

  nginx:
    restart: always
\`\`\`

\`\`\`bash
# Demarrer en dev (compose.yaml + compose.override.yaml auto)
docker compose up -d

# Demarrer en production
docker compose -f compose.yaml -f compose.prod.yaml up -d
\`\`\`

### Networks : communication entre services

\`\`\`yaml
services:
  php:
    networks:
      - backend
      - frontend

  nginx:
    networks:
      - frontend

  database:
    networks:
      - backend

  redis:
    networks:
      - backend

networks:
  frontend:
    driver: bridge
  backend:
    driver: bridge
    internal: true  # Pas d'acces internet
\`\`\`

Le reseau \`backend\` est marque comme \`internal\`, ce qui signifie que les services qui y sont connectes ne peuvent pas acceder a Internet. C'est une bonne pratique de securite pour isoler la base de donnees.

### Healthchecks

Les healthchecks permettent de verifier que les services sont operationnels avant de demarrer les services dependants :

\`\`\`yaml
services:
  database:
    image: mysql:8.0
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost", "-u", "root", "-proot_password"]
      interval: 10s
      timeout: 5s
      retries: 5
      start_period: 30s

  php:
    depends_on:
      database:
        condition: service_healthy
\`\`\`

Avec \`condition: service_healthy\`, le service PHP ne demarrera qu'une fois que MySQL a passe son healthcheck, evitant les erreurs de connexion au demarrage.`
      },
      {
        title: 'Commandes et workflows Docker Compose',
        content: `Maitrisez les commandes Docker Compose essentielles pour un workflow de developpement efficace.

### Demarrage et arret

\`\`\`bash
# Demarrer tous les services en arriere-plan
docker compose up -d

# Demarrer un seul service (et ses dependances)
docker compose up -d php

# Reconstruire les images avant de demarrer
docker compose up -d --build

# Arreter les services (sans supprimer les conteneurs)
docker compose stop

# Arreter et supprimer les conteneurs
docker compose down

# Supprimer aussi les volumes (DONNEES PERDUES)
docker compose down -v

# Supprimer aussi les images construites
docker compose down --rmi all
\`\`\`

### Execution de commandes

\`\`\`bash
# Executer une commande dans un conteneur en cours
docker compose exec php php bin/console cache:clear
docker compose exec php composer install
docker compose exec database mysql -u root -p

# Ouvrir un shell interactif
docker compose exec php bash

# Executer dans un nouveau conteneur (utile si le service est arrete)
docker compose run --rm php php bin/console make:entity
\`\`\`

### Gestion des logs

\`\`\`bash
# Voir les logs de tous les services
docker compose logs

# Suivre les logs en temps reel
docker compose logs -f

# Logs d'un service specifique
docker compose logs -f php

# Limiter le nombre de lignes
docker compose logs --tail=50 nginx
\`\`\`

### Workflow de developpement Symfony

\`\`\`bash
# 1. Cloner le projet
git clone git@github.com:user/mon-projet.git
cd mon-projet

# 2. Copier le fichier d'environnement
cp .env .env.local

# 3. Demarrer l'infrastructure
docker compose up -d

# 4. Installer les dependances PHP
docker compose exec php composer install

# 5. Creer la base de donnees et executer les migrations
docker compose exec php php bin/console doctrine:database:create
docker compose exec php php bin/console doctrine:migrations:migrate

# 6. Charger les fixtures
docker compose exec php php bin/console doctrine:fixtures:load

# 7. L'application est accessible sur http://localhost:8080

# Workflow quotidien :
docker compose up -d                                    # Demarrer
docker compose exec php php bin/console make:entity     # Creer une entite
docker compose exec php php bin/console make:migration  # Generer la migration
docker compose exec php php bin/console d:m:m           # Executer la migration
docker compose exec php php bin/phpunit                 # Lancer les tests
docker compose down                                     # Arreter en fin de journee
\`\`\`

### Alias utiles dans .bashrc/.zshrc

\`\`\`bash
# Raccourcis Docker Compose pour Symfony
alias dc="docker compose"
alias dce="docker compose exec"
alias sf="docker compose exec php php bin/console"
alias phpunit="docker compose exec php php bin/phpunit"

# Exemples d'utilisation :
# sf cache:clear
# sf make:entity Product
# sf doctrine:migrations:migrate
# phpunit tests/Controller/ProductControllerTest.php
\`\`\`

Ces alias transforment des commandes longues en raccourcis rapides, ameliorant significativement la productivite au quotidien.`
      }
    ]
  },
  {
    id: 241,
    slug: 'architecture-mvc',
    title: 'Le Modele MVC',
    subtitle: 'Comprenez la separation des responsabilites avec le pattern Modele-Vue-Controleur.',
    icon: 'LayoutDashboard',
    color: '#ef4444',
    duration: '45 min',
    level: 'Intermediaire',
    videoId: 'gs-61l4Z32M',
    sections: [
      {
        title: 'Principes du pattern MVC',
        content: `Le MVC (Modele-Vue-Controleur) est un patron d'architecture logicielle qui separe une application en trois composants distincts. Chaque composant a une responsabilite unique et bien definie, ce qui rend le code plus maintenable, testable et evolutif.

### Les trois composants

**Modele (Model)** : gere les donnees et la logique metier. Il represente l'etat de l'application et les regles de gestion. Dans Symfony, ce sont les entites Doctrine, les repositories et les services.

**Vue (View)** : gere l'affichage et la presentation. Elle recoit les donnees du controleur et les transforme en HTML, JSON, ou tout autre format. Dans Symfony, ce sont les templates Twig.

**Controleur (Controller)** : fait le lien entre le Modele et la Vue. Il recoit les requetes HTTP, interagit avec le Modele pour recuperer ou modifier les donnees, puis transmet les donnees a la Vue pour l'affichage.

### Flux d'une requete MVC

\`\`\`
Navigateur → Requete HTTP
    ↓
Router (determine quel controleur appeler)
    ↓
Controleur (recoit la requete)
    ↓
Modele (recupere/modifie les donnees)
    ↓
Controleur (transmet les donnees a la vue)
    ↓
Vue (genere le HTML)
    ↓
Reponse HTTP → Navigateur
\`\`\`

### Exemple concret dans Symfony

\`\`\`php
// MODELE : src/Entity/Article.php
#[ORM\\Entity]
class Article
{
    #[ORM\\Id]
    #[ORM\\GeneratedValue]
    #[ORM\\Column]
    private ?int $id = null;

    #[ORM\\Column(length: 255)]
    private ?string $title = null;

    #[ORM\\Column(type: Types::TEXT)]
    private ?string $content = null;

    #[ORM\\Column]
    private ?\\DateTimeImmutable $publishedAt = null;

    // Getters et setters...
}

// MODELE : src/Repository/ArticleRepository.php
class ArticleRepository extends ServiceEntityRepository
{
    public function findLatest(int $limit = 10): array
    {
        return $this->createQueryBuilder('a')
            ->orderBy('a.publishedAt', 'DESC')
            ->setMaxResults($limit)
            ->getQuery()
            ->getResult();
    }
}
\`\`\`

\`\`\`php
// CONTROLEUR : src/Controller/ArticleController.php
class ArticleController extends AbstractController
{
    #[Route('/articles', name: 'article_list')]
    public function list(ArticleRepository $repo): Response
    {
        $articles = $repo->findLatest(20);

        return $this->render('article/list.html.twig', [
            'articles' => $articles,
        ]);
    }
}
\`\`\`

\`\`\`twig
{# VUE : templates/article/list.html.twig #}
{% extends 'base.html.twig' %}

{% block body %}
    <h1>Derniers articles</h1>
    {% for article in articles %}
        <article>
            <h2>{{ article.title }}</h2>
            <time>{{ article.publishedAt|date('d/m/Y') }}</time>
            <p>{{ article.content|u.truncate(200, '...') }}</p>
        </article>
    {% endfor %}
{% endblock %}
\`\`\`

### Avantages du MVC

1. **Separation des responsabilites** : chaque composant a un role clair. Un designer peut modifier la Vue sans toucher au Modele.
2. **Testabilite** : les Modeles peuvent etre testes independamment des Vues et des Controleurs.
3. **Reutilisabilite** : un Modele peut etre utilise par plusieurs Controleurs (API + Web par exemple).
4. **Maintenabilite** : les modifications sont localisees. Changer la base de donnees n'affecte que le Modele.`
      },
      {
        title: 'MVC dans Symfony : au-dela du basique',
        content: `Symfony va au-dela du MVC classique en ajoutant des couches supplementaires pour une architecture plus robuste. En entreprise, on parle souvent d'architecture en couches ou d'architecture hexagonale.

### Architecture en couches

\`\`\`
Presentation (Controleurs + Templates)
    ↓
Application (Services)
    ↓
Domaine (Entites + Logique metier)
    ↓
Infrastructure (Repositories + Services externes)
\`\`\`

### Le role des Services

Dans un MVC strict, le controleur contient toute la logique. En pratique, cela mene a des controleurs "obeses" impossibles a maintenir. La solution : deplacer la logique metier dans des services.

\`\`\`php
// MAUVAIS : controleur obese
#[Route('/order/create', methods: ['POST'])]
public function createOrder(Request $request, EntityManagerInterface $em): Response
{
    $user = $this->getUser();
    $cart = $user->getCart();

    // Verification du stock
    foreach ($cart->getItems() as $item) {
        if ($item->getProduct()->getStock() < $item->getQuantity()) {
            $this->addFlash('error', 'Stock insuffisant');
            return $this->redirectToRoute('cart');
        }
    }

    // Calcul du total
    $total = 0;
    foreach ($cart->getItems() as $item) {
        $total += $item->getProduct()->getPrice() * $item->getQuantity();
    }

    // Application de la TVA
    $total *= 1.20;

    // Creation de la commande
    $order = new Order();
    $order->setUser($user);
    $order->setTotal($total);
    // ... 50 lignes de plus ...

    $em->persist($order);
    $em->flush();

    // Envoi d'email, notification, etc.

    return $this->redirectToRoute('order_confirm', ['id' => $order->getId()]);
}
\`\`\`

\`\`\`php
// BON : controleur mince + services
#[Route('/order/create', methods: ['POST'])]
public function createOrder(OrderService $orderService): Response
{
    try {
        $order = $orderService->createFromCart($this->getUser());

        $this->addFlash('success', 'Commande creee avec succes !');
        return $this->redirectToRoute('order_confirm', ['id' => $order->getId()]);
    } catch (InsufficientStockException $e) {
        $this->addFlash('error', $e->getMessage());
        return $this->redirectToRoute('cart');
    }
}
\`\`\`

\`\`\`php
// src/Service/OrderService.php
class OrderService
{
    public function __construct(
        private EntityManagerInterface $em,
        private StockChecker $stockChecker,
        private PriceCalculator $priceCalculator,
        private NotificationService $notifier,
    ) {}

    public function createFromCart(User $user): Order
    {
        $cart = $user->getCart();

        // Verifier le stock
        $this->stockChecker->validateCart($cart);

        // Calculer le total
        $total = $this->priceCalculator->calculateCartTotal($cart);

        // Creer la commande
        $order = new Order();
        $order->setUser($user);
        $order->setTotal($total);

        foreach ($cart->getItems() as $item) {
            $orderLine = new OrderLine();
            $orderLine->setProduct($item->getProduct());
            $orderLine->setQuantity($item->getQuantity());
            $orderLine->setUnitPrice($item->getProduct()->getPrice());
            $order->addLine($orderLine);
        }

        $this->em->persist($order);
        $this->em->flush();

        // Notifications
        $this->notifier->sendOrderConfirmation($order);

        return $order;
    }
}
\`\`\`

### Regles d'or

1. **Controleurs minces** : un controleur fait 3 choses seulement : recevoir la requete, deleguer au service, retourner la reponse. Pas de logique metier.
2. **Services pour la logique** : toute logique metier va dans un service injectable et testable.
3. **Entites pour les donnees** : les entites representent les donnees, pas la logique complexe.
4. **Repositories pour les requetes** : les requetes SQL/DQL vont dans les repositories, pas dans les controleurs.
5. **Templates pour l'affichage** : aucune logique metier dans les templates Twig.`
      },
      {
        title: 'Patterns complementaires au MVC',
        content: `Le MVC est un point de depart, mais les applications professionnelles utilisent des patterns complementaires pour gerer la complexite.

### DTO (Data Transfer Object)

Les DTOs transportent les donnees entre les couches sans exposer les entites Doctrine aux formulaires ou aux API :

\`\`\`php
// src/DTO/CreateProductDTO.php
class CreateProductDTO
{
    public function __construct(
        #[Assert\\NotBlank]
        #[Assert\\Length(max: 255)]
        public readonly string $name,

        #[Assert\\NotBlank]
        public readonly string $description,

        #[Assert\\Positive]
        public readonly float $price,

        #[Assert\\PositiveOrZero]
        public readonly int $stock,

        public readonly ?int $categoryId = null,
    ) {}
}
\`\`\`

\`\`\`php
// Dans le service
class ProductService
{
    public function create(CreateProductDTO $dto): Product
    {
        $product = new Product();
        $product->setName($dto->name);
        $product->setDescription($dto->description);
        $product->setPrice((string) $dto->price);
        $product->setStock($dto->stock);

        if ($dto->categoryId) {
            $category = $this->categoryRepo->find($dto->categoryId);
            $product->setCategory($category);
        }

        $this->em->persist($product);
        $this->em->flush();

        return $product;
    }
}
\`\`\`

### Event System

Les evenements permettent de decoupler les actions secondaires de l'action principale :

\`\`\`php
// src/Event/OrderCreatedEvent.php
class OrderCreatedEvent
{
    public function __construct(
        public readonly Order $order
    ) {}
}

// src/EventSubscriber/OrderSubscriber.php
class OrderSubscriber implements EventSubscriberInterface
{
    public static function getSubscribedEvents(): array
    {
        return [
            OrderCreatedEvent::class => [
                ['sendConfirmationEmail', 10],
                ['updateStock', 5],
                ['notifyAdmin', 0],
            ],
        ];
    }

    public function sendConfirmationEmail(OrderCreatedEvent $event): void
    {
        // Envoyer l'email de confirmation
    }

    public function updateStock(OrderCreatedEvent $event): void
    {
        // Mettre a jour le stock des produits
    }

    public function notifyAdmin(OrderCreatedEvent $event): void
    {
        // Notifier l'admin
    }
}
\`\`\`

### Repository Pattern

Les repositories encapsulent toute la logique d'acces aux donnees :

\`\`\`php
// Interface dans le domaine
interface ProductRepositoryInterface
{
    public function findById(int $id): ?Product;
    public function findByCategory(Category $category): array;
    public function save(Product $product): void;
}

// Implementation Doctrine dans l'infrastructure
class DoctrineProductRepository extends ServiceEntityRepository implements ProductRepositoryInterface
{
    public function save(Product $product): void
    {
        $this->getEntityManager()->persist($product);
        $this->getEntityManager()->flush();
    }
}
\`\`\`

Cette separation permet de changer l'implementation (ex: passer de MySQL a MongoDB) sans modifier la logique metier.

### Resume : ou va quoi ?

| Element | Emplacement | Responsabilite |
|---------|-------------|---------------|
| Route | Controleur (attribut) | Associer URL a action |
| Validation | Entite/DTO (attributs) | Valider les donnees |
| Logique metier | Service | Regles de gestion |
| Requetes BDD | Repository | Acces aux donnees |
| Affichage | Template Twig | Presentation HTML |
| Configuration | YAML/.env | Parametres de l'app |`
      }
    ]
  },
  {
    id: 242,
    slug: 'api-documentation',
    title: 'APIs et Documentation',
    subtitle: 'Concevez et documentez des APIs REST avec Symfony, JSON, Postman et OpenAPI.',
    icon: 'Plug',
    color: '#ef4444',
    duration: '45 min',
    level: 'Avance',
    videoId: 'T0DmHRdtqY0',
    sections: [
      {
        title: 'Principes REST',
        content: `REST (Representational State Transfer) est un style d'architecture pour les APIs web. Une API REST utilise les methodes HTTP standards pour effectuer des operations CRUD (Create, Read, Update, Delete) sur des ressources identifiees par des URLs.

### Les principes REST

1. **Client-Serveur** : separation stricte entre le client (frontend) et le serveur (API)
2. **Sans etat (Stateless)** : chaque requete contient toutes les informations necessaires. Le serveur ne stocke pas l'etat du client entre les requetes.
3. **Ressources** : chaque entite est une ressource identifiee par une URL unique
4. **Methodes HTTP** : utilisation semantique des verbes HTTP
5. **Representations** : les ressources sont representees en JSON (ou XML)
6. **HATEOAS** : les reponses contiennent des liens vers les actions possibles (optionnel)

### Methodes HTTP et CRUD

| Methode | Operation | URL | Description |
|---------|-----------|-----|-------------|
| GET | Read | /api/products | Lister tous les produits |
| GET | Read | /api/products/42 | Voir le produit #42 |
| POST | Create | /api/products | Creer un produit |
| PUT | Update | /api/products/42 | Modifier le produit #42 (complet) |
| PATCH | Update | /api/products/42 | Modifier partiellement le produit #42 |
| DELETE | Delete | /api/products/42 | Supprimer le produit #42 |

### Codes de reponse HTTP

| Code | Signification | Utilisation |
|------|---------------|-------------|
| 200 | OK | Requete reussie (GET, PUT, PATCH) |
| 201 | Created | Ressource creee (POST) |
| 204 | No Content | Suppression reussie (DELETE) |
| 400 | Bad Request | Donnees invalides |
| 401 | Unauthorized | Non authentifie |
| 403 | Forbidden | Non autorise |
| 404 | Not Found | Ressource introuvable |
| 422 | Unprocessable Entity | Validation echouee |
| 500 | Internal Server Error | Erreur serveur |

### Creer une API REST avec Symfony

\`\`\`php
<?php

namespace App\\Controller\\Api;

use App\\Entity\\Product;
use App\\Repository\\ProductRepository;
use Doctrine\\ORM\\EntityManagerInterface;
use Symfony\\Bundle\\FrameworkBundle\\Controller\\AbstractController;
use Symfony\\Component\\HttpFoundation\\JsonResponse;
use Symfony\\Component\\HttpFoundation\\Request;
use Symfony\\Component\\HttpFoundation\\Response;
use Symfony\\Component\\Routing\\Attribute\\Route;
use Symfony\\Component\\Serializer\\SerializerInterface;
use Symfony\\Component\\Validator\\Validator\\ValidatorInterface;

#[Route('/api')]
class ProductApiController extends AbstractController
{
    // GET /api/products
    #[Route('/products', name: 'api_products_list', methods: ['GET'])]
    public function list(ProductRepository $repo, Request $request): JsonResponse
    {
        $page = $request->query->getInt('page', 1);
        $limit = $request->query->getInt('limit', 20);

        $products = $repo->findBy([], ['createdAt' => 'DESC'], $limit, ($page - 1) * $limit);
        $total = $repo->count([]);

        return $this->json([
            'data' => $products,
            'meta' => [
                'page' => $page,
                'limit' => $limit,
                'total' => $total,
                'pages' => ceil($total / $limit),
            ],
        ], 200, [], ['groups' => 'product:list']);
    }

    // GET /api/products/{id}
    #[Route('/products/{id}', name: 'api_products_show', methods: ['GET'])]
    public function show(Product $product): JsonResponse
    {
        return $this->json($product, 200, [], ['groups' => 'product:detail']);
    }

    // POST /api/products
    #[Route('/products', name: 'api_products_create', methods: ['POST'])]
    public function create(
        Request $request,
        SerializerInterface $serializer,
        ValidatorInterface $validator,
        EntityManagerInterface $em
    ): JsonResponse {
        $product = $serializer->deserialize(
            $request->getContent(),
            Product::class,
            'json'
        );

        $errors = $validator->validate($product);

        if (count($errors) > 0) {
            $errorMessages = [];
            foreach ($errors as $error) {
                $errorMessages[$error->getPropertyPath()] = $error->getMessage();
            }
            return $this->json(['errors' => $errorMessages], 422);
        }

        $em->persist($product);
        $em->flush();

        return $this->json($product, 201, [], ['groups' => 'product:detail']);
    }

    // DELETE /api/products/{id}
    #[Route('/products/{id}', name: 'api_products_delete', methods: ['DELETE'])]
    public function delete(Product $product, EntityManagerInterface $em): JsonResponse
    {
        $em->remove($product);
        $em->flush();

        return $this->json(null, 204);
    }
}
\`\`\``
      },
      {
        title: 'Serialisation et groupes',
        content: `La serialisation transforme les objets PHP en JSON (et vice versa). Symfony fournit un composant Serializer puissant avec un systeme de groupes pour controler quelles proprietes sont exposees.

### Configurer les groupes de serialisation

\`\`\`php
use Symfony\\Component\\Serializer\\Attribute\\Groups;

#[ORM\\Entity]
class Product
{
    #[ORM\\Id]
    #[ORM\\GeneratedValue]
    #[ORM\\Column]
    #[Groups(['product:list', 'product:detail'])]
    private ?int $id = null;

    #[ORM\\Column(length: 255)]
    #[Groups(['product:list', 'product:detail'])]
    private ?string $name = null;

    #[ORM\\Column(type: Types::TEXT)]
    #[Groups(['product:detail'])]  // Seulement dans le detail
    private ?string $description = null;

    #[ORM\\Column(type: Types::DECIMAL, precision: 10, scale: 2)]
    #[Groups(['product:list', 'product:detail'])]
    private ?string $price = null;

    #[ORM\\Column]
    #[Groups(['product:detail'])]
    private ?int $stock = null;

    #[ORM\\ManyToOne(targetEntity: Category::class)]
    #[Groups(['product:detail'])]
    private ?Category $category = null;

    #[ORM\\Column]
    #[Groups(['product:detail'])]
    private ?\\DateTimeImmutable $createdAt = null;
}
\`\`\`

### Resultat JSON

\`\`\`json
// GET /api/products (groupe product:list)
{
    "data": [
        {
            "id": 1,
            "name": "Clavier mecanique",
            "price": "89.99"
        },
        {
            "id": 2,
            "name": "Souris gaming",
            "price": "59.99"
        }
    ],
    "meta": {
        "page": 1,
        "limit": 20,
        "total": 2,
        "pages": 1
    }
}

// GET /api/products/1 (groupe product:detail)
{
    "id": 1,
    "name": "Clavier mecanique",
    "description": "Clavier mecanique RGB avec switches Cherry MX Blue...",
    "price": "89.99",
    "stock": 45,
    "category": {
        "id": 1,
        "name": "Electronique"
    },
    "createdAt": "2026-03-15T10:30:00+01:00"
}
\`\`\`

### Gestion de CORS

Pour qu'un frontend sur un autre domaine puisse appeler votre API, vous devez configurer CORS (Cross-Origin Resource Sharing) :

\`\`\`bash
composer require nelmio/cors-bundle
\`\`\`

\`\`\`yaml
# config/packages/nelmio_cors.yaml
nelmio_cors:
    defaults:
        allow_origin: ['http://localhost:3000', 'https://monsite.com']
        allow_methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']
        allow_headers: ['Content-Type', 'Authorization']
        max_age: 3600
    paths:
        '^/api/':
            allow_origin: ['*']
            allow_headers: ['*']
\`\`\`

### Pagination

\`\`\`php
// src/Service/PaginationService.php
class PaginationService
{
    public function paginate(QueryBuilder $qb, int $page, int $limit): array
    {
        $total = (clone $qb)
            ->select('COUNT(DISTINCT e.id)')
            ->getQuery()
            ->getSingleScalarResult();

        $items = $qb
            ->setFirstResult(($page - 1) * $limit)
            ->setMaxResults($limit)
            ->getQuery()
            ->getResult();

        return [
            'data' => $items,
            'meta' => [
                'page' => $page,
                'limit' => $limit,
                'total' => (int) $total,
                'pages' => (int) ceil($total / $limit),
                'has_next' => $page * $limit < $total,
                'has_previous' => $page > 1,
            ],
        ];
    }
}
\`\`\``
      },
      {
        title: 'Documentation OpenAPI et Postman',
        content: `Une API sans documentation est inutilisable. OpenAPI (anciennement Swagger) est le standard pour documenter les APIs REST. Postman est l'outil pour tester les endpoints.

### OpenAPI avec NelmioApiDocBundle

\`\`\`bash
composer require nelmio/api-doc-bundle
\`\`\`

\`\`\`php
use OpenApi\\Attributes as OA;

#[Route('/api')]
#[OA\\Tag(name: 'Products')]
class ProductApiController extends AbstractController
{
    #[Route('/products', methods: ['GET'])]
    #[OA\\Get(
        summary: 'Lister les produits',
        description: 'Retourne la liste paginee des produits actifs.',
        parameters: [
            new OA\\Parameter(name: 'page', in: 'query', schema: new OA\\Schema(type: 'integer', default: 1)),
            new OA\\Parameter(name: 'limit', in: 'query', schema: new OA\\Schema(type: 'integer', default: 20)),
        ],
        responses: [
            new OA\\Response(response: 200, description: 'Liste des produits'),
        ]
    )]
    public function list(ProductRepository $repo): JsonResponse
    {
        // ...
    }

    #[Route('/products', methods: ['POST'])]
    #[OA\\Post(
        summary: 'Creer un produit',
        requestBody: new OA\\RequestBody(
            required: true,
            content: new OA\\JsonContent(
                properties: [
                    new OA\\Property(property: 'name', type: 'string', example: 'Clavier mecanique'),
                    new OA\\Property(property: 'price', type: 'number', example: 89.99),
                    new OA\\Property(property: 'description', type: 'string'),
                ]
            )
        ),
        responses: [
            new OA\\Response(response: 201, description: 'Produit cree'),
            new OA\\Response(response: 422, description: 'Erreur de validation'),
        ]
    )]
    public function create(): JsonResponse
    {
        // ...
    }
}
\`\`\`

\`\`\`yaml
# config/packages/nelmio_api_doc.yaml
nelmio_api_doc:
    documentation:
        info:
            title: Mon API
            description: API REST pour la gestion de produits
            version: 1.0.0
        servers:
            - url: http://localhost:8080
              description: Developpement local
    areas:
        path_patterns:
            - ^/api
\`\`\`

La documentation est accessible sur \`/api/doc\` avec une interface Swagger UI interactive.

### Tester avec Postman

Postman permet de tester les endpoints de votre API avec une interface graphique :

1. **Creer une collection** : regroupez vos requetes par fonctionnalite
2. **Definir l'environnement** : variables (base_url, token) reutilisables
3. **Ecrire des tests** : verifier le code de reponse, le contenu JSON
4. **Partager** : exporter la collection pour l'equipe

\`\`\`javascript
// Tests Postman (onglet Tests)
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response has products array", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.data).to.be.an('array');
    pm.expect(jsonData.meta.total).to.be.above(0);
});

pm.test("Product has required fields", function () {
    var product = pm.response.json().data[0];
    pm.expect(product).to.have.property('id');
    pm.expect(product).to.have.property('name');
    pm.expect(product).to.have.property('price');
});
\`\`\`

### Tester avec curl

\`\`\`bash
# GET : lister les produits
curl http://localhost:8080/api/products

# GET : un produit specifique
curl http://localhost:8080/api/products/42

# POST : creer un produit
curl -X POST http://localhost:8080/api/products \\
  -H "Content-Type: application/json" \\
  -d '{"name":"Nouveau produit","price":29.99,"description":"Description..."}'

# PUT : modifier un produit
curl -X PUT http://localhost:8080/api/products/42 \\
  -H "Content-Type: application/json" \\
  -d '{"name":"Nom modifie","price":39.99}'

# DELETE : supprimer un produit
curl -X DELETE http://localhost:8080/api/products/42

# Avec authentification Bearer
curl -H "Authorization: Bearer eyJhbGciOiJIUzI1NiJ9..." \\
  http://localhost:8080/api/products
\`\`\``
      }
    ]
  },
  {
    id: 243,
    slug: 'tests-automatises',
    title: 'Tests Automatises',
    subtitle: 'Ecrivez des tests unitaires et fonctionnels avec PHPUnit pour garantir la qualite de votre code.',
    icon: 'TestTube',
    color: '#ef4444',
    duration: '45 min',
    level: 'Avance',
    videoId: '3_3fcW1_T20',
    sections: [
      {
        title: 'Introduction aux tests automatises',
        content: `Les tests automatises sont des programmes qui verifient automatiquement que votre code fonctionne correctement. Ils detectent les regressions (bugs introduits par des modifications), documentent le comportement attendu, et permettent de refactorer le code en confiance.

### Pourquoi tester ?

Sans tests automatises, chaque modification du code necessite de verifier manuellement que rien n'est casse. Avec des centaines de fonctionnalites, c'est impossible. Les tests automatises executent ces verifications en quelques secondes.

### Types de tests

| Type | Portee | Vitesse | Exemple |
|------|--------|---------|---------|
| **Unitaire** | Une classe/methode | Tres rapide | Tester un calcul de prix |
| **Integration** | Plusieurs composants | Rapide | Tester un service avec la BDD |
| **Fonctionnel** | Requete HTTP complete | Moyen | Tester un endpoint API |
| **E2E (End-to-End)** | Interface utilisateur | Lent | Tester un formulaire dans le navigateur |

La pyramide des tests recommande : beaucoup de tests unitaires, moins de tests d'integration, encore moins de tests fonctionnels.

### Installation de PHPUnit dans Symfony

\`\`\`bash
# Installer le pack de tests
composer require --dev symfony/test-pack

# Ou manuellement
composer require --dev phpunit/phpunit symfony/phpunit-bridge

# Creer le fichier de configuration
php bin/phpunit --generate-configuration

# Lancer les tests
php bin/phpunit
\`\`\`

### Structure des fichiers de test

\`\`\`
tests/
├── Unit/                    # Tests unitaires
│   ├── Service/
│   │   └── PriceCalculatorTest.php
│   └── Entity/
│       └── ProductTest.php
├── Integration/             # Tests d'integration
│   └── Repository/
│       └── ProductRepositoryTest.php
├── Functional/              # Tests fonctionnels (controllers)
│   └── Controller/
│       └── ProductControllerTest.php
└── bootstrap.php            # Bootstrap pour les tests
\`\`\`

### Un premier test unitaire

\`\`\`php
<?php

namespace App\\Tests\\Unit\\Service;

use App\\Service\\PriceCalculator;
use PHPUnit\\Framework\\TestCase;

class PriceCalculatorTest extends TestCase
{
    private PriceCalculator $calculator;

    protected function setUp(): void
    {
        $this->calculator = new PriceCalculator(taxRate: 0.20);
    }

    public function testCalculateWithTax(): void
    {
        $result = $this->calculator->calculateWithTax(100.0);

        $this->assertSame(120.0, $result);
    }

    public function testCalculateWithZeroPrice(): void
    {
        $result = $this->calculator->calculateWithTax(0.0);

        $this->assertSame(0.0, $result);
    }

    public function testCalculateWithNegativePriceThrowsException(): void
    {
        $this->expectException(\\InvalidArgumentException::class);
        $this->expectExceptionMessage('Le prix ne peut pas etre negatif');

        $this->calculator->calculateWithTax(-10.0);
    }
}
\`\`\`

\`\`\`bash
# Executer tous les tests
php bin/phpunit

# Executer un fichier de test specifique
php bin/phpunit tests/Unit/Service/PriceCalculatorTest.php

# Executer une methode de test specifique
php bin/phpunit --filter testCalculateWithTax

# Affichage detaille
php bin/phpunit --testdox
\`\`\``
      },
      {
        title: 'Tests unitaires et mocks',
        content: `Les tests unitaires testent une classe de maniere isolee. Quand la classe depend d'autres services (base de donnees, API externe), on utilise des mocks pour simuler ces dependances.

### Assertions courantes

\`\`\`php
// Egalite
$this->assertEquals(42, $result);       // Comparaison lache (==)
$this->assertSame(42, $result);         // Comparaison stricte (===)

// Booleens
$this->assertTrue($result);
$this->assertFalse($result);

// Null
$this->assertNull($result);
$this->assertNotNull($result);

// Tableaux
$this->assertCount(3, $items);
$this->assertContains('PHP', $skills);
$this->assertArrayHasKey('name', $data);
$this->assertEmpty($errors);

// Chaines
$this->assertStringContainsString('Symfony', $text);
$this->assertStringStartsWith('Hello', $greeting);
$this->assertMatchesRegularExpression('/^[a-z]+$/', $slug);

// Types
$this->assertInstanceOf(Product::class, $result);
$this->assertIsArray($result);
$this->assertIsString($result);

// Exceptions
$this->expectException(\\RuntimeException::class);
$this->expectExceptionMessage('Produit introuvable');
\`\`\`

### Utiliser des Mocks

Les mocks permettent de simuler les dependances d'une classe :

\`\`\`php
<?php

namespace App\\Tests\\Unit\\Service;

use App\\Entity\\Product;
use App\\Repository\\ProductRepository;
use App\\Service\\CartService;
use PHPUnit\\Framework\\TestCase;

class CartServiceTest extends TestCase
{
    public function testCalculateCartTotal(): void
    {
        // Creer un mock du repository
        $productRepo = $this->createMock(ProductRepository::class);

        // Definir le comportement du mock
        $product1 = new Product();
        $product1->setPrice('29.99');

        $product2 = new Product();
        $product2->setPrice('49.99');

        $productRepo->expects($this->exactly(2))
            ->method('find')
            ->willReturnMap([
                [1, null, null, $product1],
                [2, null, null, $product2],
            ]);

        // Tester le service avec le mock
        $cartService = new CartService($productRepo);
        $total = $cartService->calculateTotal([1, 2]);

        $this->assertSame(79.98, $total);
    }

    public function testCalculateCartTotalWithMissingProduct(): void
    {
        $productRepo = $this->createMock(ProductRepository::class);
        $productRepo->method('find')->willReturn(null);

        $cartService = new CartService($productRepo);

        $this->expectException(\\RuntimeException::class);
        $cartService->calculateTotal([999]);
    }
}
\`\`\`

### Data Providers

Les Data Providers permettent d'executer le meme test avec differentes donnees :

\`\`\`php
class SluggerTest extends TestCase
{
    #[DataProvider('slugifyProvider')]
    public function testSlugify(string $input, string $expected): void
    {
        $slugger = new Slugger();
        $this->assertSame($expected, $slugger->slugify($input));
    }

    public static function slugifyProvider(): array
    {
        return [
            'simple' => ['Hello World', 'hello-world'],
            'accents' => ['Resume du cafe', 'resume-du-cafe'],
            'special chars' => ['PHP & Symfony!', 'php-symfony'],
            'multiple spaces' => ['  too   many   spaces  ', 'too-many-spaces'],
            'already slug' => ['already-a-slug', 'already-a-slug'],
            'empty' => ['', ''],
            'numbers' => ['Article 42', 'article-42'],
        ];
    }
}
\`\`\``
      },
      {
        title: 'Tests fonctionnels Symfony',
        content: `Les tests fonctionnels simulent des requetes HTTP completes pour tester les controleurs, le routing, les formulaires et les reponses. Symfony fournit un client HTTP integre pour cela.

### Tester un controleur

\`\`\`php
<?php

namespace App\\Tests\\Functional\\Controller;

use Symfony\\Bundle\\FrameworkBundle\\Test\\WebTestCase;

class ProductControllerTest extends WebTestCase
{
    public function testProductListPage(): void
    {
        $client = static::createClient();

        $crawler = $client->request('GET', '/products');

        // Verifier le code de reponse
        $this->assertResponseIsSuccessful();
        $this->assertResponseStatusCodeSame(200);

        // Verifier le contenu de la page
        $this->assertSelectorTextContains('h1', 'Catalogue');
        $this->assertSelectorExists('.product-card');

        // Compter les elements
        $this->assertGreaterThan(0, $crawler->filter('.product-card')->count());
    }

    public function testProductShowPage(): void
    {
        $client = static::createClient();
        $client->request('GET', '/product/1');

        $this->assertResponseIsSuccessful();
        $this->assertSelectorExists('.product-detail');
    }

    public function testProductNotFound(): void
    {
        $client = static::createClient();
        $client->request('GET', '/product/99999');

        $this->assertResponseStatusCodeSame(404);
    }

    public function testAdminRequiresAuthentication(): void
    {
        $client = static::createClient();
        $client->request('GET', '/admin/dashboard');

        // Redirige vers la page de login
        $this->assertResponseRedirects('/login');
    }
}
\`\`\`

### Tester les formulaires

\`\`\`php
public function testCreateProduct(): void
{
    $client = static::createClient();

    // Se connecter en tant qu'admin
    $client->loginUser($this->getAdminUser());

    // Acceder au formulaire
    $crawler = $client->request('GET', '/product/new');
    $this->assertResponseIsSuccessful();

    // Remplir et soumettre le formulaire
    $form = $crawler->selectButton('Creer')->form([
        'product[name]' => 'Produit de test',
        'product[description]' => 'Description du produit de test.',
        'product[price]' => '29.99',
        'product[stock]' => '100',
    ]);

    $client->submit($form);

    // Verifier la redirection apres creation
    $this->assertResponseRedirects();
    $client->followRedirect();

    // Verifier que le produit apparait
    $this->assertSelectorTextContains('.flash-success', 'Produit cree');
}
\`\`\`

### Tester une API

\`\`\`php
class ProductApiTest extends WebTestCase
{
    public function testGetProducts(): void
    {
        $client = static::createClient();

        $client->request('GET', '/api/products', [], [], [
            'HTTP_ACCEPT' => 'application/json',
        ]);

        $this->assertResponseIsSuccessful();
        $this->assertResponseHeaderSame('content-type', 'application/json');

        $data = json_decode($client->getResponse()->getContent(), true);

        $this->assertArrayHasKey('data', $data);
        $this->assertArrayHasKey('meta', $data);
        $this->assertIsArray($data['data']);
    }

    public function testCreateProduct(): void
    {
        $client = static::createClient();

        $client->request('POST', '/api/products', [], [], [
            'CONTENT_TYPE' => 'application/json',
        ], json_encode([
            'name' => 'Test Product',
            'price' => 29.99,
            'description' => 'A test product.',
        ]));

        $this->assertResponseStatusCodeSame(201);

        $data = json_decode($client->getResponse()->getContent(), true);
        $this->assertSame('Test Product', $data['name']);
        $this->assertArrayHasKey('id', $data);
    }

    public function testCreateProductValidation(): void
    {
        $client = static::createClient();

        $client->request('POST', '/api/products', [], [], [
            'CONTENT_TYPE' => 'application/json',
        ], json_encode([
            'name' => '',  // Vide = invalide
            'price' => -10,  // Negatif = invalide
        ]));

        $this->assertResponseStatusCodeSame(422);

        $data = json_decode($client->getResponse()->getContent(), true);
        $this->assertArrayHasKey('errors', $data);
    }
}
\`\`\`

### Lancer les tests

\`\`\`bash
# Tous les tests
php bin/phpunit

# Un repertoire specifique
php bin/phpunit tests/Functional/

# Avec couverture de code
php bin/phpunit --coverage-html var/coverage

# En mode verbose
php bin/phpunit -v

# Arreter au premier echec
php bin/phpunit --stop-on-failure

# Format testdox (lisible)
php bin/phpunit --testdox
\`\`\``
      }
    ]
  },
  {
    id: 244,
    slug: 'deploiement-production',
    title: 'Deploiement en Production',
    subtitle: 'Deployer une application Symfony sur un serveur Linux avec Nginx, SSL et CI/CD.',
    icon: 'Rocket',
    color: '#ef4444',
    duration: '60 min',
    level: 'Expert',
    videoId: 'VKKOuj19Tg4',
    sections: [
      {
        title: 'Preparer l\'application pour la production',
        content: `Le deploiement en production necessite une preparation rigoureuse. L'application doit etre optimisee, securisee et configuree pour supporter la charge.

### Checklist avant deploiement

1. **Tests** : tous les tests passent (\`php bin/phpunit\`)
2. **Variables d'environnement** : toutes les variables sensibles sont dans \`.env.local.php\` ou le serveur
3. **APP_ENV=prod** : l'environnement est en production
4. **APP_DEBUG=0** : le debug est desactive
5. **APP_SECRET** : un secret unique et aleatoire pour chaque environnement
6. **Pas de console.log** ou \`dump()\` oublies dans le code
7. **Base de donnees** : les migrations sont a jour

### Optimisation pour la production

\`\`\`bash
# 1. Installer les dependances sans les packages de dev
composer install --no-dev --optimize-autoloader

# 2. Compiler le cache
APP_ENV=prod php bin/console cache:clear
APP_ENV=prod php bin/console cache:warmup

# 3. Compiler les assets (si Webpack Encore/Vite)
npm run build

# 4. Generer le fichier .env.local.php (plus rapide que parser .env)
composer dump-env prod
\`\`\`

### Configuration .env pour la production

\`\`\`bash
# .env.local (sur le serveur, JAMAIS dans Git)
APP_ENV=prod
APP_DEBUG=0
APP_SECRET=uneclechaotique_longue_et_unique_42chars
DATABASE_URL="mysql://user:strong_password@127.0.0.1:3306/production_db?charset=utf8mb4"
MAILER_DSN=smtp://ses-smtp.eu-west-1.amazonaws.com:587?encryption=tls&username=AKID&password=SECRET
\`\`\`

### Configuration PHP pour la production

\`\`\`ini
; /etc/php/8.3/fpm/conf.d/99-production.ini
[PHP]
display_errors = Off
display_startup_errors = Off
error_reporting = E_ALL & ~E_DEPRECATED & ~E_STRICT
log_errors = On
error_log = /var/log/php/error.log

memory_limit = 256M
max_execution_time = 30
upload_max_filesize = 10M
post_max_size = 12M

; OPcache (CRUCIAL en production)
opcache.enable = 1
opcache.memory_consumption = 256
opcache.max_accelerated_files = 20000
opcache.validate_timestamps = 0
opcache.preload = /var/www/monsite/config/preload.php
opcache.preload_user = www-data

; Realpath cache
realpath_cache_size = 4096K
realpath_cache_ttl = 600
\`\`\`

L'option \`opcache.validate_timestamps = 0\` est essentielle : en production, PHP ne verifie plus si les fichiers ont change, ce qui accelere considerablement les performances. Apres chaque deploiement, il faut relancer PHP-FPM pour vider le cache OPcache.`
      },
      {
        title: 'Configuration du serveur Linux',
        content: `Un serveur de production Symfony necessite Linux (Ubuntu 24.04 recommande), Nginx comme reverse proxy, PHP-FPM pour executer le code, et un systeme de base de donnees.

### Installation des paquets

\`\`\`bash
# Mettre a jour le systeme
sudo apt update && sudo apt upgrade -y

# Installer Nginx
sudo apt install nginx

# Installer PHP 8.3 FPM et les extensions
sudo apt install php8.3-fpm php8.3-mysql php8.3-xml php8.3-mbstring \\
    php8.3-intl php8.3-zip php8.3-gd php8.3-curl php8.3-redis \\
    php8.3-opcache

# Installer MySQL
sudo apt install mysql-server

# Installer Composer
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer

# Installer Git
sudo apt install git

# Installer Certbot (SSL)
sudo apt install certbot python3-certbot-nginx
\`\`\`

### Configuration Nginx

\`\`\`nginx
# /etc/nginx/sites-available/monsite.conf
server {
    listen 80;
    server_name monsite.com www.monsite.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name monsite.com www.monsite.com;

    root /var/www/monsite/public;

    # SSL (genere par Certbot)
    ssl_certificate /etc/letsencrypt/live/monsite.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/monsite.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    # Securite headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # Gzip
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml;
    gzip_min_length 1000;

    # Cache des assets statiques
    location ~* \\.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location / {
        try_files $uri /index.php$is_args$args;
    }

    location ~ ^/index\\.php(/|$) {
        fastcgi_pass unix:/var/run/php/php8.3-fpm.sock;
        fastcgi_split_path_info ^(.+\\.php)(/.*)$;
        include fastcgi_params;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        fastcgi_param DOCUMENT_ROOT $realpath_root;
        fastcgi_buffer_size 128k;
        fastcgi_buffers 4 256k;
        internal;
    }

    location ~ \\.php$ {
        return 404;
    }

    error_log /var/log/nginx/monsite_error.log;
    access_log /var/log/nginx/monsite_access.log;
}
\`\`\`

\`\`\`bash
# Activer le site
sudo ln -s /etc/nginx/sites-available/monsite.conf /etc/nginx/sites-enabled/

# Tester la configuration
sudo nginx -t

# Redemarrer Nginx
sudo systemctl restart nginx

# Obtenir un certificat SSL
sudo certbot --nginx -d monsite.com -d www.monsite.com
\`\`\``
      },
      {
        title: 'Script de deploiement',
        content: `Un script de deploiement automatise toutes les etapes necessaires pour mettre a jour l'application en production. L'objectif est de minimiser le temps d'arret et de permettre un rollback rapide en cas de probleme.

### Script de deploiement bash

\`\`\`bash
#!/bin/bash
# deploy.sh - Script de deploiement Symfony

set -e  # Arreter en cas d'erreur

APP_DIR="/var/www/monsite"
BACKUP_DIR="/var/www/backups"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)

echo "=== Deploiement Symfony - $TIMESTAMP ==="

# 1. Aller dans le repertoire de l'application
cd $APP_DIR

# 2. Mettre en mode maintenance
touch public/maintenance.flag
echo "Mode maintenance active."

# 3. Backup de la base de donnees
echo "Backup de la base de donnees..."
mysqldump -u app -p'password' production_db > "$BACKUP_DIR/db_$TIMESTAMP.sql"

# 4. Recuperer le dernier code
echo "Pull du code..."
git fetch origin main
git reset --hard origin/main

# 5. Installer les dependances
echo "Installation des dependances..."
composer install --no-dev --optimize-autoloader --no-interaction

# 6. Executer les migrations
echo "Migrations..."
php bin/console doctrine:migrations:migrate --no-interaction

# 7. Vider et prechauffer le cache
echo "Cache..."
php bin/console cache:clear --env=prod --no-debug
php bin/console cache:warmup --env=prod --no-debug

# 8. Compiler les assets (si applicable)
if [ -f "package.json" ]; then
    echo "Compilation des assets..."
    npm ci
    npm run build
fi

# 9. Permissions
echo "Permissions..."
sudo chown -R www-data:www-data var/
sudo chmod -R 775 var/

# 10. Redemarrer PHP-FPM (vider OPcache)
echo "Redemarrage PHP-FPM..."
sudo systemctl restart php8.3-fpm

# 11. Sortir du mode maintenance
rm -f public/maintenance.flag
echo "Mode maintenance desactive."

echo "=== Deploiement termine avec succes ==="
\`\`\`

\`\`\`bash
# Rendre le script executable
chmod +x deploy.sh

# Executer le deploiement
./deploy.sh
\`\`\`

### Gestion du mode maintenance

\`\`\`php
// src/EventSubscriber/MaintenanceSubscriber.php
class MaintenanceSubscriber implements EventSubscriberInterface
{
    public function __construct(private string $projectDir) {}

    public static function getSubscribedEvents(): array
    {
        return [RequestEvent::class => ['onKernelRequest', 512]];
    }

    public function onKernelRequest(RequestEvent $event): void
    {
        if (!$event->isMainRequest()) {
            return;
        }

        if (file_exists($this->projectDir . '/public/maintenance.flag')) {
            $event->setResponse(new Response(
                '<h1>Maintenance en cours</h1><p>Le site sera de retour dans quelques minutes.</p>',
                Response::HTTP_SERVICE_UNAVAILABLE,
                ['Retry-After' => 300]
            ));
        }
    }
}
\`\`\`

### Deploiement zero-downtime avec liens symboliques

\`\`\`bash
#!/bin/bash
# deploy-symlink.sh - Zero-downtime deployment

APP_BASE="/var/www/monsite"
RELEASES_DIR="$APP_BASE/releases"
SHARED_DIR="$APP_BASE/shared"
CURRENT_LINK="$APP_BASE/current"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
RELEASE_DIR="$RELEASES_DIR/$TIMESTAMP"

# Structure :
# /var/www/monsite/
# ├── current -> releases/20260315_120000/  (lien symbolique)
# ├── releases/
# │   ├── 20260315_120000/
# │   ├── 20260314_100000/
# │   └── ...
# └── shared/
#     ├── .env.local
#     ├── var/log/
#     └── public/uploads/

# 1. Creer le repertoire de la release
mkdir -p "$RELEASE_DIR"
cd "$RELEASE_DIR"

# 2. Cloner le code
git clone --depth 1 git@github.com:user/monsite.git .

# 3. Liens symboliques vers les fichiers partages
ln -sf "$SHARED_DIR/.env.local" .env.local
ln -sf "$SHARED_DIR/var/log" var/log
ln -sf "$SHARED_DIR/public/uploads" public/uploads

# 4. Installer et compiler
composer install --no-dev --optimize-autoloader
php bin/console cache:clear --env=prod

# 5. Basculer le lien symbolique (operation atomique)
ln -sfn "$RELEASE_DIR" "$CURRENT_LINK"

# 6. Redemarrer PHP-FPM
sudo systemctl restart php8.3-fpm

# 7. Garder les 5 dernieres releases
cd "$RELEASES_DIR"
ls -t | tail -n +6 | xargs rm -rf

echo "Deploiement reussi : $TIMESTAMP"
\`\`\`

Le basculement du lien symbolique est une operation atomique : il n'y a aucun temps d'arret entre l'ancienne et la nouvelle version.`
      },
      {
        title: 'CI/CD et monitoring',
        content: `L'integration continue (CI) et le deploiement continu (CD) automatisent les tests et le deploiement a chaque push de code. Le monitoring surveille la sante de l'application en production.

### GitHub Actions pour CI/CD

\`\`\`yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest

    services:
      mysql:
        image: mysql:8.0
        env:
          MYSQL_ROOT_PASSWORD: root
          MYSQL_DATABASE: test_db
        ports:
          - 3306:3306
        options: --health-cmd="mysqladmin ping" --health-interval=10s --health-timeout=5s --health-retries=5

    steps:
      - uses: actions/checkout@v4

      - name: Setup PHP
        uses: shivammathur/setup-php@v2
        with:
          php-version: '8.3'
          extensions: pdo_mysql, intl, zip, gd
          coverage: xdebug

      - name: Cache Composer
        uses: actions/cache@v4
        with:
          path: vendor
          key: composer-\${{ hashFiles('composer.lock') }}

      - name: Install dependencies
        run: composer install --no-progress

      - name: Create database
        run: |
          php bin/console doctrine:database:create --env=test
          php bin/console doctrine:migrations:migrate --no-interaction --env=test

      - name: Run tests
        run: php bin/phpunit --coverage-clover coverage.xml
        env:
          DATABASE_URL: "mysql://root:root@127.0.0.1:3306/test_db"

      - name: Check code quality
        run: vendor/bin/php-cs-fixer fix --dry-run --diff

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'

    steps:
      - name: Deploy to server
        uses: appleboy/ssh-action@master
        with:
          host: \${{ secrets.SERVER_HOST }}
          username: \${{ secrets.SERVER_USER }}
          key: \${{ secrets.SSH_PRIVATE_KEY }}
          port: 22
          script: |
            cd /var/www/monsite
            ./deploy.sh
\`\`\`

### Monitoring avec les outils Symfony

\`\`\`bash
# Installer le composant de monitoring
composer require symfony/stopwatch

# Verifier la sante de l'application
php bin/console about
\`\`\`

### Logs en production

\`\`\`yaml
# config/packages/prod/monolog.yaml
monolog:
    handlers:
        main:
            type: fingers_crossed
            action_level: error
            handler: nested
            excluded_http_codes: [404, 405]
        nested:
            type: rotating_file
            path: '%kernel.logs_dir%/%kernel.environment%.log'
            level: info
            max_files: 14
        console:
            type: console
            process_psr_3_messages: false
            channels: ['!event', '!doctrine']
\`\`\`

### Supervision avec systemd

\`\`\`ini
# /etc/systemd/system/messenger-worker.service
[Unit]
Description=Symfony Messenger Worker
After=network.target mysql.service

[Service]
Type=simple
User=www-data
WorkingDirectory=/var/www/monsite
ExecStart=/usr/bin/php /var/www/monsite/bin/console messenger:consume async --time-limit=3600 --memory-limit=128M
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
\`\`\`

\`\`\`bash
# Activer et demarrer le service
sudo systemctl enable messenger-worker
sudo systemctl start messenger-worker
sudo systemctl status messenger-worker
\`\`\`

### Checklist de securite en production

1. **HTTPS obligatoire** : certificat SSL via Let's Encrypt
2. **Headers de securite** : HSTS, X-Frame-Options, CSP dans Nginx
3. **APP_DEBUG=0** : jamais de mode debug en production
4. **Firewall** : limiter les ports ouverts (22, 80, 443)
5. **Mise a jour** : patcher regulierement le serveur et les dependances
6. **Backups** : sauvegardes automatiques quotidiennes de la BDD
7. **Monitoring** : alertes en cas d'erreur 500 ou de temps de reponse eleve
8. **Rate limiting** : limiter les requetes par IP pour prevenir les abus

\`\`\`bash
# Cron de backup quotidien
# /etc/cron.d/backup-monsite
0 3 * * * www-data mysqldump -u app -p'password' production_db | gzip > /var/backups/db_$(date +\\%Y\\%m\\%d).sql.gz
0 4 * * * www-data find /var/backups/ -name "db_*.sql.gz" -mtime +30 -delete
\`\`\``
      }
    ]
  },
]
