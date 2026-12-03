# Panel plegable

Componente de uso habitual en la plataforma que pliega y despliega áreas de
contenido (Ant Design Mini / Vant / TDesign también lo ofrecen).

> Adaptación de la plataforma: el par de componentes Collapse + CollapseItem
> de share (provide/inject) pasa a ser un único componente **controlado por
> datos items** (siguiendo el precedente de lh-tabs), con doble modo
> controlado (`active-names` lo mantiene el exterior y la pulsación solo
> emite change) y no controlado. La animación de expansión reutiliza el
> `grid-template-rows 0fr/1fr` de share (impulsada por la clase `--active`,
> sin medición de altura por JS); el contenido de cada Item solo admite
> `content` de texto sin formato.

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">Primer elemento</div>
        <span class="lh-collapse__arrow"></span>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content" style="font-size: 13px;">Este es el contenido plegable del primer elemento.</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">Segundo elemento (plegado)</div>
        <span class="lh-collapse__arrow"></span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-collapse active-names="{{activeNames}}" items="{{items}}" onChange="onChange"></lh-collapse>
```

```ts
Page({
  data: {
    activeNames: ['1'],
    items: [
      { name: '1', title: 'Primer elemento', content: 'Este es el contenido plegable.' },
      { name: '2', title: 'Segundo elemento', content: 'Pulsa para expandir.' },
    ],
  },
  onChange(e) { this.setData({ activeNames: e.detail.activeKeys }) },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| active-names | Elementos expandidos (array o valor único; si se pasa, es controlado; en caso contrario lo mantiene el propio componente) | string / string[] | — |
| items | Elementos del panel (name / title / content / disabled) | array | `[]` |
| accordion | Modo acordeón (solo un elemento expandido a la vez) | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onChange | Cambio del estado de expansión | `{ activeKeys, name, expanded }` |
