# البدء السريع

## صفحة مصغّرة

`pages/index/index.json`:

```json
{
 "navigationBarTitleText": "الرئيسية",
 "usingComponents": {
   "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
 }
}
```

`pages/index/index.axml`:

```xml
<view style="padding: 16px;">
  <lh-button type="primary" onClick="onTap">انقر</lh-button>
</view>
```

`pages/index/index.ts`:

```ts
Page({
  onTap() {
    my.showToast({ content: 'clicked' })
  },
})
```

## الخدمات الأمرية (message / loading)

لا تملك برامج Mini Program القدرة على تركيب العقد ديناميكيًا، لذا تستخدم الخدمات الأمرية
**نمط مكوّن نقطة التركيب**: يكفي وضع مكوّنات الـ host في axml الصفحة (عدم وضعها لا يسبب
خطأً، بل يحرّك تحذير `console.warn` أثناء التطوير فقط):

```xml
<lh-message-host />
<lh-loading-host />
```

```ts
import { openLhMessage } from '@lh-ui/alipay'
import { closeLhLoading, showLhLoading } from '@lh-ui/alipay'

Page({
  onSave() {
    openLhMessage.success('تم الحفظ')
  },
  onSubmit() {
    showLhLoading({ text: 'جاري الإرسال' })
    setTimeout(() => closeLhLoading(), 1500)
  },
})
```

## محاذاة تسمية props / الأحداث

تتوافق أسماء props والأحداث لكل مكوّن واحدًا بواحد مع إصدارات vue3 / react / uniapp
(المصصد الرسمي للعقد هو `src/core/<component>/types.ts` ضمن `@lh-ui/share`)،
وانتقالك بين المنصات يتطلب تغيير صياغة القالب فقط. اصطلاحات التسمية:

- السمات دائمًا **kebab-case** (`label-position`، `show-word-limit`) بما يتوافق مع اصطلاحات
  قوالب Mini Program
- الأحداث دائمًا **on&lt;Name&gt;** (`onClick`، `onChange`، `onClose`)؛ تُرسَل داخل المكوّن
  عبر `triggerEvent`، ويربطها AXML الخاص بـ Alipay بصيغة `on` + أول حرف كبير
- السمات المنطقية تتبع أسلوب Mini Program (`disabled`، `plain` — كتابتها تعني true)
