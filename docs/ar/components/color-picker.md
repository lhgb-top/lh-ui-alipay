# منتقي الألوان ColorPicker

منتقي ألوان من مُشغّل + لوحة (لوحة التشبّع / التدرّج اللوني / شريط الشفافية /
ألوان مسبقة الإعداد / إدخال hex-rgb) (توفّره Ant Design Mini و TDesign).

> التكيّف مع المنصة: تُوضَع اللوحة داخل شجرة المكوّنات بتموضع fixed مضمّن
> (بلا root-portal) + قياس SelectorQuery + حسابات popper الصرفة في share
> (لسان الفتحات الطافية الخامس.8 في AGENTS)، وعند فشل القياس تُطوى اللوحة؛
> والسحب يتمّ بأحداث اللمس الثلاثة + تخزين القياس مؤقتاً للتحويل (متماثل
> البنية مع فرعَي wxapp / uniapp MP)؛ وخلفية لوحة التشبّع لون hsl صرفٌ
> للدرجة الحالية (لا قاعدة كذلك في التدرّجين المزدوجين في share styles،
> فلا تُضاف رؤيةٌ على الطرف من تلقاء نفسه، وتُترَك لتُضاف موحدةً في share)؛
> ولا تُطبَّق التعديلات الدقيقة بلوحة المفاتيح (بلا أحداث لوحة مفاتيح في
> MP). ويحمل change حدث update:model-value الخاص بـ wxapp على الطرف (إذ لا
> يمكن ربط الشرطة مع النقطتين في AXML).

<div class="sim-frame">
  <div class="lh-color-picker">
    <div class="lh-color-picker__swatch" style="background-color: #2B4C7C;"></div>
    <div class="lh-color-picker__value">#2B4C7C</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-color-picker
  model-value="{{color}}"
  predefine="{{predefine}}"
  onChange="onChange"
></lh-color-picker>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | اللون الحالي (سلسلة hex / rgb، والسلسلة الفارغة تعني عدم الاختيار) | string | `''` |
| format | صيغة الإخراج (hex / rgb) | string | `hex` |
| show-alpha | شريط الشفافية | boolean | `false` |
| predefine | لوحة ألوان مسبقة الإعداد (مصفوفة سلاسل hex / rgb) | array | `[]` |
| size | الحجم | string | `medium` |
| disabled | تعطيل | boolean | `false` |
| clearable | قابل للمسح | boolean | `false` |
| placeholder | عنصر نائب | string | `''` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onChange | تغيّر اللون (سحب فوري / إدخال على خطوتين / اختيار مباشر بالبلاطة) | `{ value }` |
| onClear | مسح | `{}` |
| onVisibleChange | ظهور اللوحة واختفاؤها | `{ visible }` |
