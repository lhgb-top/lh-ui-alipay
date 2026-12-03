# Code-barres

Code-barres unidimensionnel : un canevas `<canvas type="2d">` prend en charge
le tracé pur de share core `encodeBarcode` → `drawBarcodeToCanvas` (choix
automatique du sous-ensemble CODE128 A/B/C, chiffre de contrôle EAN-13 issu
de la même source que l'édition web) ; la largeur du canevas est la largeur
mesurée du conteneur racine (longueur du côté d'un module = largeur / nombre
total de modules) et les chiffres lisibles constituent un nœud `<text>`
indépendant. Composant de pur affichage, aucun événement.

> **Différences entre plateformes (consignées)** : la forme `__svg` de share
> est destinée à l'édition web ; cette plateforme consomme le même tableau de
> bits de modules via canvas 2d. La chaîne d'obtention du contexte du canevas
> est alignée sur lh-qrcode de ce dépôt (`SelectorQuery.fields({ node: true })`
> + dpr + `ctx.scale`). Le `fillStyle` de canvas 2d ne résout pas
> `var(--lh-*)` : tant que `color` / `bg-color` ne sont pas transmis
> explicitement, on utilise une constante de repli issue des mêmes jetons que
> le thème clair (en mode sombre, la couleur du code sur le canevas ne
> bascule pas avec `.dark` ; pour un code sombre, transmettez explicitement
> `color`). En cas d'échec de la mesure du conteneur racine (aucune query /
> largeur 0), repli sur une forme à largeur fixe (`modules × 2px / module`).

## Utilisation de base

`value` est le texte à coder (CODE128 ne prend en charge que l'ASCII) :

```xml
<lh-barcode value="lh-ui-alipay" />
```

## EAN-13

`type="EAN13"` : `value` est une suite de 12 ou 13 chiffres ; avec 12
chiffres, le chiffre de contrôle est ajouté automatiquement ; avec 13
chiffres, si la vérification échoue, repli sur l'état vide (`console.warn` +
canevas effacé) :

```xml
<lh-barcode value="690123456789" type="EAN13" show-text="{{true}}" />
```

## Hauteur des barres et zone calme

`height` est la hauteur des barres en px (64 par défaut) ; `margin` est le
nombre de modules de la zone calme à gauche et à droite (10 par défaut) :

```xml
<lh-barcode value="lh-ui" height="{{80}}" margin="{{6}}" />
```

## Chiffres lisibles

`show-text` vaut `false` par défaut ; lorsqu'il est activé, des chiffres en
police à chasse fixe sont rendus sous le canevas (13 chiffres incluant le
chiffre de contrôle pour EAN-13, texte original pour CODE128) :

```xml
<lh-barcode value="lh-ui" show-text="{{true}}" />
```

## Couleurs de premier plan / d'arrière-plan personnalisées

```xml
<lh-barcode value="lh-ui" color="#B23A3A" />
<lh-barcode value="lh-ui" color="#2B4C7C" bg-color="#F3EDE2" />
```

## Repli sur entrée illégale

Si CODE128 contient des caractères non ASCII (comme des sinogrammes) ou si
la vérification EAN-13 échoue, `encodeBarcode` lève une erreur (contrat
share) et le composant replie sur l'état vide : `console.warn` + canevas
effacé, sans bloquer le rendu de la page.

## Accessibilité

Nœud racine `aria-role="img"` + `aria-label` ; la valeur du code est tronquée
au-delà de 32 caractères avec des points de suspension ; pour une valeur
vide, repli sur la sémantique « code-barres » des locales.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value | Contenu codé (12 ou 13 chiffres pour EAN-13) | `string` | `''` |
| type | Format de codage | `'CODE128' \| 'EAN13'` | `'CODE128'` |
| height | Hauteur des barres (px) | `number` | `64` |
| margin | Nombre de modules de la zone calme à gauche et à droite | `number` | `10` |
| color | Couleur de premier plan (les barres) | `string` | `''` |
| bg-color | Couleur d'arrière-plan | `string` | `''` |
| show-text | Chiffres lisibles en bas | `boolean` | `false` |

## Aucun événement

Ce composant est un composant de pur affichage ; il n'émet aucun événement.
