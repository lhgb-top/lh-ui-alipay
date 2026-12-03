# InputNumber (compteur)

Ne permet que la saisie de valeurs numériques standard ; prend en charge les
boutons de pas, le clamp aux bornes et la convergence de précision.

> value est contrôlé : dans le rappel onInput du `<input>` intégré, setData
> répercute la valeur et émet l'événement `input` ; l'utilisateur doit
> réécrire value pour un contrôle complet (même approche que lh-input).
> Côté appareil, pas de flèches haut/bas au clavier ni d'accélération par
> appui long de la souris : le pas ne se déclenche que via les boutons +/−
> (`controls`) ; au blur, une valeur hors bornes est ramenée dans [min, max].
> Le clavier de saisie utilise `type="digit"` (avec point décimal).

<div class="sim-frame">
  <div class="lh-input-number">
    <div class="lh-input-number__decrease"><span class="lh-iconfont lh-iconfont--minus"></span></div>
    <input class="lh-input-number__input" value="1" />
    <div class="lh-input-number__increase"><span class="lh-iconfont lh-iconfont--plus"></span></div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-input-number value="{{value}}" onInput="onInput"></lh-input-number>
```

```ts
Page({
  data: { value: 1 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Bornes / pas / précision

```xml
<lh-input-number
  value="{{value}}"
  min="{{1}}"
  max="{{10}}"
  step="{{2}}"
  precision="{{2}}"
  onInput="onInput"
></lh-input-number>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value | Valeur courante (null signifie vide, contrôlé) | number / null | `null` |
| min | Valeur minimale | number | `-Infinity` |
| max | Valeur maximale | number | `Infinity` |
| step | Pas | number | `1` |
| precision | Précision numérique (décimales) | number | — |
| size | Taille (small / medium / large) | string | Configuration globale / `medium` |
| disabled | Désactivé | boolean | `false` |
| controls | Afficher les boutons de contrôle +/− | boolean | `true` |
| placeholder | Texte d'espace réservé | string | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onInput | Changement de valeur (voie v-model) | `{ value }` |
| onChange | Changement de valeur (convergence au blur / pas) | `{ value }` |
| onIncrease / onDecrease | Clic sur un bouton de pas | `{ value }` |
| onFocus / onBlur | Focus / perte de focus (le blur ramène la valeur dans les bornes) | `{ value }` (blur) |
