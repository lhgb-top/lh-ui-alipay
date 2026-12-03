# Liste virtuelle

Liste virtuelle à hauteur fixe pour de grands volumes de données : ne rend que
les éléments de la zone visible + les lignes de surbalayage. scrollTop est
extrait du detail de l'événement onScroll du scroll-view et injecté dans la
fonction computeRange du noyau partagé share (l'appareil n'a pas d'écouteur de
scroll DOM).

> Mode hauteur fixe (par défaut) : `item-height` est l'unique source de la
> hauteur des éléments.
> Mode hauteur dynamique (activé par `estimated-item-height > 0`) : le premier
> écran est rendu avec les hauteurs estimées, puis les hauteurs sont mesurées
> de manière asynchrone par SelectorQuery et réinjectées (share
> buildVirtualItems / patchMeasuredSize / findVirtualRange).
> items est un tableau piloté par les données (le champ label rend le texte) :
> l'appareil n'a ni slot défini ni fonction de rendu #default de Vue ; pour
> personnaliser le contenu des éléments, on peut écouter `item-tap` pour le
> prendre en charge, ou surcharger les styles via la classe lh-virtual-list
> (addGlobalClass activé).
> Schéma de positionnement : un fantôme d'espace réservé est placé dans le
> conteneur scroll-view à hauteur fixe (il soutient la hauteur totale pour
> créer la barre de défilement), la fenêtre est translatée par translateY, et
> les éléments sont positionnés en absolu (top = décalage relatif).

<div class="sim-frame">
  <div class="lh-virtual-list" style="height: 160px; overflow: auto; position: relative;">
    <div class="lh-virtual-list__phantom" style="height: 400px; position: relative;">
      <div class="lh-virtual-list__window" style="position: absolute; top: 0; left: 0; right: 0;">
        <div class="lh-virtual-list__item" style="height: 40px;">Élément de liste 1</div>
        <div class="lh-virtual-list__item" style="height: 40px;">Élément de liste 2</div>
        <div class="lh-virtual-list__item" style="height: 40px;">Élément de liste 3</div>
        <div class="lh-virtual-list__item" style="height: 40px;">Élément de liste 4</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-virtual-list
  items="{{items}}"
  item-height="{{40}}"
  height="{{300}}"
  onItemTap="onItemTap"
></lh-virtual-list>
```

```ts
Page({
  data: {
    items: Array.from({ length: 500 }, (_, i) => ({
      key: `item-${i}`,
      label: `Élément de liste ${i + 1}`,
    })),
  },
  onItemTap(e) { console.log(e.detail.index, e.detail.item) },
})
```

## Hauteur dynamique

```xml
<lh-virtual-list
  items="{{items}}"
  estimated-item-height="{{60}}"
  height="{{300}}"
></lh-virtual-list>
```

Lorsque les hauteurs des éléments varient, transmettez `estimated-item-height`
(>0) pour activer le mode hauteur dynamique : le premier écran est rendu avec
la hauteur estimée, puis SelectorQuery mesure les hauteurs réelles et les
réinjecte ; dans ce mode, `item-height` sert de repli pour les éléments non
encore mesurés.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| items | Éléments de données (label rend le texte, key repli sur l'index si absent) | array | `[]` |
| item-height | Hauteur d'un élément en px (unique source de hauteur en mode fixe ; repli en mode dynamique) | number | `40` |
| estimated-item-height | Hauteur estimée d'un élément en px (>0 active le mode hauteur dynamique, rendu estimé au premier écran puis mesure et réinjection) | number | `0` |
| height | Hauteur de la fenêtre (nombre en px ou chaîne 'NNpx') | string / number | `300` |
| overscan | Nombre de lignes de surbalayage | number | `2` |
| key-field | Nom du champ key | string | `key` |
| label-field | Nom du champ label | string | `label` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onScroll | Défilement | `{ scrollTop, start, end, offsetY, totalHeight }` |
| onItemTap | Clic sur un élément de liste | `{ index, item }` |
