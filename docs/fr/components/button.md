# Bouton

Bouton d'usage courant ; la balise native `<button>` conserve la soumission
de formulaire et les capacités ouvertes d'Alipay.

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
    <button class="lh-button lh-button--primary lh-button--medium">Bouton principal</button>
    <button class="lh-button lh-button--success lh-button--medium">Succès</button>
    <button class="lh-button lh-button--warning lh-button--medium">Avertissement</button>
    <button class="lh-button lh-button--danger lh-button--medium">Danger</button>
    <button class="lh-button lh-button--default lh-button--medium">Bouton par défaut</button>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-button type="primary">Bouton principal</lh-button>
<lh-button type="success">Succès</lh-button>
<lh-button type="warning">Avertissement</lh-button>
<lh-button type="danger">Danger</lh-button>
```

## Désactivé et chargement

```xml
<lh-button disabled>Désactivé</lh-button>
<lh-button loading>Chargement</lh-button>
```

## Bloc / Arrondi / Circulaire / Épuré

```xml
<lh-button block>Bouton bloc</lh-button>
<lh-button round>Arrondi</lh-button>
<lh-button circle>Circulaire</lh-button>
<lh-button plain>Épuré</lh-button>
```

## Capacités ouvertes d'Alipay

`open-type` est transmis tel quel au `<button>` intégré (getAuthorize / share
et autres capacités ouvertes d'Alipay, non interchangeables avec
getUserInfo / getPhoneNumber côté WeChat) ; le rappel d'autorisation est
récupéré via `onOpentypeevent` avec le detail brut :

```xml
<lh-button open-type="getAuthorize" onOpentypeevent="onOpenType">Obtenir l'autorisation</lh-button>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| type | Type (default / primary / success / warning / danger / info) | string | `default` |
| size | Taille (mini / small / medium / large / x-large) | string | Configuration globale ou `medium` |
| plain | Bouton épuré | boolean | `false` |
| block | Mise en page bloc | boolean | `false` |
| round | Coins arrondis | boolean | `false` |
| circle | Forme circulaire | boolean | `false` |
| loading | En chargement | boolean | `false` |
| disabled | Désactivé | boolean | `false` |
| open-type | Capacité ouverte d'Alipay (transmise au button intégré) | string | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Texte du bouton |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onClick | Clic (pas déclenché lorsque désactivé / en chargement) | — |
| onOpentypeevent | Rappel d'une capacité ouverte d'Alipay | Detail de l'événement natif |
