# RootPortal (portail)

Infrastructure d'accueil des couches flottantes : fixe le contenu des couches
flottantes au niveau de la zone de visualisation, afin de résoudre les
problèmes de recouvrement par le z-index d'un parent (aligné avec
lh-root-portal d'uniapp / wxapp).

> Adaptation plateforme : les Mini Programs Alipay **n'ont pas de balise
> native root-portal** (wxapp, avec une bibliothèque de base ≥ 2.25.2,
> s'appuie sur la balise native `<root-portal>` pour s'extraire de l'arbre de
> page) : cette plateforme est toujours une **forme de repli en vue fixed
> intra-page**, qui ne s'extrait pas de l'arbre des nœuds de page ; la
> gestion des calques s'appuie sur l'attribution modulaire des z-index
> (incrémentés à partir de 2000, attribution automatique lorsque la prop
> z-index n'est pas transmise) ; les scénarios où le parent rogne via
> overflow n'ont pas de solution sur cette plateforme : l'utilisation doit
> garantir que la chaîne d'ancêtres n'applique pas de rognage overflow. Le
> conteneur est fixé en pointer-events: none afin de laisser les clics
> traverser vers la page ; chaque couche flottante restaure
> pointer-events: auto sur son propre nœud. Les styles du conteneur passent
> intégralement par des styles inline de la couche logic (share n'a pas de
> source de styles root-portal, les éléments structurels ne créent pas de
> classe propre) ; ce composant n'a pas de production acss.

<div class="sim-frame">
  <div style="position: relative; height: 120px; background: var(--lh-bg-color-page, #F5F0EB); border-radius: 8px;">
    <div style="padding: 12px;">Contenu de l'hôte</div>
    <div style="position: absolute; right: 12px; bottom: 12px; background: #2B4C7C; color: #FFF8F0; padding: 8px 16px; border-radius: 6px;">Élément flottant pris en charge par le portail</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-root-portal>
  <view style="position: absolute; left: 24px; bottom: 24px; pointer-events: auto;">
    Contenu flottant
  </view>
</lh-root-portal>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| z-index | Niveau z (0 / non transmis : attribution incrémentielle à partir de 2000 par le module overlay) | number | `0` |
