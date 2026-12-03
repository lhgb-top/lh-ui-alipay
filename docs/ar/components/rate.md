# تقييم Rate

مكوّن التقييم. رمز النجمة هو glyph بخط iconfont، وتُعبَّر عن الحالات الثلاث
full / half / empty عبر أصناف ألوان share BEM.

> قيمة محكومة: بعد النقر على نجمة يُطلق حدثا `input` / `change`، ويعيد الطرف
> الخارجي كتابتهما. تحديد نصف نجمة: عند تفعيل allowHalf يُقرَّر العدد الصحيح أو
> النصف بناءً على موضع النقطة نسبةً إلى منتصف عنصر النجمة (قياس مستطيل العقدة
> `.lh-rate__star` عبر createSelectorQuery)؛ وعند فشل القياس يُعاد إلى نجمة
> كاملة. لا يُدعم نص texts[] لكل نجمة على هذا الطرف؛ ويأخذ نص القيمة من الحزمة
> اللغوية «{n} نجوم»، ويمكن تجاوزه عبر score-template.

<div class="sim-frame">
  <div class="lh-rate">
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--half lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__score">3.5 نجوم</span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-rate value="{{value}}" onInput="onInput"></lh-rate>
```

```ts
Page({
  data: { value: 3 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## نصف نجمة + نص القيمة

```xml
<lh-rate value="{{value}}" allow-half show-text onInput="onInput"></lh-rate>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| value | القيمة الحالية (متحكم بها) | number | `0` |
| max | الحد الأقصى لعدد النجوم | number | `5` |
| allow-half | هل يُسمح بنصف نجمة | boolean | `false` |
| readonly | هل يكون للقراءة فقط | boolean | `false` |
| disabled | هل يكون معطّلاً | boolean | `false` |
| show-text | هل يُعرض نص القيمة | boolean | `false` |
| score-template | قالب نص القيمة (شكل '{n} نجوم') | string | — |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onInput | تغيّر القيمة (مسار v-model) | `{ value }` |
| onChange | تغيّر القيمة | `{ value }` |
