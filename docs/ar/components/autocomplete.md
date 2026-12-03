# الإكمال التلقائي Autocomplete

حقل إكمال تلقائي يُفلتر النتائج بمجرد الكتابة (متوفّر في كل من Ant Design Mini
وTDesign).

> التكييف مع المنصة: يُوصَى بأن تُوضع اللوحة داخل شجرة المكوّنات بتموضع
> inline fixed style (بلا root-portal، تماشيًا مع سوابق الطبقات العائمة في هذا المستودع) مع
> قناع شفاف داخل الصفحة؛ ويُحسَب التموضع عبر قياس SelectorQuery + حسابات popper
> الصرفة في share (سياسة الطبقات العائمة في AGENTS §5.8)، وعند فشل القياس تبقى
> اللوحة مخفية كمساحة محجوزة؛ وعند الاختيار يُملأ label في الحقل بينما يُرسَل
> value في change (عقد share). لا يتم دعم التنقّل بلوحة المفاتيح (تمييز أعلى/أسفل
> / Esc / Enter): حقول إدخال Mini Program بلا أحداث أزرار. ويحمل حدث
> update:model-value في wxapp قيمته عبر change على هذه المنصة (الوصلة النقطية
> والنقطتين لا يمكن ربطها في AXML).

<div class="sim-frame">
  <div class="lh-autocomplete">
    <input class="lh-autocomplete__inner" placeholder="اكتب 北 / 上 للتجربة" readonly />
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-autocomplete
  model-value="{{value}}"
  options="{{options}}"
  placeholder="اكتب للتصفية"
  onChange="onChange"
  onSelect="onSelect"
  onVisibleChange="onVisibleChange"
></lh-autocomplete>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | القيمة الحالية (أثناء الكتابة هي سلسلة الاستعلام؛ وبعد الاختيار قيمة الخيار value) | string | `''` |
| options | الخيارات (label للعرض والإعادة للحقل، value للإرسال؛ يمكن تعطيلها) | array | `[]` |
| case-sensitive | تصفية حساسة لحالة الأحرف | boolean | `false` |
| trim | trim لسلسلة الاستعلام قبل التصفية | boolean | `true` |
| placeholder | عنصر نائب | string | `''` |
| disabled | تعطيل | boolean | `false` |
| open-on-focus | فتح لوحة الاقتراحات عند التركيز | boolean | `true` |
| placement | اتجاه الظهور | string | `bottom` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onChange | إعادة الكتابة عند الكتابة / الاختيار | `{ value }` |
| onSelect | اختيار أحد الخيارات | `{ value, option }` |
| onVisibleChange | إظهار وإخفاء اللوحة | `{ visible }` |
| onFocus | تركيز حقل الإدخال | `{}` |
