# Notification

Affichage global des notifications. Ce composant est une **notification
unique** pilotée par visible (pas de service de point de montage côté
appareil) ; l'empilement est obtenu en rendant plusieurs lh-notification par
la couche externe.

> L'affichage est contrôlé : le bouton de fermeture et la fermeture
> automatique à l'échéance (`duration`) émettent uniquement l'événement
> close ; c'est la couche externe qui décide du masquage réel (même approche
> contrôlée que alert / dialog). `duration=0` désactive la fermeture
> automatique. Le conteneur de position est fixé aux quatre coins (share
> isTopPosition / isRightPosition détermine le côté d'alignement). Rôles
> d'accessibilité : warning / danger → alert, info / success → status (la
> qualité de la lecture vocale sur Alipay est à vérifier sur un appareil
> réel).

<div class="sim-frame">
  <div class="lh-notification lh-notification--top-right" style="position: absolute; top: 12px; right: 12px; left: auto; bottom: auto;">
    <div class="lh-notification__item lh-notification__item--info" aria-role="status">
      <span class="lh-notification__icon lh-iconfont lh-iconfont--info"></span>
      <div class="lh-notification__body">
        <div class="lh-notification__title">Notification système</div>
        <div class="lh-notification__content">Ceci est un message d'information ordinaire</div>
      </div>
      <span class="lh-notification__close lh-iconfont lh-iconfont--close"></span>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-button type="primary" data-type="info" onClick="open">Notification simple</lh-button>

<lh-notification
  visible="{{visible}}"
  type="{{type}}"
  title="{{title}}"
  message="{{message}}"
  position="{{position}}"
  onClose="onClose"
></lh-notification>
```

```ts
Page({
  data: {
    visible: false,
    type: 'info',
    title: 'Notification système',
    message: 'Ceci est un message ordinaire',
    position: 'top-right',
  },
  open(e) {
    const { type, position } = e.currentTarget.dataset
    this.setData({ visible: true, type, position })
  },
  onClose() { this.setData({ visible: false }) },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| visible | Afficher ou non (contrôlé) | boolean | `false` |
| type | Type sémantique (info / success / warning / danger) | string | `info` |
| title | Titre | string | — |
| message | Texte du contenu | string | — |
| duration | Délai de fermeture automatique en millisecondes (0 désactive la fermeture automatique) | number | `4500` |
| position | Position d'apparition (top-left / top-right / bottom-left / bottom-right) | string | `top-right` |
| show-close | Afficher ou non le bouton de fermeture | boolean | `true` |
| stack | File d'attente d'empilement (un tableau non vide active le mode multi-cartes : plusieurs cartes rendues dans un même conteneur, les décalages suivent la chaîne de mesure ; le detail des événements close / click comporte l'index) | array | `[]` |
| z-index | Niveau (configuration globale si non défini) | number | Configuration globale |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onClose | Fermeture (clic sur le bouton de fermeture / échéance de la fermeture automatique) | `{ reason }` (closeClick / timeout) |
| onClick | Clic sur la carte | — |
