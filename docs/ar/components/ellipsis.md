# Ellipsis اقتطاع النص

اقتصاص النص: يُفضَّل `line-clamp` عبر CSS للأسطر المتعددة (عدد الأسطر مدفوع
بالمتغير `--lh-ellipsis-rows`)، بينما يمر `position="middle"` باقتصاص JS
(`truncateMiddle`، موحَّد عبر جميع الأطراف). يخدم سيناريوهات التوسيع / الطي،
واقتصاص الجزء الأوسط، والإجراء (action) المخصص (يبقى الاقتصاص البسيط للسطر
الواحد يستخدم ellipsis في مكوّن Text).

> **اختلاف المنصة (مُسجَّل)**: لا تخصيص لهذا الطرف — يمر الموضع end عبر
> `-webkit-line-clamp` المدعوم في ACSS، ويمر الموضع middle عبر اقتصاص JS
> `truncateMiddle` في share core؛ تُعاد استخدام الدوال النقية في share core
> بالكامل للاقتطاع وحساب الحالة.

## الاستخدام الأساسي

```xml
<lh-ellipsis content="{{longText}}" />
<lh-ellipsis content="{{longText}}" rows="{{2}}" />
<lh-ellipsis content="{{longText}}" position="middle" />
```

## التوسيع المتحكم به

يصبح متحكماً به عند تمرير خاصية `expanded`؛ ويُطلق حدث `change` عند كل نقرة
على الإجراء، وبناءً عليه يمكن للمستخدم إعادة كتابة `expanded`:

```xml
<lh-ellipsis
  content="{{longText}}"
  rows="{{2}}"
  expandable="{{true}}"
  onChange="onEllipsisChange"
/>
```

> **اختلاف ربط الأحداث (مُسجَّل)**: خصائص ربط الأحداث للمكوّنات المخصصة في
> Alipay هي `onChange` / `onClickaction` (`on` + اسم الحدث بأسلوب camelCase،
> بدلاً من `bind:change` الخاص بـ WeChat)؛ ويُؤخذ المعامل من `e.detail.expanded`.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| content | محتوى النص | `string` | `''` |
| rows | عدد الأسطر المرئية عند الطي (>= 1؛ تُطبَّع القيم غير الصالحة إلى 1) | `number` | `1` |
| expandable | عرض إجراء التوسيع / الطي | `boolean` | `false` |
| expanded | حالة التوسيع (متحكم بها؛ تُدار داخلياً عند عدم التمرير) | `boolean` | — |
| action-text | نص الإجراء (عند عدم التمرير يُؤخذ من i18n ellipsis.expand / collapse) | `string` | `''` |
| position | موضع الاقتصاص: end يمر عبر line-clamp في CSS؛ middle يمر عبر اقتصاص JS للسطر الواحد | `'end' \| 'middle'` | `'end'` |
| ellipsis-label | تسمية الوصول (عند عدم التمرير يُؤخذ ملخص أول 40 حرفاً من المحتوى) | `string` | `''` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| change | تغيّر حالة التوسيع (عند كل نقرة على الإجراء) | `{ expanded: boolean }` |
| clickaction | النقر على الإجراء (يُطلق في الوقت نفسه مع change) | `{}` |

## إمكانية الوصول

الإجراء عقدة `text` مستقلة (`aria-role="button"`)، ويتزامن `aria-expanded` مع
حالة التوسيع؛ العقدة الجذرية `aria-role="text"` + `aria-label` تأخذ افتراضياً
ملخص أول 40 حرفاً من المحتوى.
