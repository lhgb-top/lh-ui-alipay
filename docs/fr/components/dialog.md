# Boîte de dialogue

Fenêtre modale au niveau de la page. La propagation du défilement est
interceptée par `catchtouchmove` (les Mini Programs n'ont pas de solution
fondée sur le DOM).

> Les Mini Programs n'ont pas de touche ESC, la déclaration
> `close-on-press-escape` est conservée (alignement de l'API) mais n'a pas
> d'effet sur terminal.

<div class="sim-frame">
  <!-- La classe mask est en position fixe, dans le simulateur elle est dégradée en positionnement absolu local -->
  <div class="lh-dialog__overlay" style="position: absolute; inset: 32px 12px;">
    <div class="lh-dialog" style="position: relative; inset: auto; transform: none; margin: 48px auto 0; width: 240px;">
      <div class="lh-dialog__header">
        <span class="lh-dialog__title">Confirmation</span>
        <span class="lh-dialog__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-dialog__body" style="font-size: 13px;">Voulez-vous vraiment supprimer cet enregistrement ?</div>
      <div class="lh-dialog__footer">
        <button class="lh-button lh-button--default lh-button--small">Annuler</button>
        <button class="lh-button lh-button--primary lh-button--small">OK</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-button type="primary" onClick="open">Ouvrir</lh-button>

<lh-dialog visible="{{visible}}" title="Confirmation" onClose="onClose">
  <view>Zone de contenu</view>
  <view slot="footer">
    <lh-button onClick="onClose">Annuler</lh-button>
    <lh-button type="primary" onClick="onConfirm">OK</lh-button>
  </view>
</lh-dialog>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
  onConfirm() {
    this.setData({ visible: false })
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| visible | Afficher | boolean | `false` |
| title | Titre | string | — |
| width | Largeur (une valeur numérique est complétée par px) | number / string | — |
| top | Décalage par rapport au haut | string | — |
| lock-scroll | Verrouiller le défilement (catchtouchmove sur le masque) | boolean | `true` |
| close-on-click-modal | Fermer en cliquant sur le masque | boolean | `true` |
| close-on-press-escape | Fermer avec ESC (ignoré sur terminal) | boolean | `true` |
| position | Position (top / center / bottom) | string | `center` |
| z-index | z-index (en l'absence de réglage, reprend la configuration globale `getLhConfig().zIndex`) | number | Configuration globale |

## Slots

| Slot | Description |
| --- | --- |
| default | Zone de contenu |
| footer | Zone d'actions (ligne de boutons) |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onClose | Fermeture | `{ reason }` (modalClick / close) |
