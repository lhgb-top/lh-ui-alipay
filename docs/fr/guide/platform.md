# Capacités de la plateforme et vérification

Les limites de capacités du runtime natif du Mini Program Alipay, la stratégie d'adaptation de la bibliothèque de composants, et le processus de vérification réelle — car « tests unitaires validés ≠ utilisable dans le Mini Program ».

## Matrice des capacités de la plateforme (conclusions par composant P0)

| Composant | Implémentation native | Dégradation / notes |
| --- | --- | --- |
| button | balise intégrée `<button>` + styles personnalisés | conserve les capacités ouvertes d'Alipay via open-type (getAuthorize, etc.) ; le rappel est retransmis uniformément en tant qu'événement `opentypeevent` via `onGetAuthorize` / `onError` |
| icon | `<text class="lh-iconfont lh-iconfont--{name}">` + police base64 | pas de support `<svg>` ; le pipeline iconfont partage sa source avec uniapp |
| input | balises intégrées `<input>` / `<textarea>` | v-model correspond à `onInput` + `value` contrôlé ; les attributs plateforme sont retransmis |
| tag | `<view>` styles uniquement | aucune différence de plateforme |
| checkbox / radio | views dessinés manuellement (styles maîtrisables, visuellement cohérents avec vue3) | la sémantique de group est simulée via le `triggerEvent` interne du composant |
| switch | view dessiné manuellement | le style du `<switch>` intégré est difficile à unifier ; écarté |
| dialog | masque au niveau page + animation personnalisée ; `catchTouchMove` bloque la pénétration du scroll | la fermeture Échap ne fonctionne pas (pas de clavier) |
| config-provider | singleton de module JS + émetteur d'événements | pas de provide/inject |
| message / loading | composants points de montage + push au niveau module | un host par page ; avertissement en développement s'il n'est pas monté |

Les conclusions d'adaptation plateforme des composants des lots suivants seront reportées dans ce tableau (positionnement des overlays, picker, réutilisation de scroll-view, etc.).

## Liste blanche ACSS

Le Mini Program supprime silencieusement les styles non pris en charge (aucune erreur ; la règle cesse simplement de s'appliquer). La bibliothèque de composants se défend sur deux lignes :

1. **Purification à la compilation** : `build:styles` transforme mécaniquement la source de styles de share en ACSS valide (voir la liste des styles dans [Différences de plateforme](/guide/differences)).
2. **Gate sur les artefacts** : `verify:acss` scanne tous les produits générés (theme / iconfont / composants / hosts de services) et fait échouer la compilation en cas de jokers, sélecteurs d'attribut, `:not()`, `:nth-*`, balises nues, `:hover` ou `@media prefers-*` ; c'est une gate `prepublishOnly` stricte.

## Vérification réelle (irremplaçable)

Les tests unitaires / typecheck / gates ne couvrent que la couche logique JS et la légalité des artefacts — **le visuel et les interactions exigent le parcours sur appareil réel** :

1. Ouvrir le répertoire `miniapp/` dans Alipay DevTools
2. Menu « Build npm » (le miroir demo de ce dépôt fournit déjà `mini_npm/` préconfiguré ; la compilation l'écrase dans une forme cohérente)
3. Compiler et prévisualiser la page d'accueil, puis parcourir la page demo de chaque composant
4. Points clés : alternance thème clair/sombre (config-provider enveloppe la cascade `.dark`), masques d'overlay (pénétration du scroll du dialog), et services impératifs (points de montage de message / loading)

## Base Library minimale et configuration du projet

- La bibliothèque de composants n'utilise que les APIs de base des composants (`Component` / variables CSS), sans dépendance à une Base Library supérieure ; le projet demo est compilé en ouvrant le répertoire `miniapp/` directement dans Alipay DevTools.
- Les projets consommateurs doivent prendre en charge la **build npm** et les **variables CSS** (toutes les versions de Base Library 2.y le satisfont).
