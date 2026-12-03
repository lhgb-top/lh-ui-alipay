# Barre d’index

Barre d'index façon carnet d'adresses : index alphabétique à droite + ancrage
de groupe. Le calcul de l'index actif par scroll-spy (`resolveActiveIndex`) et
le calcul tactile (`hitIndexBar`) consument la logique pure de
`@lh-ui/share/lib/core/index-bar/logic`. Côté appareil, le support du
défilement est le scroll-view auto-rendu du composant (ancrage
`scroll-into-view` + `onScroll` pilote le scroll-spy ; la mesure des ancres
passe par createSelectorQuery à la portée du composant).

> **Notes de plateforme (enregistrées)** : les événements de ce point sont en
> camelCase (onScroll / onSelect / onTap), l'ancrage est uniformément géré par
> scroll-into-view et la mesure des ancres passe par createSelectorQuery
> (portée du composant) ; les trois points web utilisent DOM scrollTo ;
> pour wxapp, voir sa documentation.

## Utilisation de base

```xml
<lh-index-bar index-list="{{['A', 'B', 'C']}}" onSelect="onSelect">
  <lh-index-bar-group a:for="{{['A', 'B', 'C']}}" a:key="*this" index="{{item}}">
    <lh-index-bar-item a:for="{{groups[item]}}" a:key="*this">
      {{item}}
    </lh-index-bar-item>
  </lh-index-bar-group>
</lh-index-bar>
```

## Couleur de surbrillance personnalisée

```xml
<lh-index-bar index-list="{{['A', 'B', 'C']}}" highlight-color="#c0392b">
  <lh-index-bar-group index="A"><lh-index-bar-item>A1</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="B"><lh-index-bar-item>B1</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="C"><lh-index-bar-item>C1</lh-index-bar-item></lh-index-bar-group>
</lh-index-bar>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| index-list | Tableau des entrées d'index (par défaut A-Z, 26 entrées, si non transmis ; un tableau vide désactive la barre latérale) | `string[] \| null` | A-Z |
| sticky | En-tête de groupe ancré en haut (enregistré : ce point conserve l'approche CSS) | `boolean` | `true` |
| sticky-offset-top | Décalage d'ancrage en px (réserve pour la barre de navigation) | `number` | `0` |
| highlight-color | Couleur de surbrillance de l'index actif (si non transmis, utilise le jeton indexBar.highlightColor) | `string` | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| select | Clic / toucher sur une entrée d'index de la barre latérale | `{ index: string }` |

## Slots

| Slot | Description | Charge utile |
| --- | --- | --- |
| default | Contenu des groupes (paires lh-index-bar-group / lh-index-bar-item) | — |
| item | Rendu personnalisé des entrées d'index | `index` |

## LhIndexBarGroup Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| index | Clé d'index du groupe (à aligner avec une entrée de indexList, obligatoire) | `string` | — |

## LhIndexBarItem Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| disabled | Désactivé (contraste réduit) | `boolean` | `false` |

## Accessibilité

Le nœud racine `aria-role="navigation"` + `aria-label="Barre d'index"`.
