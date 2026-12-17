# Proxi App × Scrum — Récapitulatif des 11 slides

**Projet :** Proxi App — marketplace mobile de quartier (clients · commerçants · livreurs)
**Équipe :** ELMAHI Ayyoub · MARDHI Ilyas · ZAMMOURI Zakaria
**Format :** présentation HTML 16:9 (stage 1600 × 900) + PDF 11 pages
**Règle éditoriale :** 40–50 mots visibles par slide (hors en-tête numéroté et barre de navigation), fragments courts, beaucoup d'espace blanc, un visuel dominant, aucun layout identique deux fois de suite.

---

## Fichiers livrés

| Fichier | Rôle |
| --- | --- |
| `presentation/index.html` | Deck autonome : 11 slides, sprite d'icônes SVG inline, notes orateur dans `data-note` |
| `presentation/styles.css` | Design system, animations, mockups mobiles, mode `still`, impression / PDF |
| `presentation/app.js` | Navigation clavier, points, compteur, barre de progression, notes, plein écran, mise à l'échelle 16:9 |
| `presentation/Proxi-Scrum-Presentation.pdf` | Export 11 pages, 1200 × 675 pt (16:9), sans marge |
| `presentation/assets/logo-proxi.png` | Logo officiel copié à l'identique (`Frontend/assets/images/logo-proxi.png`, 1254 × 1254 px) |
| `presentation/assets/screens/` | Captures réelles de l'application Expo web |
| `presentation/assets/photos/` | Photos d'illustration réelles |
| `presentation/assets/fonts/` | Sora (titres) et Manrope (texte), fichiers `.woff2` locaux |

### Ouvrir et présenter

1. Ouvrir `presentation/index.html` dans Edge, Chrome ou Firefox (double-clic).
2. `←` `→` / `Espace` / `Page ↑ ↓` : naviguer · `Début` / `Fin` : première / dernière slide · **clic sur un point** en bas à droite.
3. `N` : afficher / masquer les notes orateur · `F` : plein écran · `Échap` : fermer les notes.
4. Glisser horizontalement (tactile / souris) pour changer de slide.
5. URL directe : `index.html?slide=5` ou ancre `index.html#5`.
6. Captures propres pour la mise en page : `index.html?slide=5&still=1` (animations désactivées, état final forcé).
7. PDF : `Ctrl+P` → format paysage, marges « aucune », graphiques d'arrière-plan activés (ou utiliser le PDF fourni).

### Répartition des prises de parole

| Slides | Presentateur | Casquette |
| --- | --- | --- |
| 01 → 04 | Ayyoub — ELMAHI Ayyoub | Product Owner & Dev Client |
| 05 → 07 | Ilyas — MARDHI Ilyas | Dev Commerçant & référent Backlog |
| 08 → 10 | Zakaria — ZAMMOURI Zakaria | Scrum Master & Dev Livreur |
| 11 | Zakaria & l'équipe | Conclusion & perspectives |

Chaque slide porte en en-tête son numéro, son libellé de section, le présentateur (avatar à initiales + nom + rôle) et le logo officiel.

---

## Slide 01 — Ouverture

- **Numéro / présentateur :** 01 · Ayyoub (ouverture au nom de l'équipe)
- **Titre :** **Proxi App** — *Le quartier, à portée de main.*
- **Contenu exact :**
  - Sur-titre : « Projet Scrum · Application mobile »
  - Accroche : « Une marketplace mobile qui relie clients, commerçants et livreurs. »
  - Pills équipe : `EA` ELMAHI Ayyoub · `MI` MARDHI Ilyas · `ZA` ZAMMOURI Zakaria
  - Badge flottant : « 4,8 / 5 » ★★★★★ « note livreur »
  - Carte flottante : « Livraison fluide · Trois espaces, une app »
  - Chip : « Client · Commerçant · Livreur » · pied de slide : « Faites défiler · 11 slides »
- **Visuel / écrans :** fond forêt profond, plan de rue stylisé en SVG (lignes de quartier, anneaux, halos), trois téléphones inclinés en éventail : `client-home.png` devant, `merchant-orders.png` et `driver-deliveries.png` derrière. Logo en pastille en haut à gauche, titre « Proxi » blanc + « App » orange.
- **Direction UI :** hero sombre premium, verre dépoli et accents orange ; les téléphones réels servent immédiatement de preuve produit ; slogan en Sora 800, texte Manrope.
- **Notes orateur :** « Bonjour à tous. Nous sommes Ayyoub, Ilyas et Zakaria, et nous présentons Proxi App : une marketplace mobile qui relie clients, commerçants et livreurs d'un même quartier. Nous allons vous montrer comment nous avons conduit ce projet avec Scrum, de la vision produit jusqu'à la démo. »

---

## Slide 02 — Vision produit

- **Numéro / présentateur :** 02 · Ayyoub — *Product Owner & Dev Client*
- **Titre :** **Un quartier. Une app. Trois rôles.**
- **Contenu exact :**
  - Lead : « Proxi App rapproche les habitants des commerces de proximité : commander, gérer, livrer — dans une seule expérience mobile, simple et rapide. »
  - Trois principes : **Proximité** · **Simplicité** · **Confiance**
  - Tag photo : « Local & rapide » · carte flottante : « 3 rôles connectés · 1 seule application » · tag : « Mobile first »
- **Visuel / écrans :** pas de téléphone sur cette slide ; photo réelle `shop-grocery.jpg` (étal de primeur) découpée en arche, posée à droite avec un halo orange. Trois tuiles de principes avec icônes (`#i-map-pin`, `#i-store`, `#i-shield`). Carte de verre superposée à la photo.
- **Direction UI :** fond clair `#F7F8F5`, composition éditoriale gauche/droite, arche photo et carte flottante ; respiration maximale, aucune puce secondaire sous les principes.
- **Notes orateur :** « Notre vision tient en une phrase : rapprocher les habitants des commerces de proximité. Proxi App réunit trois rôles dans une seule expérience mobile — le client commande, le commerçant pilote, le livreur exécute — avec trois principes directeurs : proximité, simplicité, confiance. »

---

## Slide 03 — Trois expériences

- **Numéro / présentateur :** 03 · Ayyoub — *Product Owner & Dev Client*
- **Titre :** **Trois rôles, une même fluidité.**
- **Contenu exact :**
  - Lead : « Une app, trois parcours pensés pour aller vite : commander en quelques taps, piloter son commerce, livrer sans friction. »
  - **Client** — « Explorer · Commander · Suivre » — *Espace 01* → écran `client-home.png`
  - **Commerçant** — « Ventes · Stock · Commandes » — *Espace 02* → écran `merchant-orders.png`
  - **Livreur** — « Courses · Livraison · Gains » — *Espace 03* → écran `driver-deliveries.png`
- **Visuel / écrans :** trois colonnes en verre dépoli sur fond forêt, chacune avec une pastille d'icône (`#i-basket`, `#i-store`, `#i-bike`), un téléphone réel (236 px de large, mockup sombre avec encoche et reflet) et le numéro d'espace. Les trois captures sont de vraies captures de l'application.
- **Direction UI :** slide sombre à trois colonnes égales, verre translucide, liserés colorés (forêt / orange / feuille), typographie blanche ; pas de pied de rôle pour rester sous 50 mots.
- **Notes orateur :** « Voici les trois espaces réels de l'application. Côté client, on explore les boutiques, on remplit son panier et on suit sa commande. Côté commerçant, on pilote les commandes, le catalogue et le stock. Côté livreur, on gère sa disponibilité, ses courses et ses gains. Les captures projetées sont de vraies captures de l'app. »

---

## Slide 04 — Équipe & rôles Scrum

- **Numéro / présentateur :** 04 · Ayyoub — *Product Owner & Dev Client*
- **Titre :** **Une équipe, trois casquettes.**
- **Contenu exact :**
  - Citation sur la photo : « Trois devs, *une seule roadmap.* »
  - **ELMAHI Ayyoub** — Product Owner · Dev Client — « Vision produit, priorités et parcours client. » — `01`
  - **MARDHI Ilyas** — Dev Commerçant · Backlog — « Besoins métier, user stories, catalogue. » — `02`
  - **ZAMMOURI Zakaria** — Scrum Master · Dev Livreur — « Cérémonies, flux et qualité. » — `03`
- **Visuel / écrans :** photo réelle `team-whiteboard.jpg` en pleine hauteur gauche (recadrage sur l'équipe autour de la table), pastille logo officielle en haut, citation en Sora blanc sur dégradé forêt en bas. À droite, trois lignes de rôles en cartes blanches avec pastille d'icône (`#i-compass`, `#i-clipboard`, `#i-shield`) et numéro fantôme.
- **Direction UI :** split 40/60, photo plein bord à gauche, fond clair à droite, cartes horizontales superposées en léger décalage ; chaque rôle tient en une ligne de titre, une casquette et une phrase de mission.
- **Notes orateur :** « Nous avons réparti les rôles Scrum en tenant compte des modules de l'app. Je suis Product Owner et développeur client : je porte la vision et les priorités. Ilyas est développeur commerçant et référent backlog : il traduit les besoins métier en user stories. Zakaria est Scrum Master et développeur livreur : il veille au rythme, aux cérémonies et à la qualité. »

---

## Slide 05 — Product Backlog

- **Numéro / présentateur :** 05 · Ilyas — *Dev Commerçant & référent Backlog*
- **Titre :** **Un backlog priorisé, pas une liste de souhaits.**
- **Contenu exact :**
  - Lead : « **12 user stories**, **4 épics**, **58 points**. Priorité au parcours essentiel : explorer, commander, livrer. »
  - Tuiles statistiques (compteurs animés) : **58** points · **12** user stories · **4** épics
  - Épics (du haut au bas, priorité décroissante, barre proportionnelle) :
    - `01` **Commander** — 24 pts — tags : Compte · Accueil · Explorer · Panier · Suivi — barre 100 %
    - `02` **Piloter** — 18 pts — tags : Dashboard · Commandes · Produits · Stock — barre 75 %
    - `03` **Livrer** — 11 pts — tags : Courses · Historique — barre 45,8 %
    - `04` **Socle** — 5 pts — tag : Rôles & accès — barre 20,8 %
- **Visuel / écrans :** slide claire à deux colonnes. À gauche : grand titre en Sora 800, lead et trois tuiles (dont une tuile forêt pleine et une tuile orange clair). À droite : quatre cartes d'épics avec tranche verticale colorée (forêt, orange, feuille, sarcelle), badge de rang, tags en pilules et barre de points animée. Filet dégradé vertical à gauche, arcs de quartier en filigrane en bas.
- **Direction UI :** lecture de haut en bas = priorité ; aucune légende MoSCoW ni sous-titre d'épic pour tenir la limite de mots ; l'œil compare les barres avant de lire les chiffres.
- **Notes orateur :** « Le backlog compte 12 user stories réparties en 4 épics, pour 58 points. Nous avons priorisé par valeur : le parcours client d'abord, puis le commerçant, le livreur et le socle technique. Chaque story est estimée en points et rattachée à un épic. »

---

## Slide 06 — Planification des sprints

- **Numéro / présentateur :** 06 · Ilyas — *Dev Commerçant & référent Backlog*
- **Titre :** **Trois sprints, un rythme tenu.**
- **Contenu exact :**
  - Kicker : « **3 × 2 semaines** · cadrage »
  - Jalons de la timeline (alternés au-dessus / au-dessous de la ligne) :
    - `S0` — Sprint 0 · 2 jours — **2 j** — **Cadrage** — « Périmètre & backlog. »
    - `S1` — Sprint 1 · 2 semaines — **20 pts** — **Socle & client** — « Parcours client de A à Z. »
    - `S2` — Sprint 2 · 2 semaines — **22 pts** — **Commerçant & livreur** — « Ventes, stock, livraison. »
    - `S3` — Sprint 3 · 2 semaines — **16 pts** — **Qualité & démo** — « Tests, polish, démo finale. »
  - Bandeau de synthèse : **3** sprints · **6** semaines · **58** points · **3** démos → flèche orange
- **Visuel / écrans :** fond forêt, grande ligne de temps horizontale qui se remplit en dégradé (animation de tracé), nœuds circulaires `S0` à `S3`, cartes en verre sombre ou claires selon la position, halos verts et orange. Le bandeau bas récapitule les chiffres clés avec une flèche orange.
- **Direction UI :** slide sombre, lecture chronologique gauche → droite ; l'alternance haut/bas évite la monotonie et matérialise le rythme des deux semaines ; chiffres en Sora 800.
- **Notes orateur :** « Nous avons planifié un sprint 0 de cadrage, puis trois sprints de deux semaines. Le sprint 1 construit le socle et le parcours client, le sprint 2 outille le commerçant et le livreur, le sprint 3 est consacré au polish, aux tests et à la démo finale. Chaque sprint se termine par un incrément démontrable. »

---

## Slide 07 — Répartition des features

- **Numéro / présentateur :** 07 · Ilyas — *Dev Commerçant & référent Backlog*
- **Titre :** **Chacun son terrain, un produit commun.** + pilule « 58 pts · 3 espaces »
- **Contenu exact :**
  - `01` **Ayyoub** — Product Owner · Dev Client — **24 pts** — 5 stories → Compte & rôles · Accueil · Explorer · Panier & checkout · Suivi commande — part 100 % — écran `client-home.png`
  - `02` **Ilyas** — Dev Commerçant · Backlog — **18 pts** — 4 stories → Dashboard · Commandes · Produits · Stock & alertes — part 75 % — écran `merchant-products.png`
  - `03` **Zakaria** — Scrum Master · Dev Livreur — **16 pts** — 3 stories → Disponibilité · Livraisons · Historique · Qualité & démo — part 66,7 % — écran `driver-delivery-detail.png`
- **Visuel / écrans :** trois cartes propriétaires sur fond clair. Chaque carte : bandeau supérieur coloré (forêt, orange, sarcelle) avec numéro, prénom, casquette, total de points et téléphone incliné à droite (rotation légère, capture réelle) ; sous le bandeau, liste de features à coches (`#i-check`) et barre de répartition animée avec compteur de stories.
- **Direction UI :** grille 3 colonnes, couleur = propriétaire du module ; le téléphone chevauche le bandeau pour créer de la profondeur ; la barre de part rend la charge de chacun lisible d'un coup d'œil.
- **Notes orateur :** « La répartition suit les modules : je prends le parcours client, Ilyas l'espace commerçant, Zakaria l'espace livreur et la qualité. Les captures montrent les écrans réellement développés par chacun. On garde une revue croisée pour éviter les silos. »

---

## Slide 08 — Cérémonies Scrum

- **Numéro / présentateur :** 08 · Zakaria — *Scrum Master & Dev Livreur*
- **Titre :** **Un rythme hebdomadaire, pas des réunions.**
- **Contenu exact :**
  - **Lundi** — 45 min — **Sprint Planning** — « Choisir & s'engager. »
  - **Mardi** — 15 min — **Daily** — « Hier · aujourd'hui · obstacles. »
  - **Mercredi** — 15 min — **Daily + backlog** — « Réajuster les priorités. »
  - **Jeudi** — 15 min — **Daily** — « Débloquer, avancer. »
  - **Vendredi** — 20 min — **Revue informelle** — « Montrer, ajuster. »
  - Grande carte sombre : **Démo + rétrospective** — « Bilan & amélioration. » — badge **S+2**
- **Visuel / écrans :** une semaine en cinq cartes verticales, chacune avec jour, durée en pastille, icône rituelle, titre et phrase courte, numéro de jour fantôme `01` → `05` en filigrane. La carte du mercredi est teintée sauge, celle du vendredi est forêt foncé. En dessous : carte sombre « Démo + rétrospective » avec icône étincelles et badge `S+2`, accolée à la photo réelle `team-meeting.jpg` (équipe autour d'une table).
- **Direction UI :** lecture linéaire de la semaine ; contraste entre cartes claires, carte sauge et carte sombre pour marquer la fin de cycle ; photo en appoint sans légende.
- **Notes orateur :** « Le rythme de la semaine est simple et tenu. Lundi, sprint planning pour choisir et estimer. Chaque jour, un daily de 15 minutes. Le mercredi, on en profite pour réajuster le backlog. Le vendredi, revue informelle. Et en fin de sprint, démo et rétrospective. Ces rituels restent courts et utiles. »

---

## Slide 09 — Suivi, burndown & obstacles

- **Numéro / présentateur :** 09 · Zakaria — *Scrum Master & Dev Livreur*
- **Titre :** **Mesurer, anticiper, débloquer.**
- **Contenu exact :**
  - Pilules KPI : **58** pts livrés · **3/3** sprints · **0** report
  - **Burndown · Sprint 3** — « 16 points engagés » — légende Idéal (pointillé) / Réel (plein) — callout « **0** pt restant · Sprint 3 livré » — stats : **16** engagés · **16** livrés · **0** report
  - **Vélocité** (pts / sprint) : **20** (Sprint 1) · **22** (Sprint 2) · **16** (Sprint 3) — Total **58 pts**
  - **3 obstacles levés** — pastille « Rien d'ouvert » — Setup Expo · Données de démo · Accès multi-rôles
  - Bandeau de conclusion : « Aucun point reporté sur les trois sprints. » · « **3/3** sprints livrés »
- **Visuel / écrans :** tableau de bord clair en deux colonnes. À gauche, carte Burndown avec graphique SVG (`viewBox 0 0 760 360`) : grille, axe 16 → 0, ligne idéale en pointillés de (46, 24) à (736, 316), ligne réelle 16 → 0 sur 10 jours (J1 → J10) avec points intermédiaires, aire dégradée verte et anneau pulsant au point d'arrivée. À droite, carte Vélocité à trois barres verticales (hauteurs 76 %, 84 %, 61 %) et carte Obstacles à trois lignes cochées.
- **Direction UI :** slide « cockpit » la plus dense mais structurée en cartes blanches sur `#F7F8F5` ; le vert forêt porte la lecture, l'orange signale S3 et la vélocité ; le bandeau sombre bas verrouille le message « zéro report ».
- **Notes orateur :** « Pour piloter, trois signaux simples. Le burndown du sprint 3 est mis à jour chaque soir : 16 points engagés, 16 livrés. La vélocité progresse de 20 à 22 points, puis 16 sur le sprint de finition, soit 58 points au total. Trois obstacles ont été levés : le setup Expo, les données de démo et l'accès multi-rôles. »

---

## Slide 10 — Qualité, tests & démo

- **Numéro / présentateur :** 10 · Zakaria — *Scrum Master & Dev Livreur*
- **Titre :** **Tester comme on livre. Montrer comme on utilise.**
- **Contenu exact :**
  - Chip photo : « Démo » (point orange pulsant) · stats en verre : **3** rôles testés · **0** bloquant · **1** démo guidée
  - Lead : « Parcours testés sur **trois rôles** : navigation, formulaires, états vides. Démo guidée : commander, préparer, livrer. Corrections intégrées avant chaque revue. »
  - Checks : Parcours critiques · États vides & formulaires · Corrections intégrées
  - Pin-notes sur les téléphones : « Suivi en direct » (écran `client-tracking.png`) · « Statut clair » (écran `driver-delivery-detail.png`)
- **Visuel / écrans :** photo réelle `courier-package.jpg` pleine hauteur à gauche (livreur en veste verte tenant un colis), pastille logo officielle et chip « Démo » en haut, bloc de statistiques en verre dépoli en bas. À droite : titre, lead, trois checks cochés puis deux téléphones réels reliés par une flèche orange, chacun annoté d'une pin-note flottante.
- **Direction UI :** split photo / contenu symétrique de la slide 04 mais inversé dans l'esprit (ici le propos est une démonstration de bout en bout) ; les deux écrans matérialisent le parcours client → livreur ; notes flottantes façon post-it.
- **Notes orateur :** « La qualité s'est jouée sur les parcours critiques des trois rôles : navigation, formulaires, états vides. Pour la démo, on suit une commande de bout en bout : le client commande, le commerçant prépare, le livreur livre. Les corrections étaient intégrées avant chaque revue, ce qui nous a évité les mauvaises surprises. »

---

## Slide 11 — Conclusion & perspectives

- **Numéro / présentateur :** 11 · Zakaria & l'équipe — *Scrum Master & Dev Livreur*
- **Titre :** **Prochain arrêt : *votre quartier.*** (« votre quartier. » en orange)
- **Contenu exact :**
  - Sur-titre : « La suite » (point orange pulsant)
  - Lead : « **Proxi App** relie déjà trois rôles. Ensuite : paiement en ligne, géolocalisation temps réel, notifications push et pilote commerces partenaires. »
  - Cartes « next » : Paiement en ligne (`#i-card`) · Géolocalisation temps réel (`#i-navigation`) · Notifications push (`#i-bell`) · Pilote commerces partenaires (`#i-store`)
  - Remerciement : **Merci.** — ELMAHI Ayyoub · MARDHI Ilyas · ZAMMOURI Zakaria
  - Cartes flottantes : « Temps réel » · « Pilote terrain »
- **Visuel / écrans :** fond forêt avec blob orange et anneaux concentriques à droite. Photo réelle `delivery-rider.jpg` (livreur à scooter) découpée en arche, téléphone `client-tracking.png` incliné devant, badge vélo, cartes flottantes crème et orange. Côté texte, titre monumental blanc/orange, quatre cartes de perspectives en verre, ligne « Merci. » en orange avec les trois noms.
- **Direction UI :** clôture symétrique de l'ouverture (sombre, orange, téléphone + photo) ; l'écran de suivi réel incarne la promesse « temps réel » ; les perspectives sont regroupées en 4 cartes actionnables, sans sous-texte.
- **Notes orateur :** « Pour conclure : Proxi App relie déjà trois rôles autour d'une expérience fluide, et le socle est prêt. Les prochaines étapes sont claires : paiement en ligne, géolocalisation temps réel, notifications push, puis un pilote avec de vrais commerces partenaires. Merci de votre attention, nous sommes prêts pour vos questions. »

---

## Tableaux récapitulatifs

### 1. Récapitulatif général

| # | Présentateur | Rôle Scrum | Titre | Layout dominant | Écrans / photos |
| --- | --- | --- | --- | --- | --- |
| 01 | Ayyoub | PO & Dev Client | Proxi App — Le quartier, à portée de main. | Hero sombre, 3 téléphones inclinés | `client-home`, `merchant-orders`, `driver-deliveries` |
| 02 | Ayyoub | PO & Dev Client | Un quartier. Une app. Trois rôles. | Éditorial clair, arche photo à droite | Photo `shop-grocery.jpg` |
| 03 | Ayyoub | PO & Dev Client | Trois rôles, une même fluidité. | 3 colonnes verre sur fond sombre | `client-home`, `merchant-orders`, `driver-deliveries` |
| 04 | Ayyoub | PO & Dev Client | Une équipe, trois casquettes. | Split photo gauche / rôles droite | Photo `team-whiteboard.jpg` |
| 05 | Ilyas | Dev Commerçant & référent Backlog | Un backlog priorisé, pas une liste de souhaits. | 2 colonnes : title + stats / épics | — |
| 06 | Ilyas | Dev Commerçant & référent Backlog | Trois sprints, un rythme tenu. | Timeline horizontale alternée sombre | — |
| 07 | Ilyas | Dev Commerçant & référent Backlog | Chacun son terrain, un produit commun. | 3 cartes propriétaires + téléphones | `client-home`, `merchant-products`, `driver-delivery-detail` |
| 08 | Zakaria | SM & Dev Livreur | Un rythme hebdomadaire, pas des réunions. | Semaine en 5 cartes + carte de clôture | Photo `team-meeting.jpg` |
| 09 | Zakaria | SM & Dev Livreur | Mesurer, anticiper, débloquer. | Dashboard 2 colonnes (burndown, vélocité, obstacles) | — |
| 10 | Zakaria | SM & Dev Livreur | Tester comme on livre. Montrer comme on utilise. | Split photo gauche / texte + 2 téléphones | Photo `courier-package.jpg`, `client-tracking`, `driver-delivery-detail` |
| 11 | Zakaria & l'équipe | SM & Dev Livreur | Prochain arrêt : votre quartier. | Hero sombre, arche photo + téléphone + next cards | Photo `delivery-rider.jpg`, `client-tracking` |

### 2. Animations & dynamiques

| Effet | Implémentation | Où |
| --- | --- | --- |
| Entrée en fondu montant | `.anim` → `@keyframes rise` (0,9 s, courbe `--ease`), délais échelonnés `--d` | Toutes les slides |
| Entrée latérale gauche / droite | `.anim-left` / `.anim-right` → `slideFromLeft` / `slideFromRight` | Titres, cartes, lignes de rôles, panneaux |
| Zoom d'apparition | `.anim-scale` → `zoomIn` | Téléphones S10, téléphone S11 |
| Pop élastique | `.anim-pop` → `popIn` | Tuiles stats S5, badges, pin-notes, cartes flottantes |
| Révélation par masque | `.anim-clip` → `clipUp` (`clip-path`) | Photo arche S2, photo arche S11 |
| Compteurs numériques | JS `data-count` (58, 12, 4) avec easing cubique | Tuiles S5 |
| Barres de progression horizontales | `.grow-w` → `growW` (`scaleX`) | Barres d'épics S5, parts de features S7 |
| Tracé de la timeline | `.s6-fill` → `growW` (1,8 s) | Ligne de temps S6 |
| Tracé du burndown | `.real-line` → `drawLine` (`stroke-dashoffset`, `pathLength=1`) + `.area-fill` `fadeIn` + `.real-dot` | Graphique S9 |
| Anneau pulsant | `.end-ring` → `ringPulse` | Point d'arrivée du burndown S9 |
| Barres verticales | `.bar-fill` → `growBar` (`scaleY`) | Vélocité S9 |
| Point lumineux | `.pulse-dot` → `pulseDot` (infini) | Chip Démo S10, sur-titre S11 |
| Flottement organique | `floatRot` (téléphones S1), `floaty` (badges, cartes, pin-notes, tag S2) | S1, S2, S10, S11 |
| Navigation & chrome | Points cliquables, compteur, barre `scaleX`, panneau notes, fondu de slide | `app.js` |
| Mode `still` / impression | `body.still` et `@media print` : animations coupées, états finaux forcés (`opacity`, `clip-path`, `transform`, `stroke-dashoffset`) | Captures et PDF |

### 3. Photos utilisées

| Fichier | Slide | Cadrage / traitement |
| --- | --- | --- |
| `photos/shop-grocery.jpg` | 02 | Arche, `object-fit: cover`, voile dégradé, halo orange |
| `photos/team-whiteboard.jpg` | 04 | Pleine hauteur gauche, dégradé forêt bas pour la citation |
| `photos/team-meeting.jpg` | 08 | Vignette arrondie à droite de la carte de clôture |
| `photos/courier-package.jpg` | 10 | Pleine hauteur gauche, léger virage couleur, dégradé bas |
| `photos/delivery-rider.jpg` | 11 | Arche, voile dégradé bas, téléphone superposé |

Alternates conservées dans `assets/photos/` : `merchant-pay.jpg`, `market-street.jpg`, `shop-owner.jpg`, `team-laptop.jpg`, `delivery-phone.jpg`, `delivery-scooter.jpg`.

### 4. Captures réelles utilisées

| Capture (`assets/screens/`) | Écran de l'app | Slides |
| --- | --- | --- |
| `client-home.png` | Accueil client (recherche, catégories, boutiques) | 01, 03, 07 |
| `merchant-orders.png` | Commandes commerçant | 01, 03 |
| `driver-deliveries.png` | Livraisons livreur | 01, 03 |
| `merchant-products.png` | Produits du commerçant | 07 |
| `driver-delivery-detail.png` | Détail d'une livraison | 07, 10 |
| `client-tracking.png` | Suivi de commande client | 10, 11 |

Captures supplémentaires disponibles : `welcome`, `login`, `client-explore`, `client-orders`, `client-favorites`, `client-product`, `client-store`, `merchant-dashboard`, `driver-dashboard`, `driver-history`.
Toutes les captures ont été prises sur l'app Expo web réelle (serveur local `http://localhost:8081`, viewport 480 × 1040), sans retouche du contenu.

### 5. Icônes (sprite SVG inline, style Lucide, trait 2 px, 24 × 24)

| Slide | Icônes |
| --- | --- |
| 01 | `star`, `leaf`, `bike`, `arrow-right` |
| 02 | `map-pin`, `phone`, `shield`, `sparkles` |
| 03 | `basket`, `store`, `bike` |
| 04 | `compass`, `clipboard`, `shield` |
| 05 | — (aucune icône, lisibilité des chiffres) |
| 06 | `arrow-right` |
| 07 | `layers`, `check` |
| 08 | `calendar`, `timer`, `clock`, `clipboard`, `sparkles` |
| 09 | `alert`, `layers`, `route`, `check`, `circle-check` |
| 10 | `circle-check`, `map-pin`, `package`, `arrow-right` |
| 11 | `card`, `navigation`, `bell`, `store`, `bike`, `leaf` |

Les icônes sont définies une seule fois dans `<svg class="sprite">` (`#i-...`) et utilisées via `<svg class="ico"><use href="#i-..."/></svg>`, ce qui garantit un rendu identique à l'écran et dans le PDF.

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
| Vert feuille clair (logo) | — | Décliné dans les accents `--leaf` / `--leaf-deep` (badges, icônes, barres) |

Typographie : **Sora** (400–800) pour les titres, chiffres et badges ; **Manrope** (400–800) pour le texte courant ; fichiers `.woff2` locaux (aucun appel réseau). Logo officiel utilisé tel quel, jamais déformé (`object-fit: contain`), sur fond clair ou dans une pastille blanche sur les slides sombres.

### 7. Accessibilité et robustesse

- Structure sémantique : `<main id="stage">`, `<section class="slide">` avec `data-title` et `data-note`, titres `h2`/`h3`, `role="img"` + `aria-label` sur le graphique SVG.
- Points de navigation en `role="tablist"` / `role="tab"` avec `aria-selected` et `aria-label` complet ; panneau de notes en `aria-live="polite"`.
- Contrastes : texte blanc sur forêt `#053326` / `#086044`, texte `#202923` sur `#F7F8F5` ; accents orange réservés aux grandes tailles ou éléments décoratifs.
- Mouvement : toutes les animations sont décoratives et se désactivent via `?still=1` ou l'impression.
- Mise à l'échelle : `--scale = min(largeur / 1600, hauteur / 900)` ; testé à 1600 × 900 et 1280 × 720 (facteur 0,8), aucun débordement horizontal.

### 8. Vérifications effectuées

- Rendu des 11 slides capturé et inspecté avec Edge headless en 1600 × 900 (`?slide=N&still=1`).
- Parcours clavier complet des 11 slides en mode animé : 1 seule slide active à la fois, toutes les animations arrivent à leur état final, 0 erreur console.
- Burndown : `stroke-dashoffset` final = 0 px, anneau de fin visible.
- Compteurs : valeur finale 58 / 12 / 4 après animation et retour arrière.
- Notes orateur : ouverture / fermeture par `N`, contenu synchronisé avec la slide courante.
- PDF : 11 pages, format 1200 × 675,12 pt (16:9), texte présent sur chaque page, aucune page blanche, polices et photos intégrées.

### 9. Sources du projet

- **Application :** `Frontend/` (Expo / React Native) — écrans réels utilisés pour les captures : `Frontend/app/client/(tabs)/index.tsx`, `Frontend/app/commercant/index.tsx`, `Frontend/app/livreur/index.tsx` et leurs sous-écrans (explorer, produits, commandes, livraisons, suivi).
- **Thème :** `Frontend/lib/theme.ts` (palette et typographies de l'app).
- **Logo :** `Frontend/assets/images/logo-proxi.png`, copié sans modification dans `presentation/assets/logo-proxi.png`.
- **Polices :** Sora et Manrope (Google Fonts, licence SIL Open Font License), sous-ensembles latins `.woff2` stockés localement.
- **Photos :** `presentation/assets/photos/` — photos d'illustration réelles stockées localement, sélectionnées pour coller aux univers « commerce de quartier », « équipe » et « livraison ».
- **Ne pas modifier l'application :** tout le travail de présentation est isolé dans `presentation/`.

