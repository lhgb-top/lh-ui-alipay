# Image

Conteneur d'image : mode de recadrage, chargement différé, espace réservé en
cas d'échec et aperçu natif.

> Différences intra-plateforme : l'aperçu passe par l'API native
> `my.previewImage` (la visionneuse à zoom dessinée maison de l'extrémité
> plus repose sur teleport + document, non disponible en Mini Program, non
> livrée) ; le recadrage passe par `<image mode>`.

<div class="sim-frame">
  <div style="display: flex; gap: 12px;">
    <div class="lh-image" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__inner" style="width: 100%; height: 100%; background: linear-gradient(135deg, #9db8d9, #3a5a8c);"></div>
    </div>
    <div class="lh-image lh-image--error" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__error" style="display:flex;align-items:center;justify-content:center;height:100%;font-size:12px;color:#8A8A8A;">Espace réservé alt</div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-image
  class="demo-img"
  src="https://…/ink-1.jpg"
  alt="Paysage"
  fit="cover"
></lh-image>
```

```css
/* demo-img : les dimensions du composant sont fournies par l'utilisateur */
.demo-img { width: 120px; height: 90px; border-radius: 8px; }
```

## Aperçu au clic et chargement différé

```xml
<lh-image
  src="https://…/ink-1.jpg"
  alt="Paysage"
  preview
  preview-src-list="{{['https://…/ink-1.jpg', 'https://…/ink-2.jpg']}}"
></lh-image>

<lh-image src="https://…/ink-2.jpg" alt="Paysage" lazy></lh-image>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| src | Adresse de l'image | string | — |
| alt | Texte alternatif (nom d'accessibilité + texte d'espace réservé en cas d'échec de chargement) | string | — |
| fit | Mode de recadrage (contain / cover / fill / none / scale-down) | string | `cover` |
| preview | Aperçu activé au clic (my.previewImage) | boolean | `false` |
| preview-src-list | Liste des images d'aperçu (repli sur [src] si non passé) | string[] | `[]` |
| lazy | Chargement différé (`lazy-load` natif de `<image>`) | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| onError | Échec du chargement de l'image (le composant est passé sur l'espace réservé alt) | — |
| onClick | Clic sur l'image | — |
