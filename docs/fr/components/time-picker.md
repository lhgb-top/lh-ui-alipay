# Sélecteur d'heure

Permet de sélectionner une heure. La valeur est une chaîne de caractères
d'heure formatée selon format (par exemple `09:30:00`) ; la conversion
bidirectionnelle passe par share parseTime / formatTime.

> Affichage contrôlé : le composant ne détient pas lui-même `visible` ; le clic
> sur le déclencheur / le masque / l'annulation émet uniquement des événements.
> L'appareil n'a pas de sémantique native de sélecteur à roue : les colonnes
> horaires sont présentées sous forme de listes à cliquer — le clic sur un
> élément de colonne émet immédiatement `change`, et `confirm` émet ensuite la
> valeur finale ; le nombre de colonnes est déterminé par les tokens HH / mm /
> ss apparaissant dans format. isRange de share (sélection d'une plage
> horaire) et le contrat de fonction de rappel de désactivation ne sont pas
> exposés sur l'appareil ; la sélection de plage est obtenue en combinant deux
> time-picker.

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 160px;">
    <div class="lh-time-picker__input">
      <span class="lh-time-picker__value">09:30:00</span>
      <span class="lh-time-picker__icon lh-iconfont lh-iconfont--clock"></span>
    </div>
    <div class="lh-time-picker__panel" style="position: absolute; top: 100%; left: 0; width: 240px;">
      <div class="lh-time-picker-panel">
        <div class="lh-time-picker-panel__columns">
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">Heures</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item">08</div>
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">09</div>
              <div class="lh-time-picker-panel__column-item">10</div>
            </div>
          </div>
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">Minutes</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item">29</div>
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">30</div>
              <div class="lh-time-picker-panel__column-item">31</div>
            </div>
          </div>
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">Secondes</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">00</div>
              <div class="lh-time-picker-panel__column-item">01</div>
            </div>
          </div>
        </div>
        <div class="lh-time-picker-panel__footer">
          <span>Annuler</span>
          <span>Confirmer</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-time-picker
  visible="{{visible}}"
  value="{{value}}"
  placeholder="Sélectionnez l'heure"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
  onConfirm="onConfirm"
></lh-time-picker>
```

```ts
Page({
  data: { visible: false, value: '' },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value }) },
  onConfirm(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| visible | Afficher le panneau (contrôlé) | boolean | `false` |
| value | Valeur liée (chaîne d'heure formatée selon format) | string | — |
| format | Chaîne de format (les tokens HH / mm / ss qui y apparaissent déterminent les colonnes du panneau) | string | `HH:mm:ss` |
| size | Taille (small / medium / large) | string | `medium` |
| disabled | Désactivé | boolean | `false` |
| clearable | Effaçable | boolean | `false` |
| placeholder | Texte d'attente (en l'absence de transmission, « Sélectionnez l'heure » du paquet linguistique) | string | — |
| hour-step | Pas des heures | number | `1` |
| minute-step | Pas des minutes | number | `1` |
| second-step | Pas des secondes | number | `1` |
| z-index | Empilement (configuration globale si non défini) | number | Configuration globale |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onChange | Clic sur un élément de colonne (sélection en temps réel) / effacement | `{ value }` |
| onConfirm | Clic sur le bouton de confirmation (sélection courante du panneau) | `{ value }` |
| onClear | Clic sur le bouton d'effacement | — |
| onVisibleChange | Changement d'affichage | `{ visible }` |
| onClose | Fermeture (masque / annulation) | `{ reason }` (maskClick / cancel) |
