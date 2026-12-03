# ConfigProvider (إعداد)

لا يوجد provide/inject في Mini Program، فالتكوين العام يسير عبر **نمط
Singleton في وحدة JS + إطلاق أحداث** (من المصدر نفسه كشكل LhLocale مرسِل
الأحداث الصرف في share).

<div class="sim-frame dark">
  <p style="font-size: 13px; margin-bottom: 12px;">تغليف mode="dark": تُبدّل الفئة .dark رموز الوضع الداكن عبر التسلسل</p>
  <div style="display: flex; gap: 8px; margin-bottom: 12px;">
    <button class="lh-button lh-button--primary lh-button--medium">الزر الرئيسي</button>
    <button class="lh-button lh-button--default lh-button--medium">زر افتراضي</button>
  </div>
  <div class="lh-tag lh-tag--primary">وسم في الوضع الداكن</div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر (قارن الوضع الفاتح عبر مبدّل السمة في الزاوية العلوية)</p>

## إعداد JS (موصى به)

`app.ts`:

```ts
import { setLhConfig } from '@lh-ui/alipay'

App({
  onLaunch() {
    setLhConfig({
      size: 'medium',      // قيمة الحجم العام الاحتياطية
      zIndex: 2000,        // المرجع الأساسي لمستوى طبقات الطفو
      locale: 'zh-CN',     // اللغة
      theme: 'cerblue',    // اسم السمة مسبقة الإعداد
    })
  },
})
```

يمكن القراءة أو الاشتراك في التغييرات من أي مكان:

```ts
import { getLhConfig, onLhConfigChange } from '@lh-ui/alipay'

const current = getLhConfig()
const unsubscribe = onLhConfigChange((next) => {
  console.log('تغيّر التكوين', next)
})
```

## التغليف في العرض (الوضع الداكن)

تسري رموز الوضع الداكن بتسلسل الفئة `.dark`. ويكفي تغليف طبقة واحدة من
مكوّن التغليف لتبديل الوضع الفاتح/الداكن لشجرة الأبناء بأكملها:

```xml
<lh-config-provider mode="dark">
  <view>...</view>
</lh-config-provider>
```

## API

| الطريقة / الخاصية | الوصف |
| --- | --- |
| `setLhConfig(patch)` | دمج تحديث التكوين وإخطار المستمعين |
| `getLhConfig()` | قراءة التكوين الحالي (عرض للقراءة فقط) |
| `onLhConfigChange(fn)` | الاشتراك في التغييرات، وإرجاع دالة إلغاء الاشتراك |

## ConfigProvider Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| mode | وضع السمة (light / dark) | string | `light` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | الشجرة الفرعية المُغلَّفة |
