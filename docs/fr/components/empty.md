# Vide

Espace réservé d'état vide : illustration à icône + description + zone
d'actions.

> Différences intra-plateforme : l'illustration par défaut à l'encre de Chine
> est en forme svg, or les Mini Programs ne gèrent pas `<svg>` — dégradée en
> illustration iconfont ; les illustrations personnalisées passent par la prop
> `image`. L'illustration du slot par défaut des extrémités vue3 / uniapp
> n'est pas prise en charge car les Mini Programs ne peuvent pas détecter le
> contenu des slots.

<div class="sim-frame">
  <div class="lh-empty">
    <div class="lh-empty__image">
      <span class="lh-empty__illustration lh-iconfont lh-iconfont--image" style="font-size: 48px; color: #C8C8C8;"></span>
    </div>
    <div class="lh-empty__description">Tout est vide ici</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-empty description="Tout est vide ici"></lh-empty>
```

## Image personnalisée et zone d'actions

```xml
<lh-empty image="https://…/empty.png" description="Aucun résultat trouvé">
  <lh-button slot="actions" size="small" type="primary">Retour à l'accueil</lh-button>
</lh-empty>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| description | Texte descriptif de l'état vide | string | — |
| image | URL d'image personnalisée (remplace l'illustration d'icône par défaut) | string | — |

## Slots

| Slot | Description |
| --- | --- |
| actions | Zone d'actions en bas (groupe de boutons) |
