# Sélecteur arborescent

Sélecteur arborescent composé d'un déclencheur et d'un panneau lh-tree intégré
(TDesign / Ant Design Mini en proposent tous un).

> Adaptation sur l'appareil : share core n'a pas de module tree-select ;
> l'architecture est identique à celle des plateformes wxapp / uniapp (toute la
> logique pure de l'arbre consomme les fonctions pures core/tree dans lh-tree,
> ce composant ne recopie rien, et lh-tree est intégré via un chemin relatif
> json usingComponents) ; le panneau est positionné au sein de l'arbre de
> composants par un style fixed en ligne (pas de root-portal) + mesure
> SelectorQuery + mathématiques pures du popper share (la largeur suit le
> déclencheur) ; le panneau est contrôlé par a:if : à chaque ouverture, l'arbre
> est remonté, la valeur courante servant de valeur initiale pour les
> default-*-keys (l'arbre est non contrôlé sur l'appareil, la remontée à
> l'ouverture sert de logique de réaffichage). En sélection simple, le clic sur
> un nœud sélectionne et ferme ; en sélection multiple, la coche passe par une
> case à cocher (avec cascade parent / enfant). L'événement update:model-value
> de wxapp est porté par change sur l'appareil.

<div class="sim-frame">
  <div class="lh-tree-select">
    <div class="lh-tree-select__trigger">
      <div class="lh-tree-select__value">Huadong / Zhejiang</div>
      <span class="lh-iconfont lh-iconfont--arrow-down lh-tree-select__arrow"></span>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-tree-select
  model-value="{{value}}"
  data="{{treeData}}"
  placeholder="Sélectionner une région"
  onChange="onChange"
></lh-tree-select>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| data | Données de l'arbre (key / label / children / disabled) | array | `[]` |
| model-value | Valeur courante (string en sélection simple / string[] en sélection multiple) | string / string[] | `null` |
| multiple | Sélection multiple (affiche les cases à cocher, cascade parent / enfant) | boolean | `false` |
| disabled | Désactivé | boolean | `false` |
| placeholder | Texte d'attente | string | `''` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onChange | Changement de la sélection | `{ value }` |
