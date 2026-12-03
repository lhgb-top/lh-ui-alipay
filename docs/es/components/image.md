# Imagen

Contenedor de imagen: modo de recorte, carga diferida, marcador de posición en
caso de error y vista previa nativa.

> Diferencia entre extremos: la vista previa usa la API nativa `my.previewImage`
> (el Viewer de zoom autoconstruido del extremo plus depende de teleport +
> document, y no está disponible en el miniprograma, por lo que no se entrega);
> el recorte usa `<image mode>`.

<div class="sim-frame">
  <div style="display: flex; gap: 12px;">
    <div class="lh-image" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__inner" style="width: 100%; height: 100%; background: linear-gradient(135deg, #9db8d9, #3a5a8c);"></div>
    </div>
    <div class="lh-image lh-image--error" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__error" style="display:flex;align-items:center;justify-content:center;height:100%;font-size:12px;color:#8A8A8A;">Marcador de posición alt</div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-image
  class="demo-img"
  src="https://…/ink-1.jpg"
  alt="Paisaje"
  fit="cover"
></lh-image>
```

```css
/* demo-img: el tamaño del componente lo define quien lo usa */
.demo-img { width: 120px; height: 90px; border-radius: 8px; }
```

## Vista previa al pulsar y carga diferida

```xml
<lh-image
  src="https://…/ink-1.jpg"
  alt="Paisaje"
  preview
  preview-src-list="{{['https://…/ink-1.jpg', 'https://…/ink-2.jpg']}}"
></lh-image>

<lh-image src="https://…/ink-2.jpg" alt="Paisaje" lazy></lh-image>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| src | Dirección de la imagen | string | — |
| alt | Texto alternativo (nombre de accesibilidad + texto del marcador de posición cuando falla la carga) | string | — |
| fit | Modo de recorte (contain / cover / fill / none / scale-down) | string | `cover` |
| preview | Si se puede pulsar para la vista previa (my.previewImage) | boolean | `false` |
| preview-src-list | Lista de imágenes de la vista previa (si no se pasa, se degrada a [src]) | string[] | `[]` |
| lazy | Carga diferida (`lazy-load` nativo de `<image>`) | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onError | Fallo de carga de la imagen (el componente ya ha cambiado al marcador de posición alt) | — |
| onClick | Pulsación de la imagen | — |
