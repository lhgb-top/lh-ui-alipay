# Sélecteur de couleur

Sélecteur de couleur composé d'un déclencheur et d'un panneau (panneau de
saturation / curseur de teinte / curseur d'opacité / couleurs prédéfinies /
saisie hex-rgb) (Ant Design Mini / TDesign en fournissent tous).

> Adaptation sur terminal : le panneau est positionné au sein de l'arbre des
> composants par un style fixed en ligne (sans root-portal) + mesure par
> SelectorQuery + mathématiques pures du popper de share (convention sur les
> calques flottants du AGENTS §V.8), en cas d'échec de mesure le panneau est
> replié ; le glissement utilise les trois événements touch + la conversion par
> cache des mesures (même structure que la branche MP de wxapp / uniapp) ; le
> fond du panneau de saturation est une couleur unie hsl de la teinte courante
> (les styles share n'ont pas de règle de double dégradé, le terminal ne
> rajoute pas de visuel de son propre chef, c'est à share de l'ajouter de
> manière unifiée) ; les micro-ajustements au clavier ne sont pas intégrés (les
> Mini Programs n'ont pas d'événements clavier). L'événement
> update:model-value de wxapp est porté sur terminal par change (les noms en
> tirets + deux-points ne peuvent pas être liés dans AXML).

<div class="sim-frame">
  <div class="lh-color-picker">
    <div class="lh-color-picker__swatch" style="background-color: #2B4C7C;"></div>
    <div class="lh-color-picker__value">#2B4C7C</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-color-picker
  model-value="{{color}}"
  predefine="{{predefine}}"
  onChange="onChange"
></lh-color-picker>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Couleur courante (chaîne hex / rgb, chaîne vide signifie aucune sélection) | string | `''` |
| format | Format de sortie (hex / rgb) | string | `hex` |
| show-alpha | Curseur d'opacité | boolean | `false` |
| predefine | Palette de couleurs prédéfinies (tableau de chaînes hex / rgb) | array | `[]` |
| size | Taille | string | `medium` |
| disabled | Désactivé | boolean | `false` |
| clearable | Effaçable | boolean | `false` |
| placeholder | Espace réservé | string | `''` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onChange | Changement de couleur (glissement en temps réel / saisie en deux étapes / sélection directe d'une pastille) | `{ value }` |
| onClear | Effacement | `{}` |
| onVisibleChange | Affichage / masquage du panneau | `{ visible }` |
