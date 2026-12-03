# TimelineItem (عنصر الجدول الزمني)

عقدة جدول زمني مستقلة (نقطة + طابع زمني + محتوى)، تُستخدم مع الحاوية المدفوعة
بالبيانات lh-timeline أو تُجمَّع بشكل مستقل.

> تكيف المنصة: معاملات الموضع في wxapp (side / isLast / mode) يُمرِّرها الحاوية
> عبر parent relations؛ أمّا حاوية طرف Alipay فهي مكوّن واحد مدفوع بالبيانات وفق
> items (بلا واجهة relations)، فتحوّل هذا المكوّن إلى **خصائص تصريحية مستقلة**.
> ويُرسَم خط الاتصال والنقطة بأنماط share (عناصر زائفة + أسماء أصناف).

<div class="sim-frame">
  <div class="lh-timeline">
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 09:00</div>
        <div class="lh-timeline__content">إنشاء طلب</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--success">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 10:30</div>
        <div class="lh-timeline__content">نجاح الدفع</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--last">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 15:20</div>
        <div class="lh-timeline__content">إغلاق الطلب</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-timeline-item timestamp="2026-11-14 10:30" type="success">نجاح الدفع</lh-timeline-item>
<lh-timeline-item timestamp="2026-11-14 15:20" is-last="{{true}}">إغلاق الطلب</lh-timeline-item>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| timestamp | نص الطابع الزمني | string | `''` |
| type | النوع الدلالي للعقدة (primary / success / warning / danger؛ والفراغ = اللون الأساسي الافتراضي) | string | — |
| hollow | عقدة مجوّفة | boolean | `false` |
| side | جهة العقدة (left / right؛ ويُحسب الوضع alternate من قبل المُستخدِم) | string | `left` |
| mode | وضع الحاوية (left / alternate؛ عقد مُسجَّل، ويُعبَّر عن الصنف عبر side) | string | `left` |
| is-last | العنصر الأخير (يُخفي خط الاتصال عبر الصنف --last) | boolean | `false` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى العقدة |
| dot | نقطة العقدة المخصصة |
