# Proxi App × Scrum — Récapitulatif des 19 slides

**Projet :** Proxi App — marketplace mobile de quartier (clients · commerçants · livreurs)
**Équipe :** ELMAHI Ayyoub · MARDHI Ilyas · ZAMMOURI Zakaria
**Document de référence :** `Document (2).pdf` — EHEIM, Management S1, Mme EL KADIRI KORAIBA (5 questions, présentation orale 10–12 min)
**Format :** présentation HTML 16:9 (stage 1600 × 900) + PDF 19 pages + PowerPoint 19 slides (16:9, transitions incluses)
**Durée cible :** 11 min 20 s (marge de 40 s pour rester sous 12 min)
**Règle éditoriale :** fragments courts, 45–70 mots visibles maximum par slide selon la densité du tableau (hors en-tête numéroté et barre de navigation), beaucoup d'espace blanc, visuel dominant, aucun layout identique deux fois de suite.

---

## Réponse aux 5 questions du professeur

| Question du document | Slides | Présentateur(s) | Réponse en une phrase | Preuves montrées |
| --- | --- | --- | --- | --- |
| **Q1 · Présentation du projet** — objectif et fonctionnalités | 03 → 04 | Ayyoub | Proxi App rapproche habitants et commerces de proximité via une seule app mobile à trois espaces : client, commerçant, livreur. | Product Goal, principes, captures réelles des 3 espaces |
| **Q2 · Choix de la méthodologie** — laquelle, pourquoi, en quoi adaptée | 05 | Ayyoub | Scrum a été choisi plutôt qu'une cascade / un cycle en V : périmètre évolutif, retours fréquents toutes les 2 semaines, petite équipe de 3. | Comparaison cascade / Scrum, 3 raisons, rythme des sprints |
| **Q3 · Journal de bord** — rôles, tâches, planification, suivi, réunions, adaptation | 06 → 14 | Ilyas (06 → 10) puis Zakaria (11 → 14) | Rôles croisés, backlog de 12 stories / 58 pts, 3 sprints de 2 semaines + Sprint 0, rituels hebdomadaires, burndown et vélocité, 3 ajustements en route. | Rôles, répartition, backlog, timeline, tableau de bord, semaine de rituels, burndown, adaptation, tests & démo |
| **Q4 · Difficultés et apports de la méthodologie** | 15 → 16 | Tour de table (15) puis Zakaria (16) | Trois obstacles vécus (accès multi-rôles, données de démo, setup Expo) et trois apports concrets de Scrum (cap clair, blocages levés vite, moins de silos). | Cartes difficulté → réponse Scrum, synthèse 58 pts / 3 sur 3 / 0 report |
| **Q5 · Bilan et apprentissages** — appris, compétences, à refaire | 17 → 19 | Tous les trois | Un apprentissage et une compétence par membre, une amélioration concrète par membre, puis perspectives du produit. | Bilan par membre, « Si c'était à refaire », roadmap de la suite |

---

## Fichiers livrés

| Fichier | Rôle |
| --- | --- |
| `presentation/index.html` | Deck autonome : 19 slides, sprite d'icônes SVG inline, notes orateur dans `data-note` |
| `presentation/styles.css` | Design system, animations, mockups mobiles, styles des 8 nouvelles slides, mode `still`, impression / PDF |
| `presentation/app.js` | Navigation clavier, points, compteur dynamique `/ 19`, barre de progression, notes, plein écran, mise à l'échelle 16:9 |
| `presentation/Proxi-Scrum-Presentation.pdf` | Export 19 pages, 1200 × 675,12 pt (16:9), sans marge |
| `presentation/Proxi-Scrum-Presentation.pptx` | Export PowerPoint 19 slides 16:9, visuels 3200 × 1800, notes orateur, présentateurs et **transitions natives** (7,8 Mo) |
| `presentation/assets/logo-proxi.png` | Logo officiel copié à l'identique (`Frontend/assets/images/logo-proxi.png`, 1254 × 1254 px) |
| `presentation/assets/screens/` | Captures réelles de l'application Expo web |
| `presentation/assets/photos/` | Photos d'illustration réelles |
| `presentation/assets/fonts/` | Sora (titres) et Manrope (texte), fichiers `.woff2` locaux |

### Ouvrir et présenter

1. Ouvrir `presentation/index.html` dans Edge, Chrome ou Firefox (double-clic).
2. `←` `→` / `Espace` / `Page ↑ ↓` : naviguer · `Début` / `Fin` : première / dernière slide · **clic sur un point** en bas à droite.
3. `N` : afficher / masquer les notes orateur · `F` : plein écran · `Échap` : fermer les notes.
4. Glisser horizontalement (tactile / souris) pour changer de slide.
5. URL directe : `index.html?slide=10` ou ancre `index.html#10`.
6. Captures propres pour la mise en page : `index.html?slide=10&still=1` (animations désactivées, état final forcé).
7. PDF : `Ctrl+P` → format paysage, marges « aucune », graphiques d'arrière-plan activés (ou utiliser le PDF fourni).
8. PowerPoint : ouvrir `presentation/Proxi-Scrum-Presentation.pptx` — chaque slide est une image haute définition (fidélité visuelle du deck), avec titre, présentateur et notes orateur dans le volet « Notes ». Les transitions sont déjà appliquées (volet **Transitions** de PowerPoint). Pour modifier du texte, éditer le HTML/CSS puis régénérer le PDF et le PPTX.

### Répartition des prises de parole

| Slides | Présentateur(s) | Casquette | Partie |
| --- | --- | --- | --- |
| 01 | Tous les trois | Ouverture | Accueil et annonce du plan |
| 02 → 05 | Ayyoub — ELMAHI Ayyoub | Product Owner & Dev Client | Plan, Q1 projet, Q2 méthodologie |
| 06 → 10 | Ilyas — MARDHI Ilyas | Dev Livreur & référent Backlog | Q3 : rôles, tâches, backlog, planification, tableau de bord |
| 11 → 14 | Zakaria — ZAMMOURI Zakaria | Scrum Master & Dev Commerçant | Q3 : réunions, suivi, adaptation, qualité & démo |
| 15 | Tour de table : Ayyoub, Ilyas, Zakaria | Chacun sa difficulté | Q4 : difficultés et réponses Scrum |
| 16 | Zakaria — ZAMMOURI Zakaria | Scrum Master & Dev Commerçant | Q4 : apports de la méthodologie |
| 17 → 19 | Tous les trois | Bilan & clôture | Q5 : apprentissages, à refaire, perspectives |

> **Répartition des modules :** Ayyoub développe le **parcours client** (24 pts, 5 stories) ; Zakaria développe l'**espace commerçant** (18 pts, 4 stories) ; Ilyas développe l'**espace livreur** (16 pts, 3 stories) et porte le backlog. Chacun anime sa partie Scrum : Ayyoub porte la vision, le backlog et la revue ; Ilyas outille le backlog et la planification ; Zakaria veille aux cérémonies, au suivi et à la qualité.

Chaque slide porte en en-tête son numéro, son libellé de section (`Q1` à `Q5`), le présentateur (avatar à initiales + nom + rôle) et le logo officiel.

---

## Minutage conseillé (11 min 20 s)

| Séquence | Slides | Durée | Repère temps |
| --- | --- | --- | --- |
| Ouverture + plan | 01 → 02 | 0:40 | 0:00 → 0:40 |
| Q1 · Projet (objectif + fonctionnalités) | 03 → 04 | 1:10 | 0:40 → 1:50 |
| Q2 · Choix de Scrum | 05 | 0:50 | 1:50 → 2:40 |
| Q3 · Rôles, backlog, planning, tableau de bord (Ilyas) | 06 → 10 | 3:00 | 2:40 → 5:40 |
| Q3 · Réunions, suivi, adaptation, qualité (Zakaria) | 11 → 14 | 2:30 | 5:40 → 8:10 |
| Q4 · Difficultés + apports | 15 → 16 | 1:30 | 8:10 → 9:40 |
| Q5 · Bilan, à refaire, conclusion | 17 → 19 | 1:40 | 9:40 → 11:20 |

> Marge de 40 s avant la limite des 12 min : ne pas ajouter d'exemple hors support ; les notes orateur contiennent déjà le script.

---

## Détail des 19 slides

### Slide 01 — Ouverture

- **Présentateur :** Tous les trois (ouverture)
- **Titre :** **Proxi App** — *Le quartier, à portée de main.*
- **Contenu :** « Projet Scrum · Application mobile » · « Une marketplace mobile qui relie clients, commerçants et livreurs. » · pills `EA` ELMAHI Ayyoub · `MI` MARDHI Ilyas · `ZA` ZAMMOURI Zakaria · « 4,8 / 5 » ★★★★★ « note livreur » · « Livraison fluide · Trois espaces, une app » · « Client · Commerçant · Livreur » · pied « Faites défiler · 19 slides ».
- **Visuel :** hero sombre, plan de rue SVG, trois téléphones inclinés (`client-home.png` devant, `merchant-orders.png` et `driver-deliveries.png` derrière), logo en pastille, titre « Proxi » blanc + « App » orange.
- **Notes orateur :** « Bonjour à tous. Nous sommes Ayyoub, Ilyas et Zakaria. Nous présentons Proxi App, une marketplace mobile qui relie clients, commerçants et livreurs d'un même quartier. Notre présentation suit les cinq questions du document : le projet, le choix de Scrum, notre journal de bord, les difficultés et les apports de la méthode, puis notre bilan. Chacun présente sa partie. »

### Slide 02 — Plan / sommaire

- **Présentateur :** Ayyoub — *Product Owner & Dev Client*
- **Titre :** **Cinq questions, trois voix.**
- **Contenu :** « Le plan, question par question. » · badges « 5 questions » · « 10–12 min » · les 5 lignes du sommaire :
  - `01` **Présentation du projet** — Objectif & fonctionnalités — Ayyoub
  - `02` **Choix de la méthodologie** — Pourquoi Scrum — Ayyoub
  - `03` **Journal de bord** — Rôles, sprints, réunions — Ilyas + Zakaria (ligne mise en avant sur fond forêt)
  - `04` **Difficultés & apports** — Obstacles & travail d'équipe — Zakaria + tour de table
  - `05` **Bilan & apprentissages** — Appris & à refaire — Tous les trois
  - Pied : « Preuves : backlog, planning, burndown, captures. » · « 19 slides · 3 prises de parole »
- **Visuel :** slide claire, grand titre à gauche, badges, cinq lignes horizontales à droite avec pastilles d'avatar ; ligne 03 en surbrillance forêt.
- **Notes orateur :** « Notre plan suit exactement les cinq questions du document. Ayyoub présente le projet et le choix de la méthodologie. Ilyas déroule le journal de bord : rôles, backlog, planification et tableau de suivi. Zakaria poursuit avec les réunions, le suivi de l'avancement, l'adaptation de l'organisation et les difficultés. Enfin, tous les trois partagent le bilan et ce que nous ferions différemment. »

### Slide 03 — Q1 · Objectif du projet

- **Présentateur :** Ayyoub — *Product Owner & Dev Client*
- **Titre :** **Un quartier. Une app. Trois rôles.**
- **Contenu :** lead « Proxi App rapproche les habitants des **commerces de proximité** : commander, gérer, livrer — dans une seule expérience mobile, simple et rapide. » · trois principes : **Proximité** · **Simplicité** · **Confiance** · tag photo « Local & rapide » · carte « 3 rôles connectés · 1 seule application » · tag « Mobile first ».
- **Visuel :** fond clair, photo réelle `shop-grocery.jpg` en arche à droite, halo orange, tuiles de principes avec icônes.
- **Notes orateur :** « Question 1 du document : quel est l'objectif de l'application ? Notre Product Goal tient en une phrase : rapprocher les habitants des commerces de proximité. Proxi App réunit trois rôles dans une seule expérience mobile — le client commande, le commerçant pilote, le livreur exécute — avec trois principes directeurs : proximité, simplicité, confiance. »

### Slide 04 — Q1 · Fonctionnalités principales

- **Présentateur :** Ayyoub — *Product Owner & Dev Client*
- **Titre :** **Trois rôles, une même fluidité.**
- **Contenu :** lead « Une app, trois parcours pensés pour aller vite : commander en quelques taps, piloter son commerce, livrer sans friction. » · **Client** « Explorer · Commander · Suivre » (`client-home.png`) · **Commerçant** « Ventes · Stock · Commandes » (`merchant-orders.png`) · **Livreur** « Courses · Livraison · Gains » (`driver-deliveries.png`).
- **Visuel :** slide sombre à trois colonnes en verre, pastilles d'icônes, téléphones réels de 236 px, numéros d'espace 01 → 03.
- **Notes orateur :** « Les fonctionnalités principales se lisent sur les trois espaces réels de l'application. Côté client, on explore les boutiques, on remplit son panier et on suit sa commande. Côté commerçant, on pilote les commandes, le catalogue et le stock. Côté livreur, on gère sa disponibilité, ses courses et ses gains. Les captures projetées sont de vraies captures de l'app. »

### Slide 05 — Q2 · Choix de la méthodologie

- **Présentateur :** Ayyoub — *Product Owner & Dev Client*
- **Titre :** **Scrum, pour livrer par étapes.**
- **Contenu :** lead « Pas tout figer : livrer, tester, ajuster. » · comparaison **Cascade / cycle en V** « Tout spécifier avant — Besoin figé avant de coder. » vs **Scrum — notre choix** « Livrer, tester, ajuster — Incrément démontrable toutes les 2 semaines. » · « Adapté : 3 espaces, 3 devs, 6 semaines. » · trois raisons : **Périmètre évolutif** (« Trois espaces construits par vagues. ») · **Retours fréquents** (« Démo toutes les 2 semaines. ») · **Petite équipe** (« Rôles clairs, décisions rapides. »).
- **Visuel :** slide claire ; carte comparative à gauche (ancien mode grisé en pointillés / choix Scrum en forêt), trois cartes raisons numérotées à droite, la deuxième teintée orange.
- **Notes orateur :** « Question 2 : quelle méthodologie et pourquoi ? Nous avons choisi Scrum, une méthode agile itérative. Un cycle en V ou une cascade aurait demandé de tout spécifier avant de coder, ce qui ne collait pas à un périmètre encore ouvert. Avec Scrum, nous livrions un incrément testable toutes les deux semaines, nous montrions l'app à chaque démo et nous réajustions le backlog chaque semaine. C'était adapté à notre équipe de trois développeurs et à trois espaces à intégrer. »

### Slide 06 — Q3 · Rôles & casquettes

- **Présentateur :** Ilyas — *Dev Livreur & référent Backlog*
- **Titre :** **Une équipe, trois casquettes.**
- **Contenu :** citation « Trois devs, *une seule roadmap.* » · **ELMAHI Ayyoub** — Product Owner · Dev Client — « Vision, priorités, parcours client. » · **MARDHI Ilyas** — Dev Livreur · Backlog — « Backlog, user stories, parcours livreur. » · **ZAMMOURI Zakaria** — Scrum Master · Dev Commerçant — « Cérémonies, flux, espace commerçant. » · bandeau **Product Owner · Scrum** : « Vision & roadmap » · « Backlog priorisé » · « Revue de sprint ».
- **Visuel :** split photo `team-whiteboard.jpg` à gauche (citation en bas), trois cartes de rôles à droite, bandeau forêt des missions PO.
- **Notes orateur :** « Nous avons réparti les rôles Scrum en tenant compte des modules de l'app. Ayyoub est Product Owner et développeur client : il porte la vision, priorise le backlog et anime la revue de sprint. Zakaria est Scrum Master et développeur commerçant : il veille au rythme, aux cérémonies et à l'espace commerçant. Je suis développeur livreur et référent backlog : je traduis les besoins en user stories et développe le parcours livreur. »

### Slide 07 — Q3 · Répartition des tâches

- **Présentateur :** Ilyas — *Dev Livreur & référent Backlog*
- **Titre :** **Chacun son terrain, un produit commun.** + pilule « 58 pts · 3 espaces »
- **Contenu :**
  - `01` **Ayyoub** — Product Owner · Dev Client — **24 pts** — 5 stories : Compte & rôles · Accueil · Explorer · Panier & checkout · Suivi commande — part 100 % — `client-home.png`
  - `02` **Zakaria** — Scrum Master · Dev Commerçant — **18 pts** — 4 stories : Dashboard · Commandes · Produits · Stock & alertes — part 75 % — `merchant-products.png`
  - `03` **Ilyas** — Dev Livreur · Backlog — **16 pts** — 3 stories : Disponibilité · Livraisons · Historique · Qualité & démo — part 66,7 % — `driver-delivery-detail.png`
- **Visuel :** trois cartes propriétaires sur fond clair, bandeau coloré (forêt / orange / sarcelle), téléphone incliné, liste à coches, barre de répartition.
- **Notes orateur :** « La répartition suit les modules : Ayyoub prend le parcours client, Zakaria l'espace commerçant, et moi l'espace livreur avec la qualité et la démo. Les captures montrent les écrans réellement développés par chacun. On garde une revue croisée pour éviter les silos. »

### Slide 08 — Q3 · Product Backlog

- **Présentateur :** Ilyas — *Dev Livreur & référent Backlog*
- **Titre :** **Un backlog priorisé, pas une liste de souhaits.**
- **Contenu :** lead « **12 user stories**, **4 épics**, **58 points**. Priorité au parcours essentiel : explorer, commander, livrer. » · tuiles **58** points · **12** user stories · **4** épics · épics :
  - `01` **Commander** — 24 pts — Compte · Accueil · Explorer · Panier · Suivi — barre 100 %
  - `02` **Piloter** — 18 pts — Dashboard · Commandes · Produits · Stock — barre 75 %
  - `03` **Livrer** — 11 pts — Courses · Historique — barre 45,8 %
  - `04` **Socle** — 5 pts — Rôles & accès — barre 20,8 %
- **Visuel :** slide claire à deux colonnes : titre + stats à gauche, quatre cartes d'épics avec rang, tags et barres animées à droite.
- **Notes orateur :** « Le backlog compte 12 user stories réparties en 4 épics, pour 58 points. Nous avons priorisé par valeur : le parcours client d'abord, puis le commerçant, le livreur et le socle technique. Chaque story est estimée en points et rattachée à un épic. C'est notre preuve de planification : le backlog a servi de référence à chaque sprint. »

### Slide 09 — Q3 · Planification des sprints

- **Présentateur :** Ilyas — *Dev Livreur & référent Backlog*
- **Titre :** **Trois sprints, un rythme tenu.** + kicker « **3 × 2 semaines** · cadrage »
- **Contenu :** timeline alternée :
  - `S0` — Sprint 0 · 2 jours — **2 j** — **Cadrage** — « Périmètre & backlog. »
  - `S1` — Sprint 1 · 2 semaines — **20 pts** — **Socle & client** — « Parcours client de A à Z. »
  - `S2` — Sprint 2 · 2 semaines — **22 pts** — **Commerçant & livreur** — « Ventes, stock, livraison. »
  - `S3` — Sprint 3 · 2 semaines — **16 pts** — **Qualité & démo** — « Tests, polish, démo finale. »
  - synthèse : **3** sprints · **6** semaines · **58** points · **3** démos.
- **Visuel :** fond forêt, ligne de temps horizontale animée, nœuds S0 → S3, cartes en verre alternées haut/bas, bandeau de synthèse.
- **Notes orateur :** « Nous avons planifié un sprint 0 de cadrage, puis trois sprints de deux semaines. Le sprint 1 construit le socle et le parcours client, le sprint 2 outille le commerçant et le livreur, le sprint 3 est consacré au polish, aux tests et à la démo finale. Chaque sprint se termine par un incrément démontrable. »

### Slide 10 — Q3 · Tableau de bord des tâches

- **Présentateur :** Ilyas — *Dev Livreur & référent Backlog*
- **Titre :** **Un tableau de bord, pas du vague.** + lead « Chaque sprint : un objectif, des tâches, un statut. »
- **Contenu :** tableau de suivi S0 → S3 :
  - `S0` **Cadrage** — 2 jours — Périmètre · Rôles · Backlog — **2 j** — ✓ Livré
  - `S1` **Socle & client** — 2 semaines — Compte & rôles · Accueil · Explorer · Panier — **20 pts** — ✓ Livré
  - `S2` **Commerçant & livreur** — 2 semaines — Dashboard · Commandes · Produits · Stock · Livraisons — **22 pts** — ✓ Livré
  - `S3` **Qualité & démo** — 2 semaines — Tests 3 rôles · Corrections · Démo — **16 pts** — ✓ Livré
  - bandeau sombre : « Burndown mis à jour chaque soir · 12 stories » · « **58 pts** livrés · **0** report ».
- **Visuel :** slide claire, grand tableau blanc à quatre lignes avec badges de sprint colorés, pastilles de tâches, points et statut « Livré » ; bandeau de synthèse forêt en bas.
- **Notes orateur :** « Voici notre tableau de suivi de sprint, la preuve que chaque tâche avait un objectif et un statut. Sprint 0 : deux jours de cadrage avec le périmètre, les rôles et le backlog. Sprint 1 : vingt points pour le socle et le parcours client. Sprint 2 : vingt-deux points pour le commerçant et le livreur. Sprint 3 : seize points pour les tests, les corrections et la démo. Bilan : 58 points livrés, 12 stories, zéro report. Le burndown était mis à jour chaque soir. »

### Slide 11 — Q3 · Réunions & cérémonies

- **Présentateur :** Zakaria — *Scrum Master & Dev Commerçant*
- **Titre :** **Un rythme hebdomadaire, pas des réunions.**
- **Contenu :**
  - **Lundi** — 45 min — **Sprint Planning** — « Choisir & s'engager. »
  - **Mardi** — 15 min — **Daily** — « Hier · aujourd'hui · obstacles. »
  - **Mercredi** — 15 min — **Daily + backlog** — « Réajuster les priorités. »
  - **Jeudi** — 15 min — **Daily** — « Débloquer, avancer. »
  - **Vendredi** — 20 min — **Revue informelle** — « Montrer, ajuster. »
  - carte sombre **Démo + rétrospective** — « Bilan & amélioration. » — badge **S+2**
- **Visuel :** semaine en cinq cartes verticales (numéros fantômes 01 → 05, carte mercredi sauge, vendredi forêt), carte de clôture sombre + photo `team-meeting.jpg`.
- **Notes orateur :** « Comment avons-nous organisé nos réunions ? Le rythme de la semaine est simple et tenu. Lundi, sprint planning de 45 minutes pour choisir et estimer. Mardi, mercredi et jeudi, un daily de 15 minutes ; le mercredi sert aussi à réajuster le backlog. Le vendredi, revue informelle de 20 minutes. Et en fin de sprint, démo et rétrospective. Ces rituels restent courts et utiles. »

### Slide 12 — Q3 · Suivi, burndown & obstacles

- **Présentateur :** Zakaria — *Scrum Master & Dev Commerçant*
- **Titre :** **Mesurer, anticiper, débloquer.** + KPI « **58** pts livrés · **3/3** sprints · **0** report »
- **Contenu :**
  - **Burndown · Sprint 3** — « 16 points engagés » — Idéal pointillé / Réel plein — callout « **0** pt restant · Sprint 3 livré » — **16** engagés · **16** livrés · **0** report
  - **Vélocité** (pts / sprint) : **20** (Sprint 1) · **22** (Sprint 2) · **16** (Sprint 3) — Total **58 pts**
  - **3 obstacles levés** — « Rien d'ouvert » — Setup Expo · Données de démo · Accès multi-rôles
  - bandeau : « Aucun point reporté sur les trois sprints. » · « **3/3** sprints livrés »
- **Visuel :** dashboard clair à deux colonnes : carte burndown SVG (16 → 0 sur J1 → J10, aire dégradée, anneau final), carte vélocité à trois barres, carte obstacles à trois lignes cochées, bandeau sombre de conclusion.
- **Notes orateur :** « Pour piloter, trois signaux simples. Le burndown du sprint 3 est mis à jour chaque soir : 16 points engagés, 16 livrés. La vélocité a été de 20 points, puis 22, puis 16 sur le sprint de finition, soit 58 points au total. Trois obstacles ont été levés : le setup Expo, les données de démo et l'accès multi-rôles. »

### Slide 13 — Q3 · Adaptation de l'organisation

- **Présentateur :** Zakaria — *Scrum Master & Dev Commerçant*
- **Titre :** **On a ajusté le cap en route.** + lead « Trois ajustements concrets. »
- **Contenu :** trois cartes en verre :
  - `01` **Sprint 0 ajouté** — « 2 jours de cadrage avant de coder. »
  - `02` **Mercredi = backlog** — « Priorités réajustées chaque semaine. »
  - `03` **Sprint 3 allégé** — « 16 pts pour tests, polish, démo. »
  - bandeau : « Résultat : **3/3** sprints livrés, **0** report. » · « La méthode s'adapte au réel. »
- **Visuel :** slide sombre, trois grandes cartes vitrées avec icône, numéro fantôme et liseré coloré (orange / feuille / vert clair), bandeau de résultat en bas.
- **Notes orateur :** « Comment avons-nous adapté notre organisation au cours du projet ? Trois décisions concrètes. D'abord, nous avons ajouté un sprint 0 de deux jours pour cadrer le périmètre, les rôles et le backlog avant de coder. Ensuite, le mercredi est devenu notre point de réajustement du backlog avec les retours de la semaine. Enfin, nous avons allégé le sprint 3 à seize points pour garder du temps aux tests, aux corrections et à la démo. Résultat : trois sprints sur trois livrés, zéro report. »

### Slide 14 — Q3 · Qualité, tests & démo

- **Présentateur :** Zakaria — *Scrum Master & Dev Commerçant*
- **Titre :** **Tester comme on livre. Montrer comme on utilise.**
- **Contenu :** chip « Démo » · stats **3** rôles testés · **0** bloquant · **1** démo guidée · lead « Parcours testés sur **trois rôles** : navigation, formulaires, états vides. Démo guidée : commander, préparer, livrer. Corrections intégrées avant chaque revue. » · checks : Parcours critiques · États vides & formulaires · Corrections intégrées · pin-notes « Commande prête » (`merchant-orders.png`) et « Statut clair » (`driver-delivery-detail.png`).
- **Visuel :** photo `courier-package.jpg` pleine hauteur à gauche, stats en verre, deux téléphones réels reliés par une flèche orange, pin-notes façon post-it.
- **Notes orateur :** « La qualité s'est jouée sur les parcours critiques des trois rôles : navigation, formulaires, états vides. Pour la démo, on suit une commande de bout en bout : le client commande, le commerçant prépare, le livreur livre. Les écrans du commerçant et du livreur montrent ce flux en direct. Les corrections étaient intégrées avant chaque revue, ce qui nous a évité les mauvaises surprises. »

### Slide 15 — Q4 · Difficultés & réponses Scrum (tour de table)

- **Présentateur :** Tour de table — Ayyoub, Ilyas, Zakaria
- **Titre :** **Trois obstacles, trois réponses Scrum.**
- **Contenu :** trois cartes, une par membre :
  - **Ayyoub** (Product Owner · Dev Client) — **Accès multi-rôles** — Réponse Scrum : « Revue croisée, tests sur les 3 rôles. »
  - **Ilyas** (Dev Livreur · Backlog) — **Données de démo** — Réponse Scrum : « Stories dédiées, validées en revue. »
  - **Zakaria** (Scrum Master · Dev Commerçant) — **Setup Expo** — Réponse Scrum : « Sprint 0 de cadrage, daily. »
- **Visuel :** slide claire chaude, trois cartes blanches avec liseré coloré, avatar + nom + rôle, icône de difficulté, titre, encart « Réponse Scrum » coché en bas.
- **Notes orateur :** « Question 4 : quelles difficultés avons-nous rencontrées, et comment la méthode nous a-t-elle aidés ? Chacun présente l'obstacle qu'il a le plus vécu. Ayyoub : l'accès multi-rôles, car il fallait tester client, commerçant et livreur sans conflit ; Scrum nous a fait garder une revue croisée et des tests sur les trois rôles. Ilyas : les données de démo, nécessaires pour montrer des parcours crédibles ; elles ont été traitées comme des stories dédiées, validées en revue. Zakaria : le setup Expo, qu'il fallait stabiliser avant de coder ; le sprint 0 de cadrage et le daily ont permis de débloquer vite. »

### Slide 16 — Q4 · Apports de la méthodologie

- **Présentateur :** Zakaria — *Scrum Master & Dev Commerçant*
- **Titre :** **Ce que Scrum a changé pour l'équipe.**
- **Contenu :** trois cartes :
  - **Un cap clair** — « Chaque lundi, le backlog dit quoi faire. »
  - **Des blocages levés vite** — « Le daily de 15 minutes isole l'obstacle. » (carte orange)
  - **Moins de silos** — « La revue croisée relie les trois espaces. »
  - bandeau : « **58 pts** livrés · **3/3** sprints · **0** report » · « Une équipe plus autonome. »
- **Visuel :** slide sombre, trois cartes vitrées (la deuxième orange), icônes boussole / chrono / calques, bandeau de synthèse en bas.
- **Notes orateur :** « Qu'a apporté Scrum à notre organisation et à notre travail d'équipe ? Trois choses. Un cap clair : chaque lundi, le backlog priorisé disait quoi faire. Des blocages levés vite : le daily de quinze minutes suffisait pour isoler l'obstacle et s'y attaquer. Et moins de silos : la revue croisée entre les trois espaces nous a obligés à regarder le produit ensemble. Au final, 58 points livrés, trois sprints sur trois, zéro report. »

### Slide 17 — Q5 · Bilan par membre

- **Présentateur :** Tous les trois — Ayyoub, Ilyas, Zakaria
- **Titre :** **Ce que chacun retient.** + lead « Trois rôles, trois apprentissages. »
- **Contenu :** trois colonnes :
  - **Ayyoub** (Product Owner · Dev Client) — Appris : « Prioriser par valeur, pas par envie. » — Compétence : « Backlog & arbitrage produit. »
  - **Ilyas** (Dev Livreur · référent Backlog) — Appris : « Découper en stories estimables. » — Compétence : « Estimation & planification. »
  - **Zakaria** (Scrum Master · Dev Commerçant) — Appris : « Des rituels courts et utiles. » — Compétence : « Animation & suivi d'équipe. »
- **Visuel :** slide claire, trois cartes verticales avec bandeau coloré (forêt / sarcelle / orange), deux blocs par carte : « Appris » (fond neutre) et « Compétence » (fond teinté).
- **Notes orateur :** « Question 5 : qu'avons-nous appris de cette expérience ? Chacun répond. Ayyoub : j'ai appris à prioriser par valeur et pas par envie, et à défendre un backlog devant l'équipe. Ilyas : j'ai appris à découper un besoin en stories estimables et à tenir une planification réaliste. Zakaria : j'ai appris qu'un rituel court et tenu vaut mieux qu'une longue réunion, et j'ai développé l'animation et le suivi d'équipe. »

### Slide 18 — Q5 · Si c'était à refaire…

- **Présentateur :** Tous les trois — Ayyoub, Ilyas, Zakaria
- **Titre :** **Si c'était à refaire…** + lead « Trois gestes simples, tirés de nos obstacles. »
- **Contenu :** une amélioration par membre :
  - **Ayyoub** — « Tester les 3 rôles dès le Sprint 1. » — tag « Accès multi-rôles »
  - **Ilyas** — « Préparer les données de démo au Sprint 0. » — tag « Données de démo »
  - **Zakaria** — « Garder une marge sur le sprint de finition. » — tag « Sprint 3 allégé »
  - pied : « Même méthode, meilleur tempo. »
- **Visuel :** slide claire chaude, trois grandes lignes horizontales (la deuxième orange clair) avec avatar, rôle, icône, action et tag de rattachement à l'obstacle.
- **Notes orateur :** « Si nous devions recommencer, que ferions-nous différemment ? Chacun a un engagement concret. Ayyoub : tester les trois rôles dès le sprint 1, pour valider le parcours complet plus tôt. Ilyas : préparer les données de démo dès le sprint 0, pour ne pas les improviser en fin de cycle. Zakaria : garder une marge sur le sprint de finition, car nous avons appris qu'il faut du temps pour les tests, les corrections et la démo. Même méthode, meilleur tempo. »

### Slide 19 — Conclusion & perspectives

- **Présentateur :** L'équipe — Ayyoub, Ilyas, Zakaria
- **Titre :** **Prochain arrêt : *votre quartier.*** (« votre quartier. » en orange)
- **Contenu :** « La suite » · lead « **Proxi App** relie déjà trois rôles. Ensuite : paiement en ligne, géolocalisation temps réel, notifications push et pilote commerces partenaires. » · cartes : Paiement en ligne · Géolocalisation temps réel · Notifications push · Pilote commerces partenaires · **Merci.** — ELMAHI Ayyoub · MARDHI Ilyas · ZAMMOURI Zakaria · cartes flottantes « Temps réel » · « Pilote terrain ».
- **Visuel :** fond forêt, blob orange et anneaux, photo `delivery-rider.jpg` en arche, téléphone `client-tracking.png` incliné, badges flottants.
- **Notes orateur :** « Pour conclure : Proxi App relie déjà trois rôles autour d'une expérience fluide, et le socle est prêt. Les prochaines étapes sont claires : paiement en ligne, géolocalisation temps réel, notifications push, puis un pilote avec de vrais commerces partenaires. Merci de votre attention, nous sommes prêts pour vos questions. »

---

## Transitions PowerPoint (PPTX)

Chaque slide du PPTX contient une transition native injectée dans `ppt/slides/slideN.xml` (élément `<p:transition spd="med">` placé après `<p:clrMapOvr>`, conformément à l'ordre du schéma OOXML). Elles sont visibles et modifiables dans le volet **Transitions** de PowerPoint.

| Slide | Transition | Effet | Intention |
| --- | --- | --- | --- |
| 01 | `fade` | Fondu | Ouverture sobre |
| 02 | `push` gauche | Poussée | Entrée dans le plan |
| 03 | `fade` | Fondu | Ouverture Q1 |
| 04 | `push` gauche | Poussée | Enchaînement des 3 espaces |
| 05 | `fade` | Fondu | Ouverture Q2 |
| 06 | `push` gauche | Poussée | Entrée dans le journal de bord |
| 07 | `wipe` haut | Volet | Répartition des tâches |
| 08 | `push` gauche | Poussée | Backlog |
| 09 | `fade` | Fondu | Planification (slide sombre) |
| 10 | `wipe` haut | Volet | Tableau de bord |
| 11 | `push` gauche | Poussée | Réunions |
| 12 | `fade` | Fondu | Suivi / burndown |
| 13 | `push` gauche | Poussée | Adaptation (slide sombre) |
| 14 | `wipe` haut | Volet | Qualité & démo |
| 15 | `fade` | Fondu | Ouverture Q4 |
| 16 | `push` gauche | Poussée | Apports (slide sombre) |
| 17 | `fade` | Fondu | Ouverture Q5 |
| 18 | `push` gauche | Poussée | À refaire |
| 19 | `fade` | Fondu | Clôture |

> Les transitions ne remplacent pas les animations internes du deck HTML (réservées à la version navigateur et aux captures) ; le PPTX est volontairement composé d'une image haute définition par slide pour garantir une fidélité visuelle parfaite.

---

## Tableaux récapitulatifs

### 1. Récapitulatif général

| # | Q | Présentateur | Rôle Scrum | Titre | Layout dominant | Écrans / photos |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | — | Tous | Ouverture | Proxi App — Le quartier, à portée de main. | Hero sombre, 3 téléphones inclinés | `client-home`, `merchant-orders`, `driver-deliveries` |
| 02 | Plan | Ayyoub | PO & Dev Client | Cinq questions, trois voix. | Sommaire clair, 5 lignes + badges | — |
| 03 | Q1 | Ayyoub | PO & Dev Client | Un quartier. Une app. Trois rôles. | Éditorial clair, arche photo à droite | Photo `shop-grocery.jpg` |
| 04 | Q1 | Ayyoub | PO & Dev Client | Trois rôles, une même fluidité. | 3 colonnes verre sur fond sombre | `client-home`, `merchant-orders`, `driver-deliveries` |
| 05 | Q2 | Ayyoub | PO & Dev Client | Scrum, pour livrer par étapes. | Comparatif gauche + 3 raisons à droite | — |
| 06 | Q3 | Ilyas | Dev Livreur & référent Backlog | Une équipe, trois casquettes. | Split photo gauche / rôles droite | Photo `team-whiteboard.jpg` |
| 07 | Q3 | Ilyas | Dev Livreur & référent Backlog | Chacun son terrain, un produit commun. | 3 cartes propriétaires + téléphones | `client-home`, `merchant-products`, `driver-delivery-detail` |
| 08 | Q3 | Ilyas | Dev Livreur & référent Backlog | Un backlog priorisé, pas une liste de souhaits. | 2 colonnes : titre + stats / épics | — |
| 09 | Q3 | Ilyas | Dev Livreur & référent Backlog | Trois sprints, un rythme tenu. | Timeline horizontale alternée sombre | — |
| 10 | Q3 | Ilyas | Dev Livreur & référent Backlog | Un tableau de bord, pas du vague. | Tableau 4 sprints + bandeau sombre | — |
| 11 | Q3 | Zakaria | SM & Dev Commerçant | Un rythme hebdomadaire, pas des réunions. | Semaine en 5 cartes + carte de clôture | Photo `team-meeting.jpg` |
| 12 | Q3 | Zakaria | SM & Dev Commerçant | Mesurer, anticiper, débloquer. | Dashboard 2 colonnes (burndown, vélocité, obstacles) | — |
| 13 | Q3 | Zakaria | SM & Dev Commerçant | On a ajusté le cap en route. | 3 cartes vitrées sur fond sombre | — |
| 14 | Q3 | Zakaria | SM & Dev Commerçant | Tester comme on livre. Montrer comme on utilise. | Split photo gauche / texte + 2 téléphones | Photo `courier-package.jpg`, `merchant-orders`, `driver-delivery-detail` |
| 15 | Q4 | Tour de table | 3 membres | Trois obstacles, trois réponses Scrum. | 3 cartes membre / difficulté / réponse | — |
| 16 | Q4 | Zakaria | SM & Dev Commerçant | Ce que Scrum a changé pour l'équipe. | 3 cartes vitrées sombres + bandeau | — |
| 17 | Q5 | Tous | 3 membres | Ce que chacun retient. | 3 colonnes Appris / Compétence | — |
| 18 | Q5 | Tous | 3 membres | Si c'était à refaire… | 3 lignes horizontales membre / action | — |
| 19 | Q5 | Tous | 3 membres | Prochain arrêt : votre quartier. | Hero sombre, arche photo + téléphone + next cards | Photo `delivery-rider.jpg`, `client-tracking` |

### 2. Animations & dynamiques

| Effet | Implémentation | Où |
| --- | --- | --- |
| Entrée en fondu montant | `.anim` → `@keyframes rise` (0,9 s), délais échelonnés `--d` | Toutes les slides |
| Entrée latérale gauche / droite | `.anim-left` / `.anim-right` → `slideFromLeft` / `slideFromRight` | Titres, cartes, lignes, panneaux |
| Zoom d'apparition | `.anim-scale` → `zoomIn` | Téléphones S04, S14, S19, S01 |
| Pop élastique | `.anim-pop` → `popIn` | Tuiles stats, badges, pin-notes, cartes flottantes |
| Révélation par masque | `.anim-clip` → `clipUp` | Photos arches S03, S19 |
| Compteurs numériques | JS `data-count` (58, 12, 4) avec easing cubique | Tuiles S08 |
| Barres horizontales | `.grow-w` → `growW` (`scaleX`) | Épics S08, parts S07 |
| Tracé de la timeline | `.s6-fill` → `growW` (1,8 s) | Ligne de temps S09 |
| Tracé du burndown | `.real-line` → `drawLine` + `.area-fill` `fadeIn` + `.real-dot` | Graphique S12 |
| Anneau pulsant | `.end-ring` → `ringPulse` | Point d'arrivée du burndown S12 |
| Barres verticales | `.bar-fill` → `growBar` (`scaleY`) | Vélocité S12 |
| Point lumineux | `.pulse-dot` → `pulseDot` (infini) | Chip Démo S14, sur-titre S19 |
| Flottement organique | `floatRot`, `floaty` | Téléphones, badges, pin-notes, cartes flottantes |
| Navigation & chrome | Points cliquables, compteur dynamique, barre `scaleX`, notes, fondu de slide | `app.js` |
| Mode `still` / impression | `body.still` et `@media print` : animations coupées, états finaux forcés | Captures et PDF |
| Transitions PPTX | `<p:transition>` natif (fade / push / wipe) | 19 slides PowerPoint |

### 3. Photos utilisées

| Fichier | Slide | Cadrage / traitement |
| --- | --- | --- |
| `photos/shop-grocery.jpg` | 03 | Arche, `object-fit: cover`, voile dégradé, halo orange |
| `photos/team-whiteboard.jpg` | 06 | Pleine hauteur gauche, dégradé forêt bas pour la citation |
| `photos/team-meeting.jpg` | 11 | Vignette arrondie à droite de la carte de clôture |
| `photos/courier-package.jpg` | 14 | Pleine hauteur gauche, léger virage couleur, dégradé bas |
| `photos/delivery-rider.jpg` | 19 | Arche, voile dégradé bas, téléphone superposé |

Alternates conservées dans `assets/photos/` : `merchant-pay.jpg`, `market-street.jpg`, `shop-owner.jpg`, `team-laptop.jpg`, `delivery-phone.jpg`, `delivery-scooter.jpg`.

### 4. Captures réelles utilisées

| Capture (`assets/screens/`) | Écran de l'app | Slides |
| --- | --- | --- |
| `client-home.png` | Accueil client (recherche, catégories, boutiques) | 01, 04, 07 |
| `merchant-orders.png` | Commandes commerçant | 01, 04, 14 |
| `driver-deliveries.png` | Livraisons livreur | 01, 04 |
| `merchant-products.png` | Produits du commerçant | 07 |
| `driver-delivery-detail.png` | Détail d'une livraison | 07, 14 |
| `client-tracking.png` | Suivi de commande client | 19 |

Captures supplémentaires disponibles : `welcome`, `login`, `client-explore`, `client-orders`, `client-favorites`, `client-product`, `client-store`, `merchant-dashboard`, `driver-dashboard`, `driver-history`.
Toutes les captures ont été prises sur l'app Expo web réelle (serveur local `http://localhost:8081`, viewport 480 × 1040), sans retouche du contenu.

### 5. Icônes (sprite SVG inline, style Lucide, trait 2 px, 24 × 24)

| Slide | Icônes |
| --- | --- |
| 01 | `star`, `leaf`, `bike`, `arrow-right` |
| 02 | `clipboard`, `clock`, `check` |
| 03 | `map-pin`, `phone`, `shield`, `sparkles` |
| 04 | `basket`, `store`, `bike` |
| 05 | `layers`, `timer`, `sparkles`, `check` |
| 06 | `compass`, `bike`, `shield`, `trend`, `clipboard`, `sparkles` |
| 07 | `layers`, `check` |
| 08 | — (lisibilité des chiffres) |
| 09 | `arrow-right` |
| 10 | `calendar`, `check` |
| 11 | `calendar`, `timer`, `clock`, `clipboard`, `sparkles` |
| 12 | `alert`, `layers`, `route`, `check`, `circle-check` |
| 13 | `calendar`, `clipboard`, `shield`, `circle-check`, `sparkles` |
| 14 | `circle-check`, `store`, `package`, `arrow-right` |
| 15 | `route`, `layers`, `alert`, `circle-check` |
| 16 | `compass`, `timer`, `layers`, `circle-check`, `sparkles` |
| 17 | `sparkles`, `trend` |
| 18 | `route`, `layers`, `calendar`, `sparkles` |
| 19 | `card`, `navigation`, `bell`, `store`, `bike`, `leaf` |

Les icônes sont définies une seule fois dans `<svg class="sprite">` (`#i-...`) et utilisées via `<svg class="ico"><use href="#i-..."/></svg>`.

### 6. Palette (déclinée du thème de l'app)

| Rôle | Hex | Usage dans le deck |
| --- | --- | --- |
| Vert primaire | `#086044` | Fonds sombres, titres accentués, barres, icônes |
| Vert foncé | `#064B36` | Dégradés forêt, cartes sombres |
| Vert clair | `#E8F3EE` | Fonds de cartes et de tuiles, accents doux |
| Orange | `#F99B32` | Accent principal, chiffres clés, badges, « App », « Merci. » |
| Orange clair | `#FFF2E2` | Tuiles et fonds chauds |
| Fond | `#F7F8F5` | Slides claires |
| Blanc | `#FFFFFF` | Cartes, téléphones, texte sur fond sombre |
| Texte | `#202923` | Titres et corps sur fond clair |
| Texte secondaire | `#77827B` | Légendes, libellés, en-têtes |
| Bordure | `#E5EAE6` | Filets et contours de cartes |
| Vert feuille clair (logo) | — | Accents `--leaf` / `--leaf-deep` |

Typographie : **Sora** (400–800) pour les titres, chiffres et badges ; **Manrope** (400–800) pour le texte courant ; fichiers `.woff2` locaux (aucun appel réseau). Logo officiel utilisé tel quel, jamais déformé (`object-fit: contain`), sur fond clair ou dans une pastille blanche sur les slides sombres.

### 7. Accessibilité et robustesse

- Structure sémantique : `<main id="stage">`, `<section class="slide">` avec `data-title` et `data-note`, titres `h2`/`h3`, `role="img"` + `aria-label` sur le graphique SVG.
- Points de navigation en `role="tablist"` / `role="tab"` avec `aria-selected` et `aria-label` complet ; panneau de notes en `aria-live="polite"`.
- Contrastes : texte blanc sur forêt `#053326` / `#086044`, texte `#202923` sur `#F7F8F5` ; accents orange réservés aux grandes tailles ou éléments décoratifs.
- Mouvement : toutes les animations sont décoratives et se désactivent via `?still=1` ou l'impression.
- Mise à l'échelle : `--scale = min(largeur / 1600, hauteur / 900)` ; testé à 1600 × 900 et 1280 × 720 (facteur 0,8), aucun débordement horizontal.
- Compteur total dynamique : `app.js` lit le nombre de sections et met à jour `/ 19` dans la barre de navigation.

### 8. Vérifications effectuées

- Rendu des 19 slides capturé et inspecté avec Edge headless en 1600 × 900 (`?slide=N&still=1`), y compris les 8 nouvelles slides (02, 05, 10, 13, 15, 16, 17, 18).
- Vérification des rôles et des prises de parole sur les 19 slides : Ayyoub Product Owner & Dev Client (parcours client), Ilyas Dev Livreur & référent Backlog (parcours livreur), Zakaria Scrum Master & Dev Commerçant (espace commerçant).
- Cohérence des chiffres : 12 user stories, 4 épics, 58 points (24 + 18 + 11 + 5) ; vélocité 20 / 22 / 16 ; 3/3 sprints, 0 report ; Sprint 0 de 2 jours.
- PDF : 19 pages, format 1200 × 675,12 pt (16:9), texte présent sur chaque page, aucune page blanche, polices et photos intégrées (10,7 Mo).
- PPTX : 19 slides 16:9 (12192000 × 6858000 EMU), 19 visuels JPEG 3200 × 1800 px intégrés, notes orateur détaillées sur chaque slide (titre + présentateur + durée conseillée + script d'environ 120 à 220 mots), propriétés du document renseignées (7,8 Mo).
- Transitions PPTX : 19 slides avec `<p:transition spd="med">` (fade / push / wipe), placées après `<p:clrMapOvr>` ; archive ZIP testée (`testzip` OK), XML des slides et des notes re-parsé, réouverture via `python-pptx` validée.

### 9. Sources du projet

- **Application :** `Frontend/` (Expo / React Native) — écrans réels utilisés pour les captures : `Frontend/app/client/(tabs)/index.tsx`, `Frontend/app/commercant/index.tsx`, `Frontend/app/livreur/index.tsx` et leurs sous-écrans.
- **Thème :** `Frontend/lib/theme.ts` (palette et typographies de l'app).
- **Logo :** `Frontend/assets/images/logo-proxi.png`, copié sans modification dans `presentation/assets/logo-proxi.png`.
- **Polices :** Sora et Manrope (Google Fonts, licence SIL Open Font License), sous-ensembles latins `.woff2` stockés localement.
- **Photos :** `presentation/assets/photos/` — photos d'illustration réelles stockées localement.
- **Ne pas modifier l'application :** tout le travail de présentation est isolé dans `presentation/`.
