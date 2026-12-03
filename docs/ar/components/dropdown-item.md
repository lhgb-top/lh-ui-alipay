# DropdownItem (عنصر القائمة المنسدلة)

عنصر قائمة منسدلة مستقل (command / disabled / divided)، يعمل مع الحاوية
lh-dropdown المدفوعة بالبيانات أو يُجمَّع بحرية.

> التكييف على الطرف: في طرف wxapp يُعلى النقر command إلى الحاوية عبر relations
> الأصل (وتُغلق الحاوية تلقائياً عند hideOnClick)؛ أما في طرف Alipay فالحاوية
> مكوّن واحد مدفوع بالبيانات items (بلا واجهة تسجيل relations)، وهذا المكوّن
> مكوّن تصريحي مستقل: يُطلق النقر click { command } فقط، وعلى المستخدم ربط
> الحاوية بنفسه.

<div class="sim-frame">
  <div class="lh-dropdown__item">تحرير</div>
  <div class="lh-dropdown__item lh-dropdown__item--divided">حذف</div>
  <div class="lh-dropdown__item lh-dropdown__item--disabled">مشاركة (معطّل)</div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-dropdown-item command="edit" onClick="onItemSelect">تحرير</lh-dropdown-item>
<lh-dropdown-item command="delete" divided onClick="onItemSelect">حذف</lh-dropdown-item>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| command | قيمة الأمر (تُعلى عبر حدث click عند النقر) | string / number | — |
| disabled | معطّل | boolean | `false` |
| divided | إظهار فاصل | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onClick | النقر (لا يُطلق عند التعطيل) | `{ command }` |
