# Surlignage

Surlignage de texte : selon les mots-clés, le contenu est découpé en
`segments` alternant texte ordinaire et segments touchés (calcul effectué par
la couche logic, AXML ne pouvant pas appeler de fonction) ; les segments
touchés sont des nœuds `text` portant la classe `lh-highlight__mark`, les
segments ordinaires de purs nœuds `text`. Prise en charge de plusieurs
mots-clés, de la normalisation / sensibilité à la casse, de la troncature du
contenu et d'un style de touché personnalisé (zéro divergence visuelle avec
`<mark>` des trois extrémités web).

> **Différences de plateforme (consignées)** : aucune spécialisation sur cette
> extrémité — le découpage / les noms de classe / les étiquettes
> d'accessibilité réutilisent intégralement les fonctions pures
> `splitByKeywords` / `getHighlightClassNames` / `getHighlightAria` de share
> core ; les segments touchés sont rendus par bouclage sur des segments
> `text` (les trois extrémités web utilisent `<mark>`).

## Utilisation de base

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" />
```

## Plusieurs mots-clés

`keywords` accepte une forme tableau ; lorsque plusieurs mots-clés touchent au
même endroit, la correspondance la plus longue l'emporte :

```xml
<lh-highlight content="{{longText}}" keywords="{{['deux lignées', 'huit dépôts lancés ensemble']}}" />
```

## Sensibilité à la casse

Par défaut, la casse est normalisée (les segments touchés restituent le texte
source tel quel) ; avec `case-sensitive` activé, la correspondance est
stricte :

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" case-sensitive="{{true}}" />
```

## Style de touché personnalisé

`highlight-class` / `highlight-style` sont transmis aux segments touchés
(ajoutés après la classe `lh-highlight__mark`) :

```xml
<lh-highlight
  content="{{longText}}"
  keywords="deux lignées"
  highlight-class="custom-mark"
  highlight-style="color: #B87800;"
/>
```

## Troncature du contenu

`max-length` (> 0) tronque d'abord le contenu en ajoutant des points de
suspension, puis opère le découpage (la position des points de suspension est
stable, sans dérive selon la répartition des mots-clés) :

```xml
<lh-highlight content="{{longText}}" keywords="huit dépôts lancés ensemble" max-length="{{20}}" />
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| content | Contenu textuel | `string` | `''` |
| keywords | Mots-clés de surlignage (chaîne ou tableau) | `string \| string[]` | `[]` |
| case-sensitive | Sensible à la casse (correspondance normalisée par défaut) | `boolean` | `false` |
| highlight-class | Nom de classe personnalisé des segments touchés (ajouté à `lh-highlight__mark`) | `string` | `''` |
| highlight-style | Style en ligne personnalisé des segments touchés | `string` | `''` |
| max-length | Longueur maximale du contenu (> 0 : tronque et ajoute des points de suspension, puis découpe) | `number` | `null` |
| highlight-label | Étiquette d'accessibilité (si non passée, résumé des 40 premiers caractères du contenu) | `string` | `''` |

## Aucun événement

Ce composant est un composant purement d'affichage, il n'émet aucun événement.

## Accessibilité

Nœud racine `aria-role="text"` + `aria-label` utilisant par défaut le résumé
des 40 premiers caractères du contenu, `highlight-label` personnalisé
prioritaire ; lorsque aucun segment n'est touché sur l'ensemble du texte, la
classe `--plain` est ajoutée à la racine (sans modification).
