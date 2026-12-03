# Message رسالة

خدمة أمريّة. إن برنامج Mini Program لا يستطيع تركيب العقد ديناميكيًا، ولذا يتبع **نمط
مكوّن نقطة التركيب** (نفس قرار D-3 في uniapp): ضع `<lh-message-host />` واحدًا في
الصفحة، ودفعات الخدمة تُدرج الرسائل في طابور لعرضها.

<div class="sim-frame">
  <!-- فئة الحاوية ذات تموضع ثابت، وتُخفَّض داخل المحاكي إلى التدفق الاعتيادي -->
  <div class="lh-message" style="position: static; transform: none; align-items: flex-start;">
    <div class="lh-message__item lh-message__item--success" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--check" style="color: #5B8C5A;"></span>
      <span class="lh-message__content">تم الحفظ بنجاح</span>
    </div>
    <div class="lh-message__item lh-message__item--warning" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--warning" style="color: #C4A35A;"></span>
      <span class="lh-message__content">يرجى التحقق من المُدخلات</span>
    </div>
    <div class="lh-message__item lh-message__item--danger" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--error" style="color: #B23A3A;"></span>
      <span class="lh-message__content">فشلت العملية</span>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## استيراد نقطة التركيب

```xml
<!-- في axml الصفحة، وضع واحد يكفي -->
<lh-message-host />
```

```json
{
 "usingComponents": {
   "lh-message-host": "@lh-ui/alipay/dist/message/lh-message-host"
 }
}
```

## استدعاءات الخدمة

```ts
import { openLhMessage } from '@lh-ui/alipay'

// خيارات كاملة
const close = openLhMessage({ type: 'success', content: 'تم الحفظ', duration: 3000 })

// طرق مختصرة
openLhMessage.success('تم الحفظ')
openLhMessage.warning('انتبه')
openLhMessage.error('فشلت العملية')
openLhMessage.info('محتوى الرسالة')
openLhMessage.danger('عملية خطرة')
openLhMessage.loading('جاري التحميل')  // لا يُغلق تلقائيًا افتراضيًا
```

## رسائل دائمة (إغلاق يدوي)

```ts
openLhMessage({ type: 'info', content: 'اضغط x للإغلاق', showClose: true, duration: 0 })
```

## Options

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| type | النوع الدلالي (success / warning / error / info / danger / loading) | string | `info` |
| content | نص الرسالة | string | — |
| duration | ملي ثانية للإغلاق التلقائي، `0` يعني دون إغلاق تلقائي | number | `3000` (`0` لـ loading) |
| showClose | إظهار زر الإغلاق | boolean | `false` |
| offset | الإزاحة عن الأعلى بالبكسل | number | `20` |
| onClose | رد الإغلاق | () => void | — |

## ملاحظات السلوك

- سقف الطابور 5 رسائل (`LH_MESSAGE_MAX_DEFAULT` في share)، وعند تجاوزه تُحفظ الأحدث
  ويُطلَق `onClose` للعناصر المُقتطَعة
- عند عدم تركيب host لا تُظهر الخدمة خطأً بل تحذير `console.warn` في وقت التطوير فقط
  (تذكيرك بوضع host)
- يُدار مؤقت الإغلاق التلقائي بواسطة مكوّن host (ويُسترد مع المكوّن عند تدمير الصفحة)
