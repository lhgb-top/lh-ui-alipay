# بطاقة Card

حاوية بطاقة تجمع المعلومات، تدعم العنوان والهيكل العظمي أثناء التحميل وحالة
النقر.

<div class="sim-frame">
  <div class="lh-card lh-card--shadow-always">
    <div class="lh-card__header">
      <span class="lh-card__title">ملاحظات المناظر الجبلية</span>
    </div>
    <div class="lh-card__body" style="font-size: 13px;">كغداة يوم بين السماء والأرض، قطرة صغيرة في بحر شاسع.</div>
    <div class="lh-card__footer"></div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-card title="ملاحظات المناظر الجبلية">
  <text>كغداة يوم بين السماء والأرض، قطرة صغيرة في بحر شاسع.</text>
</lh-card>
```

## قابل للنقر وفتحة footer

```xml
<lh-card title="بطاقة قابلة للنقر" clickable onClick="onCardTap">
  <text>النقر على البطاقة بأكملها يطلق حدث click.</text>
  <view slot="footer" style="display:flex;justify-content:flex-end;">
    <lh-tag size="small">فتحة footer</lh-tag>
  </view>
</lh-card>
```

```ts
Page({
  onCardTap() {
    console.log('card tapped')
  },
})
```

## حالة التحميل

عند `loading` يحتل الهيكل العظمي ثلاثة أسطر مكان منطقة المحتوى (حركة مرور الضوء
من مصدر الأنماط في share):

```xml
<lh-card title="جاري التحميل" loading></lh-card>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| title | عنوان البطاقة (يمكن دمج محتوى الجانب الآخر لصف العنوان عبر فتحة extra المسماة) | string | — |
| shadow | توقيت إظهار الظل (always / hover / never؛ Mini Program بلا hover، فتُعرض قيمة hover كـ always) | string | `always` |
| clickable | إمكانية النقر على البطاقة بأكملها (يُطلق click عند النقر) | boolean | `false` |
| loading | حالة التحميل: الهيكل العظمي يحتل مكان منطقة المحتوى | boolean | `false` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى البطاقة |
| extra | محتوى الجانب الآخر لصف العنوان (يُستخدم مع title) |
| footer | منطقة الإجراءات السفلية للبطاقة |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onClick | النقر على البطاقة بأكملها (يُطلق فقط عند تفعيل clickable) | — |
