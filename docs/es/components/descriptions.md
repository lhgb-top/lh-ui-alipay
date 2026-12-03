# Descripciones

Lista que muestra agrupada la información en pares clave-valor (igual que en
plus y uniapp; ninguna de las tres bibliotecas lo ofrece en el lado del
miniprograma, un elemento diferencial de este repositorio).

> Adaptación de la plataforma: `column` es una prop fija (el miniprograma no
> tiene consultas de medios ni de contenedor, por lo que la degradación
> responsiva de plus no está disponible; el valor predeterminado es 3); los
> campos de contrato `direction` / `size` no se conservan en la plataforma;
> dl/dt/dd se sustituyen por view + las clases BEM de share; el diseño de las
> filas es flex en línea con base en porcentajes, y los estilos se serializan
> mediante styleToString.

<div class="sim-frame">
  <div class="lh-descriptions">
    <div class="lh-descriptions__header">Información de usuario</div>
    <div class="lh-descriptions__body">
      <div class="lh-descriptions__row" style="display: flex;">
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">Nombre de usuario</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">lhgb</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">Teléfono</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">138****0001</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">Residencia</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">Hangzhou</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-descriptions title="Información de usuario" border items="{{items}}"></lh-descriptions>
```

```ts
Page({
  data: {
    items: [
      { label: 'Nombre de usuario', value: 'lhgb' },
      { label: 'Nota', value: 'Se muestra a lo largo de las columnas', span: 3 },
    ],
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| title | Título (el área del título solo se renderiza si se pasa) | string | — |
| column | Número de columnas por fila (valor fijo, sin degradación responsiva; los valores no válidos decaen al respaldo 1) | number | `3` |
| border | Modo con bordes | boolean | `false` |
| items | Entradas (label / value / span) | array | `[]` |

## Estructura de Item

| Campo | Descripción | Tipo |
| --- | --- | --- |
| label | Etiqueta | string |
| value | Contenido (number se normaliza a cadena) | string / number |
| span | Número de columnas ocupadas (con clamp a column; el salto de fila produce ajuste) | number |

## Events

El componente es puramente de visualización y no emite eventos.
