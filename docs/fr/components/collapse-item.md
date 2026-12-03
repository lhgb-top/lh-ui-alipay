# CollapseItem (élément repliable)

Élément de panneau repliable indépendant (en-tête + flèche + zone de contenu),
à utiliser conjointement avec le conteneur à pilotage par données lh-collapse
ou à assembler librement.

> Adaptation sur terminal : sur wxapp, l'état déployé est diffusé par le
> conteneur via relations (applyCollapseContext), et l'appui remonte la clé le
> long des relations pour que le conteneur opère le basculement ; sur le
> terminal Alipay, le conteneur est un composant unique à pilotage par données
> items (pas de surface d'enregistrement relations), ce composant devient donc
> un **composant déclaratif indépendant** : `expanded` est diffusé directement
> par l'utilisateur, et l'appui sur l'en-tête émet `toggle { key }` pour que
> l'utilisateur réécrive la valeur. La transition de hauteur n'est pas intégrée
> (ouverture/fermeture directe par a:if).

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">Premier élément <span class="lh-collapse__arrow">▾</span></div>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content" style="font-size: 13px;">Voici le contenu repliable du premier élément.</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">Deuxième élément (état replié) <span class="lh-collapse__arrow">▾</span></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-collapse-item title="Premier élément" name="1" expanded="{{expanded}}" onToggle="onToggle">
  Contenu repliable
</lh-collapse-item>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| title | Titre (texte de repli du slot title) | string | `''` |
| disabled | Désactivé (non basculable) | boolean | `false` |
| name | Clé unique (en l'absence de transmission, repli sur le numéro d'index) | string / number | — |
| expanded | État déployé (contrôlé, l'appui sur l'en-tête émet toggle pour que l'utilisateur réécrive la valeur) | boolean | `false` |
| index | Numéro d'ordre (utilisé comme clé de repli lorsque name n'est pas transmis) | number | `-1` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onToggle | Appui sur l'en-tête | `{ key }` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu du panneau |
| title | Titre de l'en-tête (repli sur la prop title) |
