# Mentions

Champ de saisie de mentions @ : la saisie d'un @ en fin de texte déclenche
le panneau des candidats, et la sélection réécrit
`prefix + label + espace` (proposé tant par TDesign qu'Ant Design Mini).

> Adaptation côté appareil : la position du curseur n'est pas lisible
> (onInput de l'input MP ne fournit pas le curseur), la fin du texte est
> toujours considérée comme le curseur (seul « le @ en fin de texte
> déclenche la mention » est pris en charge, même approche que la branche MP
> d'uniapp) ; il est recommandé de positionner le panneau dans l'arbre du
> composant avec un style fixed en ligne + mesure SelectorQuery +
> mathématiques pures du popper share ; la navigation au clavier n'est pas
> prise en charge (les MP n'ont pas d'événements clavier). L'événement
> update:model-value de wxapp est porté par change côté appareil (les tirets
> et deux-points ne peuvent être liés en AXML).

<div class="sim-frame">
  <div class="lh-mentions">
    <input class="lh-mentions__inner" value="Bonjour @Camille " readonly />
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-mentions
  model-value="{{value}}"
  options="{{options}}"
  placeholder="Saisissez @ pour déclencher une mention"
  onChange="onChange"
  onSelect="onSelect"
></lh-mentions>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Texte courant (segments @ inclus) | string | `''` |
| options | Membres candidats (label est réécrit dans le texte, value est l'identifiant machine ; peut être disabled) | array | `[]` |
| prefix | Caractère déclencheur | string | `@` |
| placeholder | Espace réservé | string | `''` |
| disabled | Désactivé | boolean | `false` |
| multiline | Multiligne (forme textarea) | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onChange | Le texte a changé | `{ value }` |
| onSelect | Un candidat a été sélectionné | `{ option }` |
| onVisibleChange | Affichage / masquage du panneau | `{ visible }` |
