# علامة مائية Watermark

علامة مائية: طبقة مُبلَّطة تغطي المحتوى المحمي (`pointer-events:none` + منع
التحديد). وضعان: نصي وصوري.

> **اختلاف المنصة (مُسجَّل)**: يُوحَّد على هذا الطرف شكل **التبليط بشبكة CSS**
> (وفق مقاسات uniapp / wxapp، بلا canvas tile) — خلايا شبكية من view + تبليط
> بتحويل rotate، ويمرّ تحويل مواضع التبليط عبر الدالة الصرفة
> `layoutWatermarkCells` من share core، ويُقاس حجم الحاوية عبر
> createSelectorQuery في نطاق المكوّن؛ أما أطراف web الثلاثة فالتبليط لديها
> بخلفية canvas dataURL.

## الاستخدام الأساسي

```xml
<lh-watermark content="عائلة lh-ui" font-size="{{16}}" gap-x="{{120}}">
  <view class="content">
    <text>محتوى محمي: تتراكب العلامة المائية فوق هذه المنطقة دون إعاقة التفاعل.</text>
  </view>
</lh-watermark>
```

## العلامة المائية بالصورة وملء الشاشة

`image` له الأولوية على `content`؛ ويغطي `fullscreen` إطار العرض (بتحديد
fixed):

```xml
<lh-watermark image="/logo.png" opacity="{{0.2}}" fullscreen="{{true}}" />
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| content | نص العلامة المائية (تُفصَل الأسطر المتعددة بـ `\n`)؛ يسري عند عدم تمرير image | `string` | `''` |
| image | عنوان صورة العلامة المائية؛ عند تمريره يتقدَّم على content | `string` | `''` |
| opacity | درجة الشفافية الكلية (0-1) | `number` | `0.15` |
| rotate | زاوية دوران خلية التبليط | `number` | `-22` |
| gap-x | التباعد الأفقي px | `number` | `100` |
| gap-y | التباعد العمودي px (إذا لم يُمرَّر يؤخذ من gap-x) | `number` | — |
| font-size | حجم خط النص px (إذا لم يُمرَّر يؤخذ من رمز watermark.fontSize) | `number` | — |
| font-color | لون النص (إذا لم يُمرَّر يؤخذ من رمز color.text.primary) | `string` | — |
| z-index | مستوى طبقة العلامة المائية (إذا لم يُمرَّر يؤخذ من zIndex.normal) | `number` | — |
| fullscreen | true يغطي كامل الشاشة؛ false يُوضع بشكل مطلق بالنسبة لأقرب أب مُحدَّد | `boolean` | `false` |
| disabled | إيقاف العلامة المائية (لا تُرسَم طبقة العلامة) | `boolean` | `false` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | المحتوى المحمي (تتراكب العلامة المائية فوقه) |

## إمكانية الوصول

طبقة العلامة المائية `aria-hidden="true"`؛ والعقدة الجذرية `aria-role="region"`
+ `aria-label`.
