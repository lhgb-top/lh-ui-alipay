# Panneau flottant

Panneau flottant : panneau en absorption en bas en fixed, le glisser suit le
doigt sur l'en-tête (ou la zone de contenu lorsque l'option est activée), et
le relâcher s'aimante sur le palier d'ancre le plus proche. La géométrie des
ancres (conversion en pourcentages / tri croissant avec dédoublonnage / clamp
des hauteurs / aimantation à l'ancre la plus proche) a sa source de vérité
dans share core/floating-panel ; la forme fixed de la couche visuelle et les
classes BEM proviennent de share styles/floating-panel.

> **Différences de plateforme (consignées)** : `update:modelValue` avec
> deux-points + camelCase ne peut pas être lié en AXML sous la forme `on` +
> camelCase (enregistrement existant dans ce dépôt, voir les en-têtes de
> commentaire de lh-autocomplete / lh-color-picker) ; la couche composant
> déclenche néanmoins `triggerEvent('update:modelValue')` pour honorer le
> contrat de noms d'événements des six extrémités, et émet simultanément
> `change` (`detail: { index }`) comme canal de réécriture équivalent liable
> en AXML — **il est recommandé aux utilisateurs de cette extrémité de lier
> `onChange`**. La hauteur de la zone d'affichage est obtenue via
> `my.getSystemInfoSync().windowHeight` (667 en repli hors Mini Program,
> n'affecte que la base de conversion des ancres en pourcentage). Lorsque
> `anchors` reçoit un tableau vide (par défaut), repli sur les ancres par
> défaut de share `[60, '40%']`.

## Utilisation de base

Utilisation contrôlée : `model-value` est lié à l'index du palier courant,
`onChange` effectue la réécriture :

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  model-value="{{index}}"
  onChange="onChange"
>
  <view>Contenu du panneau (slot default)</view>
</lh-floating-panel>
```

```ts
Page({
  data: {
    anchors: [], // tableau vide = non défini → repli sur les ancres par défaut [60, '40%']
    index: 0,
  },
  onChange(e) {
    this.setData({ index: e.detail.index })
  },
})
```

## Ancres personnalisées

Les ancres sont des valeurs en px ou des chaînes `'pourcentage'` (converties
selon la hauteur de la zone d'affichage), automatiquement triées par ordre
croissant avec dédoublonnage en interne :

```xml
<lh-floating-panel anchors="{{[100, 300, 500]}}" model-value="{{index}}"></lh-floating-panel>
<lh-floating-panel anchors="{{['25%', '50%']}}" model-value="{{index}}"></lh-floating-panel>
```

## Glisser et événements de hauteur

- `heightChange` (`detail: { height }`) : changement de hauteur lors du suivi
  du doigt et de l'aimantation au relâcher ;
- `change` (`detail: { index }`) : changement de palier après aimantation au
  relâcher ;
- `update:modelValue` : réécriture contrôlée émise en même temps que `change`
  (non liable en AXML, voir l'enregistrement des différences de plateforme
  ci-dessus).

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  model-value="{{index}}"
  onChange="onChange"
  onHeightChange="onHeightChange"
></lh-floating-panel>
```

## Slot d'en-tête

Le slot `header` affiche par défaut la barre de préhension (`__handle`), et
peut être personnalisé :

```xml
<lh-floating-panel anchors="{{anchors}}" model-value="{{index}}">
  <view slot="header" class="my-header">Tirez-moi</view>
  <view>Contenu du panneau</view>
</lh-floating-panel>
```

## Glisser de la zone de contenu et zone de sécurité

`content-draggable=false` : seul l'en-tête peut être tiré (la zone de contenu
conserve le défilement natif) ; `safe-area-inset-bottom=false` : désactive
l'espace réservé de la zone de sécurité inférieure :

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  content-draggable="{{false}}"
  safe-area-inset-bottom="{{false}}"
></lh-floating-panel>
```

## Désactivé

```xml
<lh-floating-panel anchors="{{anchors}}" disabled="{{true}}"></lh-floating-panel>
```

## Accessibilité

Nœud racine `aria-role="region"` + `aria-label` ; le nom accessible provient
de la sémantique de repli de share `getFloatingPanelAria` (« Panneau flottant,
palier i / N »).

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| anchors | Tableau des hauteurs d'aimantation (nombre en px ou `'pourcentage'` ; tableau vide → repli sur `[60, '40%']`) | `(number \| string)[]` | `[]` |
| model-value | Index du palier d'aimantation courant (contrôlé) | `number` | `0` |
| content-draggable | La zone de contenu peut être tirée (false : seul l'en-tête) | `boolean` | `true` |
| safe-area-inset-bottom | Espace réservé de la zone de sécurité inférieure | `boolean` | `true` |
| disabled | Désactive le glisser | `boolean` | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:modelValue | Réécriture contrôlée (non liable en AXML, différence consignée ; émise en même temps que change) | `{ index: number }` |
| change | Changement de palier après aimantation au relâcher (liaison recommandée) | `{ index: number }` |
| heightChange | Changement de hauteur du panneau (suivi du doigt + aimantation) | `{ height: number }` |

## Slots

| Slot | Description | Contenu par défaut |
| --- | --- | --- |
| default | Contenu du panneau | Aucun |
| header | Zone de glisser de l'en-tête | Barre de préhension `__handle` |
