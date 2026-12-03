# Évaluation

Composant d'évaluation. Le glyphe en étoile est un nœud de police iconfont ;
les trois états full / half / empty s'expriment par les classes de couleur
BEM de share.

> value contrôlé : après un appui sur une étoile, les événements `input` /
> `change` sont déclenchés, et c'est l'extérieur qui réécrit la valeur.
> Détermination de la demi-étoile : lorsque allow-half est activé, la position
> de l'appui par rapport au milieu de l'élément étoile (mesure du rectangle du
> nœud `.lh-rate__star` via createSelectorQuery) décide d'une étoile entière
> ou d'une demi-étoile ; en cas d'échec de la mesure, repli sur l'étoile
> entière. Les textes par étoile texts[] ne sont pas pris en charge sur cette
> plateforme ; le texte du score utilise le langage « {n} étoiles », modifiable
> via score-template.

<div class="sim-frame">
  <div class="lh-rate">
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--half lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__score">3,5 étoiles</span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-rate value="{{value}}" onInput="onInput"></lh-rate>
```

```ts
Page({
  data: { value: 3 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Demi-étoile et texte du score

```xml
<lh-rate value="{{value}}" allow-half show-text onInput="onInput"></lh-rate>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value | Score actuel (contrôlé) | number | `0` |
| max | Nombre maximum d'étoiles | number | `5` |
| allow-half | Autoriser les demi-étoiles | boolean | `false` |
| readonly | Lecture seule | boolean | `false` |
| disabled | Désactivé | boolean | `false` |
| show-text | Afficher le texte du score | boolean | `false` |
| score-template | Modèle du texte du score (forme « {n} étoiles ») | string | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onInput | Changement de score (voie v-model) | `{ value }` |
| onChange | Changement de score | `{ value }` |
