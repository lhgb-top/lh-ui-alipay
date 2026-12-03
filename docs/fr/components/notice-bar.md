# Barre d'avis

Barre d'annonce horizontale : défilement en mode marquee (`mode="roll"`) ou
affichage statique (`mode="none"`), icône d'annonce à gauche + bouton de
fermeture ; lorsque plusieurs lignes sont séparées par `\n`, elles défilent
l'une après l'autre. Toute la géométrie du défilement (débordement ou non,
conversion de la durée, nombre de copies pour la lecture en boucle sans
coupure, délai de la première lecture) est constituée de fonctions pures de
share ; côté appareil, `setData` pilote l'animation par pas de
`transform: translateX` (le redémarrage / la rotation des CSS animation des
Mini Programs ne sont pas contrôlables).

> **Notes de plateforme (enregistrées)** : le déplacement du défilement est
> orchestré selon le contrat share « entrée par le bord droit → sortie par
> le bord gauche » (la distance d'un cycle = largeur du contenu + largeur
> du conteneur, la durée étant convertie par `noticeRollDurationMs` de
> share), l'animation par pas ≈ 30 fps (compromis de performance côté
> appareil) ; le texte en mode défilement est d'abord appliqué via setData
> sous la forme dupliquée de `noticeLoopText` de share (le rappel de rendu
> confirme, puis la largeur du contenu est remesurée). En cas d'échec d'une
> quelconque étape de la mesure → affichage statique (le chemin de repli
> doit être conservé). L'événement `replay` est émis à chaque reprise d'un
> cycle (en multiligne, il s'agit du signal de rotation) ; la fermeture est
> un état interne au terminal (événement `close` + masquage, restauré
> lorsque les props changent).

## Utilisation de base

```xml
<lh-notice-bar text="Avis d'ajustement des prix : tous les composants du thème encre de Chine sont à partir de 20 % de remise, jusqu'à la fin du mois."></lh-notice-bar>
```

## Rotation ligne par ligne en multiligne

Le texte séparé par `\n` défile entrée par entrée (après chaque `replay`, on
passe à la suivante, en boucle jusqu'à la première) :

```xml
<lh-notice-bar text="{{ 'Avis de maintenance système : ce soir 22:00-23:00\nLes nouveaux composants sont en ligne, bienvenue pour les essayer' }}"></lh-notice-bar>
```

## Mode statique

`mode="none"` ne défile pas (en cas de débordement, le contenu est tronqué
selon les styles) :

```xml
<lh-notice-bar text="Annonce statique" mode="none"></lh-notice-bar>
```

## Vitesse et délai de la première lecture

`speed` est la vitesse de défilement (px/s, 60 par défaut) ; `delay` est le
délai de la première lecture (ms, 1000 par défaut) :

```xml
<lh-notice-bar text="{{text}}" speed="{{40}}" delay="{{500}}"></lh-notice-bar>
```

## Icône gauche et bouton de fermeture

```xml
<lh-notice-bar text="{{text}}" left-icon="sound" closeable="{{true}}" onClose="onNoticeClose"></lh-notice-bar>
```

```ts
Page({
  onNoticeClose() {
    // La fermeture est un masquage interne au terminal ; l'affichage est restauré lors d'un changement de props (par exemple un changement de texte)
  },
})
```

## Relecture manuelle

Appel de `replay()` via `selectComponent` pour réinitialiser la rotation et
relancer la mesure et l'orchestration :

```ts
this.selectComponent('#notice').replay()
```

## Accessibilité

Le nœud racine `aria-role="region"` + `aria-label` (le texte actuellement
diffusé, avec `getNoticeBarAria` de share en repli).

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| text | Texte diffusé (multiligne séparé par `\n`, rotation entrée par entrée) | `string` | `''` |
| mode | Mode de diffusion | `'roll' \| 'none'` | `'roll'` |
| speed | Vitesse de défilement px/s | `number` | `60` |
| delay | Délai de la première lecture ms | `number` | `1000` |
| closeable | Bouton de fermeture à droite | `boolean` | `false` |
| left-icon | Nom de l'icône d'annonce à gauche | `string` | `''` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| close | Clic sur le bouton de fermeture (masquage interne au terminal) | — |
| replay | Relecture à chaque cycle (signal de rotation en multiligne) | — |

## Méthodes

| Méthode | Description |
| --- | --- |
| replay | Relecture manuelle : réinitialise l'index de rotation et l'état de fermeture interne, puis relance la mesure et l'orchestration |
