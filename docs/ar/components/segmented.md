# مفتاح مقسم Segmented

مجموعة تبديل لقطاعين على الأقل، تُستخدم غالباً لتبديل العروض داخل الصفحة. تدعم
الخيارات الكتابة السريعة بنص أو شكل عنصر `{ label, value, disabled }`.

> التنقل بمفاتيح الأسهم غير مُنفَّذ لعدم وجود أحداث لوحة المفاتيح على هذا الطرف.
> مزلاج التحديد انتقال CSS نقي (مُعدِّل `--checked` من share)، ولا يضيف القالب
> عنصر المزلاج.

<div class="sim-frame">
  <div class="lh-segmented">
    <div class="lh-segmented__option lh-segmented__option--checked">يوم</div>
    <div class="lh-segmented__option">أسبوع</div>
    <div class="lh-segmented__option">شهر</div>
    <div class="lh-segmented__option">سنة</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-segmented model-value="{{value}}" options="{{options}}" onInput="onInput"></lh-segmented>
```

```ts
Page({
  data: {
    value: 'day',
    options: [
      { label: 'يوم', value: 'day' },
      { label: 'أسبوع', value: 'week' },
      { label: 'شهر', value: 'month', disabled: true },
      { label: 'سنة', value: 'year' },
    ],
  },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | القيمة الحالية (v-model محكوم) | string / number | — |
| options | الخيارات (سلسلة نصية أو { label, value, disabled }) | array | `[]` |
| disabled | تعطيل المجموعة بأكملها | boolean | `false` |
| block | ملء الحاوية (تتوزع الخيارات بالتساوي على العرض) | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onInput | تغيّر التحديد (مسار v-model) | `{ value }` |
| onChange | تغيّر التحديد | `{ value }` |
