# TimelineItem (élément de chronologie)

Nœud de chronologie indépendant (point + horodatage + contenu), à utiliser avec
le conteneur piloté par les données lh-timeline ou à assembler de manière
autonome.

> Adaptation sur l'appareil : les paramètres de position de wxapp (side /
> isLast / mode) sont distribués par le conteneur via les relations parentes ;
> sur Alipay, le conteneur est un composant unique piloté par items (pas de
> registre de relations), ce composant adopte donc des **props déclaratives
> indépendantes**. Le trait de jonction et le point sont tracés par les styles
> share (pseudo-éléments + classes).

<div class="sim-frame">
  <div class="lh-timeline">
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 09:00</div>
        <div class="lh-timeline__content">Commande créée</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--success">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 10:30</div>
        <div class="lh-timeline__content">Paiement réussi</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--last">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 15:20</div>
        <div class="lh-timeline__content">Commande fermée</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-timeline-item timestamp="2026-11-14 10:30" type="success">Paiement réussi</lh-timeline-item>
<lh-timeline-item timestamp="2026-11-14 15:20" is-last="{{true}}">Commande fermée</lh-timeline-item>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| timestamp | Texte de l'horodatage | string | `''` |
| type | Type sémantique du nœud (primary / success / warning / danger ; vide = couleur principale par défaut) | string | — |
| hollow | Nœud creux | boolean | `false` |
| side | Côté du nœud (left / right ; le mode alternate est calculé par l'utilisation) | string | `left` |
| mode | Mode du conteneur (left / alternate ; contrat inscrit, la classe s'exprime via side) | string | `left` |
| is-last | Dernier élément (le trait de jonction est masqué par la classe --last) | boolean | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu du nœud |
| dot | Point de nœud personnalisé |
