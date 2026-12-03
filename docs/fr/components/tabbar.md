# Barre d’onglets inférieure

Navigation inférieure au niveau application : indice de l'élément actif
(`model-value` contrôlé), icône + libellé, badge (dépassement numérique 99+ /
point). Hauteur de 50px, `fixed` collé en bas (z-index 1050, au-dessus de la
navbar, en dessous de floating-panel et de la pile des couches volantes), la
marge de la zone de sécurité inférieure est activée par défaut. L'écrêtage de
l'indice actif, le formatage du badge, les noms de classe et les labels
d'accessibilité reposent sur les fonctions pures de share core. Aucune
intégration du routage (conformément au précédent de la famille : seuls des
événements sont émis ; l'écriture de la navigation est présentée dans
l'exemple ci-dessous).

> **Différence de plate-forme (enregistrée)** : `update:modelValue`, nom
> d'événement avec deux-points, ne peut pas être lié en AXML sous la forme
> `on` + camelCase (enregistrement existant dans ce dépôt) ; la couche
> composant déclenche tout de même `triggerEvent('update:modelValue')` afin
> de garantir le contrat de nom d'événement des six extrémités, et émet
> simultanément `select` (`detail: { index }`) comme canal de réécriture
> équivalent liable en AXML — **il est recommandé aux utilisateurs de cette
> extrémité de lier `onSelect` pour réécrire `model-value`**.
> Les icônes utilisent les classes sémantiques iconfont ; pour l'icône de
> l'état actif, `activeIcon` est prioritaire (retombe sur `icon`).

## Utilisation de base

Utilisation contrôlée : `model-value` lie l'indice actif, `onSelect` le
réécrit :

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}" onSelect="onSelect"></lh-tabbar>
```

```ts
Page({
  data: {
    active: 0,
    items: [
      { text: 'Accueil', icon: 'home', activeIcon: 'home-fill' },
      { text: 'Commandes', icon: 'order', badge: 5 },
      { text: 'Messages', icon: 'message', dot: true },
      { text: 'Profil', icon: 'user' },
    ],
  },
  onSelect(e) {
    this.setData({ active: e.detail.index })
  },
})
```

## Badge et point

- `badge` en tant que nombre : `>99` affiche `99+`, `1-99` affiche le nombre,
  `0` et les valeurs négatives ne sont pas rendues ;
- lorsque `badge` et `dot` sont transmis ensemble, `badge` est prioritaire ;
  `badge: true` équivaut au point.

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}"></lh-tabbar>
```

```ts
items: [
  { text: 'Commandes', icon: 'order', badge: 120 },   // Affiche 99+
  { text: 'Messages', icon: 'message', dot: true },  // Point
  { text: 'Actualités', icon: 'star', badge: true }, // Point (badge prioritaire)
]
```

## Élément désactivé

`disabled` grise l'élément et le clic n'émet aucun événement :

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}"></lh-tabbar>
```

```ts
items: [{ text: 'Accueil', icon: 'home' }, { text: 'Activités', icon: 'gift', disabled: true }]
```

## Non fixé et zone de sécurité

`fixed` / `placeholder` / `safe-area-inset-bottom` sont tous à `true` par
défaut ; lors de l'intégration dans le flux de la page, désactivez les trois :

```xml
<lh-tabbar
  items="{{items}}"
  model-value="{{active}}"
  fixed="{{false}}"
  placeholder="{{false}}"
  safe-area-inset-bottom="{{false}}"
></lh-tabbar>
```

## Articulation au routage (pour référence)

Le tabbar n'intègre pas le routage. Usage courant : dans `onSelect`, on
saute vers la page cible en fonction de l'indice, et le `onShow` de la page
réécrit `model-value` pour maintenir l'état actif synchronisé.

## Accessibilité

Nœud racine `aria-role="tablist"` ; au niveau élément `aria-role="tab"` +
`aria-selected`, le nom accessible est « {text}, élément {n} » (l'élément
actif ajoute « actuel » ; share `getTabbarItemAria` est la source de vérité).

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Indice de l'élément actif (contrôlé ; écrêté en cas de dépassement, ramené à zéro s'il n'est pas transmis) | `number` | `undefined` |
| items | Liste des éléments d'onglet | `LhTabbarItem[]` | `[]` |
| fixed | Fixé en bas | `boolean` | `true` |
| placeholder | Empêche l'affaissement en mode fixed | `boolean` | `true` |
| safe-area-inset-bottom | Marge de la zone de sécurité inférieure | `boolean` | `true` |

### LhTabbarItem

| Champ | Description | Type |
| --- | --- | --- |
| text | Libellé de l'onglet | `string` |
| icon | Nom de l'icône | `string` |
| activeIcon | Nom de l'icône de l'état actif (retombe sur icon si non transmis) | `string` |
| dot | Indication en point (mutuellement exclusif avec badge) | `boolean` |
| badge | Badge numérique (>99 affiche 99+ ; `true` équivaut au point) | `number \| true` |
| disabled | Désactiver cet élément | `boolean` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:modelValue | Réécriture contrôlée (non liable en AXML, différence enregistrée) | `{ index: number }` |
| select | Bascule d'élément (canal de réécriture recommandé pour la liaison) | `{ index: number }` |
