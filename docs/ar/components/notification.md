# إشعار Notification

عرض رسائل تنبيه الإشعارات على المستوى العام. هذا المكوّن **إشعار فردي**
يعمل بـ visible (لا توجد خدمة نقطة تركيب على هذا الطرف)، ويُتحقَّق التكديس
عبر طبقة خارجية تعرض عدَّة lh-notification.

> التحكم في الإظهار / الإخفاء: زر الإغلاق / الإغلاق التلقائي عند حلول
> الموعد (`duration`) يُطلِقان حدث `close` فقط، أمَّا الإخفاء الفعلي
> فيُقرِّره الطبقة الخارجية (نفس مقاربة التحكم في alert / dialog).
> `duration=0` لا يُغلق تلقائيًا. حاوية الموضع مثبَّتة في الزوايا الأربع
> (تُحدِّد share عبر isTopPosition / isRightPosition جهة الالتصاق). ودور
> إمكانية الوصول: warning / danger → alert، و info / success → status
> (تعتمد جودة الإلقاء الصوتي في Alipay على القياس الفعلي على الجهاز).

<div class="sim-frame">
  <div class="lh-notification lh-notification--top-right" style="position: absolute; top: 12px; right: 12px; left: auto; bottom: auto;">
    <div class="lh-notification__item lh-notification__item--info" aria-role="status">
      <span class="lh-notification__icon lh-iconfont lh-iconfont--info"></span>
      <div class="lh-notification__body">
        <div class="lh-notification__title">إشعار النظام</div>
        <div class="lh-notification__content">هذه رسالة تنبيه عادية</div>
      </div>
      <span class="lh-notification__close lh-iconfont lh-iconfont--close"></span>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-button type="primary" data-type="info" onClick="open">تنبيه عادي</lh-button>

<lh-notification
  visible="{{visible}}"
  type="{{type}}"
  title="{{title}}"
  message="{{message}}"
  position="{{position}}"
  onClose="onClose"
></lh-notification>
```

```ts
Page({
  data: {
    visible: false,
    type: 'info',
    title: 'إشعار النظام',
    message: 'هذه رسالة تنبيه عادية',
    position: 'top-right',
  },
  open(e) {
    const { type, position } = e.currentTarget.dataset
    this.setData({ visible: true, type, position })
  },
  onClose() { this.setData({ visible: false }) },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| visible | هل يُعرض (مُتحكَم به) | boolean | `false` |
| type | النوع الدلالي (info / success / warning / danger) | string | `info` |
| title | العنوان | string | — |
| message | نص المحتوى | string | — |
| duration | عدد المللي ثانية للإغلاق التلقائي (0 يعني بلا إغلاق تلقائي) | number | `4500` |
| position | موضع الانبثاق (top-left / top-right / bottom-left / bottom-right) | string | `top-right` |
| show-close | هل يُظهر زر الإغلاق | boolean | `true` |
| stack | طابور التكديس (المصفوفة غير الفارغة تُفعِّل وضع البطاقات المتعددة: تُعرض عدَّة بطاقات في الحاوية نفسها، وتُحسَب الإزاحة عبر سلسلة قياس؛ ويُرفَق index في تفاصيل حدثَي close / click) | array | `[]` |
| z-index | المستوى (عند عدم التحديد يذهب إلى التكوين العام) | number | التكوين العام |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onClose | الإغلاق (النقر على زر الإغلاق / حلول موعد الإغلاق التلقائي) | `{ reason }` (closeClick / timeout) |
| onClick | النقر على البطاقة | — |
