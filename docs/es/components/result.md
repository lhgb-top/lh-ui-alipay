# Resultado

Página de resultados con icono de estado + título + subtítulo + zona de acciones
adicionales (Ant Design Mini / Vant / TDesign también la proporcionan).

> Adaptación del extremo: el icono de resultado se soporta sobre el glifo
> iconfont (las plantillas MP no admiten svg); el icono por defecto según el
> estado lo produce getResultIconName de share; title / sub-title son props
> declarativas de texto y el slot por defecto alberga la zona de acciones
> adicionales.

<div class="sim-frame">
  <div class="lh-result lh-result--success">
    <div class="lh-result__icon lh-iconfont lh-iconfont--check" style="font-size: 48px;"></div>
    <div class="lh-result__title">Operación correcta</div>
    <div class="lh-result__subtitle">Guardado en borradores</div>
    <div class="lh-result__extra">Zona de acciones adicionales</div>
  </div>
  <div class="lh-result lh-result--error">
    <div class="lh-result__icon lh-iconfont lh-iconfont--error" style="font-size: 48px;"></div>
    <div class="lh-result__title">Operación fallida</div>
    <div class="lh-result__subtitle">Error de red; inténtalo de nuevo más tarde</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-result status="success" title="Operación correcta" sub-title="Guardado">
  <view>El slot por defecto alberga la zona de acciones adicionales</view>
</lh-result>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| status | Estado del resultado (info / success / warning / error) | string | `info` |
| icon | Nombre del icono personalizado (glifo iconfont; cadena vacía = icono por defecto del estado) | string | — |
| icon-size | Tamaño de fuente del icono (px) | number | `64` |
| title | Título | string | `''` |
| sub-title | Subtítulo | string | `''` |
