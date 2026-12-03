# RootPortal (portal)

Infraestructura de transporte de capas emergentes: fija el contenido de la capa
emergente al nivel de la ventana gráfica y resuelve el problema de que las capas
emergentes queden cubiertas por el z-index de un ancestro (alineado con
lh-root-portal de uniapp / wxapp).

> Adaptación del extremo: el miniprograma de Alipay **no tiene una etiqueta
> nativa root-portal** (wxapp, con biblioteca base ≥ 2.25.2, usa la etiqueta
> nativa `<root-portal>` para desprenderse del árbol de la página): en este
> extremo es siempre la **forma de respaldo fixed view dentro de la página**,
> no se desprende del árbol de nodos de la página y el nivel se asigna por
> módulo de z-index (creciente desde 2000; si no se transmite la prop z-index,
> se asigna automáticamente); los casos en que un ancestro con overflow la
> recorta no tienen solución en el extremo, por lo que quien lo usa debe
> garantizar que la cadena de ancestros no tenga recorte overflow. El
> contenedor fija pointer-events: none para que la pulsación atraviese hacia la
> página; cada capa emergente restaura pointer-events: auto en su propio nodo.
> Los estilos del contenedor pasan íntegramente por style en línea de la capa
> lógica (share no tiene fuente de estilos root-portal y los elementos
> estructurales no crean clases propias); este componente no genera ningún
> archivo acss.

<div class="sim-frame">
  <div style="position: relative; height: 120px; background: var(--lh-bg-color-page, #F5F0EB); border-radius: 8px;">
    <div style="padding: 12px;">Contenido del host</div>
    <div style="position: absolute; right: 12px; bottom: 12px; background: #2B4C7C; color: #FFF8F0; padding: 8px 16px; border-radius: 6px;">Elemento flotante transportado</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-root-portal>
  <view style="position: absolute; left: 24px; bottom: 24px; pointer-events: auto;">
    Contenido flotante
  </view>
</lh-root-portal>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| z-index | Nivel (0 / si no se transmite, el módulo overlay lo asigna de forma creciente desde 2000) | number | `0` |
