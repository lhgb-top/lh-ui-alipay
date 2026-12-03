# Sélecteur

Sélecteur déroulant. Les données des options passent par la prop `options` ;
l'affichage est contrôlé (prop `visible`, à l'identique de lh-dropdown) :
l'appui sur le déclencheur émet `visible-change`, et c'est l'extérieur qui
décide de l'affichage.

> Pas de sémantique hover / clavier sur cette plateforme : la chaîne de
> surbrillance par flèches directionnelles n'est pas mise en œuvre, et l'appui
> sur une option la sélectionne directement. La chaîne de filtrage de
> filterable est un état interne du composant (effacée après sélection).
> Pas de mesure DOM ni de moteur popper à l'exécution : le positionnement du
> panneau s'appuie sur des préréglages scss (positionnement relatif des
> ancêtres + positionnement absolu du menu déroulant), et la couche
> d'interception extérieure est un élément structurel. La multi-sélection et
> la recherche distante ne sont pas prises en charge sur cette plateforme.

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 180px;">
    <div class="lh-select lh-select--open">
      <div class="lh-select__trigger">
        <div class="lh-select__value">Shanghai</div>
        <div class="lh-select__actions">
          <span class="lh-select__arrow lh-iconfont lh-iconfont--arrow-up"></span>
        </div>
      </div>
      <div class="lh-select__dropdown" style="position: absolute; top: 100%; left: 0; min-width: 100%;">
        <div class="lh-select__option">Pékin</div>
        <div class="lh-select__option lh-select__option--selected">Shanghai</div>
        <div class="lh-select__option lh-select__option--disabled">Guangzhou</div>
        <div class="lh-select__option">Shenzhen</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-select
  visible="{{visible}}"
  value="{{value}}"
  options="{{options}}"
  placeholder="Saisir une ville"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-select>
```

```ts
Page({
  data: {
    visible: false,
    value: '',
    options: [
      { label: 'Pékin', value: 'beijing' },
      { label: 'Shanghai', value: 'shanghai' },
      { label: 'Guangzhou', value: 'guangzhou', disabled: true },
      { label: 'Shenzhen', value: 'shenzhen' },
    ],
  },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value | Valeur actuelle (l'une des options[].value ; null / aucune correspondance = considéré comme non sélectionné) | string / number / boolean | `null` |
| options | Données des options (label / value / disabled) | array | `[]` |
| placeholder | Texte de substitution (retombe sur le langage « Choisir » si non transmis) | string | — |
| disabled | Désactivé | boolean | `false` |
| clearable | Effaçable | boolean | `false` |
| filterable | Filtrable (la saisie dans le déclencheur filtre selon label) | boolean | `false` |
| size | Taille (small / medium / large) | string | configuration globale / `medium` |
| visible | Panneau déroulant déployé (contrôlé) | boolean | `false` |
| popper-class | Classe personnalisée de la couche flottante | string | — |
| z-index | Niveau z (retombe sur la configuration globale si non défini) | number | configuration globale |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onChange | Sélection d'une option | `{ value, option, index }` |
| onClear | Appui sur le bouton d'effacement | — |
| onVisibleChange | Changement de visibilité | `{ visible }` |
| onClose | Fermeture du panneau (appui sur une option / appui sur le masque) | — |
