# Proxi — Publicité verticale 45 s

**« Proxi, vos commerces à portée de main. »** — spot vertical 9:16 conçu à partir de captures réelles de l'application Proxi (Expo web), avec voix off française, sous-titres synchronisés et musique originale.

## Fichiers livrés

| Fichier | Description |
|---|---|
| `proxi-promo.mp4` | **Vidéo finale** — 45,000 s exactement, 1080 × 1920, 30 fps, H.264 High / yuv420p / BT.709, AAC-LC 48 kHz stéréo 192 kb/s, `faststart`. Loudness −14 LUFS, true peak −1,1 dBFS. |
| `script-voix-off.md` | Script voix off par bloc + découpage mot à mot (repères de synchronisation réels). |
| `proxi-promo.srt` | Sous-titres français synchronisés (22 répliques, 0,42 s → 44,86 s), mots-clés en évidence dans la version incrustée. |
| `proxi-promo.ass` | Version stylée de secours des sous-titres (police Manrope, mots-clés orange). |
| `captures/` | Les 15 captures réelles de l'application utilisées dans le montage (PNG 1080 × 2340) + logo officiel. |
| `proxi-promo-storyboard.jpg` | Planche-contact du montage final (16 images clés). |

## Structure du spot

| Temps | Séquence | Voix off | À l'écran |
|---|---|---|---|
| 0:00 – 0:05 | Intro | « Proxi. La livraison locale, autrement. » | Plaque logo sur fond vert forêt, anneaux, tagline, chips Client / Commerçant / Livreur. |
| 0:05 – 0:13 | Le constat | « Trouver un commerce de quartier et commander localement prend parfois trop de temps. Proxi simplifie tout ça. » | Fond crème, 3 titres rythmés (quartier / localement / trop de temps), cartes Chercher · Appeler · Attendre, anneau horloge, irisation vers l'espace client. |
| 0:13 – 0:25 | Expérience client | « Côté client, découvrez les commerces autour de vous et explorez leurs produits. Ajoutez au panier, validez votre commande en quelques étapes, puis suivez son avancement en toute simplicité. » | Téléphone réel : accueil, accueil connecté, exploration, fiche commerce, produits, fiche produit, ajout au panier (+1), panier, checkout, confirmation, suivi « En préparation ». Compteur 01 → 05 et barre de progression. |
| 0:25 – 0:35 | L'écosystème Proxi | « Et parce que Proxi est un écosystème complet : le commerçant reçoit et prépare la commande, tandis que le livreur consulte les courses disponibles et gère ses livraisons. » | Hub logo + 3 téléphones (Client, Commerçant, Livreur), puis focus commerçant (commandes → produits) et focus livreur (tableau de bord). |
| 0:35 – 0:42 | Pourquoi Proxi ? | « Simple. Proche. Rapide. Trois espaces connectés, une seule expérience, pensée pour votre quotidien. » | Fond crème : Simple. / Proche. / Rapide. ; puis panneau forêt « Trois espaces connectés » avec les 3 rôles réunis. |
| 0:42 – 0:45 | Signature | « Proxi, vos commerces à portée de main. » | Plaque logo, « Vos commerces / à portée de main. », chips des 3 espaces, « La livraison locale, autrement. ». |

## Contrôles effectués

- **Durée** : 45,000 s (conteneur), 1350 images à 30 fps, piste audio 45,000 s.
- **Image** : 1080 × 1920 (9:16), H.264 High, yuv420p, BT.709 limité, décodage complet sans erreur.
- **Audio** : −14,0 LUFS intégré, true peak −1,1 dBFS, LRA 3,1 LU, AAC 48 kHz stéréo.
- **Synchronisation** : sous-titres et animations calés sur les horodatages réels des mots de la voix off.
- **Lisibilité** : sous-titres incrustés dans une pilule sombre en bas d'écran (mots-clés orange), sans recouvrir les interfaces ; planches de contrôle visuel par scène.
- **Données** : aucun nom de client lisible (prénom de démonstration et noms de l'« Activité récente » de l'espace livreur floutés) ; captures limitées aux fonctionnalités réellement présentes (pas de paiement en ligne, pas de GPS temps réel, pas de notifications push, pas de backend).
- **Projet** : aucun code ni aucune donnée de l'application n'a été modifié.

## Note sur la production

- **Voix off** : `fr-FR-YvetteNeural` (edge-tts, service gratuit), débit calé par bloc, mixage avec compression douce.
- **Musique** : piste tech/startup originale composée localement (Python/NumPy, 120 BPM, ré majeur), mixée sous la voix avec ducking.
- **Sous-titres** : générés depuis les timings réels des mots, incrustés par le moteur de rendu HTML/CSS et fournis en `.srt` / `.ass`.
- **Montage** : moteur de scènes HTML/CSS déterministe rendu image par image (Playwright/Edge, 1080 × 1920, 30 fps), encodé avec FFmpeg.
- **Intermédiaires** : `output/proxi-video/` (captures, audio, moteur `build/`, images `build/frames/`, scripts `tools/`).
