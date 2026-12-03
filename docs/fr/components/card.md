# Carte

Conteneur carte agrégeant des informations, avec titre, squelette de
chargement et état cliquable.

<div class="sim-frame">
  <div class="lh-card lh-card--shadow-always">
    <div class="lh-card__header">
      <span class="lh-card__title">Chronique de paysages</span>
    </div>
    <div class="lh-card__body" style="font-size: 13px;">Nous ne sommes qu'éphémères en ce bas monde, une goutte dans l'immensité de la mer.</div>
    <div class="lh-card__footer"></div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-card title="Chronique de paysages">
  <text>Nous ne sommes qu'éphémères en ce bas monde, une goutte dans l'immensité de la mer.</text>
</lh-card>
```

## Cliquable et slot footer

```xml
<lh-card title="Carte cliquable" clickable onClick="onCardTap">
  <text>Le clic sur l'ensemble de la carte déclenche l'événement click.</text>
  <view slot="footer" style="display:flex;justify-content:flex-end;">
    <lh-tag size="small">Slot footer</lh-tag>
  </view>
</lh-card>
```

```ts
Page({
  onCardTap() {
    console.log('carte cliquée')
  },
})
```

## État de chargement

Pendant `loading`, la zone de contenu est remplacée par un squelette de trois
lignes (animation de balayage lumineux dont la source est les styles share) :

```xml
<lh-card title="Chargement en cours" loading></lh-card>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| title | Titre de la carte (le slot nommé extra permet d'ajouter du contenu à droite de la ligne de titre) | string | — |
| shadow | Moment d'affichage de l'ombre (always / hover / never ; les Mini Programs n'ont pas de hover — le palier hover est rendu comme always) | string | `always` |
| clickable | Toute la carte est cliquable (un click est émis au clic) | boolean | `false` |
| loading | État de chargement : la zone de contenu est remplacée par un squelette | boolean | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu de la carte |
| extra | Contenu à droite de la ligne de titre (à utiliser conjointement avec title) |
| footer | Zone d'actions en bas de la carte |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onClick | Clic sur l'ensemble de la carte (déclenché uniquement lorsque clickable est activé) | — |
