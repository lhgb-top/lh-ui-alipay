# InputNumber (عدّاد)

يسمح بإدخال القيم الرقمية القياسية فقط، ويدعم زرَّي الخطوة وحصر الحدود
وتقارب الدقة.

> التحكم في value: داخل رد onInput الخاص بـ `<input>` المدمج يتم التحديث
> عبر setData وإطلاق حدث `input`، وعلى المُستخدِم إعادة كتابة value ليكون
> التحكم كاملًا (نفس نهج lh-input). لا توجد مفاتيح الأسهم في لوحة المفاتيح
> ولا تسريع الضغط المطوَّل بالماوس على هذا الطرف: لا يُطلَق التخطي إلا عبر
> زرَّي +/− (`controls`)؛ وعند فقدان التركيز (blur) تُحسَب القيمة المتجاوزة
> إلى النطاق [min, max]. لوحة الإدخال من نوع `type="digit"` (بنقطة عشرية).

<div class="sim-frame">
  <div class="lh-input-number">
    <div class="lh-input-number__decrease"><span class="lh-iconfont lh-iconfont--minus"></span></div>
    <input class="lh-input-number__input" value="1" />
    <div class="lh-input-number__increase"><span class="lh-iconfont lh-iconfont--plus"></span></div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-input-number value="{{value}}" onInput="onInput"></lh-input-number>
```

```ts
Page({
  data: { value: 1 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## الحدود / الخطوة / الدقة

```xml
<lh-input-number
  value="{{value}}"
  min="{{1}}"
  max="{{10}}"
  step="{{2}}"
  precision="{{2}}"
  onInput="onInput"
></lh-input-number>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| value | القيمة الحالية (null تعني قيمة فارغة، مُتحكَم بها) | number / null | `null` |
| min | الحد الأدنى | number | `-Infinity` |
| max | الحد الأقصى | number | `Infinity` |
| step | خطوة التغيير | number | `1` |
| precision | دقة القيمة (المنازل العشرية) | number | — |
| size | الحجم (small / medium / large) | string | التكوين العام / `medium` |
| disabled | هل معطَّل | boolean | `false` |
| controls | إظهار زرَّي التحكم +/− | boolean | `true` |
| placeholder | نص العنصر النائب | string | — |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onInput | تغيُّر القيمة (مسار v-model) | `{ value }` |
| onChange | تغيُّر القيمة (تقارب blur / التخطي) | `{ value }` |
| onIncrease / onDecrease | النقر على زر الخطوة | `{ value }` |
| onFocus / onBlur | التركيز / فقدان التركيز (يحصر blur القيمة داخل الحدود) | `{ value }` (blur) |
