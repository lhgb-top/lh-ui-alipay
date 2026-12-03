# Ellipse

Troncature de texte : CSS `line-clamp` multiligne en priorité (le nombre de
lignes est piloté par la variable CSS `--lh-ellipsis-rows`),
`position="middle"` utilise la troncature JS (`truncateMiddle`, identique sur
toutes les extrémités). Couvre les scénarios déploiement / repli, troncature
médiane et action personnalisée (la troncature pure d'une seule ligne reste
assurée par la propriété ellipsis du composant Text).

> **Différences de plateforme (consignées)** : aucune spécialisation sur cette
> extrémité — la position end utilise `-webkit-line-clamp` pris en charge par
> ACSS, la position middle utilise la troncature JS `truncateMiddle` de share
> core ; la troncature et les calculs d'état réutilisent intégralement les
> fonctions pures de share core.

## Utilisation de base

```xml
<lh-ellipsis content="{{longText}}" />
<lh-ellipsis content="{{longText}}" rows="{{2}}" />
<lh-ellipsis content="{{longText}}" position="middle" />
```

## Déploiement contrôlé

La propriété `expanded` est contrôlée dès qu'elle est passée ; l'événement
`change` se déclenche à chaque clic sur l'action, l'utilisateur peut s'en
servir pour réécrire `expanded` :

```xml
<lh-ellipsis
  content="{{longText}}"
  rows="{{2}}"
  expandable="{{true}}"
  onChange="onEllipsisChange"
/>
```

> **Différences de liaison d'événement (consignées)** : la propriété de liaison
> d'événement d'un composant personnalisé Alipay est `onChange` /
> `onClickaction` (préfixe `on` + nom d'événement en camelCase, et non
> `bind:change` comme sur WeChat) ; le paramètre se lit via
> `e.detail.expanded`.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| content | Contenu textuel | `string` | `''` |
| rows | Nombre de lignes visibles à l'état replié (>= 1 ; les valeurs illégales sont normalisées à 1) | `number` | `1` |
| expandable | Affiche l'action déployer / replier | `boolean` | `false` |
| expanded | État déployé (contrôlé ; géré en interne si non passé) | `boolean` | — |
| action-text | Texte de l'action (si non passé, recourt à i18n ellipsis.expand / collapse) | `string` | `''` |
| position | Position de troncature : end via CSS line-clamp ; middle via troncature JS sur une ligne | `'end' \| 'middle'` | `'end'` |
| ellipsis-label | Étiquette d'accessibilité (si non passée, résumé des 40 premiers caractères du contenu) | `string` | `''` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| change | Changement d'état déployé (à chaque clic sur l'action) | `{ expanded: boolean }` |
| clickaction | Clic sur l'action (déclenché en même temps que change) | `{}` |

## Accessibilité

L'action est un nœud `text` indépendant (`aria-role="button"`), `aria-expanded`
se synchronise avec l'état déployé ; le nœud racine `aria-role="text"` +
`aria-label` utilise par défaut le résumé des 40 premiers caractères du
contenu.
