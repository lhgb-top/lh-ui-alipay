# Message notification

Un service impératif. Le Mini Program ne peut pas monter de nœuds dynamiquement ; il utilise donc le **modèle de composant point de montage** (même décision D-3 que uniapp) : placez un `<lh-message-host />` sur la page ; les appels du service empilent les messages dans une file pour les rendre.

<div class="sim-frame">
  <!-- La classe conteneur est en fixed ; dégradée en flux normal à l'intérieur du simulateur -->
  <div class="lh-message" style="position: static; transform: none; align-items: flex-start;">
    <div class="lh-message__item lh-message__item--success" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--check" style="color: #5B8C5A;"></span>
      <span class="lh-message__content">Enregistré avec succès</span>
    </div>
    <div class="lh-message__item lh-message__item--warning" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--warning" style="color: #C4A35A;"></span>
      <span class="lh-message__content">Veuillez vérifier la saisie</span>
    </div>
    <div class="lh-message__item lh-message__item--danger" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--error" style="color: #B23A3A;"></span>
      <span class="lh-message__content">L'opération a échoué</span>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Importer le point de montage

```xml
<!-- Un seul dans le axml de la page suffit -->
<lh-message-host />
```

```json
{
 "usingComponents": {
   "lh-message-host": "@lh-ui/alipay/dist/message/lh-message-host"
 }
}
```

## Appels du service

```ts
import { openLhMessage } from '@lh-ui/alipay'

// Options complètes
const close = openLhMessage({ type: 'success', content: 'Enregistré', duration: 3000 })

// Méthodes raccourcies
openLhMessage.success('Enregistré')
openLhMessage.warning('Attention')
openLhMessage.error("L'opération a échoué")
openLhMessage.info('Contenu du message')
openLhMessage.danger('Opération dangereuse')
openLhMessage.loading('Chargement')  // pas de fermeture automatique par défaut
```

## Messages persistants (fermeture manuelle)

```ts
openLhMessage({ type: 'info', content: 'Cliquez sur x pour fermer', showClose: true, duration: 0 })
```

## Options

| Prop | Description | Type | Défaut |
| --- | --- | --- | --- |
| type | Type sémantique (success / warning / error / info / danger / loading) | string | `info` |
| content | Texte du message | string | — |
| duration | Délai d'auto-fermeture en ms ; `0` désactive l'auto-fermeture | number | `3000` (`0` pour loading) |
| showClose | Affiche le bouton de fermeture | boolean | `false` |
| offset | Décalage par rapport au haut en px | number | `20` |
| onClose | Callback de fermeture | () => void | — |

## Notes de comportement

- File plafonnée à 5 éléments (`LH_MESSAGE_MAX_DEFAULT` de share) ; en cas de dépassement, les plus récents sont conservés et les éléments évincés déclenchent leur `onClose`
- Si aucun host n'est monté, le service ne lève pas d'erreur ; il se contente d'un `console.warn` en développement (pour vous rappeler de placer le host)
- Le minuteur d'auto-fermeture est détenu par le composant host (récupéré avec le composant lors de la destruction de la page)
