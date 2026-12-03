# Champ de saisie

Champ de saisie avec label flottant (interactions identiques au floating
label de Material 3, comportement aligné entre les points).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 20px;">
    <div class="lh-input">
      <span class="lh-input__label lh-input__label--float">Nom d'utilisateur</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="Saisissez le nom d'utilisateur">
    </div>
    <div class="lh-input lh-input--disabled">
      <span class="lh-input__label">Remarque</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="État désactivé" disabled>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-input label="Nom d'utilisateur" placeholder="Saisissez le nom d'utilisateur" value="{{value}}" onInput="onInput"></lh-input>
```

Utilisation contrôlée : réécrivez value dans le rappel `onInput` (même
sémantique que le v-model de vue3) :

```ts
Page({
  data: { value: '' },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## Position du label

```xml
<lh-input label="E-mail" label-position="top"></lh-input>
<lh-input label="Code de vérification" label-position="left"></lh-input>
```

Prend en charge `float` (par défaut, flottant) / `top` / `left` / `right` /
`bottom`.

## Comptage des caractères

```xml
<lh-input label="Remarque" maxlength="{{20}}" show-word-limit></lh-input>
```

## Effaçable / Désactivé / Mot de passe

```xml
<lh-input label="Recherche" clearable></lh-input>
<lh-input label="Mot de passe" password></lh-input>
<lh-input label="Lecture seule" value="Non modifiable" disabled></lh-input>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value | Valeur saisie (contrôlée) | string | `''` |
| type | Type natif de l'input (text/number/idcard/digit) | string | `text` |
| size | Taille (mini / small / medium / large / x-large) | string | Configuration globale ou `medium` |
| label | Texte du label | string | — |
| label-position | Position du label | string | `float` |
| placeholder | Texte d'espace réservé | string | — |
| password | Mode mot de passe | boolean | `false` |
| disabled | Désactivé | boolean | `false` |
| clearable | Effaçable | boolean | `false` |
| show-word-limit | Afficher le comptage des caractères | boolean | `false` |
| maxlength | Longueur maximale (-1 = illimitée) | number | — |
| minlength | Longueur minimale (pour l'affichage du comptage) | number | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onInput | Saisie | `{ value }` |
| onChange | Changement de valeur (identique à input) | `{ value }` |
| onFocus | Focus | — |
| onBlur | Perte de focus | — |
| onClear | Clic sur le bouton d'effacement | — |
