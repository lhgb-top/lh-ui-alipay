# CircleProgress تقدّم دائري

تقدّم دائري: لوحة `<canvas type="2d">` تحمل دائرة المسار وقوس التقدّم (رسم
مباشر بالدوال الصرفة `drawCircleTrack` / `drawCircleArc` في share،
والهندسة وتحويل الزوايا من المصدر نفسه كأطراف web)، ويُغطّي النصُّ view
ذا التموضع المطلق مركزَ الحلقة. مكوّن محكوم بحت، بلا أحداث.

> **ملاحظات المنصة (مسجّلة)**: قوالب Mini Program لا تدعم SVG (شكلا `__svg`
> / `__track` / `__arc` في share موجّهان لأطراف web)، ويستهلك هذا الطرف
> الهندسة نفسها عبر canvas 2d؛ وسلسلة الحصول على سياق canvas محاذاةٌ مع
> lh-chart في هذا المستودع (`SelectorQuery.fields({ node: true })`).
> ولا يُحلّل `strokeStyle` في canvas 2d قيم `var(--lh-*)`: عند عدم تمرير
> `color` / `track-color` صراحةً تُستخدم ثوابت احتياطية من المصدر نفسه
> كالرموز الفاتحة (لون قوس canvas لا يتبدّل مع `.dark` في الوضع الداكن،
> فإذا أردت لوناً داكناً للقوس فمرِّر `color` صراحةً) — مُسجَّل بنفس الصيغة
> كشكل circle في lh-progress. و`format` خاصيةٌ دالة لا تدعمها ربطُ بيانات
> Mini Program، فهي null دائماً على الطرف، ويبقى النصُّ نسبةً مئوية مقرَّبةً
> ثابتة.

## الاستخدام الأساسي

`model-value` محكوم (0-100، يُحصر تلقائياً):

```xml
<lh-circle-progress model-value="{{50}}" />
```

## الحجم وعرض الخط

`size` قطر الحلقة (px)، و`stroke-width` عرض الحد (px):

```xml
<lh-circle-progress model-value="{{70}}" size="{{80}}" />
<lh-circle-progress model-value="{{70}}" size="{{160}}" stroke-width="{{14}}" />
```

## ألوان مخصّصة

`color` يقبل سلسلة لون واحد أو مصفوفة ألوان متدرّجة (طرفا المصفوفة نقطتا
التدرّج)؛ و`track-color` لون المسار:

```xml
<lh-circle-progress model-value="{{60}}" color="#B23A3A" />
<lh-circle-progress model-value="{{75}}" color="{{['#2B4C7C', '#C4A35A']}}" />
<lh-circle-progress model-value="{{45}}" color="#5B8C5A" track-color="#EEE9E2" />
```

## الاتجاه وزاوية البداية

`clockwise` (افتراضي true) يتحكم في اتجاه تقدّم القوس؛ و`start-angle` زاوية
البداية (بالدرجات، 0 = وضعية الساعة 12، والقيم الموجبة مع عقارب الساعة):

```xml
<lh-circle-progress model-value="{{65}}" clockwise="{{false}}" />
<lh-circle-progress model-value="{{65}}" start-angle="{{90}}" />
```

## شكل الطرف وإخفاء النص

`linecap` شكل طرف الحد (`round` / `butt` / `square`، افتراضي round)؛
و`show-text` يُغلق النص الافتراضي داخل الحلقة (تُضاف الفئة `--no-text` إلى
الجذر):

```xml
<lh-circle-progress model-value="{{55}}" linecap="butt" />
<lh-circle-progress model-value="{{55}}" show-text="{{false}}" />
```

## إمكانية الوصول

العقدة الجذر `aria-role="progressbar"` + دلالات نطاق القيم `aria-valuenow /
aria-valuemin / aria-valuemax`؛ ويوفّر `label` اسماً مخصّصاً قابلاً للوصول:

```xml
<lh-circle-progress model-value="{{80}}" label="تقدّم رفع الملف" />
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | نسبة التقدّم 0-100 (محكوم، يُحصر تلقائياً) | `number` | `0` |
| size | حجم الحلقة px (القطر) | `number` | `120` |
| stroke-width | عرض الحد px | `number` | `6` |
| color | لون التقدّم: لون واحد أو مصفوفة ألوان متدرّجة | `string \| string[]` | `''` |
| track-color | لون المسار | `string` | `''` |
| clockwise | مع عقارب الساعة | `boolean` | `true` |
| start-angle | زاوية البداية (بالدرجات، 0 = وضعية الساعة 12) | `number` | `0` |
| show-text | عرض نص النسبة المئوية الافتراضي | `boolean` | `true` |
| format | مُنسِّق النص (الخاصية الدالة غير مدعومة على الطرف، شاغرة) | `null` | `null` |
| linecap | شكل طرف الحد | `'butt' \| 'round' \| 'square'` | `'round'` |
| label | اسم سهولة الوصول | `string` | `''` |

## بدون أحداث

هذا المكوّن مكوّن عرض محكوم بحت، لا يُطلق أي حدث.
