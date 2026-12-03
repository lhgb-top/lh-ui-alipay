# لوحة قابلة للطي Collapse

مكوّن شائع على المنصات يطوي منطقة المحتوى أو يوسّعها (توفّره Ant Design
Mini و Vant و TDesign جميعاً).

> التكيّف مع المنصة: مكوّما share المزدوجان Collapse و CollapseItem
> (provide/inject) مُدمجان في مكوّن وحيد **مدفوع بالبيانات items** (وفق
> سابقة lh-tabs نفسها)؛ مع نمطَين محكوم (`active-names` يحوزه الطرف
> الخارجي ولا يُطلق النقر إلا change) وغير محكوم. وتُعاد استخدام الرسوم
> المتحركة للتوسّع `grid-template-rows 0fr/1fr` من share (مدفوعة بالفئة
> `--active` دون قياس ارتفاع بـ JS)؛ ومحتوى Item يدعم `content` النصَّ
> الصرف فقط.

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">العنصر الأول</div>
        <span class="lh-collapse__arrow"></span>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content" style="font-size: 13px;">هذا هو محتوى العنصر الأول القابل للطي.</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">العنصر الثاني (حالة الطي)</div>
        <span class="lh-collapse__arrow"></span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-collapse active-names="{{activeNames}}" items="{{items}}" onChange="onChange"></lh-collapse>
```

```ts
Page({
  data: {
    activeNames: ['1'],
    items: [
      { name: '1', title: 'العنصر الأول', content: 'هذا محتوى قابل للطي.' },
      { name: '2', title: 'العنصر الثاني', content: 'انقر للتوسيع.' },
    ],
  },
  onChange(e) { this.setData({ activeNames: e.detail.activeKeys }) },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| active-names | العناصر الموسّعة (مصفوفة أو قيمة واحدة؛ تمريرها يعني وضعاً محكوماً، وإلا يحتفظ بها المكوّن) | string / string[] | — |
| items | عناصر اللوحة (name / title / content / disabled) | array | `[]` |
| accordion | نمط الأكورديون (عنصر واحد موسّع في كل مرة) | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onChange | تغيّرت حالة التوسّع | `{ activeKeys, name, expanded }` |
