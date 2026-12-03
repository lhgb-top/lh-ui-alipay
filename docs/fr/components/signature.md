# Signature

Canvas de signature : `<canvas type="2d">` accueille le tracé pur de share
core/signature (touch → `toSignaturePoint` pour la normalisation →
`drawSmoothSegment` pour le lissage incrémental, `drawStroke` pour compléter
la fin du trait, et undo via instantané + `redrawSnapshot` pour le redraw
complet). Prend en charge la couleur de plume / l'épaisseur du trait / la
couleur de fond / la ligne de repère / la gomme personnalisées, ainsi que
l'espace réservé en état vide et la sémantique aria.

> **Différence de plateforme (enregistrée)** : les modèles de Mini Program ne
> prennent pas en charge les canvas DOM (la chaîne d'événements pointer de
> share, destinée au web, n'est pas disponible) ; cette plateforme consomme
> les mêmes fonctions pures via canvas 2d ; la chaîne d'obtention du contexte
> du canvas est alignée avec lh-chart / lh-circle-progress / lh-qrcode de ce
> dépôt (`SelectorQuery.fields({ node: true })` + alignement des pixels
> physiques DPR). **Mesure asynchrone du point de contact** : `onTouchStart`
> mesure les coordonnées page du canvas via `.fields({ rect: true })` ; les
> trames move précédant la fin de la mesure restent sans action (le cache est
> invalidé après le défilement de la page, et le point de contact est
> remesuré). **Restriction de couleur du canvas** : `strokeStyle` n'interprète
> pas `var(--lh-*)` ; tant que `pen-color` n'est pas explicitement transmis,
> c'est la constante de repli homologue du token clair qui est utilisée (en
> mode sombre, la couleur de la plume sur canvas ne bascule pas avec `.dark` ;
> pour une plume sombre, transmettez explicitement `pen-color`).
> **Différence d'export** : sur web, `toDataURL` renvoie un dataURL de manière
> synchrone, tandis que `Canvas.toDataURL` côté Mini Program est implémenté
> par la capacité de la plateforme (la forme de la valeur renvoyée est à
> vérifier empiriquement dans les DevTools R3) ; la couche composant est
> compatible avec les deux chemins « chaîne transmise directement / Promise
> then », et le résultat est renvoyé uniformément via l'événement `export`.
> **Dégradation de la gomme** : l'effacement de `eraser` est mis en œuvre par
> la couche composant via `globalCompositeOperation = 'destination-out'` ;
> l'instantané de share ne contient que les points, sans le mode de tracé ;
> lors du redraw de undo, le mode de composition est unifié selon l'état
> **eraser courant**, et les tracés de gomme historiques sont redessinés en
> encre ordinaire (pour une sémantique d'effacement précise, utilisez `clear()`
> puis resignez).

## Utilisation de base

```xml
<lh-signature
  id="signature"
  onStart="onStart"
  onSigning="onSigning"
  onEnd="onEnd"
></lh-signature>
```

La pose du stylet déclenche `start` (`detail: { x, y }` correspond aux
coordonnées du canvas), le déclenche `signing` en cours de mouvement (même
detail), et la levée du stylet déclenche `end`.

## Méthodes

Appelez les méthodes du composant via `selectComponent` :

```ts
Page({
  onUndo() {
    this.selectComponent('#signature').undo() // annuler le dernier trait
  },
  onClear() {
    this.selectComponent('#signature').clear() // effacer le canvas
  },
  onExport() {
    // type par défaut 'image/png' ; qualité de compression 0-1 (valable pour jpeg)
    this.selectComponent('#signature').toDataURL('image/png', 0.92)
  },
})
```

Le résultat de `toDataURL` est renvoyé via l'événement `export` (différence de
plateforme enregistrée, voir l'encadré ci-dessus) :

```xml
<lh-signature id="signature" onExport="onExported"></lh-signature>
```

```ts
onExported(e) {
  // e.detail = { url: 'data:image/png;base64,…', type: 'image/png' }
  console.log(e.detail.url)
}
```

`isEmpty()` permet de savoir s'il n'y a actuellement aucun trait (critère de
l'instantané + repli au pixel près via `isCanvasBlank`).

## Ligne de repère et couleur de fond

```xml
<lh-signature guideline="{{true}}"></lh-signature>
<lh-signature background-color="#F7F3EC" pen-color="#B23A3A" line-width="{{5}}"></lh-signature>
```

La ligne de repère est une pointillé horizontal situé dans le tiers inférieur
du canvas (aux 2/3) ; la couleur de fond remplit l'ensemble du canvas (elle
sert également de couleur de fond pour la détermination de l'état vide).

## Désactivé et gomme

```xml
<lh-signature disabled="{{true}}"></lh-signature>
<lh-signature eraser="{{true}}"></lh-signature>
```

L'état désactivé ajoute la classe racine `--disabled`
(`pointer-events: none` + grisonnement), et la pose du stylet n'émet aucun
événement ; l'état gomme ajoute `--eraser` et trace en mode de composition
d'effacement.

## Accessibilité

Le nœud racine porte `aria-role="img"` + `aria-label` ; la sémantique des deux
états vide / non vide est fournie par la couche logic (« Canvas de signature,
veuillez signer » / « Canvas de signature, contenu signé »), et le texte de
l'espace réservé en état vide passe par la voie du langage
(`signature.placeholder`, repli « Veuillez signer », entre en vigueur
automatiquement après l'ajout de la clé côté share).

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| pen-color | Couleur de la plume (retombe sur la constante de repli canvas si non transmis) | `string` | `''` |
| line-width | Épaisseur du trait px | `number` | `3` |
| background-color | Couleur de fond (canvas transparent si non transmis) | `string` | `''` |
| disabled | Désactiver le tracé | `boolean` | `false` |
| guideline | Ligne de repère | `boolean` | `false` |
| height | Hauteur du canvas px | `number` | `200` |
| eraser | Mode gomme (effacement du tracé) | `boolean` | `false` |

## Événements

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| start | Pose du stylet | `{ x: number, y: number }` |
| signing | En cours de mouvement (haute fréquence) | `{ x: number, y: number }` |
| end | Levée du stylet (le trait entre dans l'instantané) | `{}` |
| export | Renvoi du résultat `toDataURL` (différence de plateforme) | `{ url: string, type: string }` |

## Méthodes

| Méthode | Description | Paramètre |
| --- | --- | --- |
| toDataURL | Exporter le canvas en dataURL, le résultat est renvoyé via l'événement `export` | `(type?: string, quality?: number)` |
| clear | Effacer le canvas (remise à zéro de l'instantané + redraw de la base) | aucune |
| undo | Annuler le dernier trait (dépilement de l'instantané + redraw complet) | aucune |
| isEmpty | Aucun trait (renvoie un `boolean`) | aucune |

## Slots

Aucun slot (le canvas est l'ensemble de la vue).
