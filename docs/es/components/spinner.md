# Spinner (indicador giratorio)

Indicador de carga giratorio ligero (la forma inline del servicio loading; Vant / TDesign
también ofrecen un componente independiente).

> Adaptación del dispositivo: el anillo SVG con trazo de share se degrada a un anillo
> view + border (tres lados en currentColor + lado izquierdo transparente ≈ arco del 72%);
> la animación de rotación reutiliza la clase `lh-spinner__circle` de share (fotogramas
> clave `lh-spinner-rotate`); los estilos de share no tienen clases modificadoras de
> tamaño, el diámetro va por estilo en línea `LH_SPINNER_SIZE_PX`
> (mini=12 / small=14 / medium=20 / large=26 / x-large=40).

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 16px;">
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 14px; height: 14px;"></div></div>
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 20px; height: 20px;"></div></div>
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 26px; height: 26px;"></div></div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-spinner></lh-spinner>
<lh-spinner size="large" color="#2B4C7C"></lh-spinner>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| size | Tamaño (mini / small / medium / large / x-large; los valores desconocidos caen a medium) | string | `medium` |
| color | Color (por defecto hereda de currentColor) | string | — |

## Events

El componente es puramente de visualización, no emite eventos.
