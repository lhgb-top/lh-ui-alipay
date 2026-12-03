# درج Drawer

درج جانبي / شامل مع قناع. يُعترض اختراق التمرير عبر `catchtouchmove`.

> حصر التركيز (focus-trap) دلالة DOM بلا معنى على الطرف: يُحتفظ بعقد
> `shouldDrawerTrapFocus` لكنه يُتجاهل. عند عدم ضبط `size` يُؤخذ عرض / ارتفاع
> share المسبق الإعداد وفق direction.

<div class="sim-frame">
  <div class="lh-drawer__mask" style="position: absolute; inset: 32px 12px;">
    <div class="lh-drawer__panel lh-drawer__panel--right" style="position: relative; inset: auto; width: 180px; height: 100%; margin: 0 0 0 auto;">
      <div class="lh-drawer__header">
        <span class="lh-drawer__title">عنوان الدرج</span>
        <span class="lh-drawer__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-drawer__body" style="font-size: 13px;">منطقة محتوى الدرج</div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-button onClick="open">فتح الدرج</lh-button>

<lh-drawer visible="{{visible}}" title="عنوان الدرج" direction="right" onClose="onClose">
  <view>منطقة المحتوى</view>
</lh-drawer>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| visible | ما إذا كان يُعرض (متحكم به) | boolean | `false` |
| title | العنوان | string | — |
| direction | الاتجاه (right / left / top / bottom) | string | `right` |
| size | حجم اللوحة (width / height، تُلحق px للأرقام؛ عند عدم الضبط يُؤخذ احتياطي share البالغ 30% وفق direction) | number / string | `30%` |
| mask-closable | النقر على القناع يُغلق | boolean | `false` |
| show-close | إظهار زر الإغلاق في الزاوية العلوية | boolean | `true` |
| lock-scroll | قفل التمرير (catchtouchmove) | boolean | `true` |
| close-on-esc | الإغلاق عبر ESC (يُتجاهل على الطرف) | boolean | `true` |
| z-index | الطبقة (عند عدم الضبط يُؤخذ من التكوين العام) | number | التكوين العام |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | منطقة المحتوى |
| footer | منطقة الإجراءات السفلية |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onClose | الإغلاق | `{ reason }` (maskClick / close) |
