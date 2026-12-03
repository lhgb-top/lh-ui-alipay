# العودة للأعلى BackTop

زر العودة إلى أعلى الصفحة يظهر بعد تجاوز مسافة التمرير عتبةً محددة (نظير المكوّن
في TDesign).

> التكييف مع المنصة (مُسجَّل في تعليق الرأس): دوال share مثل `resolveScrollTarget`
> / `getScrollTop` / `backToTop` / `supportsScrollEnd` (التي تصل مباشرة إلى
> document.querySelector / window.scrollTo / matchMedia) تُحذف جميعها ولا
> تُستورَد (تأكيد عكسي في spec). تحرك ظهور الزر prop باسم `scroll-top` (تُعاد
> كتابته عبر onPageScroll للصفحة)؛ وتتم العودة للأعلى على مستوى الصفحة عبر
> `my.pageScrollTo({ scrollTop: 0, duration })`، أما داخل المكوّن (وضع
> scroll-view) فيتكفّل scroll-view خاص بالمكوّن باستقبال slot وكتابة scroll-top
> بقيمة 0 عبر setData. ولا تُستورَد أصناف انتقال fade (على دلالة Vue transition)،
> ويتم الإظهار والإخفاء عبر `a:if`.

<div class="sim-frame">
  <div style="position: relative; height: 80px;">
    <div class="lh-backtop" style="position: absolute; right: 24px; bottom: 16px; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 4px; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.12); font-size: 12px;">الأعلى</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<view class="page" onPageScroll="onPageScroll">
  ...
  <lh-backtop scroll-top="{{scrollTop}}" onClick="onClick"></lh-backtop>
</view>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(e) { this.setData({ scrollTop: e.scrollTop }) },
  onClick() { my.pageScrollTo({ scrollTop: 0, duration: 300 }) },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| visibility-height | عتبة الإظهار (px) | number | `200` |
| duration | مدة العودة للأعلى (ms) | number | `300` |
| target | مُحدِّد الهدف (مُسجَّل لاستخدامه في وضع scroll-view) | string | `page` |
| scroll-top | إعادة كتابة موضع التمرير (onPageScroll للصفحة) | number | `0` |
| height | ارتفاع المُطلق (تُضاف px للقيمة العددية) | number / string | — |
| right | إزاحة من الحافة الجانبية | number | `20` |
| bottom | إزاحة من الأسفل | number | `20` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onClick | النقر على الزر (ينفّذ المستخدم العودة للأعلى أو تتم تلقائيًا في وضع scroll-view داخل المكوّن) | — |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى المُطلق (يُعرض زر مدمج في حال غيابه) |
