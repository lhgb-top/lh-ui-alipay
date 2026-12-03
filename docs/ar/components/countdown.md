# العد التنازلي Countdown

عدّ تنازلي لحظي: مدفوع بفرق توقيت الساعة (لا ينحرف عند التبديل إلى
الخلفية)، ويدعم نمطَين: العرض المباشر المحكوم والسير الذاتي غير المحكوم،
مع رموز التنسيق `DD / HH / mm / ss / S`. والمنطق الصرف يستهلك
`@lh-ui/share/lib/core/countdown/logic`.

<div class="sim-frame">
  <div style="font-family: monospace; font-size: 20px; display: inline-flex; gap: 2px;">
    <span>01</span><span style="opacity: 0.5;">:</span><span>59</span><span style="opacity: 0.5;">:</span><span>30</span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات مطوّر Alipay</p>

## الاستخدام الأساسي

```xml
<lh-countdown time="{{7200000}}"></lh-countdown>
<lh-countdown time="{{90000}}" format="mm:ss"></lh-countdown>
```

## العرض المباشر المحكوم

تسير أحداث الكتابة الراجعة موحدةً عبر `bindChange` (النهج المعتمد في هذا
المستودع: لا يمكن ربط اسم حدث update:model-value الذي يحوي شرطةً ونقطتين
بربط camelCase في AXML).

```xml
<lh-countdown model-value="{{controlled}}" bindChange="onChange" bindFinish="onFinish"></lh-countdown>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | المللي ثانية المتبقية (العرض المباشر المحكوم: المكوّن لا يدفع نفسه) | `number` | — |
| time | المدة الكلية غير المحكومة ms (يسير ذاتياً بعد التركيب عبر auto-start) | `number` | — |
| format | سلسلة التنسيق (الرموز `DD/HH/mm/ss/S`) | `string` | `'HH:mm:ss'` |
| auto-start | البدء تلقائياً بعد التركيب في الوضع غير المحكوم | `boolean` | `true` |
| millisecond | تحديث إطار بإطار (يُوصى بتشغيله عند عرض خانة المللي ثانية) | `boolean` | `false` |
| disabled | تعطيل (شفافية رمادية وإيقاف العدّ) | `boolean` | `false` |
| aria-label | اسم سهولة الوصول (عند عدم تمريره يُؤخذ من النص المُنسَّق) | `string` | — |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| change | تغيّر المللي ثانية المتبقية (استدعاء عند كل خطوة في الوضع غير المحكوم؛ والكتابة الراجعة للوضع المحكوم تسير عبر هذا الحدث نفسه) | `{ value }` |
| finish | بلوغ العد التنازلي الصفر | — |

## إمكانية الوصول

- العنصر الجذر `aria-role="timer"`، والاسم القابل للوصول يُؤخذ من `aria-label`
  أو النص المُنسَّق
