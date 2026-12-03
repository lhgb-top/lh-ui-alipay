# Vacío

Marcador de posición del estado vacío: ilustración de icono + descripción + área
de acciones.

> Diferencia entre extremos: la ilustración de tinta china predeterminada tiene
> forma svg y los miniprogramas no admiten `<svg>`, por lo que se degrada a una
> ilustración de icono iconfont; las ilustraciones personalizadas se pasan por
> el prop `image`. La ilustración del slot por defecto de los extremos
> vue3 / uniapp no es compatible porque el miniprograma no puede detectar el
> contenido del slot.

<div class="sim-frame">
  <div class="lh-empty">
    <div class="lh-empty__image">
      <span class="lh-empty__illustration lh-iconfont lh-iconfont--image" style="font-size: 48px; color: #C8C8C8;"></span>
    </div>
    <div class="lh-empty__description">No hay nada aquí</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-empty description="No hay nada aquí"></lh-empty>
```

## Imagen personalizada y área de acciones

```xml
<lh-empty image="https://…/empty.png" description="No se encontraron resultados relacionados">
  <lh-button slot="actions" size="small" type="primary">Volver al inicio</lh-button>
</lh-empty>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| description | Texto de la descripción del estado vacío | string | — |
| image | URL de la imagen personalizada (sustituye a la ilustración de icono predeterminada) | string | — |

## Slots

| Slot | Descripción |
| --- | --- |
| actions | Área de acciones inferior (grupo de botones) |
