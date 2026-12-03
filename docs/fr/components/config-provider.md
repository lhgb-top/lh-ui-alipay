# ConfigProvider (configuration)

Les Mini Programs n'ont pas de provide/inject, la configuration globale passe
par un **singleton de module JS + émission d'événements** (de même source que
la forme de l'émetteur d'événements purs LhLocale de share).

<div class="sim-frame dark">
  <p style="font-size: 13px; margin-bottom: 12px;">Habillage mode="dark" : la classe .dark bascule les jetons sombres le long de la cascade</p>
  <div style="display: flex; gap: 8px; margin-bottom: 12px;">
    <button class="lh-button lh-button--primary lh-button--medium">Bouton principal</button>
    <button class="lh-button lh-button--default lh-button--medium">Bouton par défaut</button>
  </div>
  <div class="lh-tag lh-tag--primary">Étiquette en mode sombre</div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel (le sélecteur de thème en haut à droite permet de comparer avec le mode clair)</p>

## Configuration JS (recommandée)

`app.ts` :

```ts
import { setLhConfig } from '@lh-ui/alipay'

App({
  onLaunch() {
    setLhConfig({
      size: 'medium',      // Valeur de repli pour la taille globale
      zIndex: 2000,        // Référence de z-index des calques flottants
      locale: 'zh-CN',     // Langue
      theme: 'cerblue',    // Nom du préréglage de thème
    })
  },
})
```

Lecture ou abonnement aux changements depuis n'importe quel endroit :

```ts
import { getLhConfig, onLhConfigChange } from '@lh-ui/alipay'

const current = getLhConfig()
const unsubscribe = onLhConfigChange((next) => {
  console.log('configuration modifiée', next)
})
```

## Habillage visuel (mode sombre)

Les jetons sombres s'appliquent en cascade via la classe `.dark`. Un simple
habillage par le composant permet de basculer le clair / le sombre de tout le
sous-arbre :

```xml
<lh-config-provider mode="dark">
  <view>...</view>
</lh-config-provider>
```

## API

| Méthode / propriété | Description |
| --- | --- |
| `setLhConfig(patch)` | Fusionne la mise à jour de configuration et notifie les auditeurs |
| `getLhConfig()` | Lit la configuration courante (vue en lecture seule) |
| `onLhConfigChange(fn)` | S'abonne aux changements, renvoie une fonction de désabonnement |

## ConfigProvider Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| mode | Mode de thème (light / dark) | string | `light` |

## Slots

| Slot | Description |
| --- | --- |
| default | Sous-arbre habillé |
