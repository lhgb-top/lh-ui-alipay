# نص Text

مكوّن نصي بمستوى طباعي / لون دلالي / مُعدِّلات منطقية / اقتطاع / نسخ (تُوفِّره
Ant Design Mini / Vant / TDesign جميعها).

> تكيف المنصة: view لا يملك قدرة عرض زخرفة النص، فالمُعدِّل underline يُطبَّق
> عبر style مُضمَّن من طبقة logic على عقدة محتوى `<text>`؛ ويعتمد copyable على
> `copy-text` كمصدر لمحتوى النسخ (لا يستطيع Mini Program كشف نص الفتحة)، ويتم
> النسخ عبر `my.setClipboard`، وبعد النجاح يتحوّل النص لفترة وجيزة إلى «تم
> النسخ».

<div class="sim-frame">
  <div class="lh-text lh-text--h1">نص عنوان بمستوى h1</div>
  <div class="lh-text lh-text--h2">نص عنوان بمستوى h2</div>
  <div class="lh-text lh-text--p">نص أساسي (مستوى p).</div>
  <div class="lh-text lh-text--caption">نص توضيحي (مستوى caption).</div>
  <div class="lh-text lh-text--secondary">نص ثانوي</div>
  <div class="lh-text lh-text--success">نص نجاح</div>
  <div class="lh-text lh-text--warning">نص تحذير</div>
  <div class="lh-text lh-text--danger">نص خطر</div>
  <div class="lh-text lh-text--strong">نص عريض</div>
  <div class="lh-text lh-text--underline">نص مسطَّر</div>
  <div class="lh-text lh-text--mark">نص مُعلَّم</div>
  <div class="lh-text lh-text--code">const token = 'lh'</div>
  <div class="lh-text lh-text--disabled">نص معطّل</div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-text level="h2" type="danger">نص العنوان</lh-text>
<lh-text ellipsis="{{true}}">نص مقتطَب في سطر واحد……</lh-text>
<lh-text copyable copy-text="المحتوى المراد نسخه" onCopy="onCopy">نص قابل للنسخ</lh-text>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| level | المستوى الطباعي (h1~h6 / p / caption) | string | `p` |
| type | اللون الدلالي (default / secondary / success / warning / danger) | string | `default` |
| strong | عريض | boolean | `false` |
| italic | مائل | boolean | `false` |
| underline | تسطير | boolean | `false` |
| mark | تمييز | boolean | `false` |
| code | شكل الكود | boolean | `false` |
| ellipsis | اقتطاع: true يعني سطرًا واحدًا، والقيمة العددية عدد الأسطر | boolean / number | `false` |
| copyable | قابل للنسخ (copy-text هو مصدر المحتوى) | boolean | `false` |
| copy-label | نص زر النسخ | string | `复制` |
| copy-text | محتوى النسخ (المصدر الوحيد الموثوق على هذا الطرف) | string | `''` |
| disabled | معطّل (لا يُعرض زر النسخ) | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onCopy | نجاح النسخ | `{ text }` |
