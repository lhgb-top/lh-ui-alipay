# شريط تمرير Slider

سحب لاختيار قيمة ضمن نطاق عددي محدد، مع دعم العلامات والنطاق (شريحتان)
والتعطيل.

> قيمة value مُتحكَّم بها: يُطلق السحب حدث `input` أثناء العملية، وحدث
> `change` عند إفلات الإصبع؛ ويجب على المستخدم إعادة كتابة value للحصول على
> تحكم كامل (كما في lh-input).
> لا توجد لوحة مفاتيح ولا فأرة على هذا الطرف: يتم السحب عبر أحداث touch،
> ويخزِّن onTouchStart مستطيل قياس المسار boundingClientRect
> (createSelectorQuery)، ويحسب move النسبة المئوية من القياس المخزَّن.
> ويعترض catchTouchMove تمرير الصفحة. الوضع العمودي vertical غير مدعوم
> على هذا الطرف.

<div class="sim-frame">
  <div class="lh-slider">
    <div class="lh-slider__track">
      <div class="lh-slider__bar" style="left: 0; width: 30%;"></div>
      <div class="lh-slider__button-wrapper" style="left: 30%;">
        <div class="lh-slider__button"></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-slider value="{{value}}" onInput="onInput"></lh-slider>
```

```ts
Page({
  data: { value: 30 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## وضع النطاق

```xml
<lh-slider value="{{range}}" range onInput="onRangeInput"></lh-slider>
```

```ts
Page({
  data: { range: [20, 60] },
  onRangeInput(e) { this.setData({ range: e.detail.value }) },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| value | القيمة الحالية (في وضع range تكون [البداية، النهاية]؛ ويُضمَّ null إلى min) | number / [number, number] | `null` |
| min | الحد الأدنى | number | `0` |
| max | الحد الأقصى | number | `100` |
| step | طول الخطوة | number | `1` |
| disabled | تعطيل | boolean | `false` |
| range | وضع النطاق (شريحتان) | boolean | `false` |
| show-input | عرض القيمة الحالية على الجانب الآخر | boolean | `false` |
| size | الحجم (small / medium / large) | string | التكوين العام أو `medium` |
| marks | العلامات ({ قيمة: نص }) | object | — |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onInput | تغيُّر القيمة أثناء السحب (مسار v-model) | `{ value }` |
| onChange | تأكيد القيمة عند إفلات الإصبع | `{ value }` |
