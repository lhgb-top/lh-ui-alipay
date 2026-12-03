# Sélecteur segmenté

Groupe de commutation d'au moins deux segments, souvent utilisé pour la
commutation de vues au sein d'une page. Les options prennent en charge la
forme abrégée par chaîne ou la forme objet `{ label, value, disabled }`.

> La navigation au clavier par flèches directionnelles n'est pas mise en
> œuvre : il n'y a pas d'événements clavier sur cette plateforme. Le curseur
> de sélection est une transition CSS pure (modificateur `--checked` de
> share) ; le modèle n'ajoute pas d'élément curseur.

<div class="sim-frame">
  <div class="lh-segmented">
    <div class="lh-segmented__option lh-segmented__option--checked">Jour</div>
    <div class="lh-segmented__option">Semaine</div>
    <div class="lh-segmented__option">Mois</div>
    <div class="lh-segmented__option">Année</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-segmented model-value="{{value}}" options="{{options}}" onInput="onInput"></lh-segmented>
```

```ts
Page({
  data: {
    value: 'day',
    options: [
      { label: 'Jour', value: 'day' },
      { label: 'Semaine', value: 'week' },
      { label: 'Mois', value: 'month', disabled: true },
      { label: 'Année', value: 'year' },
    ],
  },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Valeur actuelle (v-model contrôlé) | string / number | — |
| options | Options (chaîne ou { label, value, disabled }) | array | `[]` |
| disabled | Désactiver tout le groupe | boolean | `false` |
| block | Remplir le conteneur (les options se partagent la largeur) | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onInput | Changement de sélection (voie v-model) | `{ value }` |
| onChange | Changement de sélection | `{ value }` |
