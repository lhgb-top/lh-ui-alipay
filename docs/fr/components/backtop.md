# Retour en haut

Bouton de retour en haut qui apparaît lorsque la distance de défilement
dépasse un seuil (composant équivalent TDesign).

> Adaptation sur l'app (consignée dans l'en-tête du composant) : les fonctions
> share `resolveScrollTarget` / `getScrollTop` / `backToTop` /
> `supportsScrollEnd` (qui se branchent directement sur
> document.querySelector / window.scrollTo / matchMedia) sont purement et
> simplement supprimées, non importées (assertion inverse du spec). La
> visibilité est pilotée par la prop `scroll-top` (réécrite par onPageScroll
> de la page) ; le retour en haut au niveau page passe par
> `my.pageScrollTo({ scrollTop: 0, duration })`, et à l'intérieur du composant
> (mode scroll-view) un scroll-view intégré prend en charge le slot et l'on
> effectue un `setData` de scroll-top à 0. Les classes de transition fade
> (sémantique Vue transition) ne sont pas importées sur l'app :
> l'affichage / masquage passe par `a:if`.

<div class="sim-frame">
  <div style="position: relative; height: 80px;">
    <div class="lh-backtop" style="position: absolute; right: 24px; bottom: 16px; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 4px; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.12); font-size: 12px;">Haut</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<view class="page" onPageScroll="onPageScroll">
  ...
  <lh-backtop scroll-top="{{scrollTop}}" onClick="onClick"></lh-backtop>
</view>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(e) { this.setData({ scrollTop: e.scrollTop }) },
  onClick() { my.pageScrollTo({ scrollTop: 0, duration: 300 }) },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| visibility-height | Seuil d'affichage (px) | number | `200` |
| duration | Durée du retour en haut (ms) | number | `300` |
| target | Sélecteur cible (usage consigné du mode scroll-view) | string | `page` |
| scroll-top | Réécriture de la position de défilement (onPageScroll de la page) | number | `0` |
| height | Hauteur du déclencheur (une valeur numérique est complétée par px) | number / string | — |
| right | Décalage par rapport à la droite | number | `20` |
| bottom | Décalage par rapport au bas | number | `20` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onClick | Clic sur le bouton (le retour en haut est exécuté par l'utilisateur ou automatiquement par le mode scroll-view intégré au composant) | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu du déclencheur (un bouton intégré est rendu par défaut) |
