# Liste de vérification du débogage à l'exécution (Alipay DevTools)

Ce document est la liste de vérification de **vérification réelle** de lh-ui-alipay. Réussir les tests unitaires / typecheck / la gate verify:acss ≠ utilisable côté Mini Program — chaque élément ci-dessous doit être testé page par page dans Alipay DevTools et les conclusions reportées.

## Échelle actuelle

- 61 composants (23 initiaux + 38 complétés, consommant directement les fonctions pures de share core) + 2 services impératifs
- 57 pages demo (la page d'accueil contient toutes les entrées) ; 55 pages de docs
- État des gates (exécutées dans cette session le 2026-11-06) : `pnpm build` ✅ / `verify:acss` zéro infraction sur 65 produits ✅ / `pnpm test` 625 tests tous au vert ✅ / `typecheck` ✅ / `lint` propre ✅

## Préparation

1. `pnpm build` (produit dist/components/, dist/theme/, dist/icon/)
2. Ouvrir `miniapp/` dans Alipay DevTools (l'appid est dans `mini.project.json` ; mini_npm est inclus dans le miroir de build)
3. La page d'accueil doit lister les 57 entrées demo

## Registre des risques (emplacements de report)

| ID | Risque | Conclusion vérifiée |
| --- | --- | --- |
| R1 | Chaîne de build npm (forme de mini.project.json, dist reflétant mini_npm) | en attente |
| R3 | Différences entre la liste blanche ACSS et la surface de support WXSS | en attente |
| R4 | Différences de forme des champs detail des événements | en attente |

## Bases et mise en page (régression des 23 composants existants)

- [ ] button : rendu complet de type/size/plain/round/circle/loading/disabled
- [ ] icon : glyphes iconfont corrects (app.acss importe déjà dist/icon/iconfont.acss)
- [ ] input : élévation du float label, comptage des caractères `3/20`, bouton clear
- [ ] tag / checkbox / radio / switch : classes modificateurs et états cochés (la coche est dessinée par un pseudo-élément `::after` — à surveiller)
- [ ] dialog : affichage du masque, blocage de la pénétration du scroll par catchtouchmove, z-index via la configuration globale
- [ ] divider / space / row+col grid (le positionnement Grid prend le nœud hôte comme enfant — à surveiller)
- [ ] layout / header / aside / main / footer : disposition flex
- [ ] avatar / badge / card / empty / image (conversion d'index de `my.previewImage`)
- [ ] services message / loading : abonnement du composant point de montage, tramage des files, sémantique de duration

## Retours et superpositions (B1)

- [ ] alert : quatre couleurs sémantiques, icône, closable, plain
- [ ] drawer : quatre directions, mask-closable, dimensions
- [ ] dropdown : rendu des items, paramètres de rappel de l'événement command, fermeture au toucher hors de la couche
- [ ] popover : positionnement des placements prédéfinis (CSS pur), flèche, contenu du slot
- [ ] tooltip : dark/light, placement
- [ ] popconfirm : événements confirm/cancel, boutons réutilisant lh-button (résolution composée de usingComponents)

## Navigation et étapes (B2)

- [ ] tabs : changement d'onglets, défilement
- [ ] steps : connecteurs d'étapes (estimation d'égale hauteur des offsetTops — à surveiller)
- [ ] pagination : plages de pages et points de suspension, pagination
- [ ] breadcrumb : éléments masqués
- [ ] timeline : nœuds de la chronologie
- [ ] segmented : sélecteur segmenté

## Améliorations de formulaire (B3)

- [ ] input-number : incrément/décrément, pas, désactivé
- [ ] select : panneau déroulant, réécriture de la sélection
- [ ] slider : valeur par glissement tactile
- [ ] rate : sélection par étoiles
- [ ] form / form-item : validation et texte d'erreur

## Affichage des données (B4)

- [ ] progress : progression linéaire/circulaire
- [ ] skeleton : séquence de largeurs des lignes squelette
- [ ] statistic : valeurs formatées
- [ ] transfer : sélection et déplacement dans la navette
- [ ] tree : rendu de liste plate, déplier/replier
- [ ] table : rendu de l'en-tête/lignes, défilement scroll-view
- [ ] cascader : colonnes du panneau en cascade

## Date et avancés (B5)

- [ ] date-picker : grille du calendrier (Date a été aplati — surveillez l'état sélectionné)
- [ ] time-picker : colonnes d'heure
- [ ] calendar : vue mensuelle
- [ ] virtual-list : fenêtre de rendu au défilement scroll-view ; mode `estimated-item-height` à hauteur dynamique (après le correctif de mesure, la fenêtre et totalHeight convergent en douceur)
- [ ] notification : piloté par visible, fermeture automatique par duration ; mode de file empilée `stack` (décalages translateY de plusieurs cartes, pour le timing de la correction des mesures voir R3)

## Éléments prioritaires à vérifier (la chaîne de compilation vient de changer — à regarder en premier)

- [ ] pagination **fond de la page active** : `.lh-pagination__page--active` et la variante `:hover` de share sont des règles jointes par virgule ; le pipeline de purification filtre désormais par fragment (auparavant le style de base était supprimé par contiguïté) — ouvrez le demo de pagination et vérifiez si la surbrillance de la page courante est rendue
- [ ] table **rayures de zèbre** : `:nth-child(even)` de share est réécrit en modificateur `--even` lors de la purification et les rayures des lignes sont portées par une classe précalculée côté plateforme — passez l'attribut `stripe` à table et vérifiez les fonds alternés
- [ ] calendar / date-picker **rendu de la grille du calendrier** : la couche logic a aplati les objets Date (year/month/day/champs d'état) ; surveillez les états sélectionné et désactivé
- [ ] progress avec `type="circle"` : dessin réel sur canvas 2d (la couleur de l'arc ne résout pas les variables CSS — en mode sombre vous devez passer une couleur explicite ; ignoré silencie lorsque la base library n'a pas de nœud canvas)
- [ ] aria des formulaires : attributs aria aux racines de checkbox/radio/switch/slider/rate (vérifiez le comportement du lecteur d'écran sur un appareil réel) ; repli du lecteur d'écran lorsqu'un label vide tombe sur un aria-label vide
- [ ] bascule du mode sombre à l'exécution dans le demo de config-provider (branche `.dark` + support de l'analyse du sélecteur composé `page.dark` en ACSS, R3)
- [ ] checkbox / radio / switch / dialog : les coches et les curseurs sont dessinés par le pseudo-élément `::after` de share styles — rendez les quatre états (par défaut/coché/désactivé/indéterminé) un par un et vérifiez que le pseudo-élément s'applique

## Complément d'étude de marché (les 8 composants de M-a5 — nouvelle surface de vérification)

- [ ] collapse : accordéon/ouverture multiple, réécriture contrôlée onChange, animation d'expansion (grid-template-rows 0fr/1fr)
- [ ] descriptions : mode border, span traversant les colonnes, disposition à colonnes fixes
- [ ] spinner : trois tailles, couleur personnalisée (rendu dégradé de l'anneau border — jugez l'impression sur la plateforme)
- [ ] affix : **comportement de CSS sticky au niveau page et à l'intérieur de scroll-view** (R3 en attente) ; mode précis de offset-bottom avec réécriture de scroll-top
- [ ] backtop : retour en haut via my.pageScrollTo au niveau page ; seuil de visibility-height pour l'affichage
- [ ] anchor : mesure groupée à portée de page avec `my.createSelectorQuery()` (R3 en attente) ; saut par selector de my.pageScrollTo ; surbrillance liée
- [ ] menu : ouverture en accordéon vertical, sous-menus flottants horizontaux/repliés (positionnement approximatif par placements CSS prédéfinis)
- [ ] upload : ajout d'images dans la liste via my.chooseImage, exceed lorsque max-count est atteint, rejet par accept/taille (reject), aperçu via my.previewImage, réécriture de la suppression

## Conventions de report

- Enregistrer « ✅ passé / ⚠️ anormal (capture + journal console) » pour chaque élément
- Enregistrer les éléments anormaux dans le tableau des risques R1–R4 de `docs/alipay/alipay组件库计划.md` et synchroniser AGENTS.md §5
- Après confirmation d'une différence de plateforme, remplacer la mention « en attente de vérification IDE » dans le commentaire d'en-tête correspondant par la conclusion vérifiée et la date
