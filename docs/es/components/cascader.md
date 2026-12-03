# Selector en cascada

Selector en cascada: disparador + columnas de panel (la pulsación expande el
siguiente nivel) + resultados de búsqueda; las columnas del panel, las
etiquetas y el texto de realimentación son precalculados por la capa logic y
entregados a setData.

> Notas de la plataforma: la capa emergente es un preset CSS de «capa
> interceptadora exterior + panel con posicionamiento absolute relativo al
> disparador» (sin mediciones DOM); `cascading` (expansión al pasar por
> encima) no tiene semántica de hover en la plataforma, por lo que los niveles
> secundarios se expanden siempre por **pulsación**; las columnas múltiples y
> los resultados de búsqueda usan scroll-view con desplazamiento vertical. La
> navegación con teclado (flechas / Enter / Escape) no se implementa, ya que
> la plataforma no dispone de eventos de teclado. El color del texto
> marcador de posición va por color en línea (la regla `::placeholder` de
> share se descarta durante la sanitización de ACSS).

<div class="sim-frame">
  <div style="padding: 12px;">
    <div class="lh-cascader lh-cascader--visible" style="position: relative; display: inline-block; min-width: 220px;">
      <div class="lh-cascader__input">
        <span class="lh-cascader__input-inner">Zhejiang / Hangzhou</span>
      </div>
      <span class="lh-iconfont lh-iconfont--arrow-down"></span>
      <div class="lh-cascader-panel" style="position: absolute; top: 100%; left: 0; display: flex; min-width: 420px;">
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item lh-cascader-panel__item--active">
            <span>Zhejiang</span><span class="lh-iconfont lh-iconfont--arrow-right"></span>
          </div>
          <div class="lh-cascader-panel__item"><span>Jiangsu</span></div>
        </div>
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item lh-cascader-panel__item--active">
            <span>Hangzhou</span><span class="lh-iconfont lh-iconfont--arrow-right"></span>
          </div>
          <div class="lh-cascader-panel__item"><span>Ningbo</span></div>
        </div>
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item"><span>Distrito Xihu</span></div>
          <div class="lh-cascader-panel__item"><span>Distrito Binjiang</span></div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-cascader
  options="{{cascaderOptions}}"
  value="{{value}}"
  onInput="onCascaderInput"
  onChange="onCascaderChange"
></lh-cascader>
```

```ts
Page({
  data: {
    value: ['zhejiang', 'hangzhou'],
    cascaderOptions: [
      {
        value: 'zhejiang',
        label: 'Zhejiang',
        children: [
          { value: 'hangzhou', label: 'Hangzhou', children: [{ value: 'xihu', label: 'Distrito Xihu' }] },
          { value: 'ningbo', label: 'Ningbo' },
        ],
      },
      { value: 'jiangsu', label: 'Jiangsu' },
    ],
  },
  onCascaderInput(event) {
    this.setData({ value: event.detail?.value ?? [] })
  },
  onCascaderChange(event) {
    console.log('change', event.detail?.value, event.detail?.path)
  },
})
```

En selección simple, al pulsar un elemento con subniveles primero se expande
el siguiente nivel; solo al seleccionar el nivel final se dispara `input` /
`change` y se cierra el panel. Cuando `show-all-levels` es false, el
disparador solo realimenta el nivel final; cuando `emit-path` es false, el
value de `input` / `change` solo emite el valor del nivel final. El parámetro
`path` de `change` es la ruta del nodo seleccionado.

## Selección de cualquier nivel

```xml
<lh-cascader options="{{cascaderOptions}}" check-strictly></lh-cascader>
```

Con `check-strictly`, la pulsación en cualquier nivel selecciona
directamente (sin expandir antes).

## Selección múltiple y etiquetas plegadas

```xml
<lh-cascader options="{{cascaderOptions}}" multiple collapse-tags></lh-cascader>
```

La selección múltiple se muestra con etiquetas (`collapse-tags` las pliega en
la primera + un contador `+N`); el value de `input` es un array de valores de
nivel final.

## Con búsqueda

```xml
<lh-cascader options="{{cascaderOptions}}" filterable></lh-cascader>
```

Se abre un cuadro de búsqueda dentro del panel (sin distinción de
mayúsculas y minúsculas, límite predeterminado de 50 resultados); los
resultados se concatenan con la ruta completa usando `separator`.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| value | Valor seleccionado (en selección simple, array de ruta; en selección múltiple, array de valores de nivel final; equivale al modelValue de las demás plataformas) | array | `[]` |
| options | Datos de las opciones (admite alias de campos por item-config) | array | `[]` |
| size | Tamaño (si no se pasa, toma la configuración global y, en su defecto, medium) | string | Configuración global |
| disabled | Si se deshabilita | boolean | `false` |
| clearable | Si se puede vaciar | boolean | `true` |
| placeholder | Texto marcador de posición (si no se pasa, toma el paquete de idioma) | string | Paquete de idioma `cascader.placeholder` |
| readonly | Solo lectura | boolean | `false` |
| show-all-levels | Si la realimentación muestra todos los niveles | boolean | `true` |
| check-strictly | Padre e hijo no enlazados (permite seleccionar cualquier nivel) | boolean | `false` |
| emit-path | Si input / change emiten la ruta completa | boolean | `true` |
| multiple | Selección múltiple | boolean | `false` |
| cascading | Expansión al pasar por encima (la plataforma no tiene hover; se ignora) | boolean | `true` |
| separator | Separador (para la realimentación / la concatenación de etiquetas) | string | `/` |
| collapse-tags | Etiquetas plegadas | boolean | `false` |
| filterable | Con búsqueda | boolean | `false` |
| item-config | Mapeo de alias de campos (value / label / children / disabled / leaf) | object | `{}` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onInput | Sincronización del valor (semántica v-model; en modo controlado hay que reescribir value) | `{ value }` |
| onChange | Selección / vaciado | `{ value, path }` (al vaciar, `path: null`) |
