# Avatar

Avatar : trois formes (image, icône, texte) avec repli automatique progressif
en cas d'échec de chargement.

> Particularité de l'app : l'image passe par `<image mode>` ; `fit` =
> `scale-down` n'a pas de mode strictement équivalent, on utilise aspectFit,
> le plus proche sémantiquement (écart consigné).

<div class="sim-frame">
  <div style="display: flex; gap: 12px; align-items: center;">
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__text">E</span></div>
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__icon lh-iconfont lh-iconfont--user"></span></div>
    <div class="lh-avatar lh-avatar--large lh-avatar--square"><span class="lh-avatar__text">G</span></div>
    <div class="lh-avatar lh-avatar--small lh-avatar--circle"><span class="lh-avatar__text">P</span></div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-space size="medium">
  <lh-avatar src="https://…/avatar.png" alt="Encre de Chine"></lh-avatar>
  <lh-avatar icon="user"></lh-avatar>
  <lh-avatar text="Encre"></lh-avatar>
</lh-space>
```

## Taille et forme

```xml
<lh-avatar text="Petit" size="small"></lh-avatar>
<lh-avatar text="Grand" size="large"></lh-avatar>
<lh-avatar text="Carré" shape="square"></lh-avatar>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| src | Adresse de l'image ; si elle est vide, repli successif sur l'icône, puis le texte | string | — |
| alt | Texte de remplacement en cas d'échec de chargement de l'image ; sert également de nom d'accessibilité | string | — |
| icon | Nom de l'icône (affichée si src est vide ou si le chargement échoue) | string | — |
| text | Contenu de l'avatar texte (le premier caractère est affiché) | string | — |
| shape | Forme (circle / square) | string | `circle` |
| size | Taille (mini / small / medium / large / x-large ; une chaîne vide active le repli de la configuration globale) | string | Configuration globale ou `medium` |
| fit | Mode de recadrage de l'image (contain / cover / fill / none / scale-down) | string | `cover` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onError | Échec de chargement de l'image (le composant a déjà effectué le repli automatique sur l'icône / le texte) | — |
