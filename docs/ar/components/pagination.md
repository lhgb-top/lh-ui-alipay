# ترقيم الصفحات Pagination

عندما تكون كمية البيانات كبيرة، استخدم الترقيم لتقسيم البيانات. يمر نطاق أرقام الصفحات
(بما فيه علامة الحذف) والـ clamp كله عبر دوال share core النقية؛ ويُحمَّل تبديل عدد
العناصر على الـ picker الأصلي في Alipay `<picker mode="selector">`.

> وضعان: متحكم به وغير متحكم به: إذا مرّرت الطبقة الخارجية `current` أصبح متناسقاً مع
> القيمة الداخلية (متحكم به)، وإن لم تُمرَّ قادت القيمة الداخلية العرض.
> إدخال القفز بين الصفحات يتبع نمط «مسودة تحرير + إرسال واحد عند فقد التركيز / التأكيد»،
> والسلسلة الفارغة أو الرقم غير الصالح لا يؤديان إلى القفز.
> التنقل للأمام/الخلف وأزرار أرقام الصفحات عناصر view مرسومة ذاتياً قابلة للنقر،
> ويُعبَّر عن تعطيل الحدود باعتراض النقر.

<div class="sim-frame">
  <div class="lh-pagination">
    <span class="lh-pagination__total">إجمالي 120 عنصراً</span>
    <div class="lh-pagination__btn">‹</div>
    <div class="lh-pagination__pages">
      <div class="lh-pagination__btn lh-pagination__page--active">1</div>
      <div class="lh-pagination__btn">2</div>
      <div class="lh-pagination__btn">3</div>
      <div class="lh-pagination__btn">4</div>
      <div class="lh-pagination__btn">5</div>
      <span class="lh-pagination__ellipsis">•••</span>
      <div class="lh-pagination__btn">12</div>
    </div>
    <div class="lh-pagination__btn">›</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-pagination total="{{120}}" current="{{current}}" onChange="onPageChange"></lh-pagination>
```

```ts
Page({
  data: { current: 1 },
  onPageChange(e) { this.setData({ current: e.detail.current }) },
})
```

## الوظائف الكاملة

```xml
<lh-pagination
  total="{{120}}"
  page-size="{{pageSize}}"
  current="{{current}}"
  page-sizes="{{[10, 20, 30, 40]}}"
  show-total
  show-size-changer
  show-jumper
  onChange="onPageChange"
  onSizeChange="onSizeChange"
></lh-pagination>
```

```ts
Page({
  data: { current: 1, pageSize: 10 },
  onPageChange(e) { this.setData({ current: e.detail.current }) },
  onSizeChange(e) {
    // يُستحسن أن يعاد كتابة page-size بشكل محكم من الطبقة الخارجية
    this.setData({ pageSize: e.detail.size, current: 1 })
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| total | إجمالي عدد البيانات | number | `0` |
| page-size | عدد العناصر في كل صفحة | number | `10` |
| current | الصفحة الحالية (تبدأ من 1؛ عدم التمرير يعني وضعاً غير متحكم به) | number | — |
| page-sizes | خيارات عدد العناصر في كل صفحة | array | `[10, 20, 30, 40]` |
| show-total | هل يُعرض إجمالي عدد العناصر | boolean | `false` |
| show-size-changer | هل يُعرض مبدّل عدد العناصر في كل صفحة (picker) | boolean | `false` |
| show-jumper | هل يُعرض إدخال القفز بين الصفحات | boolean | `false` |
| simple | الوضع المضغوط | boolean | `false` |
| disabled | هل يكون معطّلاً | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onInput | تغيّر الصفحة الحالية (مسار v-model) | `{ value }` |
| onChange | تغيّر الصفحة الحالية | `{ current }` |
| onSizeChange | تغيّر عدد العناصر في كل صفحة | `{ size }` |
