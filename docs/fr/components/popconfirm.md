# Popconfirm (confirmation contextuelle)

Interaction de confirmation légère, évitant qu'un dialog ne vienne interrompre
le flux d'opérations. Les boutons d'action réutilisent lh-button (les styles
share ne gèrent que la disposition `__actions`).

> Notes de plateforme : le positionnement s'appuie sur des classes préréglées
> placement (CSS pur) ; le déclenchement par hover et les délais sont ignorés.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--danger">Supprimer</button>
    <div class="lh-popconfirm__popper" style="position: absolute; top: calc(100% + 8px); left: 0; width: 220px;">
      <div class="lh-popconfirm__main">
        <span class="lh-popconfirm__icon lh-iconfont lh-iconfont--warning"></span>
        <div class="lh-popconfirm__title" style="font-size: 13px;">Supprimer cet enregistrement ?</div>
      </div>
      <div class="lh-popconfirm__actions">
        <button class="lh-button lh-button--default lh-button--small">Finalement non</button>
        <button class="lh-button lh-button--primary lh-button--small">Supprimer</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-popconfirm
  visible="{{visible}}"
  title="Supprimer cet enregistrement ?"
  confirm-text="Supprimer"
  cancel-text="Finalement non"
  onConfirm="onConfirm"
  onCancel="onCancel"
  onVisibleChange="onVisibleChange"
>
  <lh-button type="danger" onClick="onTrigger">Supprimer</lh-button>
</lh-popconfirm>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| visible | Affiché (contrôlé) | boolean | `false` |
| type | Type de tonalité (warning / info / danger / success) | string | `warning` |
| title | Titre | string | — |
| confirm-text | Texte du bouton de confirmation (retombe sur le locale si non défini) | string | locale |
| cancel-text | Texte du bouton d'annulation (retombe sur le locale si non défini) | string | locale |
| confirm-button-type | Type du bouton de confirmation (primary / default …) | string | `primary` |
| placement | Position | string | `top` |
| trigger | Mode de déclenchement (seul click est effectif sur cette plateforme) | string | `click` |
| disabled | Désactivé | boolean | `false` |
| show-icon | Afficher l'icône de tonalité | boolean | `true` |
| popper-class | Classe personnalisée de la couche flottante | string | `''` |
| show-after | Délai d'affichage ms (simplifié en application immédiate sur cette plateforme, conservé par contrat) | number | — |
| hide-after | Délai de masquage ms (simplifié en application immédiate sur cette plateforme, conservé par contrat) | number | — |
| z-index | Niveau z (retombe sur la configuration globale si non défini) | number | configuration globale |

## Slots

| Slot | Description |
| --- | --- |
| default | Déclencheur |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onConfirm | Confirmation | — |
| onCancel | Annulation | — |
| onVisibleChange | Changement de visibilité | `{ visible }` |
| onClose | Fermeture | `{ reason }` |
