# Lien

Lien texte à couleur sémantique et forme de soulignement (proposé tant par
Ant Design Mini que par TDesign).

> Adaptation côté appareil : pas de sémantique de navigation par balise a, le
> clic est uniformément délégué à l'événement click de la couche métier ; la
> forme de soulignement au survol ne s'applique pas côté appareil (pas de
> sémantique de survol), les formes always / none sont appliquées au nœud
> text via un style en ligne depuis la couche logic.

<div class="sim-frame">
  <div class="demo-row">
    <div class="lh-link">Lien par défaut</div>
    <div class="lh-link lh-link--primary">Lien principal</div>
    <div class="lh-link lh-link--success">Lien de succès</div>
    <div class="lh-link lh-link--warning">Lien d'avertissement</div>
    <div class="lh-link lh-link--danger">Lien de danger</div>
    <div class="lh-link lh-link--info">Lien d'information</div>
  </div>
  <div class="demo-row">
    <div class="lh-link lh-link--primary lh-link--underline-always">Soulignement permanent</div>
    <div class="lh-link lh-link--primary lh-link--underline-none">Sans soulignement</div>
    <div class="lh-link lh-link--primary lh-link--disabled">Lien désactivé</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-link type="primary" underline="always" onClick="onLinkClick">Voir les détails</lh-link>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| type | Type sémantique (default / primary / success / warning / danger / info) | string | `default` |
| underline | Forme du soulignement (always / hover / none ; hover est rendu sans soulignement côté appareil) | string | `hover` |
| disabled | Désactivé | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onClick | Clic (non déclenché lorsque désactivé) | `{}` |

## Slots

| Slot | Description |
| --- | --- |
| default | Texte du lien |
| prefix / suffix | Zones d'icônes préfixe / suffixe |
