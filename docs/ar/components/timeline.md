# الخط الزمني Timeline

يعرض معلومات التدفُّق الزمني بصريًا. تمر بيانات العُقد عبر prop `items` (مدفوعة
بالبيانات، بديلةً عن المكوّنات الفرعية للفتحات)، ويُرسَم خط الاتصال والنقطة
بأنماط share؛ مكوّن عرض صرف، بلا أحداث.

> النقطة المخصصة (فتحة dot) لا تُسلَّم على هذا الطرف، ويتم توحيدها كنقطة مرسومة
> بأنماط share. النوع الدلالي للعقدة: primary / success / warning / danger؛
> وhollow عقدة مجوّفة.

<div class="sim-frame">
  <div class="lh-timeline lh-timeline--alternate">
    <div class="lh-timeline__item lh-timeline__item--success">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-01 10:00</div>
        <div class="lh-timeline__content">تقديم الطلب</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--danger">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-03 09:12</div>
        <div class="lh-timeline__content">رفض المراجعة: مستندات ناقصة</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--hollow">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__content">في انتظار إعادة التقديم</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-timeline items="{{items}}"></lh-timeline>
```

```ts
Page({
  data: {
    items: [
      { content: 'تقديم الطلب', timestamp: '2026-11-01 10:00', type: 'primary' },
      { content: 'نجاح المراجعة', timestamp: '2026-11-02 15:30', type: 'success' },
      { content: 'رفض المراجعة: مستندات ناقصة', timestamp: '2026-11-03 09:12', type: 'danger' },
      { content: 'في انتظار إعادة التقديم', timestamp: '2026-11-04 08:00', hollow: true },
    ],
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| items | بيانات العُقد (timestamp / content / type / hollow) | array | `[]` |
| mode | وضع التخطيط (left على جانب واحد / alternate تناوب بين الجانبين) | string | `left` |

## Events

لا يوجد (مكوّن عرض صرف).
