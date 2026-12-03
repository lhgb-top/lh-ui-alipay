# منتقي الوقت TimePicker

يُستخدم لاختيار الوقت. شكل القيمة هو **سلسلة نصية** للوقت منسَّقة وفق format
(مثل `09:30:00`)، ويتم التحويل في الاتجاهين عبر parseTime / formatTime من share.

> إظهار / إخفاء مُتحكَم فيه: لا يحتفظ المكوّن نفسه بـ `visible`، والنقر على
> المُحفِّز / القناع / الإلغاء يطلق الأحداث فقط. لا يوجد معنى أصلي لمنتقي
> الأسطوانة على هذا الطرف: تُعرَض أعمدة الوقت على هيئة قائمة قابلة للنقر —
> ينطلق `change` فورًا عند نقر عنصر العمود، ثم يُرسِل `confirm` القيمة النهائية؛
> ويتحدد عدد الأعمدة برموز HH / mm / ss الظاهرة في format. لا يُكشَف عن isRange
> الخاص بـ share (اختيار الفترة الزمنية) ولا عن عقد دوال التعطيل على هذا الطرف؛
> ويتم تنفيذ اختيار النطاق بدمج منتقيَي وقت اثنين.

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 160px;">
    <div class="lh-time-picker__input">
      <span class="lh-time-picker__value">09:30:00</span>
      <span class="lh-time-picker__icon lh-iconfont lh-iconfont--clock"></span>
    </div>
    <div class="lh-time-picker__panel" style="position: absolute; top: 100%; left: 0; width: 240px;">
      <div class="lh-time-picker-panel">
        <div class="lh-time-picker-panel__columns">
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">ساعة</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item">08</div>
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">09</div>
              <div class="lh-time-picker-panel__column-item">10</div>
            </div>
          </div>
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">دقيقة</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item">29</div>
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">30</div>
              <div class="lh-time-picker-panel__column-item">31</div>
            </div>
          </div>
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">ثانية</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">00</div>
              <div class="lh-time-picker-panel__column-item">01</div>
            </div>
          </div>
        </div>
        <div class="lh-time-picker-panel__footer">
          <span>إلغاء</span>
          <span>تأكيد</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-time-picker
  visible="{{visible}}"
  value="{{value}}"
  placeholder="اختر الوقت"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
  onConfirm="onConfirm"
></lh-time-picker>
```

```ts
Page({
  data: { visible: false, value: '' },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value }) },
  onConfirm(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| visible | هل تُعرض اللوحة (مُتحكَم فيه) | boolean | `false` |
| value | القيمة المربوطة (سلسلة زمنية منسَّقة وفق format) | string | — |
| format | سلسلة التنسيق (رموز HH / mm / ss الظاهرة فيها تحدد أعمدة اللوحة) | string | `HH:mm:ss` |
| size | الحجم (small / medium / large) | string | `medium` |
| disabled | هل يكون معطّلاً | boolean | `false` |
| clearable | هل يمكن المسح | boolean | `false` |
| placeholder | نص العنصر النائب (إذا لم يُمرَّر يؤخذ من حزمة اللغات «اختر الوقت») | string | — |
| hour-step | خطوة الساعة | number | `1` |
| minute-step | خطوة الدقيقة | number | `1` |
| second-step | خطوة الثانية | number | `1` |
| z-index | المستوى الطبقي (إذا لم يُضبط يُؤخذ من التكوين العام) | number | التكوين العام |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onChange | نقر عنصر العمود (اختيار فوري) / المسح | `{ value }` |
| onConfirm | نقر زر التأكيد (الاختيار الحالي للوحة) | `{ value }` |
| onClear | نقر زر المسح | — |
| onVisibleChange | تغيُّر الإظهار / الإخفاء | `{ visible }` |
| onClose | الإغلاق (القناع / الإلغاء) | `{ reason }` (maskClick / cancel) |
