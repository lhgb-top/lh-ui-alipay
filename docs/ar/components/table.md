# جدول Table

جدول مدفوع بالبيانات: إعداد أعمدة `columns` + بيانات صفوف `data`؛ ويُحسَب موضع
رأس الجدول وفق الشبكة، والصفوف بعد الفرز والتصفية، والتقطيع الافتراضي — كلها
مسبقًا في طبقة logic ثم تُمرَّر إلى setData.

> اختلاف المنصة (مُسجَّل): يُعاد كتابة `:nth-child(even)` الخاص بتأثير التناوب
> (zebra) خلال مرحلة تنقية أنماط share إلى الصنف المُعدِّل `--even` (إذ لا تدعم
> ACSS `:nth-*`)، ويقوم الطرف بحساب التكافؤ مسبقًا لإضافة الصنف. الخاصيات الدالية
> `sorter` / `formatter` / `filterMethod` غير مدعومة على هذا الطرف (خصائص Mini
> Program لا تقبل الدوال): الفرز يسير حتمًا على مقارنة عددية / نصية، وتقوم
> التصفية على المساواة التامة للقيمة حسب prop، وتُصيغ الخلية دائمًا نص
> `String(value)`؛ ولا يوجد سحب لعرض العمود ولا دلالات لوحة المفاتيح على هذا
> الطرف. تُحسَب إزاحة التثبيت (sticky) للأعمدة الثابتة وفق المصدر الأصلي لأنماط
> share، ويُقاس الالتصاق الفعلي عمليًا في أدوات المطوّر.

<div class="sim-frame">
  <div class="lh-table lh-table--stripe lh-table--border" style="padding: 12px; font-size: 13px;">
    <div class="lh-table__header" style="display: grid; grid-template-columns: 120px 100px 140px;">
      <div class="lh-table__header-row" style="display: contents;">
        <div class="lh-table__cell">الاسم</div>
        <div class="lh-table__cell lh-table__cell--center">العمر</div>
        <div class="lh-table__cell">المدينة</div>
      </div>
    </div>
    <div class="lh-table__body">
      <div class="lh-table__row" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">تشانغ سان</div>
        <div class="lh-table__cell lh-table__cell--center">28</div>
        <div class="lh-table__cell">هانغتشو</div>
      </div>
      <div class="lh-table__row lh-table__row--even" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">لي سي</div>
        <div class="lh-table__cell lh-table__cell--center">34</div>
        <div class="lh-table__cell">شنغهاي</div>
      </div>
      <div class="lh-table__row" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">وانغ وو</div>
        <div class="lh-table__cell lh-table__cell--center">22</div>
        <div class="lh-table__cell">شنتشن</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-table
  columns="{{columns}}"
  data="{{rows}}"
  row-key="id"
  onRowClick="onRowTap"
></lh-table>
```

```ts
Page({
  data: {
    columns: [
      { prop: 'name', label: 'الاسم', width: 100 },
      { prop: 'age', label: 'العمر', width: 80, align: 'center', sortable: true },
      { prop: 'city', label: 'المدينة', width: 120 },
    ],
    rows: [
      { id: 1, name: 'تشانغ سان', age: 28, city: 'هانغتشو' },
      { id: 2, name: 'لي سي', age: 34, city: 'شنغهاي' },
    ],
  },
  onRowTap(event) {
    console.log('row click', event.detail?.rowIndex, event.detail?.row)
  },
})
```

يُعهد بالتمرير الأفقي إلى scroll-view الخارجي؛ وأرقام عرض العمود هي px،
وعندما يمكن تحويلها كلها إلى px يتمدد المستوى الداخلي وفق العرض الإجمالي.

## تأثير التناوب والحدود

```xml
<lh-table columns="{{columns}}" data="{{rows}}" stripe border></lh-table>
```

## الفرز والتصفية

```xml
<lh-table
  columns="{{sortColumns}}"
  data="{{rows}}"
  default-sort-prop="age"
  default-sort-order="asc"
  onSortChange="onSortChange"
  onFilterChange="onFilterChange"
></lh-table>
```

يدور الفرز بالنقر على دورات `asc → desc → بدون`؛ ويُفتَح لوح التصفية
بواسطة مُحفِّز رأس الجدول (يُقاس موضعه عبر `createSelectorQuery`، ويعود إلى ما
تحت صف الرأس عند الفشل)، وتُعيد كتابة زرّا التأكيد / إعادة الضبط قيم التصفية
ويطلقان `filterChange`. وعندما تكون قيم التصفية مُتحكَمًا فيها يُمرَّر كائن
`filtered-values` (مُفهرَس وفق prop).

```ts
{
  prop: 'city',
  label: 'المدينة',
  filters: [
    { text: 'هانغتشو', value: 'هانغتشو' },
    { text: 'شنغهاي', value: 'شنغهاي' },
  ],
}
```

## الأعمدة الثابتة والتمرير

```xml
<lh-table columns="{{fixedColumns}}" data="{{rows}}" max-height="240"></lh-table>
```

تُحسَب إزاحة التثبيت (sticky) مسبقًا للأعمدة الورقية ذات `fixed: 'left' /
'right'`؛ ويُفعِّل ضبط `height` التمرير الافتراضي (بارتفاع الصف `row-height`)،
بينما يقتصر `max-height` على التمرير المحدود بالارتفاع.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| data | بيانات الصفوف | array | `[]` |
| columns | إعداد الأعمدة (إعداد children يعني رأسًا متعدد المستويات) | array | `[]` |
| height | ارتفاع ثابت (ضبطه يُفعِّل التمرير الافتراضي) | number / string | — |
| max-height | أقصى ارتفاع (تجاوزه يُفعِّل التمرير) | number / string | — |
| row-height | ارتفاع الصف (وحدة فتح نافذة التمرير الافتراضي) | number | `LH_TABLE_ROW_HEIGHT` |
| stripe | تأثير التناوب (صنف --even محسوب مسبقًا) | boolean | `false` |
| border | الحدود | boolean | `false` |
| size | الحجم (default / small / large) | string | `default` |
| row-key | حقل مفتاح الصف (يعود إلى فهرس الصف عند غيابه) | string | `id` |
| default-sort-prop | حقل الفرز الابتدائي | string | — |
| default-sort-order | اتجاه الفرز الابتدائي (asc / desc) | string | — |
| default-filtered-values | قيم التصفية الابتدائية (مُفهرَسة وفق prop) | object | `{}` |
| filtered-values | قيم التصفية المُتحكَم فيها (تمرير كائن يجعلها مُتحكَمًا فيها) | object | — |

## إعداد الأعمدة (عنصر columns)

| الحقل | الوصف | النوع |
| --- | --- | --- |
| prop | اسم حقل البيانات | string |
| label | عنوان العمود | string |
| width | عرض العمود (الرقم يعني px) | number / string |
| align | المحاذاة (left / center / right) | string |
| fixed | عمود ثابت (left / right، ويحتاج width) | string |
| sortable | قابل للفرز | boolean |
| filters | خيارات تصفية العمود (الأعمدة الورقية فقط؛ text / value) | array |
| filter-multiple | هل لوح التصفية متعدد التحديد (الافتراضي true) | boolean |
| children | الأعمدة الفرعية (إعدادها يعني رأسًا متعدد المستويات) | array |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onSortChange | تبديل الفرز | `{ prop, order }` (order فارغ يعني إلغاء الفرز) |
| onFilterChange | تأكيد / إعادة ضبط التصفية | `{ prop, values }` |
| onRowClick | النقر على الصف | `{ row, rowIndex }` |
