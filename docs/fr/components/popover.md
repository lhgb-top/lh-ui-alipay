# Popover (fenêtre contextuelle)

Déclencheur (slot par défaut) + bulle flottante (titre / contenu).
L'affichage est entièrement contrôlé.

> Notes de plateforme : le positionnement s'appuie sur des classes préréglées
> placement (CSS pur), sans mesure DOM ; le déclenchement et les délais
> hover / focus sont une sémantique souris, ignorée sur cette plateforme.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">Cliquez pour ouvrir la bulle</button>
    <div class="lh-popover__popper" style="position: absolute; top: calc(100% + 8px); left: 0; width: 200px;">
      <div class="lh-popover__title">Titre de la bulle</div>
      <div class="lh-popover__content" style="font-size: 13px;">Ceci est le contenu de la bulle</div>
      <div class="lh-popover__arrow"></div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-popover visible="{{visible}}" title="Titre de la bulle" onVisibleChange="onVisibleChange">
  <lh-button onClick="onTrigger">Cliquez pour ouvrir la bulle</lh-button>
  <view>Contenu de la bulle (slot par défaut)</view>
</lh-popover>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| visible | Affiché (contrôlé) | boolean | `false` |
| placement | Position (top / bottom / left / right ainsi que -start / -end) | string | `top` |
| trigger | Mode de déclenchement (seul click est effectif sur cette plateforme) | string | `click` |
| title | Titre | string | — |
| width | Largeur | number / string | — |
| disabled | Désactivé | boolean | `false` |
| arrow | Afficher la flèche | boolean | `true` |
| popper-class | Classe personnalisée de la couche flottante | string | — |
| show-after | Délai d'affichage ms (simplifié en application immédiate sur cette plateforme, conservé par contrat) | number | — |
| hide-after | Délai de masquage ms (simplifié en application immédiate sur cette plateforme, conservé par contrat) | number | — |
| z-index | Niveau z (retombe sur la configuration globale si non défini) | number | configuration globale |

## Slots

| Slot | Description |
| --- | --- |
| default | Déclencheur et contenu de la bulle (le contenu du slot par défaut est rendu aux deux endroits à la fois, title est prioritaire comme titre) |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onVisibleChange | Changement de visibilité | `{ visible }` |
| onClose | Fermeture | — |
