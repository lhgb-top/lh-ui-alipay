# Statistique

Structure titre + valeur avec préfixe / valeur / suffixe ; la précision et le
séparateur de milliers sont pré-calculés en chaîne dans la couche logic (les
modèles ne le permettent pas).

> Différence côté appareil : la diffusion des changements de valeur via
> `aria-live="polite"` n'a pas été testée sur les view des Mini Programs,
> donc elle n'est pas écrite ; les très grands nombres passent par des
> paramètres en chaîne (lorsque `value` est une string, aucun transit par
> Number, aucune perte de précision).

<div class="sim-frame">
  <div style="padding: 12px; display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-statistic">
      <div class="lh-statistic__title">Chiffre d'affaires du mois</div>
      <div class="lh-statistic__content">
        <div class="lh-statistic__value">92,860</div>
      </div>
    </div>
    <div class="lh-statistic">
      <div class="lh-statistic__title">Solde du compte</div>
      <div class="lh-statistic__content">
        <div class="lh-statistic__prefix">¥</div>
        <div class="lh-statistic__value">8,888</div>
        <div class="lh-statistic__suffix">yuan</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-statistic title="Chiffre d'affaires du mois" value="{{92860}}"></lh-statistic>
```

## Précision et séparateur de milliers

```xml
<lh-statistic title="Panier moyen" value="{{129.5}}" precision="{{2}}"></lh-statistic>
<lh-statistic title="Sans regroupement" value="{{1234567}}" separator=""></lh-statistic>
```

`precision` est ramené à [0, 100] par la fonction share `safePrecision` ;
`separator` vide signifie aucun regroupement.

## Préfixe / suffixe

```xml
<lh-statistic title="Solde du compte" value="{{8888}}" prefix="¥" suffix="yuan"></lh-statistic>
```

## Très grands nombres

```xml
<lh-statistic title="Estimation du nombre d'étoiles" value="100000000000000000000"></lh-statistic>
```

Une value sous forme de chaîne passe par le chemin de formatage de chaînes de
share, sans perte de précision.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| title | Titre (ligne au-dessus de la valeur) | string | `''` |
| value | Valeur statistique (number ou chaîne numérique ; la chaîne porte les très grands nombres) | string / number | `0` |
| precision | Nombre de décimales (ramené à [0, 100]) | number | `0` |
| separator | Séparateur de milliers (chaîne vide = aucun regroupement) | string | `,` |
| prefix | Préfixe (ex. symbole monétaire ¥) | string | `''` |
| suffix | Suffixe (ex. unité yuan) | string | `''` |

## Events

Le composant est purement indicatif, sans événement de sortie.
