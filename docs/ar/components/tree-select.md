# اختيار شجري TreeSelect

مُحفِّز + لوحة شجرية مدمجة lh-tree (تُوفِّره TDesign / Ant Design Mini أيضًا).

> تكيف المنصة: لا يملك share core وحدة tree-select، وهو مُماثل لطرفَي wxapp /
> uniapp (تُستهلك كل المنطقيات الصافية للشجرة في lh-tree من الدوال الصرفة لـ
> core/tree، وهذا المكوّن بلا نسخ، وتُدمَج lh-tree المدمجة عبر مسار نسبي في
> usingComponents json)؛ وتُحدَّد اللوحة داخل شجرة المكوّنات بـ style ثابت
> مُضمَّن (بلا root-portal) + قياس SelectorQuery + رياضيات popper الصرفة من share
> (يتبع العرضُ المُحفِّز)؛ ويتحكم a:if في اللوحة: عند كل فتحة تُعاد الشجرة إلى
> التركيب بقيمتها الحالية كقيمة ابتدائية لـ default-*-keys (الشجرة على هذا الطرف
> في حالة غير مُتحكَم فيها، وإعادة البناء عند الفتح تعادل الاسترجاع). وفي التحديد
> الفردي يكفي النقر على العقدة لاختيارها وإغلاق اللوحة؛ أما في التحديد المتعدد
> فيتم التحديد عبر checkbox (مع تسلسل الأب-الابن). ويحمل change على هذا الطرف
> حدث update:model-value الخاص بـ wxapp.

<div class="sim-frame">
  <div class="lh-tree-select">
    <div class="lh-tree-select__trigger">
      <div class="lh-tree-select__value">شرق الصين / تشجيانغ</div>
      <span class="lh-iconfont lh-iconfont--arrow-down lh-tree-select__arrow"></span>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-tree-select
  model-value="{{value}}"
  data="{{treeData}}"
  placeholder="اختر المنطقة"
  onChange="onChange"
></lh-tree-select>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| data | بيانات الشجرة (key / label / children / disabled) | array | `[]` |
| model-value | القيمة الحالية (فردي string / متعدد string[]) | string / string[] | `null` |
| multiple | تحديد متعدد (يُعرض صندوق تحديد، مع تسلسل الأب-الابن) | boolean | `false` |
| disabled | تعطيل | boolean | `false` |
| placeholder | نص العنصر النائب | string | `''` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onChange | تغيُّر التحديد | `{ value }` |
