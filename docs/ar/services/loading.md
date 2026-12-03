# Loading غطاء التحميل

خدمة أمريّة: قناع لكامل الشاشة مع أيقونة دوّارة. ويستخدم نفس **نمط مكوّن نقطة التركيب**
الخاص بـ message.

<div class="sim-frame">
  <!-- .lh-loading هو قناع absolute/fixed، ويُخفَّض داخل المحاكي إلى كتلة محلية -->
  <div class="lh-loading lh-loading--fullscreen" style="position: relative; inset: auto; min-height: 120px; border-radius: 8px;">
    <text class="lh-iconfont lh-iconfont--loading" style="font-size: 28px;"></text>
    <span class="lh-loading__text">جاري التحميل</span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## استيراد نقطة التركيب

```xml
<lh-loading-host />
```

```json
{
 "usingComponents": {
   "lh-loading-host": "@lh-ui/alipay/dist/loading/lh-loading-host"
 }
}
```

## استدعاءات الخدمة

```ts
import { closeLhLoading, showLhLoading } from '@lh-ui/alipay'

showLhLoading({ text: 'جاري التحميل' })
setTimeout(() => closeLhLoading(), 1500)

// دون نص
showLhLoading()
closeLhLoading()
```

## Options

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| text | نص التلميح | string | — |
| background | لون خلفية القناع (CSS color) | string | لون القناع الخاص بالسمة |
| spinner | إظهار الأيقونة الدوّارة | boolean | `true` |

## ملاحظات السلوك

- القناع أحادي: تكرار `showLhLoading` يُحدِّث النص / الخلفية فقط دون تراكم طبقات
- يعترض القناع اختراق التمرير عبر `catchtouchmove` (دلالة lockScroll)
- عند عدم تركيب host لا تُظهر الخدمة خطأً بل تحذير `console.warn` في وقت التطوير فقط
