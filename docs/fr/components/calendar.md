# Calendrier

Vue calendaire prenant en charge trois modes de sélection : sélection unique /
plage / sélection multiple. La valeur est une **chaîne** : single →
`yyyy-MM-dd` ; range → `start ~ end` ; multiple → plusieurs dates séparées par
des virgules.

> En mode panneau par défaut, le panneau est affiché à plat (visible vaut true
> par défaut) ; en mode input, le panneau est positionné en absolute sous le
> champ de saisie, et son affichage est contrôlé par `visible`. La navigation
> par année / mois et la demi-plage de la sélection range sont des états
> internes au composant, non exposés. min-date / max-date définissent la plage
> sélectionnable (une plage inversée est normalisée par
> normalizeCalendarSpan de share).

<div class="sim-frame">
  <div class="lh-calendar">
    <div class="lh-calendar__panels">
      <div class="lh-calendar__header">
        <span class="lh-calendar__title">Novembre 2026</span>
        <div class="lh-calendar__actions">
          <div class="lh-calendar__nav-row">
            <span class="lh-calendar__nav">‹</span>
            <span class="lh-calendar__nav">Aujourd'hui</span>
            <span class="lh-calendar__nav">›</span>
          </div>
        </div>
      </div>
      <div class="lh-calendar__row">
        <span class="lh-calendar__weekday">D</span>
        <span class="lh-calendar__weekday">L</span>
        <span class="lh-calendar__weekday">M</span>
        <span class="lh-calendar__weekday">M</span>
        <span class="lh-calendar__weekday">J</span>
        <span class="lh-calendar__weekday">V</span>
        <span class="lh-calendar__weekday">S</span>
      </div>
      <div class="lh-calendar__row">
        <div class="lh-calendar__cell lh-calendar__cell--outside">1</div>
        <div class="lh-calendar__cell">2</div>
        <div class="lh-calendar__cell">3</div>
        <div class="lh-calendar__cell">4</div>
        <div class="lh-calendar__cell lh-calendar__cell--today lh-calendar__cell--selected">5</div>
        <div class="lh-calendar__cell">6</div>
        <div class="lh-calendar__cell">7</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-calendar value="{{value}}" onChange="onChange"></lh-calendar>
```

```ts
Page({
  data: { value: '' },
  onChange(e) { this.setData({ value: e.detail.value }) },
})
```

## Sélection de plage

```xml
<lh-calendar
  value="{{value}}"
  selection="range"
  min-date="2026-11-01"
  max-date="2026-11-30"
  first-day-of-week="{{1}}"
  onChange="onChange"
></lh-calendar>
```

En mode range, la valeur prend la forme `2026-11-01 ~ 2026-11-05` ; le
premier clic met la demi-plage en surbrillance, et le second clic produit la
valeur après normalisation.

## Mode champ de saisie

```xml
<lh-calendar
  input-mode
  visible="{{visible}}"
  value="{{value}}"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-calendar>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value | Valeur liée (forme chaîne, voir le contrat en en-tête du fichier) | string | — |
| selection | Mode de sélection (single / range / multiple) | string | `single` |
| min-date | Borne inférieure sélectionnable (`yyyy-MM-dd`) | string | — |
| max-date | Borne supérieure sélectionnable (`yyyy-MM-dd`) | string | — |
| first-day-of-week | Premier jour de la semaine (0=dimanche … 6=samedi) | number | `0` |
| input-mode | Mode déclenché par champ de saisie | boolean | `false` |
| visible | Afficher le panneau (contrôlé en mode input) | boolean | `true` |
| z-index | Niveau z (panneau en mode input ; configuration globale si non défini) | number | Configuration globale |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onChange | Changement du résultat de la sélection | `{ value }` |
| onSelect | Clic sur une date | `{ value, year, month, day }` |
| onVisibleChange | Changement d'affichage (mode input) | `{ visible }` |
