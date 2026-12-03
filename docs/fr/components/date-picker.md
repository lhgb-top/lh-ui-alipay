# Sélecteur de date

Sert à choisir une date ou un intervalle de dates. La forme de la valeur est
une **chaîne** formatée selon format (properties ne peut pas porter un
Date) : en sélection simple `yyyy-MM-dd`, en range `start ~ end`, les
conversions dans les deux sens passent par parseDate / formatDate de share.

> Affichage contrôlé : le composant ne détient pas `visible` lui-même, l'appui
> sur le déclencheur / le masque / l'annulation ne fait qu'émettre des
> événements. Le panneau apparaît en fixed centré (pas de mesure popper), le
> masque et le panneau interceptent la propagation du défilement tactile via
> catchTouchMove. La navigation année / mois, le basculement de vue (jour →
> mois → année) et la saisie en deux temps du range sont des états internes du
> composant, non exposés à l'extérieur. En mode=date, la sélection d'une date
> produit directement la valeur ; datetime nécessite le bouton de confirmation
> (fusion des composantes de temps du panneau).

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 180px;">
    <div class="lh-date-picker__input">
      <span class="lh-date-picker__value">2026-11-05</span>
      <span class="lh-date-picker__icon lh-iconfont lh-iconfont--date"></span>
    </div>
    <div class="lh-date-picker__panel" style="position: absolute; top: 100%; left: 0; width: 280px;">
      <div class="lh-date-picker-panel">
        <div class="lh-date-picker-panel__header">
          <span class="lh-date-picker-panel__btn">‹</span>
          <div class="lh-date-picker-panel__title"><span class="lh-date-picker-panel__title-text">Novembre 2026</span></div>
          <span class="lh-date-picker-panel__btn">›</span>
        </div>
        <div class="lh-date-picker-panel__weekdays">
          <span class="lh-date-picker-panel__weekday">Dim</span>
          <span class="lh-date-picker-panel__weekday">Lun</span>
          <span class="lh-date-picker-panel__weekday">Mar</span>
          <span class="lh-date-picker-panel__weekday">Mer</span>
          <span class="lh-date-picker-panel__weekday">Jeu</span>
          <span class="lh-date-picker-panel__weekday">Ven</span>
          <span class="lh-date-picker-panel__weekday">Sam</span>
        </div>
        <div class="lh-date-picker-panel__days">
          <div class="lh-date-picker-panel__day lh-date-picker-panel--other">1</div>
          <div class="lh-date-picker-panel__day">2</div>
          <div class="lh-date-picker-panel__day">3</div>
          <div class="lh-date-picker-panel__day">4</div>
          <div class="lh-date-picker-panel__day lh-date-picker-panel--today lh-date-picker-panel--selected">5</div>
          <div class="lh-date-picker-panel__day">6</div>
          <div class="lh-date-picker-panel__day">7</div>
        </div>
        <div class="lh-date-picker-panel__footer">
          <span class="lh-date-picker-panel__btn">Annuler</span>
          <span class="lh-date-picker-panel__btn">OK</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-date-picker
  visible="{{visible}}"
  value="{{value}}"
  placeholder="Veuillez choisir une date"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-date-picker>
```

```ts
Page({
  data: { visible: false, value: '' },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## Sélection d'intervalle

```xml
<lh-date-picker
  visible="{{visible}}"
  value="{{value}}"
  mode="range"
  clearable
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-date-picker>
```

En range, la valeur prend la forme `2026-11-01 ~ 2026-11-05` ; le premier appui
active la surbrillance de la première moitié, le second appui produit la valeur
après normalisation (start ≤ end).

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| visible | Afficher le panneau (contrôlé) | boolean | `false` |
| value | Valeur liée (chaîne formatée selon format ; en range, `start ~ end`) | string | — |
| mode | Mode de sélection (date / datetime / month / year / range) | string | `date` |
| size | Taille (small / medium / large) | string | `medium` |
| disabled | Désactivé | boolean | `false` |
| clearable | Effaçable | boolean | `false` |
| placeholder | Texte de substitution (en l'absence de transmission, reprend le pack de langue « Veuillez choisir une date ») | string | — |
| format | Chaîne de formatage (jetons yyyy / MM / dd / HH / mm / ss ; en l'absence de transmission, déduite du mode) | string | — |
| first-day-of-week | Premier jour de la semaine (0=dimanche … 6=samedi) | number | `0` |
| min-date | Borne inférieure sélectionnable (même format que value) | string | — |
| max-date | Borne supérieure sélectionnable (même format que value) | string | — |
| z-index | z-index (en l'absence de réglage, reprend la configuration globale) | number | Configuration globale |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onChange | Changement de valeur (sélection d'une date / effacement) | `{ value }` |
| onConfirm | Appui sur le bouton de confirmation | `{ value }` |
| onClear | Appui sur le bouton d'effacement | — |
| onVisibleChange | Changement d'affichage | `{ visible }` |
| onClose | Fermeture (masque / annulation) | `{ reason }` (maskClick / cancel) |
