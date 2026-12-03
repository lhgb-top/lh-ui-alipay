# Formulaire

Conteneur de formulaire (lh-form) + élément de formulaire (lh-form-item) avec
collecte de données, validation et soumission. Les Mini Programs n'ont pas de
provide/inject : le model / rules / la configuration des étiquettes de form
sont activement diffusés vers chaque form-item via relations, et les props
homonymes de l'item sont prioritaires.

> Validation : `validate()` (appelée via selectComponent) attend chaque élément
> puis agrège un objet « champ → texte d'erreur » et émet l'événement
> `validate` ; un objet vide signifie que tout est valide (la sémantique reject
> de plus n'est pas adoptée). Réinitialisation : `resetFields()` ne modifie pas
> directement le model externe (les données contrôlées appartiennent à
> l'utilisateur) — il déclenche élément par élément le resetField des nœuds
> enfants, et le form-item émet l'événement `reset` en portant la initialValue,
> à partir de laquelle l'utilisateur réécrit le model.

<div class="sim-frame">
  <div class="lh-form">
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;"><span class="lh-form-item__required">*</span>Nom d'utilisateur</div>
      <div class="lh-form-item__content"><input class="lh-input__inner" placeholder="Entrez le nom d'utilisateur" /></div>
    </div>
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;"><span class="lh-form-item__required">*</span>Âge</div>
      <div class="lh-form-item__content"><input class="lh-input__inner" placeholder="Entrez l'âge" /></div>
    </div>
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;">Accord</div>
      <div class="lh-form-item__content">Le contrôle de formulaire est porté par le slot par défaut</div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-form id="lh-form" model="{{model}}" rules="{{rules}}" label-width="{{80}}">
  <lh-form-item label="Nom d'utilisateur" prop="name">
    <lh-input value="{{model.name}}" placeholder="Entrez le nom d'utilisateur" onInput="onNameInput"></lh-input>
  </lh-form-item>

  <lh-form-item label="Âge" prop="age">
    <lh-input-number value="{{model.age}}" onInput="onAgeInput"></lh-input-number>
  </lh-form-item>

  <lh-form-item label=" ">
    <lh-button type="primary" onClick="onValidate">Valider</lh-button>
    <lh-button onClick="onReset">Réinitialiser</lh-button>
  </lh-form-item>
</lh-form>
```

```ts
Page({
  data: {
    model: { name: '', age: null, agree: false },
    rules: {
      name: [
        { required: true, message: "Entrez le nom d'utilisateur" },
        { min: 2, max: 8, message: 'La longueur doit être comprise entre 2 et 8 caractères' },
      ],
      age: [{ required: true, message: "Entrez l'âge" }],
    },
  },
  onNameInput(e) { this.setData({ 'model.name': e.detail.value }) },
  onAgeInput(e) { this.setData({ 'model.age': e.detail.value }) },
  onValidate() {
    const form = this.selectComponent('#lh-form')
    form.validate().then((errors) => {
      // errors vide = tous les champs valides
    })
  },
  onReset() {
    const form = this.selectComponent('#lh-form')
    form.resetFields()
    // model est une donnée contrôlée, réécrite par la couche externe
    this.setData({ model: { name: '', age: null, agree: false } })
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model | Modèle de données (les valeurs des champs sont lues selon le chemin prop) | object | `{}` |
| rules | Règles de validation: { nom de champ: LhFormRule[] } | object | — |
| inline | Mise en page en ligne | boolean | `false` |
| label-position | Position de l'étiquette (left / right / top / bottom) | string | `right` |
| label-width | Largeur de l'étiquette (un nombre correspond à px) | string / number | — |
| show-message | Affiche le texte d'erreur de validation | boolean | `true` |

## Slots

| Slot | Description |
| --- | --- |
| default | Liste des lh-form-item |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onValidate | Validation terminée | `{ errors }` (champ → texte d'erreur, un objet vide signifie que tout est valide) |
| onReset | Réinitialisation terminée | — |

## Méthodes d'instance (obtenues via selectComponent)

| Méthode | Description | Retour |
| --- | --- | --- |
| validate() | Valide tous les champs (asynchrone, sans court-circuit) | `Promise<Record<string, string>>` |
| validateField(prop) | Valide un seul champ | `Promise<Record<string, string>>` |
| resetFields() | Réinitialise tous les champs (déclenche le resetField de chaque enfant) | — |

## Élément de formulaire Form.Item

`lh-form-item` est le conteneur d'élément de formulaire : étiquette (astérisque
rouge obligatoire) + contenu (le slot par défaut porte le contrôle) + texte
d'erreur. En l'absence de form parent, la configuration de repli s'applique ;
les props rules / labelWidth / labelPosition de l'item sont prioritaires sur
la diffusion de niveau form.

```xml
<lh-form-item label="Nom d'utilisateur" prop="name" required>
  <lh-input value="{{model.name}}" onInput="onNameInput"></lh-input>
</lh-form-item>
```

### Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| prop | Nom de champ (chemin a.b pris en charge, la valeur est lue selon le chemin dans model) | string | — |
| label | Texte de l'étiquette | string | — |
| rules | Règles de niveau champ (repli sur rules[prop] de niveau form si non passé) | array | `[]` |
| required | Obligatoire (ajoute l'astérisque rouge ; participe aussi à la synthèse de validation) | boolean | `false` |
| label-width | Largeur de l'étiquette (repli sur le niveau form si non passé) | string / number | — |
| label-position | Position de l'étiquette (repli sur le niveau form si non passé) | string | — |
| show-message | Affiche le texte d'erreur de validation (la valeur de niveau form s'applique simultanément) | boolean | `true` |
| value | Valeur indépendante (lorsqu'elle est passée, prioritaire sur la lecture du chemin prop dans le model de form) | any | — |

### Slots

| Slot | Description |
| --- | --- |
| default | Contrôle de formulaire |

### Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onValidate | Validation du champ terminée | `{ prop, error, valid }` |
| onReset | Réinitialisation du champ | `{ prop, initialValue }` |

### Structure des règles LhFormRule

| Champ | Description |
| --- | --- |
| required | Obligatoire |
| message | Texte d'erreur |
| trigger | Marqueur de moment de déclenchement (blur / change……, core ne l'interprète pas, la couche UI filtre selon les événements) |
| type | Validation de type intégrée (string / number / boolean / array / email / url ; les valeurs vides sont ignorées) |
| pattern | Validation par expression régulière (uniquement pour les valeurs de type chaîne) |
| min / max | Borne inférieure / supérieure numérique ; longueur pour les chaînes / tableaux |
| len | Longueur exacte (string / array) |
| validator | Validateur personnalisé : renvoie le texte d'erreur, asynchrone pris en charge (Promise) |
