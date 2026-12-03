# Étapes

Barre de navigation guidant l'utilisateur dans l'accomplissement d'une tâche
selon un processus. Les données des étapes passent par la prop `items`
(pilotage par données, en remplacement des sous-composants par slot) ; les
traits de liaison sont dessinés par les pseudo-éléments des styles share, et
le dernier élément est masqué par la classe `--line-last`.

> Le dernier élément d'une ligne horizontale avec retour à la ligne est
> estimé à hauteur égale (pas de mesure DOM côté appareil) ; aucun retour à
> la ligne en mode vertical.
> Règle d'icône : icon personnalisé > coche finish (✓) > croix error (✕) >
> numéro d'ordre.

<div class="sim-frame">
  <div class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish lh-steps__item--line-last">
      <div class="lh-steps__head"><span class="lh-steps__icon lh-iconfont lh-iconfont--check"></span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">Saisir les informations de base</span></div>
    </div>
    <div class="lh-steps__item lh-steps__item--process">
      <div class="lh-steps__head"><span class="lh-steps__icon">2</span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">Téléverser les justificatifs</span></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait">
      <div class="lh-steps__head"><span class="lh-steps__icon">3</span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">En attente de validation manuelle</span></div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-steps
  current="{{current}}"
  items="{{items}}"
  clickable
  onInput="onStepInput"
></lh-steps>
```

```ts
Page({
  data: {
    current: 1,
    items: [
      { title: 'Étape 1', description: 'Saisir les informations de base' },
      { title: 'Étape 2', description: 'Téléverser les justificatifs' },
      { title: 'Étape 3', description: 'En attente de validation manuelle' },
      { title: 'Étape 4', description: 'Activation terminée' },
    ],
  },
  onStepInput(e) { this.setData({ current: e.detail.value }) },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| current | Indice de l'étape courante (à partir de 0) | number | `0` |
| direction | Direction (horizontal / vertical) | string | `horizontal` |
| clickable | Les étapes sont cliquables pour la navigation | boolean | `false` |
| status | Statut global couvrant toutes les étapes (lorsqu'il n'est pas transmis, dérivé de current) | string (wait / process / finish / error) | — |
| items | Données des étapes (title / description / icon) | array | `[]` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onInput | Clic sur une étape navigable (voie current) | `{ value }` |
| onChange | Clic sur une étape navigable | `{ index }` |
