# Programme de révision — ECF / Soutenance (OtakuVerse)

Objectif : consolider les points théoriques qui reviennent souvent en soutenance DWWM, en lien direct avec OtakuVerse (React/Node/Express/Sequelize/MySQL).

---

## Plan sur 6 jours (1h-1h30/jour)

| Jour | Thème | Durée |
|---|---|---|
| 1 | Mentions légales + RGPD | 1h |
| 2 | Tests automatisés — vocabulaire et pyramide | 1h |
| 3 | Tests unitaires (pratique + kata TDD) | 1h30 |
| 4 | Tests fonctionnels / E2E ("n to n") | 1h |
| 5 | Docker (révision) | 1h |
| 6 | SEO + kata TDD de révision | 1h |

---

## Jour 1 — Mentions légales & RGPD

### Mentions légales (obligatoires sur tout site en France)
Un site doit afficher, en général via une page "Mentions légales" :
- **Éditeur du site** : nom/raison sociale, adresse, SIRET, forme juridique (pour toi : ton auto-entreprise, SIRET 10462946400017)
- **Directeur de publication** (souvent toi si auto-entrepreneur)
- **Hébergeur** : nom, adresse, contact (obligatoire même si c'est une plateforme gratuite type Vercel/OVH)
- **Contact** : email ou formulaire

Base légale : loi n°2004-575 (LCEN), article 6-III.

### RGPD (Règlement Général sur la Protection des Données)
Les 6 principes clés à savoir citer en soutenance :
1. **Licéité, loyauté, transparence** — l'utilisateur sait ce qui est collecté et pourquoi
2. **Finalité déterminée** — on ne collecte que pour un usage précis (ex : email pour l'auth, pas pour du marketing sans consentement)
3. **Minimisation des données** — ne demander que le strict nécessaire
4. **Exactitude** — droit de rectification
5. **Limitation de la conservation** — durée de rétention définie
6. **Intégrité et confidentialité** — sécurité (hash des mots de passe, HTTPS, JWT en cookie httpOnly)

Droits de l'utilisateur à connaître : accès, rectification, effacement ("droit à l'oubli"), opposition, portabilité.

**Pour OtakuVerse, questions probables du jury :**
- "Comment gérez-vous les mots de passe ?" → hashage (bcrypt), jamais en clair
- "Où sont stockées les données ?" → préciser hébergeur BDD
- "Que se passe-t-il si un utilisateur supprime son compte ?" → anticiper une vraie réponse (cascade delete ? anonymisation ?)
- "Avez-vous une politique de confidentialité distincte des mentions légales ?" → RGPD ≠ mentions légales, ce sont deux documents différents

**Check personnel :** as-tu une page "Politique de confidentialité" ET une page "Mentions légales" séparées sur OtakuVerse ? Si non, c'est un point facile à ajouter avant la soutenance.

---

## Jour 2 — Tests automatisés : vocabulaire et pyramide

### La pyramide des tests
```
        /\
       /E2E\        <- peu nombreux, lents, coûteux
      /------\
     /Fonctio-\     <- tests d'intégration / API
    /  nnels   \
   /------------\
  /   Unitaires  \  <- nombreux, rapides, isolés
 /----------------\
```

### Vocabulaire à maîtriser
- **Test unitaire** : teste une fonction/méthode isolée (mock des dépendances)
- **Test d'intégration** : teste l'interaction entre plusieurs modules (ex : contrôleur + modèle Sequelize + BDD de test)
- **Test fonctionnel / E2E (end-to-end)** : simule un parcours utilisateur complet, du front à la BDD
- **Assertion** : vérification (`expect(x).toBe(y)`)
- **Mock / Stub / Spy** : doublures de test
  - Mock : remplace une dépendance et vérifie qu'elle est appelée correctement
  - Stub : remplace une dépendance en renvoyant une valeur fixe
  - Spy : observe les appels sans changer le comportement
- **Couverture de code (coverage)** : % de lignes exécutées par les tests

### Outils courants dans ta stack
- **Jest** ou **Vitest** : framework de test JS
- **Supertest** : tester une API Express (requêtes HTTP simulées)
- **React Testing Library** : tester des composants React côté utilisateur
- **Cypress / Playwright** : tests E2E navigateur réel

**Check personnel :** as-tu des tests écrits sur OtakuVerse actuellement ? Si peu ou pas, prépare 2-3 tests simples (ex : un test unitaire sur une fonction utilitaire, un test Supertest sur une route d'auth) pour pouvoir en montrer en soutenance.

---

## Jour 3 — Tests unitaires + pratique TDD

### Le cycle TDD (Test-Driven Development)
**Red → Green → Refactor**
1. **Red** : écrire un test qui échoue (la fonctionnalité n'existe pas encore)
2. **Green** : écrire le code minimum pour faire passer le test
3. **Refactor** : nettoyer le code sans casser le test

### Pourquoi le jury aime le TDD
Ça montre une démarche qualité, une capacité à découper un besoin en petites étapes vérifiables — même si tu ne l'as pas pratiqué à 100% sur OtakuVerse, savoir l'expliquer et le démontrer sur un mini-exemple est très valorisé.

### Katas recommandés pour t'entraîner (15-30 min chacun)
Un kata = exercice court pour s'exercer à une pratique précise, à refaire plusieurs fois pour prendre le réflexe.

1. **FizzBuzz** — le plus simple, pour prendre le rythme Red/Green/Refactor
2. **String Calculator** — très utilisé en formation, progressif (addition de nombres dans une string)
3. **Roman Numerals** — bon exercice de règles métier simples
4. **Leap Year** (année bissextile) — logique conditionnelle simple
5. **Bowling Game Kata** — un cran au-dessus, bon pour SOLID + TDD

Catalogues utiles à consulter :
- kata-log.rocks (catalogue de katas classés par thème : TDD, SOLID, refactoring)
- tddbuddy.com/katas (catalogue avec descriptions courtes par kata)
- Il existe aussi un dépôt francophone d'entraînement TDD sur GitHub avec des exercices progressifs en français si tu préfères pratiquer dans ta langue.

**Exercice concret pour aujourd'hui :** fais le kata **String Calculator** en JS avec Jest, en respectant strictement Red → Green → Refactor à chaque étape. Ça se fait en 20-30 min et ça te donnera un exemple concret à raconter en soutenance ("j'ai pratiqué le TDD sur un kata pour renforcer ma méthode").

---

## Jour 4 — Tests fonctionnels / E2E ("n to n")

Si par "n to n" tu penses aux tests **de bout en bout (end-to-end / E2E)** qui couvrent tout le parcours (front → API → BDD → retour front), voici l'essentiel :

### Différence test fonctionnel vs test E2E
- **Test fonctionnel** : vérifie qu'une fonctionnalité répond au besoin métier (peut être fait au niveau API sans navigateur, ex : "l'utilisateur peut s'inscrire")
- **Test E2E** : simule l'utilisateur réel dans un vrai navigateur (clic, saisie, navigation)

### Exemple de scénario E2E pour OtakuVerse
1. L'utilisateur arrive sur la page d'accueil
2. Il clique sur "S'inscrire", remplit le formulaire
3. Il est redirigé et connecté automatiquement
4. Il ajoute un item à ses favoris
5. Il se déconnecte, se reconnecte, vérifie que le favori est toujours là

### Outils
- **Cypress** : très utilisé, bonne DX, dashboard visuel
- **Playwright** : plus récent, multi-navigateurs, rapide

### Ce que le jury attend
- Que tu saches expliquer **pourquoi** on limite les tests E2E (lents, fragiles, coûteux à maintenir) et qu'on les réserve aux parcours critiques (inscription, connexion, paiement...)
- Un exemple concret, même non automatisé formellement : un plan de test manuel structuré peut suffire si tu n'as pas eu le temps d'automatiser

**Check personnel :** prépare au moins un scénario de test fonctionnel écrit noir sur blanc pour un parcours clé d'OtakuVerse (inscription/connexion), même si ce n'est pas codé en Cypress.

---

## Jour 5 — Docker (révision)

### Concepts clés à pouvoir réexpliquer
- **Image** : modèle figé (recette) d'un environnement
- **Conteneur** : instance en cours d'exécution d'une image
- **Dockerfile** : fichier décrivant comment construire l'image (base, dépendances, commande de démarrage)
- **docker-compose** : orchestrer plusieurs conteneurs liés (ex : back + BDD MySQL + front)
- **Volume** : persistance de données en dehors du conteneur (indispensable pour MySQL, sinon les données disparaissent au redémarrage)
- **Réseau Docker** : les conteneurs communiquent entre eux par leur nom de service (ex : le back se connecte à `mysql://db:3306` et non `localhost`)

### Exemple de structure pour un projet type OtakuVerse
```yaml
services:
  backend:
    build: ./backend
    ports: ["3000:3000"]
    depends_on: [db]
  frontend:
    build: ./frontend
    ports: ["5173:5173"]
  db:
    image: mysql:8
    volumes: ["db_data:/var/lib/mysql"]
    environment:
      MYSQL_DATABASE: otakuverse
volumes:
  db_data:
```

### Questions probables en soutenance
- "Pourquoi Docker plutôt qu'une install manuelle ?" → reproductibilité, isolation, portabilité (marche pareil sur ta machine, en prod, chez un collègue)
- "As-tu conteneurisé OtakuVerse ?" → si oui, sache expliquer ton `Dockerfile` ligne par ligne ; si non, prépare une réponse honnête ("pas fait faute de temps, mais voici comment je m'y prendrais")

---

## Jour 6 — SEO

### Les bases à connaître pour une appli React/Node
- **Balises meta essentielles** : `<title>`, `<meta name="description">`, `<meta property="og:...">` (Open Graph pour le partage réseaux sociaux)
- **Structure sémantique HTML** : un seul `<h1>` par page, hiérarchie logique des titres, balises `<nav>`, `<main>`, `<article>`
- **Problème classique des SPA React** : le contenu est généré en JS côté client → les moteurs de recherche peuvent avoir du mal à l'indexer
  - Solutions : **SSR** (Server-Side Rendering, ex : Next.js), ou **pré-rendu**, ou au minimum des meta tags dynamiques via une lib comme `react-helmet`
- **Sitemap.xml et robots.txt** : indiquer aux moteurs quelles pages indexer
- **Performance** : temps de chargement = critère de ranking (Core Web Vitals : LCP, CLS, INP)
- **URLs propres** : `/anime/naruto` plutôt que `/item?id=42` (tu le fais déjà avec le slugify sur OtakuVerse, bon point à mentionner)
- **Alt text sur les images** : accessibilité + SEO

**Check personnel :** OtakuVerse étant une SPA React classique (Vite, pas de SSR), le point faible SEO à assumer en soutenance est l'indexation limitée par les moteurs de recherche. Tu peux dire que tu en as conscience et citer Next.js/SSR comme piste d'amélioration future — c'est exactement le genre de recul que le jury apprécie.

### Révision finale du jour
Refais un kata TDD (ex: **Roman Numerals** ou **Leap Year**) pour arriver frais en soutenance sur ce réflexe Red/Green/Refactor, et relis ce document en entier une dernière fois.

---

## Checklist finale avant soutenance

- [ ] Page mentions légales à jour et complète
- [ ] Page politique de confidentialité / RGPD séparée
- [ ] Mots de passe hashés (bcrypt), jamais en clair — sais l'expliquer
- [ ] Au moins 2-3 tests unitaires démontrables (Jest/Supertest)
- [ ] Un scénario de test fonctionnel/E2E écrit, même non automatisé
- [ ] Docker : Dockerfile/docker-compose expliqué ligne par ligne (si présent)
- [ ] Un exemple SEO concret (balises meta, sitemap, ou piste SSR si non fait)
- [ ] 2-3 katas TDD pratiqués pour être à l'aise avec le vocabulaire Red/Green/Refactor
