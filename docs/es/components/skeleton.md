# Esqueleto

Marcador de posición de contenido: cuando `loading` es true se renderizan el marcador
de avatar y las líneas de texto (animación shimmer); de lo contrario se renderiza el
contenido real del slot por defecto.

> Diferencias del dispositivo: los elementos del esqueleto no son subcomponentes
> independientes; las líneas se renderizan directamente en la plantilla del contenedor
> con clases modificadoras + anchos en línea (para reducir los niveles de anidamiento
> de componentes personalizados); el slot nombrado `#item` (personalización por número
> de línea) no es compatible en este dispositivo; se renderiza una secuencia fija de
> líneas de texto y la última línea se acorta automáticamente al 60%.

<div class="sim-frame">
  <div class="lh-skeleton" style="display: flex; gap: 12px; padding: 12px;">
    <div class="lh-skeleton-item lh-skeleton-item--circle lh-skeleton-item--animated lh-skeleton__avatar" style="width: 40px; height: 40px; flex-shrink: 0;"></div>
    <div class="lh-skeleton__content" style="flex: 1; display: flex; flex-direction: column; gap: 8px;">
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 60%;"></div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-skeleton></lh-skeleton>
```

## Avatar y número de líneas

```xml
<lh-skeleton avatar rows="{{4}}"></lh-skeleton>
```

`avatar` renderiza un marcador circular (elemento CSS puro); `rows` controla el número
de líneas de texto y la última se acorta automáticamente.

## Esqueleto ⇄ contenido real

```xml
<lh-button size="small" onClick="onToggle">Alternar loading</lh-button>

<lh-skeleton loading="{{loading}}" rows="{{2}}" avatar>
  <view>Contenido real, renderizado cuando loading es false.</view>
</lh-skeleton>
```

```ts
Page({
  data: { loading: true },
  onToggle() {
    this.setData({ loading: !this.data.loading })
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| loading | Si se muestra el esqueleto (false renderiza el slot por defecto) | boolean | `true` |
| rows | Número de líneas de texto (la última se acorta automáticamente) | number | `3` |
| avatar | Si se muestra el marcador de avatar | boolean | `false` |
| animated | Si la animación (shimmer) está activa | boolean | `true` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido real renderizado cuando `loading` es false |

## Events

El componente es puramente de visualización, no emite eventos.
