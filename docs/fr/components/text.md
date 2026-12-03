# Texte

Composant textuel avec niveau typographique / couleur sémantique /
modificateurs booléens / troncature / copie (Ant Design Mini / Vant / TDesign
en proposent tous un).

> Adaptation sur l'appareil : view n'a aucune capacité de rendu de décoration
> textuelle ; le modificateur underline est appliqué via un style en ligne par
> la couche logique sur le nœud de contenu `<text>` ; copyable utilise
> `copy-text` comme source du contenu à copier (les Mini Programs ne peuvent
> pas détecter le texte du slot), la copie passe par `my.setClipboard` et, en
> cas de succès, le texte est brièvement remplacé par « Copié ».

<div class="sim-frame">
  <div class="lh-text lh-text--h1">Titre de niveau h1</div>
  <div class="lh-text lh-text--h2">Titre de niveau h2</div>
  <div class="lh-text lh-text--p">Texte du corps (niveau p).</div>
  <div class="lh-text lh-text--caption">Texte explicatif (niveau caption).</div>
  <div class="lh-text lh-text--secondary">Texte secondaire</div>
  <div class="lh-text lh-text--success">Texte de réussite</div>
  <div class="lh-text lh-text--warning">Texte d'avertissement</div>
  <div class="lh-text lh-text--danger">Texte de danger</div>
  <div class="lh-text lh-text--strong">Texte en gras</div>
  <div class="lh-text lh-text--underline">Texte souligné</div>
  <div class="lh-text lh-text--mark">Texte marqué</div>
  <div class="lh-text lh-text--code">const token = 'lh'</div>
  <div class="lh-text lh-text--disabled">Texte désactivé</div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-text level="h2" type="danger">Texte de titre</lh-text>
<lh-text ellipsis="{{true}}">Texte tronqué sur une seule ligne……</lh-text>
<lh-text copyable copy-text="Contenu à copier" onCopy="onCopy">Texte copiable</lh-text>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| level | Niveau typographique (h1~h6 / p / caption) | string | `p` |
| type | Couleur sémantique (default / secondary / success / warning / danger) | string | `default` |
| strong | Gras | boolean | `false` |
| italic | Italique | boolean | `false` |
| underline | Soulignement | boolean | `false` |
| mark | Surlignage | boolean | `false` |
| code | Forme code | boolean | `false` |
| ellipsis | Troncature : true pour une seule ligne, un nombre pour le nombre de lignes | boolean / number | `false` |
| copyable | Copiable (copy-text est la source du contenu) | boolean | `false` |
| copy-label | Texte du bouton de copie | string | `复制` |
| copy-text | Contenu à copier (seule source fiable sur l'appareil) | string | `''` |
| disabled | Désactivé (le bouton de copie n'est pas rendu) | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onCopy | Copie réussie | `{ text }` |
