# منتقي التاريخ DatePicker

لاختيار تاريخ أو مدى تاريخ. وقيمة البيانات هي **سلسلة** مُنسَّقة وفق format
(فالخصائص لا تحمل كائن Date): فردي `yyyy-MM-dd`، و range على شكل
`start ~ end`، والتحويل في الاتجاهين يسير عبر parseDate / formatDate في
share.

> التحكم بالظهور: لا يحتفظ المكوّن نفسه بـ `visible`، ولا يُطلق النقر على
> المُشغّل أو القناع أو الإلغاء سوى الأحداث. وتنبثق اللوحة بتموضع fixed في
> الوسط (بلا قياس popper)، ويعترض القناع واللوحة عبر catchTouchMove
> اختراقَ التمرير. أمّا التنقل بين السنوات والأشهر وتبديل العرض (يوم ← شهر ←
> سنة) وانتقاء range بنصفين فكلها حالة داخلية للمكوّن لا تُكشَف للخارج. وفي
> mode=date يكفي اختيار التاريخ لإخراج القيمة؛ أمّا datetime فيحتاج زر
> التأكيد (دمج مكوّنات الوقت داخل اللوحة).

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 180px;">
    <div class="lh-date-picker__input">
      <span class="lh-date-picker__value">2026-11-05</span>
      <span class="lh-date-picker__icon lh-iconfont lh-iconfont--date"></span>
    </div>
    <div class="lh-date-picker__panel" style="position: absolute; top: 100%; left: 0; width: 280px;">
      <div class="lh-date-picker-panel">
        <div class="lh-date-picker-panel__header">
          <span class="lh-date-picker-panel__btn">‹</span>
          <div class="lh-date-picker-panel__title"><span class="lh-date-picker-panel__title-text">نوفمبر 2026</span></div>
          <span class="lh-date-picker-panel__btn">›</span>
        </div>
        <div class="lh-date-picker-panel__weekdays">
          <span class="lh-date-picker-panel__weekday">أحد</span>
          <span class="lh-date-picker-panel__weekday">اثنين</span>
          <span class="lh-date-picker-panel__weekday">ثلاثاء</span>
          <span class="lh-date-picker-panel__weekday">أربعاء</span>
          <span class="lh-date-picker-panel__weekday">خميس</span>
          <span class="lh-date-picker-panel__weekday">جمعة</span>
          <span class="lh-date-picker-panel__weekday">سبت</span>
        </div>
        <div class="lh-date-picker-panel__days">
          <div class="lh-date-picker-panel__day lh-date-picker-panel--other">1</div>
          <div class="lh-date-picker-panel__day">2</div>
          <div class="lh-date-picker-panel__day">3</div>
          <div class="lh-date-picker-panel__day">4</div>
          <div class="lh-date-picker-panel__day lh-date-picker-panel--today lh-date-picker-panel--selected">5</div>
          <div class="lh-date-picker-panel__day">6</div>
          <div class="lh-date-picker-panel__day">7</div>
        </div>
        <div class="lh-date-picker-panel__footer">
          <span class="lh-date-picker-panel__btn">إلغاء</span>
          <span class="lh-date-picker-panel__btn">تأكيد</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-date-picker
  visible="{{visible}}"
  value="{{value}}"
  placeholder="اختر التاريخ"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-date-picker>
```

```ts
Page({
  data: { visible: false, value: '' },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## اختيار المدى

```xml
<lh-date-picker
  visible="{{visible}}"
  value="{{value}}"
  mode="range"
  clearable
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-date-picker>
```

تكون value في range على شكل `2026-11-01 ~ 2026-11-05`؛ ويُضيء النقر الأول
نصفَ المدى، وبعد النقر الثاني تُطبَّع القيمة (start ≤ end) ثم تُخرَج.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| visible | هل تُعرض اللوحة (محكوم) | boolean | `false` |
| value | القيمة المربوطة (سلسلة مُنسَّقة وفق format؛ range يكون `start ~ end`) | string | — |
| mode | نمط الاختيار (date / datetime / month / year / range) | string | `date` |
| size | الحجم (small / medium / large) | string | `medium` |
| disabled | هل يكون معطّلاً | boolean | `false` |
| clearable | هل يمكن مسحه | boolean | `false` |
| placeholder | نص نائب (عند عدم تمريره يُؤخذ من الحزمة اللغوية «اختر التاريخ») | string | — |
| format | سلسلة التنسيق (الرموز yyyy / MM / dd / HH / mm / ss؛ عند عدم تمريرها تُشتق من mode) | string | — |
| first-day-of-week | أول يوم في الأسبوع (0 = الأحد … 6 = السبت) | number | `0` |
| min-date | الحد الأدنى القابل للاختيار (بالصيغة نفسها لـ value) | string | — |
| max-date | الحد الأعلى القابل للاختيار (بالصيغة نفسها لـ value) | string | — |
| z-index | مستوى الطبقة (عند عدم الضبط يسير بالتكوين العام) | number | التكوين العام |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onChange | تغيّر القيمة (اختيار تاريخ / مسح) | `{ value }` |
| onConfirm | النقر على زر التأكيد | `{ value }` |
| onClear | النقر على زر المسح | — |
| onVisibleChange | تغيّر الظهور | `{ visible }` |
| onClose | الإغلاق (القناع / الإلغاء) | `{ reason }` (maskClick / cancel) |
