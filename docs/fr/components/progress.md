# Barre de progression

Barre de progression linéaire : piste + segment rempli + texte du pourcentage ;
couleur, statut et épaisseur du trait configurables.

> Adaptation plateforme : `type="circle"` utilise un **rendu canvas 2d**
> (anneau de fond + arc de progression, les coordonnées logiques convergent
> via le dpr ; en cas d'absence de nœud canvas 2d sur les anciennes
> bibliothèques de base, le rendu est silencieusement ignoré). Le
> `strokeStyle` du canvas n'interprète pas `var(--lh-*)` : la couleur
> explicite `color` est prioritaire ; si elle n'est pas définie, la constante
> de repli du token clair est utilisée selon le status, **la couleur de l'arc
> ne bascule pas en mode sombre avec `.dark`** (transmettez explicitement
> color pour un rendu sombre). `color` n'accepte qu'une chaîne (AXML ne peut
> pas lier de fonction) ; les formes fonction et les textes personnalisés via
> `format` ne sont pas prises en charge sur cette plateforme : le texte est
> toujours le pourcentage arrondi à l'entier.

<div class="sim-frame">
  <div style="padding-top: 12px; display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 70%; background-color: var(--lh-color-primary, #4d7cff);"></div>
      </div>
      <div class="lh-progress__text">70%</div>
    </div>
    <div class="lh-progress lh-progress--success">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 100%;"></div>
      </div>
      <div class="lh-progress__text">100%</div>
    </div>
    <div class="lh-progress lh-progress--exception">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 55%;"></div>
      </div>
      <div class="lh-progress__text">55%</div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-progress percentage="{{percent}}"></lh-progress>
<lh-button size="small" onClick="onAdd">+10%</lh-button>
```

```ts
Page({
  data: { percent: 30 },
  onAdd() {
    const next = Math.min((this.data.percent as number) + 10, 100)
    this.setData({ percent: next })
  },
})
```

Le pourcentage est clamé à 0-100 par `clampPercent` de share ; lorsque
`percentage` atteint 100, le statut `success` est automatiquement déduit.

## Couleur et statut personnalisés

```xml
<lh-progress percentage="70" color="#7232dd"></lh-progress>
<lh-progress percentage="55" status="exception"></lh-progress>
<lh-progress percentage="75" status="warning"></lh-progress>
```

`color` sous forme de chaîne est prioritaire sur la couleur de statut ; lorsqu'un
`status` est explicitement spécifié, la déduction automatique du statut success
à 100 ne s'applique plus.

## Épaisseur du trait et masquage du texte

```xml
<lh-progress percentage="60" stroke-width="16"></lh-progress>
<lh-progress percentage="60" show-text="{{false}}"></lh-progress>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| percentage | Pourcentage de progression (0-100, clamps) | number | `0` |
| type | Type (line / circle ; circle est un rendu canvas 2d) | string | `line` |
| status | Statut (normal / success / warning / exception ; success automatique à 100) | string | `normal` |
| color | Couleur de la barre de progression (chaîne, fonction non prise en charge) | string | — |
| stroke-width | Épaisseur du trait (hauteur px pour la forme line) | number | `6` |
| width | Largeur du canvas circle (non consommée pour la forme line, conservée pour l'alignement de l'API) | number | `126` |
| show-text | Afficher le texte du pourcentage | boolean | `true` |

## Events

Le composant est purement démonstratif, il n'émet aucun événement.
