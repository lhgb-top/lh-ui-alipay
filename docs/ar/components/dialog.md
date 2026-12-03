# مربع حوار Dialog

نافذة منبثقة على مستوى الصفحة بقناع. ويُعترض اختراق التمرير بـ
`catchtouchmove` (لا يوجد حل DOM في Mini Program).

> لا يوجد مفتاح ESC في Mini Program، فيُحتفظ بتعريف `close-on-press-escape`
> (لمحاذاة API) لكنه لا يسري على الطرف.

<div class="sim-frame">
  <!-- الفئة mask ذات تموضع fixed، وتُخفَّض في المحاكي إلى تموضع مطلق محلي -->
  <div class="lh-dialog__overlay" style="position: absolute; inset: 32px 12px;">
    <div class="lh-dialog" style="position: relative; inset: auto; transform: none; margin: 48px auto 0; width: 240px;">
      <div class="lh-dialog__header">
        <span class="lh-dialog__title">تنبيه</span>
        <span class="lh-dialog__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-dialog__body" style="font-size: 13px;">هل تريد حذف هذا السجل؟</div>
      <div class="lh-dialog__footer">
        <button class="lh-button lh-button--default lh-button--small">إلغاء</button>
        <button class="lh-button lh-button--primary lh-button--small">تأكيد</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-button type="primary" onClick="open">فتح</lh-button>

<lh-dialog visible="{{visible}}" title="تنبيه" onClose="onClose">
  <view>منطقة المحتوى</view>
  <view slot="footer">
    <lh-button onClick="onClose">إلغاء</lh-button>
    <lh-button type="primary" onClick="onConfirm">تأكيد</lh-button>
  </view>
</lh-dialog>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
  onConfirm() {
    this.setData({ visible: false })
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| visible | هل يُعرض | boolean | `false` |
| title | العنوان | string | — |
| width | العرض (تُكمل القيمة العددية بـ px) | number / string | — |
| top | الإزاحة عن الأعلى | string | — |
| lock-scroll | قفل التمرير (catchtouchmove على القناع) | boolean | `true` |
| close-on-click-modal | الإغلاق عند النقر على القناع | boolean | `true` |
| close-on-press-escape | الإغلاق بـ ESC (يُهمَل على الطرف) | boolean | `true` |
| position | الموضع (top / center / bottom) | string | `center` |
| z-index | مستوى الطبقة (عند عدم الضبط يسير بالتكوين العام `getLhConfig().zIndex`) | number | التكوين العام |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | منطقة المحتوى |
| footer | منطقة الإجراءات (صف الأزرار) |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onClose | الإغلاق | `{ reason }` (modalClick / close) |
