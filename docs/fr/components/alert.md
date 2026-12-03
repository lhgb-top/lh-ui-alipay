# Alerte

Affiche des informations importantes dans la page. Les icônes sémantiques
sont rendues sous forme de glyphes iconfont (les Mini Programs ne prennent
pas en charge svg).

> `visible` est une prop contrôlée : le clic sur le bouton de fermeture émet
> uniquement l'événement `close` ; c'est la couche externe qui décide du
> masquage (même sémantique contrôlée que dialog).

<div class="sim-frame">
  <div class="lh-alert lh-alert--info" style="margin-bottom: 12px;">
    <span class="lh-alert__icon lh-iconfont lh-iconfont--info"></span>
    <div class="lh-alert__content">
      <div class="lh-alert__title">Titre de l'information</div>
      <div class="lh-alert__description">Ceci est un texte descriptif</div>
    </div>
  </div>
  <div class="lh-alert lh-alert--success lh-alert--plain" style="margin-bottom: 12px;">
    <div class="lh-alert__content"><div class="lh-alert__title">Style épuré</div></div>
  </div>
  <div class="lh-alert lh-alert--warning">
    <span class="lh-alert__icon lh-iconfont lh-iconfont--warning"></span>
    <div class="lh-alert__content"><div class="lh-alert__title">Fermable</div></div>
    <span class="lh-alert__close lh-iconfont lh-iconfont--close"></span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-alert type="success" title="Succès" description="Texte descriptif" show-icon></lh-alert>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| visible | Affichage (contrôlé) | boolean | `true` |
| type | Type sémantique (info / success / warning / danger) | string | `info` |
| title | Titre | string | — |
| description | Texte secondaire (le slot par défaut est également possible) | string | — |
| closable | Fermable | boolean | `false` |
| show-icon | Afficher l'icône sémantique | boolean | `false` |
| plain | Style épuré à couleurs claires | boolean | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Texte secondaire (au choix avec la prop description) |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onClose | Clic sur le bouton de fermeture | — |
