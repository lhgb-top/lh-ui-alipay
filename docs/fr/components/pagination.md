# Pagination

Lorsque le volume de données est trop important, la pagination permet de les
décomposer. L'intervalle de pages (points de suspension inclus) et le clamp
reposent sur des fonctions pures de share core ; le changement du nombre
d'éléments par page s'appuie sur le `<picker mode="selector">` natif d'Alipay.

> Double mode contrôlé / non contrôlé : si l'extérieur transmet `current`, la
> valeur interne est synchronisée (contrôlé) ; sinon, la valeur interne pilote
> le rendu. La saisie du saut de page fonctionne par « brouillon d'édition +
> soumission unique à la perte de focus / confirmation » : une chaîne vide ou
> un nombre illégal ne déclenche pas de saut. Les boutons de pagination
> avant / arrière et les numéros de page sont des vues dessinées maison ;
> la désactivation aux bornes se traduit par une interception du clic.

<div class="sim-frame">
  <div class="lh-pagination">
    <span class="lh-pagination__total">120 au total</span>
    <div class="lh-pagination__btn">‹</div>
    <div class="lh-pagination__pages">
      <div class="lh-pagination__btn lh-pagination__page--active">1</div>
      <div class="lh-pagination__btn">2</div>
      <div class="lh-pagination__btn">3</div>
      <div class="lh-pagination__btn">4</div>
      <div class="lh-pagination__btn">5</div>
      <span class="lh-pagination__ellipsis">•••</span>
      <div class="lh-pagination__btn">12</div>
    </div>
    <div class="lh-pagination__btn">›</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-pagination total="{{120}}" current="{{current}}" onChange="onPageChange"></lh-pagination>
```

```ts
Page({
  data: { current: 1 },
  onPageChange(e) { this.setData({ current: e.detail.current }) },
})
```

## Fonctionnalités complètes

```xml
<lh-pagination
  total="{{120}}"
  page-size="{{pageSize}}"
  current="{{current}}"
  page-sizes="{{[10, 20, 30, 40]}}"
  show-total
  show-size-changer
  show-jumper
  onChange="onPageChange"
  onSizeChange="onSizeChange"
></lh-pagination>
```

```ts
Page({
  data: { current: 1, pageSize: 10 },
  onPageChange(e) { this.setData({ current: e.detail.current }) },
  onSizeChange(e) {
    // page-size devrait être réécrit de manière contrôlée par l'extérieur
    this.setData({ pageSize: e.detail.size, current: 1 })
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| total | Nombre total de données | number | `0` |
| page-size | Nombre d'éléments par page | number | `10` |
| current | Page actuelle (à partir de 1 ; non transmis = non contrôlé) | number | — |
| page-sizes | Options du nombre d'éléments par page | array | `[10, 20, 30, 40]` |
| show-total | Afficher le nombre total d'éléments | boolean | `false` |
| show-size-changer | Afficher le sélecteur de taille de page (picker) | boolean | `false` |
| show-jumper | Afficher la saisie de saut de page | boolean | `false` |
| simple | Mode compact | boolean | `false` |
| disabled | Désactivé | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onInput | Changement de page actuelle (voie v-model) | `{ value }` |
| onChange | Changement de page actuelle | `{ current }` |
| onSizeChange | Changement du nombre d'éléments par page | `{ size }` |
