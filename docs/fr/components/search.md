# Recherche

Champ de recherche : enveloppe sémantique de recherche autour de input
(forme + touche de recherche + annulation). Le déclenchement anti-rebond
(plusieurs saisies dans la fenêtre fusionnées en une seule réécriture de
`modelValue`), les noms de classes ainsi que l'affichage / masquage de
l'effacement consomment la logique pure de
`@lh-ui/share/lib/core/search/logic` ; la saisie s'appuie sur le input natif
(`confirm-type="search"`, `onConfirm` mappé sur l'événement `search`).

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 4px; height: 32px; padding: 0 12px; border: 1px solid #D8D3CC; border-radius: 999px; background: #FAF6F0; font-size: 14px; color: #2C2C2C;">
    <span style="color: #8A8A8A;">⌕</span>
    <span style="flex: 1; color: #B0B0B0;">Saisir un mot-clé</span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu des DevTools Alipay pour le rendu réel</p>

> **Différence de plateforme (enregistrée)** : la touche de recherche est
> prise en charge par le input natif via `confirm-type="search"` + `onConfirm`
> (sur les trois plateformes web, il s'agit de la touche Entrée) ; le bouton
> d'effacement n'est pas affiché non plus en état lecture seule / désactivé
> (dérivation identique depuis des fonctions pures). La liaison d'événements
> personnalisés suit la convention camelCase d'Alipay (`bindInput` /
> `bindSearch`, etc.).

## Utilisation de base

```xml
<lh-search
  model-value="{{value}}"
  placeholder="Saisir un mot-clé"
  aria-label="Rechercher un produit"
  bindInput="onInput"
  bindSearch="onSearch"
  bindClear="onClear"
/>
```

```ts
Page({
  data: { value: '', times: 0 },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSearch(event: { detail?: { value?: string } }) {
    this.setData({ times: this.data.times + 1 })
  },
})
```

## Angle droit et bouton d'annulation

```xml
<lh-search model-value="{{value}}" shape="square" cancel-text="Annuler" bindCancel="onCancel" />
```

`cancel-text` ne rend le bouton d'annulation que si une chaîne non vide est
transmise (l'appui déclenche l'événement `cancel`).

## Désactivé et lecture seule

```xml
<lh-search model-value="Terme fixe" disabled="{{true}}" />
<lh-search model-value="Terme en lecture seule" readonly="{{true}}" />
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Mot-clé de recherche (contrôlé) | `string` | `''` |
| placeholder | Texte de substitution | `string` | `''` |
| shape | Forme | `"round" \| "square"` | `'round'` |
| clearable | Afficher le bouton d'effacement lorsqu'il y a une valeur | `boolean` | `true` |
| disabled | Désactivé | `boolean` | `false` |
| readonly | Lecture seule (focalisable, mais la saisie est impossible) | `boolean` | `false` |
| max-length | Longueur maximale de saisie (0 = pas de troncature) | `number` | `0` |
| cancel-text | Texte du bouton d'annulation (non transmis / chaîne vide = non rendu) | `string` | `''` |
| aria-label | Nom accessible (retombe sur placeholder / la valeur si non transmis) | `string` | `''` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| input | Changement du mot-clé de recherche (réécriture après fusion anti-rebond ; chemin v-model) | `{ value }` |
| search | Soumission de la recherche (input natif confirm-type=search) | `{ value }` |
| cancel | Clic sur le bouton d'annulation | — |
| clear | Clic sur le bouton d'effacement (réécriture de la chaîne vide après effacement) | — |
| focus | Prise de focus | — |
| blur | Perte de focus (la valeur anti-rebond en attente est vidée avant la perte de focus) | — |

## Accessibilité

Le nœud racine porte `aria-role="searchbox"` ; lorsque `aria-label` n'est pas
transmis, le repli suit l'ordre `aria-label > placeholder > valeur` ; le
bouton d'effacement porte son propre `aria-label="Effacer"`.
