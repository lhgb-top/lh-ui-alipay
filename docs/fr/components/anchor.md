# Ancre

Liens de navigation dans un conteneur défilant : met en évidence la section
courante et permet le saut par clic (équivalent TDesign Indexes / Anchors).

> Adaptation sur l'app (consignée dans l'en-tête du composant, mesures réelles
> à venir) : les décalages sont calculés par `my.createSelectorQuery()`
> (portée page) en mesurant par lot les rect des ancres `#id` + le rect du
> conteneur → calcul pur `computeAnchorOffsets` ; en cas d'échec de mesure,
> la valeur est enregistrée comme Infinity (la comparaison de hit est alors
> toujours fausse). `currentTop` provient de la prop `scroll-top` (réécrite
> par onPageScroll de la page). Le saut par clic au niveau page passe par
> `my.pageScrollTo({ selector: '#<id>', duration })` ; à l'intérieur d'un
> scroll-view, impossible de réécrire le scroll-top ancêtre — seul l'événement
> `select` est émis (avec le scrollTop cible) et l'utilisateur le relie.

<div class="sim-frame">
  <div style="display: flex; gap: 16px;">
    <div class="lh-anchor" style="width: 90px;">
      <div class="lh-anchor__list">
        <div class="lh-anchor__item"><span class="lh-anchor__link lh-anchor__link--active" style="font-size: 12px;">Section 1</span></div>
        <div class="lh-anchor__item"><span class="lh-anchor__link" style="font-size: 12px;">Section 2</span></div>
        <div class="lh-anchor__item"><span class="lh-anchor__link" style="font-size: 12px;">Section 3</span></div>
      </div>
    </div>
    <div style="flex: 1; font-size: 12px; color: #999;">← La surbrillance courante est calculée à partir de scroll-top et des décalages des ancres</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<view class="layout">
  <lh-anchor items="{{items}}" scroll-top="{{scrollTop}}" onSelect="onSelect"></lh-anchor>
  <view id="section-1">…</view>
  <view id="section-2">…</view>
</view>
```

```ts
Page({
  data: { scrollTop: 0, items: [{ id: 'section-1', title: 'Section 1' }] },
  onPageScroll(e) { this.setData({ scrollTop: e.scrollTop }) },
  onSelect(e) { my.pageScrollTo({ scrollTop: e.detail.scrollTop, duration: 300 }) },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| items | Éléments d'ancre (id / title / children? ; children exprime la hiérarchie, aplatissement + indentage par niveau au rendu) | array | `[]` |
| direction | Direction (vertical / horizontal) | string | `vertical` |
| scroll-top | Réécriture de la position de défilement (onPageScroll de la page) | number | `0` |
| active-id | Ancre en surbrillance courante (contrôlé ; si non transmis, calculée à partir des décalages) | string | `''` |
| container | Sélecteur du conteneur (mode scroll-view) | string | `''` |
| duration | Durée du saut (ms) | number | `300` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onSelect | Clic sur une ancre | `{ id, index, scrollTop }` (scrollTop est la position cible ; en mode scroll-view, c'est à l'utilisateur de la remonter) |
