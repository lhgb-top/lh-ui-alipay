# إحصائية Statistic

بنية عنوان + قيمة بالبادئة / القيمة / اللاحقة، ويُحسب مقدار الدقة وفواصل
الآلاف مسبقًا في طبقة logic كسلسلة نصية (فالقوالب لا تستطيع ذلك).

> تكيف هذا الطرف: بث تغيُّرات القيمة عبر `aria-live="polite"` غير مُختبَر
> الدعم على view في Mini Program، لذا لا يُكتب؛ والأرقام الكبيرة جدًا
> تُمرَّر كسلاسل نصية (عندما يكون `value` سلسلة نصية لا يمر عبر Number
> فلا يفقد الدقة).

<div class="sim-frame">
  <div style="padding: 12px; display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-statistic">
      <div class="lh-statistic__title">مبيعات هذا الشهر</div>
      <div class="lh-statistic__content">
        <div class="lh-statistic__value">92,860</div>
      </div>
    </div>
    <div class="lh-statistic">
      <div class="lh-statistic__title">رصيد الحساب</div>
      <div class="lh-statistic__content">
        <div class="lh-statistic__prefix">¥</div>
        <div class="lh-statistic__value">8,888</div>
        <div class="lh-statistic__suffix">يوان</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-statistic title="مبيعات هذا الشهر" value="{{92860}}"></lh-statistic>
```

## الدقة وفواصل الآلاف

```xml
<lh-statistic title="متوسط قيمة العميل" value="{{129.5}}" precision="{{2}}"></lh-statistic>
<lh-statistic title="بلا تجميع" value="{{1234567}}" separator=""></lh-statistic>
```

يُنقَّى `precision` عبر دالة share `safePrecision` إلى [0, 100]؛ وتشير القيمة
الفارغة لـ `separator` إلى عدم التجميع.

## البادئة / اللاحقة

```xml
<lh-statistic title="رصيد الحساب" value="{{8888}}" prefix="¥" suffix="يوان"></lh-statistic>
```

## أرقام كبيرة جدًا

```xml
<lh-statistic title="تقدير عدد النجوم" value="100000000000000000000"></lh-statistic>
```

قيمة value كسلسلة نصية تمر بمسار التنسيق النصي في share دون فقدان الدقة.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| title | العنوان (صف فوق القيمة) | string | `''` |
| value | القيمة الإحصائية (number أو سلسلة أرقام صرفة، وتحمل السلسلة الأرقام الكبيرة جدًا) | string / number | `0` |
| precision | عدد المنازل العشرية (يُنقَّى إلى [0, 100]) | number | `0` |
| separator | فاصل الآلاف (السلسلة الفارغة تعني عدم التجميع) | string | `,` |
| prefix | البادئة (مثل رمز العملة ¥) | string | `''` |
| suffix | اللاحقة (مثل الوحدة يوان) | string | `''` |

## Events

المكوّن عرضي بحت، لا يطلق أحداثًا.
