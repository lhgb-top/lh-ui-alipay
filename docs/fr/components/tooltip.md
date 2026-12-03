# Tooltip (infobulle)

Bulle de texte légère, le contenu passe par la prop `content`. L'affichage est
entièrement contrôlé.

> Adaptation sur l'appareil : le positionnement repose sur des classes
> préréglées placement (CSS pur) ; le déclencheur hover ainsi que
> showDelay / hideDelay relèvent de la sémantique souris et sont ignorés sur
> l'appareil.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">Cliquez pour afficher l'infobulle</button>
    <div class="lh-tooltip__popper lh-tooltip__popper--top" style="position: absolute; top: calc(100% + 8px); left: 0;">
      <div class="lh-tooltip__content" style="font-size: 13px;">Ceci est une infobulle textuelle</div>
      <div class="lh-tooltip__arrow"></div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-tooltip visible="{{visible}}" content="Ceci est une infobulle textuelle" onVisibleChange="onVisibleChange">
  <lh-button onClick="onTrigger">Cliquez pour afficher l'infobulle</lh-button>
</lh-tooltip>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| visible | Afficher (contrôlé) | boolean | `false` |
| content | Contenu textuel | string | — |
| placement | Position (top / bottom / left / right ainsi que -start / -end) | string | `top` |
| trigger | Mode de déclenchement (seul click est effectif sur l'appareil) | string | `click` |
| effect | Thème (dark / light) | string | `dark` |
| max-width | Largeur maximale | number / string | — |
| show-delay | Délai d'affichage en ms (simplifié en application immédiate sur l'appareil, contrat conservé) | number | — |
| hide-delay | Délai de masquage en ms (simplifié en application immédiate sur l'appareil, contrat conservé) | number | — |
| disabled | Désactivé | boolean | `false` |
| z-index | Empilement (configuration globale si non défini) | number | Configuration globale |

## Slots

| Slot | Description |
| --- | --- |
| default | Déclencheur (le contenu passe par la prop content) |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onVisibleChange | Changement d'affichage | `{ visible }` |
| onClose | Fermeture | — |
