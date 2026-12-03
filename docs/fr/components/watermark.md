# Filigrane

Filigrane : couche pavée superposée au contenu protégé (`pointer-events:none` +
protection contre la sélection). Deux modes : texte et image.

> **Différences entre plateformes (inscrites)** : cette plateforme adopte
> uniformément la forme **pavage par grille CSS** (même approche que uniapp /
> wxapp, pas de pavage canvas) — cellules de grille en view + rotation
> transform, la conversion des positions de pavage passe par la fonction pure
> `layoutWatermarkCells` de share core, et la taille du conteneur est mesurée
> via createSelectorQuery dans le périmètre du composant ; les trois
> plateformes web, elles, utilisent un pavage par dataURL canvas en arrière-plan.

## Utilisation de base

```xml
<lh-watermark content="Famille lh-ui" font-size="{{16}}" gap-x="{{120}}">
  <view class="content">
    <text>Contenu protégé : le filigrane se superpose à cette zone sans bloquer les interactions.</text>
  </view>
</lh-watermark>
```

## Filigrane d'image et plein écran

`image` est prioritaire sur `content` ; `fullscreen` couvre la fenêtre
(positionnement fixed) :

```xml
<lh-watermark image="/logo.png" opacity="{{0.2}}" fullscreen="{{true}}" />
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| content | Texte du filigrane (plusieurs lignes séparées par `\n`) ; effectif lorsque image n'est pas transmis | `string` | `''` |
| image | Adresse de l'image du filigrane ; prioritaire sur content lorsqu'elle est transmise | `string` | `''` |
| opacity | Opacité globale (0-1) | `number` | `0.15` |
| rotate | Angle de rotation de la cellule pavée | `number` | `-22` |
| gap-x | Espacement horizontal en px | `number` | `100` |
| gap-y | Espacement vertical en px (gap-x si non transmis) | `number` | — |
| font-size | Taille de police du texte en px (jeton watermark.fontSize si non transmis) | `number` | — |
| font-color | Couleur du texte (jeton color.text.primary si non transmis) | `string` | — |
| z-index | Empilement de la couche de filigrane (zIndex.normal si non transmis) | `number` | — |
| fullscreen | true couvre tout l'écran ; false positionne en absolu relativement au plus proche parent positionné | `boolean` | `false` |
| disabled | Désactiver le filigrane (la couche de filigrane n'est pas rendue) | `boolean` | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu protégé (le filigrane se superpose au-dessus) |

## Accessibilité

La couche de filigrane est `aria-hidden="true"` ; le nœud racine porte
`aria-role="region"` + `aria-label`.
