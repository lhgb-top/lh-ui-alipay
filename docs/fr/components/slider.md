# Curseur

Sélection d'une valeur par glissement dans un intervalle numérique donné, avec
graduations, mode intervalle (double curseur) et désactivation.

> value est contrôlé : le glissement émet l'événement `input`, le relâchement
> émet l'événement `change` ; l'utilisateur doit réécrire value pour un
> contrôle complet (comme avec lh-input).
> Pas de clavier ni de souris côté appareil : le glissement passe par les
> événements touch, onTouchStart met en cache le boundingClientRect de la
> piste (createSelectorQuery), et move calcule le pourcentage à partir du
> cache. catchTouchMove bloque le défilement de la page.
> L'orientation vertical n'est pas prise en charge côté appareil.

<div class="sim-frame">
  <div class="lh-slider">
    <div class="lh-slider__track">
      <div class="lh-slider__bar" style="left: 0; width: 30%;"></div>
      <div class="lh-slider__button-wrapper" style="left: 30%;">
        <div class="lh-slider__button"></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-slider value="{{value}}" onInput="onInput"></lh-slider>
```

```ts
Page({
  data: { value: 30 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Mode intervalle

```xml
<lh-slider value="{{range}}" range onInput="onRangeInput"></lh-slider>
```

```ts
Page({
  data: { range: [20, 60] },
  onRangeInput(e) { this.setData({ range: e.detail.value }) },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value | Valeur courante (en mode range : [début, fin] ; null est ramené à min) | number / [number, number] | `null` |
| min | Valeur minimale | number | `0` |
| max | Valeur maximale | number | `100` |
| step | Pas | number | `1` |
| disabled | Désactivé | boolean | `false` |
| range | Mode intervalle (double curseur) | boolean | `false` |
| show-input | Afficher la valeur courante à droite | boolean | `false` |
| size | Taille (small / medium / large) | string | Configuration globale ou `medium` |
| marks | Graduations ({ valeur : libellé }) | object | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onInput | Changement de valeur pendant le glissement (voie v-model) | `{ value }` |
| onChange | Valeur confirmée au relâchement | `{ value }` |
