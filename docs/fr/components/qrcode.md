# QR code

QR code : un canvas `<canvas type="2d">` accueille le tracé pur de share core
`encodeQrcode` → `drawQrcodeToCanvas` (l'encodage, la correction d'erreurs et
le choix optimal du masque partagent la même source que le web) ; la largeur
et la hauteur du canvas = `size` px, et le côté d'un module en pixels =
`size / (nombre de modules par côté + zones de silence des deux côtés)`.
Composant purement démonstratif, sans événement.

> **Différence de plateforme (enregistrée)** : les modèles de Mini Program ne
> prennent pas en charge SVG (la forme `__svg` de share est destinée au web) ;
> cette plateforme consomme la même matrice encodée via canvas 2d ; la chaîne
> d'obtention du contexte du canvas est alignée avec lh-chart /
> lh-circle-progress de ce dépôt (`SelectorQuery.fields({ node: true })`).
> Le `fillStyle` du canvas 2d n'interprète pas `var(--lh-*)` : lorsque `color`
> / `bg-color` ne sont pas explicitement transmis, ce sont les constantes de
> garde homologues des tokens clairs qui sont utilisées (en mode sombre, la
> couleur du code sur canvas ne bascule pas avec `.dark` ; pour un code
> sombre, transmettez explicitement `color`). `mask` est un paramètre de
> choix interne à share, non exposé sur la face props de cette plateforme, et
> le choix automatique optimal est appliqué de manière fixe.

## Utilisation de base

`value` est le texte à encoder (UTF-8, prend en charge les caractères chinois) :

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" />
```

## Taille

`size` est le côté du canvas (px) :

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" size="{{200}}" />
```

## Niveau de correction d'erreurs

`level` vaut `L` / `M` / `Q` / `H` (`M` par défaut) ; plus le niveau est
élevé, plus la capacité de correction d'erreurs est forte, et plus la version
nécessaire pour un même texte peut être grande :

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" level="H" />
```

## Version et zone de silence

`version` va de 1 à 40 (0 = choix automatique de la plus petite version
capable de contenir le texte) ; `margin` est le nombre de modules de la zone
de silence (4 par défaut) :

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" version="{{5}}" />
<lh-qrcode value="https://lh-ui.dev/alipay" margin="{{8}}" />
```

## Couleurs de premier plan / d'arrière-plan personnalisées

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" color="#B23A3A" />
<lh-qrcode value="https://lh-ui.dev/alipay" color="#2B4C7C" bg-color="#F3EDE2" />
```

## Dégradation en cas de dépassement de capacité

Lorsque le texte dépasse la capacité de v40-`level` (par ex. 2000 octets et
plus), `encodeQrcode` lève une erreur, et la couche composant la neutralise
via try / catch en dégradant vers l'état vide : avertissement
`console.warn` + canvas effacé, sans bloquer le rendu de la page.

## Accessibilité

Le nœud racine porte `aria-role="img"` + `aria-label` ; `label` fournit un nom
accessible personnalisé, et lorsqu'il n'est pas transmis, la sémantique de
repli utilise la `value` tronquée (32 premiers caractères + points de
suspension) :

```xml
<lh-qrcode value="{{payUrl}}" label="QR code de paiement" />
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value | Texte à encoder (UTF-8 ; chaîne vide = état vide, canvas effacé) | `string` | `''` |
| level | Niveau de correction d'erreurs | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |
| version | Version 1-40 (0 = automatique) | `number` | `0` |
| margin | Nombre de modules de la zone de silence | `number` | `4` |
| color | Couleur de premier plan (couleur des modules) | `string` | `''` |
| bg-color | Couleur d'arrière-plan | `string` | `''` |
| size | Côté du canvas px | `number` | `120` |
| label | Nom accessible | `string` | `''` |

## Aucun événement

Ce composant est un composant purement démonstratif, il n'émet aucun événement.
