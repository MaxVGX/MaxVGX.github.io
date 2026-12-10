# Portfolio de Max Vignaux

Site personnel : **https://maxvgx.github.io**

- Construit avec [Astro](https://astro.build) (site statique, très peu de JavaScript).
- Hébergé gratuitement sur **GitHub Pages**, publié automatiquement par **GitHub Actions**.
- Contenu modifiable sans code depuis **https://maxvgx.github.io/admin/** grâce à [Sveltia CMS](https://sveltiacms.app).

---

## 1. Lancer le site sur votre ordinateur

Prérequis (une seule fois) :
1. Installer **Node.js 22.23 ou plus récent** (version « LTS ») : https://nodejs.org
2. Installer **Git** : https://git-scm.com

Puis, dans un terminal ouvert dans le dossier du projet :

```bash
npm install        # installe les dépendances (la première fois seulement)
npm run dev        # lance le site en local
```

Ouvrez ensuite **http://localhost:4321** dans votre navigateur. Chaque modification d'un fichier
s'affiche immédiatement. `Ctrl + C` dans le terminal pour arrêter.

Autres commandes utiles :

| Commande          | Effet                                                         |
| ----------------- | ------------------------------------------------------------- |
| `npm run build`   | Construit la version finale du site dans le dossier `dist/`   |
| `npm run preview` | Affiche localement la version construite (après `build`)     |

> Pour récupérer les modifications faites en ligne depuis /admin avant de travailler en local :
> `git pull`.

---

## 2. Se connecter à l'administration (/admin)

L'administration enregistre vos modifications directement dans le dépôt GitHub. Pour cela, elle a
besoin d'un **jeton d'accès personnel GitHub** (un mot de passe à usage limité). Il n'est stocké
que dans votre navigateur : **jamais dans le dépôt**.

### 2.1 Créer le jeton (une fois, puis à chaque expiration)

1. Sur GitHub, cliquez sur votre photo (en haut à droite) → **Settings**.
2. Tout en bas du menu de gauche : **Developer settings** → **Personal access tokens** →
   **Fine-grained tokens** → **Generate new token**.
3. Remplissez :
   - **Token name** : `Portfolio admin`
   - **Expiration** : 90 jours (recommandé ; vous en recréerez un à l'expiration)
   - **Repository access** : **Only select repositories** → choisissez `MaxVGX/MaxVGX.github.io`
   - **Permissions** → **Repository permissions** → **Contents** : **Read and write**
     (« Metadata : Read-only » s'ajoute tout seul). Ne cochez rien d'autre.
4. Cliquez sur **Generate token**, puis **copiez le jeton** (il commence par `github_pat_`).
   GitHub ne l'affichera plus jamais.

> Astuce : depuis l'écran de connexion de /admin, le lien proposé par Sveltia ouvre directement
> la page de création de jeton avec les bonnes permissions présélectionnées.

### 2.2 Se connecter

1. Ouvrez **https://maxvgx.github.io/admin/**
2. Cliquez sur **Sign In with Token**, collez le jeton, validez.

Le navigateur s'en souvient. Sur un ordinateur partagé, déconnectez-vous (menu en haut à droite)
après usage. Si vous perdez le jeton ou pensez qu'il a fuité : supprimez-le dans GitHub
(**Settings → Developer settings → Fine-grained tokens**) et créez-en un nouveau.

> **Sécurité** : activez la double authentification (2FA) sur votre compte GitHub :
> **Settings → Password and authentication → Enable two-factor authentication**.

En local, l'administration est disponible sur **http://localhost:4321/admin/index.html**
(attention : elle modifie quand même le dépôt en ligne).

---

## 3. Ce qui se modifie dans /admin

| Menu                                  | Contenu                                                       |
| ------------------------------------- | ------------------------------------------------------------- |
| **Projets**                           | Créer, modifier, supprimer des projets, avec leurs images     |
| **Pages et réglages → Réglages généraux** | Nom, titre, email, LinkedIn, GitHub, **CV**, image de partage |
| **Pages et réglages → Accueil**       | Accroche, présentation, repères, libellés des boutons         |
| **Pages et réglages → Compétences**   | Domaines et compétences                                       |
| **Pages et réglages → Parcours**      | Étapes de la frise (formation, expériences, objectif)         |
| **Pages et réglages → Contact**       | Texte de la page contact et disponibilité                     |

---

## 4. Ajouter un projet

1. Dans /admin : **Projets** → **New Projet** (ou « Nouveau »).
2. Remplissez les champs :
   - **Titre**, **Date** (sert à trier), **Contexte** (Entreprise / IUT / Perso).
   - **Technologies** : une par ligne, **toujours écrites de la même façon**
     (ex. `Siemens TIA Portal`, `Modbus TCP`). C'est ce qui alimente les filtres de la page
     Projets et les liens de la page Compétences.
   - **Résumé court** : 1 à 2 phrases, affichées sur la carte.
   - **Image de couverture** (paysage, idéalement 16:9) + son **texte alternatif**.
   - **Mis en avant** : cochez pour qu'il apparaisse sur l'accueil (3 maximum affichés).
   - Les **6 sections** : Contexte, Problème ou objectif, Ma démarche, Ce que j'ai réalisé,
     Résultats, Ce que j'en retiens.
   - **Galerie** (facultatif) : images + texte alternatif + légende.
   - **Vidéo YouTube** (facultatif) : collez simplement le lien de la vidéo.
   - **Brouillon** : cochez pour enregistrer sans publier sur le site.
3. Cliquez sur **Save** (Enregistrer). Le site se met à jour automatiquement (voir §6).

Les images envoyées sont rangées à côté du projet et **optimisées automatiquement** au moment de
la publication (redimensionnement, format WebP, chargement différé). Vous pouvez envoyer des
photos en haute résolution.

> **Confidentialité** : tant que votre employeur ne l'a pas validé, ne publiez ni nom de client,
> ni capture d'écran de projet client.

Pour supprimer les projets d'exemple : ouvrez chaque projet **[EXEMPLE]** → menu **⋯** → **Delete**.
Supprimez-les seulement après avoir ajouté au moins un vrai projet.

---

## 5. Remplacer le CV

1. /admin → **Pages et réglages** → **Réglages généraux** → champ **CV (PDF)**.
2. Envoyez votre nouveau PDF. **Conseil** : nommez-le `cv-max-vignaux.pdf` avant l'envoi, pour
   que le lien de téléchargement reste identique (si un fichier du même nom existe, acceptez de le
   remplacer).
3. **Save**.

---

## 6. Publier, et délai de mise en ligne

Il n'y a **rien d'autre à faire** : chaque enregistrement dans /admin (ou chaque `git push` sur
la branche `main`) déclenche la publication automatique.

- **Délai habituel : 1 à 3 minutes** entre l'enregistrement et l'apparition en ligne.
- Votre navigateur peut garder l'ancienne version en cache : rechargez la page avec
  `Ctrl + F5` (ou `Cmd + Maj + R` sur Mac), ou essayez en navigation privée.
- Suivre la publication : onglet **Actions** du dépôt sur GitHub. Une coche verte = en ligne ;
  une croix rouge = erreur (cliquez dessus pour voir le message, souvent un champ obligatoire vide).
- L'aperçu LinkedIn d'un lien est mis en cache par LinkedIn : pour le rafraîchir, utilisez
  https://www.linkedin.com/post-inspector/

Depuis votre ordinateur :

```bash
git add .
git commit -m "Description de la modification"
git push
```

---

## 7. Organisation du code

```
.github/workflows/deploy.yml   Publication automatique sur GitHub Pages
public/admin/                  Sveltia CMS (index.html + config.yml), non indexé
public/cv/                     CV en PDF
public/images/                 Image d'aperçu pour les partages
src/content/projets/fr/<projet>/index.md   Un dossier par projet (texte + images)
src/content/pages/fr/*.yml     Textes des pages (accueil, compétences, parcours, contact, réglages)
src/content.config.ts          Structure (schéma) des contenus
src/i18n/fr.json               Libellés d'interface (menus, titres des sections…)
src/components/, src/layouts/  Composants visuels
src/pages/                     Pages du site
src/styles/tokens.css          Couleurs, typographies, espacements
```

### Préparer une version anglaise (plus tard)

La structure est prête : les contenus sont rangés par langue (`fr/`). Il faudra ajouter `'en'` dans
`astro.config.mjs`, créer `src/i18n/en.json`, les dossiers `src/content/pages/en/` et
`src/content/projets/en/`, les pages sous `src/pages/en/`, et activer l'i18n dans
`public/admin/config.yml`.
