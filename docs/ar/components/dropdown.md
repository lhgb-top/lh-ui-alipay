# قائمة منسدلة Dropdown

قائمة مدفوعة بالبيانات (prop `items`)، تُفتح بصيغة متحكم بها عند النقر على
المُطلق، ويُطلق عنصر القائمة حدث `command` عند النقر عليه.

> التكييف على الطرف: يتموضع القائمة عبر placement كـ class مسبق الإعداد
> (CSS خالص) بلا قياس DOM؛ وطبقة الاعتراض خارج الطبقة عنصر هيكلي (تموضع
> fixed مضمّن)، ولا توجد فئة BEM مكافئة في share. تحفيز hover وتأخيرا
> showAfter / hideAfter هما دلالة فأرة، ويُتجاهلان على الطرف.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">انقر لفتح القائمة</button>
    <div class="lh-dropdown__menu" style="position: absolute; top: 100%; left: 0; min-width: 140px;">
      <div class="lh-dropdown__item">ملف جديد</div>
      <div class="lh-dropdown__item">استيراد ملف</div>
      <div class="lh-dropdown__item lh-dropdown__item--disabled">حفظ</div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-dropdown
  visible="{{visible}}"
  items="{{items}}"
  onVisibleChange="onVisibleChange"
  onCommand="onCommand"
>
  <lh-button>انقر لفتح القائمة</lh-button>
</lh-dropdown>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { label: 'ملف جديد', command: 'new' },
      { label: 'استيراد ملف', command: 'import' },
      { label: 'حفظ', command: 'save', disabled: true },
    ],
  },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onCommand(e) { this.setData({ visible: false }) },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| visible | ما إذا كان يُعرض (متحكم به) | boolean | `false` |
| items | عناصر القائمة (label / command / disabled / divided) | array | `[]` |
| placement | موضع الانبثاق (top / bottom / left / right و -start / -end) | string | `bottom-start` |
| trigger | طريقة التحفيز (click فقط فعال على الطرف) | string | `click` |
| disabled | تعطيل المُطلق | boolean | `false` |
| hide-on-click | الإغلاق بعد النقر على عنصر القائمة | boolean | `true` |
| max-height | أقصى ارتفاع للقائمة | number / string | — |
| popper-class | فئة مخصصة للطبقة المنبثقة | string | — |
| z-index | الطبقة (عند عدم الضبط يُؤخذ من التكوين العام) | number | التكوين العام |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | المُطلق |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onVisibleChange | تغيّر الإظهار / الإخفاء | `{ visible }` |
| onCommand | النقر على عنصر القائمة | `{ command, item, index }` |
| onClose | الإغلاق | — |
