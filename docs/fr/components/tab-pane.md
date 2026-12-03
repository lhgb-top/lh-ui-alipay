# TabPane (volet d'onglet)

Volet d'onglet rendu en permanence (affichage / masquage via hidden, conserve
l'état interne), à utiliser avec le conteneur data-driven lh-tabs ou seul.

> Adaptation côté appareil : sur wxapp, name / label / disabled sont
> enregistrés auprès du conteneur via les relations parent, et l'état actif
> est diffusé par le conteneur ; côté Alipay, le conteneur est un composant
> unique piloté par données items (pas de registre de relations) : ce
> composant devient un **composant déclaratif indépendant** : active est
> directement diffusé par l'utilisateur (déterminé d'après l'activeName du
> conteneur).

<div class="sim-frame">
  <div class="lh-tab-pane">Contenu du « volet A » (visible à l'état actif)</div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-tab-pane name="a" label="Volet A" active="{{activeName === 'a'}}">Contenu du volet A</lh-tab-pane>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| name | Nom de l'onglet (identifiant unique, correspondant au modelValue du conteneur) | string | `''` |
| label | Libellé de l'en-tête d'onglet | string | `''` |
| disabled | Désactivé (l'élément d'en-tête n'est pas cliquable, pris en charge par le conteneur) | boolean | `false` |
| active | État actif (visibilité du volet) | boolean | `false` |
