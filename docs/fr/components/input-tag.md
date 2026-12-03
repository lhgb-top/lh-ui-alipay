# Saisie de tags

Saisie de tags par une ligne de tags et un champ de saisie en ligne (proposé
tant par TDesign que par Vant).

> Adaptation côté appareil : la touche enter passe par la touche de
> validation du clavier logiciel (onConfirm), comma / space sont détectés via
> le caractère de fin de la valeur saisie (les Mini Programs n'ont pas
> d'événements clavier) ; la navigation au clavier et la suppression du
> dernier tag par backspace ne sont pas pris en charge. L'événement
> update:model-value de wxapp est porté par change côté appareil (les tirets
> et deux-points ne peuvent être liés en AXML).

<div class="sim-frame">
  <div class="lh-input-tag">
    <div class="lh-input-tag__tag"><div class="lh-input-tag__tag-text">Style chinois</div><div class="lh-input-tag__tag-close">✕</div></div>
    <div class="lh-input-tag__tag"><div class="lh-input-tag__tag-text">Encre de Chine</div><div class="lh-input-tag__tag-close">✕</div></div>
    <input class="lh-input-tag__input" placeholder="Saisir, puis valider" readonly />
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-input-tag
  model-value="{{tags}}"
  placeholder="Saisir, puis valider"
  onChange="onChange"
  onAdd="onAdd"
  onRemove="onRemove"
></lh-input-tag>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Tags courants (contrôlé : si non vide, synchronisé en miroir) | string[] | `[]` |
| trigger | Touche de validation de la saisie (enter / comma / space) | string | `enter` |
| placeholder | Espace réservé | string | `''` |
| max | Nombre maximal de tags (les valeurs non positives désactivent la limite) | number | `0` |
| allow-duplicate | Autoriser les tags en double | boolean | `false` |
| readonly | Lecture seule (ne rend ni le champ ni le bouton de fermeture) | boolean | `false` |
| disabled | Désactivé | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onChange | Les tags ont changé | `{ value }` |
| onAdd | Ajout de tag | `{ tag }` |
| onRemove | Suppression de tag | `{ tag }` |
