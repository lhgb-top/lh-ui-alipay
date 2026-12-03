# Loading masque

Un service impératif : masque plein écran avec un icône rotatif. Il utilise le même **modèle de composant point de montage** que message.

<div class="sim-frame">
  <!-- .lh-loading est un masque absolute/fixed ; dégradé en bloc local à l'intérieur du simulateur -->
  <div class="lh-loading lh-loading--fullscreen" style="position: relative; inset: auto; min-height: 120px; border-radius: 8px;">
    <text class="lh-iconfont lh-iconfont--loading" style="font-size: 28px;"></text>
    <span class="lh-loading__text">Chargement</span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Importer le point de montage

```xml
<lh-loading-host />
```

```json
{
 "usingComponents": {
   "lh-loading-host": "@lh-ui/alipay/dist/loading/lh-loading-host"
 }
}
```

## Appels du service

```ts
import { closeLhLoading, showLhLoading } from '@lh-ui/alipay'

showLhLoading({ text: 'Chargement' })
setTimeout(() => closeLhLoading(), 1500)

// Sans texte
showLhLoading()
closeLhLoading()
```

## Options

| Prop | Description | Type | Défaut |
| --- | --- | --- | --- |
| text | Texte indicatif | string | — |
| background | Couleur de fond du masque (CSS color) | string | Couleur de masque du thème |
| spinner | Affiche l'icône rotative | boolean | `true` |

## Notes de comportement

- Masque singleton : des `showLhLoading` répétés ne mettent à jour que le texte / le fond, sans empilement
- Le masque bloque la pénétration du scroll avec `catchtouchmove` (sémantique lockScroll)
- Si aucun host n'est monté, le service ne lève pas d'erreur ; il se contente d'un `console.warn` en développement
