# Aperçu d’image

Aperçu d'image : **dégradé en fine couche enveloppant l'API native** — cette
extrémité ne dessine ni masque, ni couche d'image, ni zone de gestes maison ;
le zoom et le glissement sont obtenus gratuitement grâce à la capacité native
`my.previewImage` ; le composant lui-même ne porte que le slot par défaut
(emballage du déclencheur) + les méthodes `open` / `close`, la surface API
étant alignée avec le contrat des six extrémités.

> **Différences de plateforme (consignées)** : les trois extrémités web
> dessinent elles-mêmes l'aperçu (portal + gestes), et les trois extrémités
> Mini Programs sont dégradées en fine couche `previewImage` native (share
> core fournit la même source de vérité unique des calculs d'indice). Le
> paramètre `current` de `my.previewImage` d'Alipay est un **indice (number)
> dans urls** et non une chaîne URL comme sur WeChat (l'indice de
> `open(index)` sur cette extrémité est normalisé par share
> `resolveImagePreviewIndex` puis passé directement). Rappels `success` /
> `fail` : success → réécrit `model-value` et émet l'événement `change` ;
> fail → alerte silencieuse en repli (le moment de déclenchement du rappel
> doit être vérifié en pratique avec les outils pour développeurs Alipay,
> R3). `close()` est une différence d'extrémité : Alipay n'a pas d'interface
> de programmation pour fermer l'aperçu natif, `close()` se contente de
> placer `model-value = -1` et d'émettre l'événement `close`. `show-index` /
> `show-close` / `close-on-press-overlay` / `swipe-duration` / `min-zoom` /
> `max-zoom` sont des **propriétés réservées** : déclarées pour aligner la
> surface API des six extrémités, non consommées par l'aperçu natif,
> consignées comme sans effet.

## Utilisation de base

Le composant enveloppe le déclencheur (slot par défaut), et les méthodes
déclenchent l'aperçu natif :

```xml
<lh-image-preview
  id="preview"
  images="{{images}}"
  model-value="{{current}}"
  onChange="onChange"
  onClose="onCloseEvent"
>
  <lh-button size="small" onTap="onOpenFirst">Prévisualiser</lh-button>
</lh-image-preview>
```

```ts
Page({
  data: { images: ['a.jpg', 'b.jpg', 'c.jpg'], current: -1 },
  onOpenFirst() {
    this.selectComponent('#preview').open(0)
  },
  onChange(e) {
    this.setData({ current: e.detail.index })
  },
  onCloseEvent() {
    this.setData({ current: -1 })
  },
})
```

## Indice de départ

L'indice de `open(index)` est normalisé par share `resolveImagePreviewIndex` :
avec `loop=true` (par défaut), un indice hors plage revient modulo le nombre
total (valeurs négatives comprises), avec `loop=false` il est clampé à la
première / dernière image :

```ts
this.selectComponent('#preview').open(2) // Ouvrir depuis la 3ᵉ image
this.selectComponent('#preview').open(4) // 3 images : loop revient à l'indice 1, sans loop clamp à la dernière
```

## Fermeture

```ts
this.selectComponent('#preview').close()
```

Différence d'extrémité : Alipay n'a pas d'API de fermeture native, `close()`
se contente de réécrire l'état contrôlé (`model-value = -1`) et d'émettre
l'événement `close`, voir l'enregistrement dans l'en-tête de commentaire du
composant.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| images | Liste des adresses des images | `string[]` | `[]` |
| model-value | Indice courant (contrôlé ; -1 = fermé) | `number` | `-1` |
| loop | Feuilletage en boucle | `boolean` | `true` |
| show-index | Affiche l'indicateur d'indice (réservé, non consommé par l'aperçu natif) | `boolean` | `true` |
| swipe-duration | Durée de l'animation de glissement en ms (réservé, non consommé par l'aperçu natif) | `number` | `300` |
| close-on-press-overlay | Ferme au clic sur le masque (réservé, non consommé par l'aperçu natif) | `boolean` | `true` |
| show-close | Affiche le bouton de fermeture (réservé, non consommé par l'aperçu natif) | `boolean` | `true` |
| min-zoom | Borne inférieure du zoom à deux doigts (réservé, l'aperçu natif gère lui-même le zoom) | `number` | `1` |
| max-zoom | Borne supérieure du zoom à deux doigts (réservé, l'aperçu natif gère lui-même le zoom) | `number` | `3` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| change | Déclenché lorsque l'aperçu natif est invoqué avec succès (chemin de succès de open) | `{ index: number }` |
| close | Déclenché lors de l'appel de `close()` | `{}` |

## Méthodes

Appelez après avoir obtenu l'instance du composant via `selectComponent` :

| Méthode | Description | Paramètre |
| --- | --- | --- |
| open | Invoque l'aperçu natif, l'indice étant normalisé (0 par défaut ; bouclage loop / clamp hors boucle) avant d'appeler `my.previewImage`, et réécrit `model-value` tout en émettant `change` en cas de succès | `index?: number` |
| close | Ferme (différence d'extrémité : aucune API de fermeture native, place `model-value = -1` et émet `close`) | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Emplacement d'emballage du déclencheur (la logique de clic est liée par l'utilisateur, le composant n'intercepte pas) |
