# التثبيت

## المتطلبات الأساسية

- أدوات مطوّري Alipay (يُوصى بإصدار Stable)
- مكتبة Mini Program الأساسية ≥ 3.5.0

## التثبيت عبر npm

ثبّت في جذر مشروع Mini Program (الدليل الذي يحتوي على `project.config.json`):

```bash
npm i @lh-ui/alipay @lh-ui/share
```

ثم من قائمة أدوات مطوّري Alipay: **أدوات → Build npm** لإنشاء `mini_npm/`.

## استيراد السمة والأيقونات

استورد الرموز (tokens) و iconfont في `app.acss`. **انتبه لآلية المنصة**: لا يقوم `@import` في ACSS بحل أسماء حزم npm (تعيين اسم الحزمة → `mini_npm` يطبّق فقط على js/json الخاص بـ `usingComponents`)، لذا يجب استخدام مسارات نسبية في acss وبما أن `app.acss` و `mini_npm` كلاهما في miniappRoot، تُكتب بشكل موحّد `./mini_npm/...`:

```css
@import './mini_npm/@lh-ui/alipay/dist/theme/index.acss';
@import './mini_npm/@lh-ui/alipay/dist/icon/iconfont.acss';
```

> يعتمد وقت تشغيل `@lh-ui/share` الذي تعتمد عليه المكونات على نفس عملية Build npm بصيغة cjs، دون الحاجة لاستيراده يدويًا.

## استيراد المكوّنات عند الحاجة

أعلِن `usingComponents` في ملف `.json` الخاص بالصفحة أو المكوّن (استيراد عند الحاجة بطبيعته؛ الصفحات غير المستخدمة لا تزيد حجم الحزمة):

```json
{
 "usingComponents": {
   "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
 }
}
```

## الإعداد العام (اختياري)

عيّن الحجم / السمة / اللغة العامة في `app.ts` (متوافق مع ConfigProvider لكل منصة):

```ts
import { setLhConfig } from '@lh-ui/alipay'

App({
  onLaunch() {
    setLhConfig({ size: 'medium' })
  },
})
```
