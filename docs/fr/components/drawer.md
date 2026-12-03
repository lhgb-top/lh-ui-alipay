# Tiroir

Tiroir latéral / multi-côtés avec masque. La propagation du défilement est
interceptée par `catchtouchmove`.

> Le piège de focus (focus-trap) est une sémantique DOM, sans pertinence sur ce
> terminal : le contrat `shouldDrawerTrapFocus` est conservé mais ignoré.
> Lorsque `size` n'est pas défini, la largeur / hauteur préréglée de share est
> appliquée selon direction.

<div class="sim-frame">
  <div class="lh-drawer__mask" style="position: absolute; inset: 32px 12px;">
    <div class="lh-drawer__panel lh-drawer__panel--right" style="position: relative; inset: auto; width: 180px; height: 100%; margin: 0 0 0 auto;">
      <div class="lh-drawer__header">
        <span class="lh-drawer__title">Titre du tiroir</span>
        <span class="lh-drawer__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-drawer__body" style="font-size: 13px;">Zone de contenu du tiroir droit</div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-button onClick="open">Ouvrir le tiroir</lh-button>

<lh-drawer visible="{{visible}}" title="Titre du tiroir" direction="right" onClose="onClose">
  <view>Zone de contenu</view>
</lh-drawer>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| visible | Affiché ou non (contrôlé) | boolean | `false` |
| title | Titre | string | — |
| direction | Direction (right / left / top / bottom) | string | `right` |
| size | Taille du panneau (width/height, px ajouté aux valeurs numériques ; si non défini, repli sur la valeur share 30 % selon direction) | number / string | `30%` |
| mask-closable | Ferme au clic sur le masque | boolean | `false` |
| show-close | Affiche le bouton de fermeture en haut à droite | boolean | `true` |
| lock-scroll | Verrouille le défilement (catchtouchmove) | boolean | `true` |
| close-on-esc | Fermeture ESC (ignorée sur ce terminal) | boolean | `true` |
| z-index | Niveau z (configuration globale si non défini) | number | Configuration globale |

## Slots

| Slot | Description |
| --- | --- |
| default | Zone de contenu |
| footer | Zone d'actions en bas |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onClose | Fermeture | `{ reason }` (maskClick / close) |
