# Arborescence

Arbre piloté par les données : l'expansion / la sélection / la coche sont
entièrement pilotées par des ensembles de clés (`expanded-keys` /
`selected-keys` / `checked-keys`), et la cascade des coches (descendants +
remontée des ancêtres) est portée par des fonctions pures de share core.

> Notes de plateforme : la flèche d'expansion est le caractère ▸ associé à la
> classe de rotation `--expanded` ; la case à cocher est un élément CSS pur
> (le pseudo-élément `::after` de `__checkbox` dessine la coche / la barre de
> l'état indéterminé). Le chargement différé (callback load), le défilement
> virtuel et la navigation clavier ne sont pas supportés sur l'appareil (les
> properties ne peuvent pas transmettre de fonctions / pas d'événements
> clavier) ; les longues listes sont prises en charge par `max-height` +
> scroll-view.

<div class="sim-frame">
  <div class="lh-tree" style="padding: 12px; font-size: 13px;">
    <div class="lh-tree-node" style="padding-left: 8px;">
      <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
      <span class="lh-tree-node__label">Département A</span>
    </div>
    <div class="lh-tree-node lh-tree-node--selected" style="padding-left: 26px;">
      <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
      <span class="lh-tree-node__label">Équipe R&D</span>
    </div>
    <div class="lh-tree-node lh-tree-node--leaf" style="padding-left: 44px;">
      <span class="lh-tree-node__placeholder"></span>
      <span class="lh-tree-node__checkbox lh-tree-node__checkbox--checked"></span>
      <span class="lh-tree-node__label">Frontend</span>
    </div>
    <div class="lh-tree-node lh-tree-node--leaf" style="padding-left: 44px;">
      <span class="lh-tree-node__placeholder"></span>
      <span class="lh-tree-node__checkbox lh-tree-node__checkbox--indeterminate"></span>
      <span class="lh-tree-node__label">Backend</span>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-tree
  data="{{treeData}}"
  default-expanded-keys="{{['1']}}"
  onExpand="onExpand"
  onSelect="onSelect"
></lh-tree>
```

```ts
Page({
  data: {
    treeData: [
      {
        key: '1',
        label: 'Département A',
        children: [
          { key: '1-1', label: 'Équipe R&D', children: [{ key: '1-1-1', label: 'Frontend' }] },
          { key: '1-2', label: 'Équipe produit' },
        ],
      },
    ],
  },
  onExpand(event) {
    console.log('expand', event.detail?.key, event.detail?.expandedKeys)
  },
  onSelect(event) {
    console.log('select', event.detail?.key, event.detail?.selectedKeys)
  },
})
```

Le clic sur le corps d'un nœud déclenche à la fois l'expansion et la sélection
(`expand-on-click-node` contrôle l'expansion, true par défaut) ; le clic sur la
flèche ne fait que basculer l'expansion. En mode contrôlé, transmettez les
tableaux `expanded-keys` / `selected-keys` / `checked-keys`, sinon l'état
interne du composant prévaut (`default-*` sert de valeur initiale).

## Coche et indépendance parent / enfant

```xml
<lh-tree
  data="{{treeData}}"
  show-checkbox
  default-checked-keys="{{['1-1-1']}}"
  onCheck="onCheck"
></lh-tree>

<lh-tree data="{{treeData}}" show-checkbox check-strictly></lh-tree>
```

Par défaut, parent et enfants sont liés (l'état indéterminé est tracé par une
barre via un pseudo-élément CSS) ; avec `check-strictly`, chaque élément est
indépendant et binaire.

## Conteneur de défilement

```xml
<lh-tree data="{{treeData}}" max-height="200"></lh-tree>
```

Avec `max-height` défini, un scroll-view à défilement vertical est rendu en
repli pour les longues listes.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| data | Données de l'arbre (key / label / children / disabled / isLeaf? ; si isLeaf n'est pas transmis, l'état feuille est déduit de la présence de children) | array | `[]` |
| show-checkbox | Afficher les cases à cocher | boolean | `false` |
| multiple | Sélection multiple (false : la sélection au clic est exclusive) | boolean | `false` |
| expand-on-click-node | Le clic sur le corps du nœud déclenche-t-il l'expansion | boolean | `true` |
| default-expanded-keys | Clés initialement déployées (non contrôlé) | array | `[]` |
| expanded-keys | Clés déployées (tableau = contrôlé) | array | — |
| default-selected-keys | Clés initialement sélectionnées | array | `[]` |
| selected-keys | Clés sélectionnées (tableau = contrôlé) | array | — |
| default-checked-keys | Clés initialement cochées | array | `[]` |
| checked-keys | Clés cochées (tableau = contrôlé) | array | — |
| check-strictly | Pas de cascade parent / enfant | boolean | `false` |
| disabled | Arbre entier désactivé | boolean | `false` |
| max-height | Hauteur maximale du conteneur (un nombre est complété en px ; la définition active le scroll-view) | number / string | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onExpand | Bascule de l'expansion | `{ key, expanded, expandedKeys }` |
| onSelect | Bascule de la sélection | `{ key, node, selectedKeys }` |
| onCheck | Bascule de la coche | `{ key, node, checkedKeys }` |
