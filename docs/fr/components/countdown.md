# Compte à rebours

Compte à rebours en temps réel : piloté par la différence avec l'horloge
murale (pas de dérive lors des bascules en arrière-plan), prend en charge deux
modes, l'affichage direct contrôlé et la progression autonome non contrôlée,
jetons de formatage `DD / HH / mm / ss / S`. La logique pure consomme
`@lh-ui/share/lib/core/countdown/logic`.

<div class="sim-frame">
  <div style="font-family: monospace; font-size: 20px; display: inline-flex; gap: 2px;">
    <span>01</span><span style="opacity: 0.5;">:</span><span>59</span><span style="opacity: 0.5;">:</span><span>30</span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-countdown time="{{7200000}}"></lh-countdown>
<lh-countdown time="{{90000}}" format="mm:ss"></lh-countdown>
```

## Affichage direct contrôlé

L'événement de réécriture passe uniformément par `bindChange` (convention
établie dans ce dépôt : le nom d'événement update:model-value en tirets +
deux-points ne peut pas être lié en camelCase dans AXML).

```xml
<lh-countdown model-value="{{controlled}}" bindChange="onChange" bindFinish="onFinish"></lh-countdown>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Millisecondes restantes (affichage direct contrôlé : le composant ne s'autopilote pas) | `number` | — |
| time | Durée totale en ms en mode non contrôlé (progression autonome après le montage par auto-start) | `number` | — |
| format | Chaîne de formatage (jetons `DD/HH/mm/ss/S`) | `string` | `'HH:mm:ss'` |
| auto-start | Démarrage automatique après le montage en mode non contrôlé | `boolean` | `true` |
| millisecond | Rafraîchissement image par image (recommandé lorsque les millisecondes sont affichées) | `boolean` | `false` |
| disabled | Désactivé (grisé et décompte en pause) | `boolean` | `false` |
| aria-label | Nom accessible (en l'absence de transmission, reprend le texte formaté) | `string` | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| change | Changement des millisecondes restantes (rappel à chaque étape en mode non contrôlé ; la réécriture contrôlée passe aussi par cet événement) | `{ value }` |
| finish | Le compte à rebours atteint zéro | — |

## Accessibilité

- L'élément racine `aria-role="timer"`, le nom accessible provient de
  `aria-label` ou du texte formaté
