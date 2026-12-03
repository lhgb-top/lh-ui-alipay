# منتقي Select

منتقي منسدل. تمرّ بيانات الخيارات عبر prop باسم `options`؛ والإظهار محكوم
(prop باسم `visible`، مواءمة مع lh-dropdown): يُطلق النقر على المُثير
`visible-change`، وتُقرَّر الإظهار/الإخفاء من الطبقة الخارجية.

> لا توجد على هذا الطرف دلالات hover / لوحة المفاتيح: لا يُطبَّق مسار إبراز
> الأسهم، ويؤدي النقر على خيار إلى تحديده مباشرةً. وسلسلة تصفية filterable هي
> حالة داخلية للمكوّن (تُفرَّغ بعد التحديد). ولا يوجد قياس DOM أو popper وقت
> تشغيل: تحديد اللوحة عبر إعداد scss مسبق (تحديد نسبي للسلف + تحديد مطلق
> للقائمة المنسدلة)، وطبقة الاعتراض الخارجية عنصر هيكلي. ولا يُدعم التحديد
> المتعدد / البحث البعيد على هذا الطرف.

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 180px;">
    <div class="lh-select lh-select--open">
      <div class="lh-select__trigger">
        <div class="lh-select__value">شنغهاي</div>
        <div class="lh-select__actions">
          <span class="lh-select__arrow lh-iconfont lh-iconfont--arrow-up"></span>
        </div>
      </div>
      <div class="lh-select__dropdown" style="position: absolute; top: 100%; left: 0; min-width: 100%;">
        <div class="lh-select__option">بكين</div>
        <div class="lh-select__option lh-select__option--selected">شنغهاي</div>
        <div class="lh-select__option lh-select__option--disabled">قوانغتشو</div>
        <div class="lh-select__option">شنتشن</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-select
  visible="{{visible}}"
  value="{{value}}"
  options="{{options}}"
  placeholder="اختر مدينة"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-select>
```

```ts
Page({
  data: {
    visible: false,
    value: '',
    options: [
      { label: 'بكين', value: 'beijing' },
      { label: 'شنغهاي', value: 'shanghai' },
      { label: 'قوانغتشو', value: 'guangzhou', disabled: true },
      { label: 'شنتشن', value: 'shenzhen' },
    ],
  },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| value | القيمة الحالية (إحدى options[].value؛ null / عدم الإصابة يُعتبر غير محدد) | string / number / boolean | `null` |
| options | بيانات الخيارات (label / value / disabled) | array | `[]` |
| placeholder | نص العنصر النائب (إن لم يُمرَّ يُؤخذ من الحزمة اللغوية «اختر») | string | — |
| disabled | هل يكون معطّلاً | boolean | `false` |
| clearable | هل يمكن المسح | boolean | `false` |
| filterable | هل يمكن التصفية (الإدخال داخل المُثير يصفّي بحسب label) | boolean | `false` |
| size | الحجم (small / medium / large) | string | التكوين العام / `medium` |
| visible | هل لوحة القائمة المنسدلة مفتوحة (متحكم بها) | boolean | `false` |
| popper-class | اسم class مخصّص للطبقة المنبثقة | string | — |
| z-index | مستوى الطبقة (إن لم يُضبط يُؤخذ من التكوين العام) | number | التكوين العام |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onChange | تحديد خيار | `{ value, option, index }` |
| onClear | النقر على زر المسح | — |
| onVisibleChange | تغيّر الإظهار/الإخفاء | `{ visible }` |
| onClose | إغلاق اللوحة (النقر على خيار / النقر على القناع) | — |
