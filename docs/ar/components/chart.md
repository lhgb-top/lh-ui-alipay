# مخطط Chart

مخطط إحصائي (bar أعمدة / line خطي / pie دائري / donut حلقي)، مع وسوم قابلة
للنقر لتبديل ظهور السلاسل / القطاعات، ولمس يُظهر tooltip (يوفّره كلٌّ من
TDesign و Ant Design Mini).

> التكيّف مع المنصة: الهندسة والمقياس واكتشاف الإصابة والتنسيق كلها تسير عبر
> دوال share `core/chart` الصرفة؛ وتستهلك طبقة الرسم على canvas سلسلة path
> الهندسية نفسها (رسم مباشر بالتحليل دون الاعتماد على Path2D — قابلية دعم
> canvas 2d في Alipay لـ Path2D غير مُختبَرة، R3)؛ وتُحلّ ألوان السمة عبر
> computedStyle لـ view مخفي لرموز `var(--lh-chart-*)` (وعند الفشل يُرجَّع
> لوحة ألوان من المصدر نفسه للرموز، وقابلية دعم API المسبار مُدرجة ضمن عناصر
> التحقق R3 على الجهاز الحقيقي)؛ و`wx.nextTick` يساوي `setTimeout(0)`؛
> والرسوم المتحركة الدخولية requestAnimationFrame يدفعها عقدة canvas (وعند
> عدم الدعم تُخفَّض إلى setTimeout بقيمة 16ms)؛ ولا تُرسم زوايا أعمدة
> --lh-chart-bar-radius المستديرة في v1 (أعمدة قائمة الزوايا).

<div class="sim-frame">
  <div class="lh-chart lh-chart--line">
    <div class="lh-chart__legend">
      <div class="lh-chart__legend-item"><span class="lh-chart__legend-dot" style="background-color: #2B4C7C;"></span>الإيرادات</div>
      <div class="lh-chart__legend-item"><span class="lh-chart__legend-dot" style="background-color: #5B8C5A;"></span>النفقات</div>
    </div>
    <div class="lh-chart__canvas" style="height: 160px; display: flex; align-items: center; justify-content: center; color: #8A8A8A; font-size: 12px;">
      لوحة canvas 2d (عرض على الجهاز الحقيقي)
    </div>
  </div>
  <div class="lh-chart lh-chart--empty">
    <div class="lh-chart__empty">لا توجد بيانات</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-chart
  type="line"
  data="{{lineData}}"
  height="{{260}}"
  onSelect="onSelect"
></lh-chart>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| type | نوع المخطط (bar / line / area / pie / donut) | string | `line` |
| data | البيانات (وسوم الفئات labels + تسلسلات بيانات series) | object | `{ series: [] }` |
| height | ارتفاع اللوحة (px، والعرض يتبع الحاوية بنسبة 100%) | number | `320` |
| animated | الرسوم المتحركة الدخولية (مدفوعة بـ rAF على canvas) | boolean | `true` |
| show-legend | عرض وسوم المخطط (قابلة للنقر لتبديل الظهور) | boolean | `true` |
| show-tooltip | tooltip عند اللمس | boolean | `true` |
| smooth | line / area: تنعيم الخطوط (منحنى بيزير التكعيبي الرتيب) | boolean | `false` |
| stack | bar / area: شكل مكدّس | boolean | `false` |
| inner-radius | pie: نسبة نصف القطر الداخلي (0 تعني مصمتاً؛ donut افتراضياً 0.6 ويُؤخذ الأقل) | number | `0` |
| empty-text | نص حالة فراغ البيانات (السلسلة الفارغة تسير بالحزمة اللغوية chart.empty) | string | `''` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onSelect | إرسال البيانات المُصابة عند رفع اللمس | `{ label, seriesName, value, x, y }` |
