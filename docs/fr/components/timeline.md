# Chronologie

Présente de manière visuelle un flux d'informations temporelles. Les données
des nœuds passent par la prop `items` (pilotées par les données, en remplacement
des sous-composants en slot) ; le trait de jonction et le point sont tracés par
les styles share. Composant purement d'affichage, sans événement.

> Le point de nœud personnalisé (slot dot) n'est pas livré sur l'appareil :
> il est uniformément remplacé par le point tracé par les styles share. Types
> sémantiques des nœuds : primary / success / warning / danger ; hollow donne
> un nœud creux.

<div class="sim-frame">
  <div class="lh-timeline lh-timeline--alternate">
    <div class="lh-timeline__item lh-timeline__item--success">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-01 10:00</div>
        <div class="lh-timeline__content">Demande soumise</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--danger">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-03 09:12</div>
        <div class="lh-timeline__content">Examen rejeté : pièces manquantes</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--hollow">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__content">En attente d'une nouvelle soumission</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-timeline items="{{items}}"></lh-timeline>
```

```ts
Page({
  data: {
    items: [
      { content: 'Demande soumise', timestamp: '2026-11-01 10:00', type: 'primary' },
      { content: 'Examen approuvé', timestamp: '2026-11-02 15:30', type: 'success' },
      { content: 'Examen rejeté : pièces manquantes', timestamp: '2026-11-03 09:12', type: 'danger' },
      { content: 'En attente d’une nouvelle soumission', timestamp: '2026-11-04 08:00', hollow: true },
    ],
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| items | Données des nœuds (timestamp / content / type / hollow) | array | `[]` |
| mode | Mode de mise en page (left à gauche / alternate alternance gauche-droite) | string | `left` |

## Events

Aucun (composant purement d'affichage).
