# نقل Transfer

نقل تحديدي بين لوحتين: لوحة المصدر ولوحة الهدف، كل منهما بحقل بحث وتحديد كامل،
وتقوم الأزرار الوسطى بالنقل وفق التحديد.

> اختلاف المنصة (مُسجَّل): تعتمد القائمتان على scroll-view للتمرير العمودي؛
> وصناديق التحديد `<checkbox>` أصلية (يُفعِّل النقر على الصف بأكمله التحديد)؛
> ولا تملك checkbox الأصلية حالة indeterminate، فيظهر التحديد الجزئي عبر نص
> العدّ فقط. ولا يوجد تنقُّل بلوحة المفاتيح على هذا الطرف لعدم وجود أحداث لوحة
> المفاتيح، فلا يُطبَّق. تأتي عناوين اللوحتين / نصوص حالة الفراغ افتراضيًا من
> حزمة اللغات، ويمكن تجاوزها عبر `left-title` / `right-title`.

<div class="sim-frame">
  <div class="lh-transfer" style="display: flex; gap: 8px; padding: 12px; align-items: center;">
    <div class="lh-transfer-panel" style="flex: 1; min-width: 0;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__check-all"><input type="checkbox" /> القائمة الأولى</span>
        <span class="lh-transfer-panel__count">4 / 6</span>
      </div>
      <div class="lh-transfer-panel__body">
        <input class="lh-transfer-panel__search" placeholder="اكتب للبحث" style="width: 100%; box-sizing: border-box; padding: 4px 8px; font-size: 13px;" />
        <div class="lh-transfer-panel__list">
          <div class="lh-transfer-panel__item"><input type="checkbox" /> تفاحة</div>
          <div class="lh-transfer-panel__item"><input type="checkbox" /> عنب</div>
        </div>
      </div>
    </div>
    <div class="lh-transfer__actions" style="display: flex; flex-direction: column; gap: 4px;">
      <button class="lh-transfer__button">›</button>
      <button class="lh-transfer__button">‹</button>
    </div>
    <div class="lh-transfer-panel" style="flex: 1; min-width: 0;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__check-all"><input type="checkbox" /> القائمة الثانية</span>
        <span class="lh-transfer-panel__count">2 / 6</span>
      </div>
      <div class="lh-transfer-panel__body">
        <div class="lh-transfer-panel__list">
          <div class="lh-transfer-panel__item"><input type="checkbox" checked /> موزة</div>
          <div class="lh-transfer-panel__item"><input type="checkbox" checked /> مانجو</div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-transfer
  data="{{transferData}}"
  value="{{value}}"
  onInput="onTransferInput"
  onChange="onTransferChange"
></lh-transfer>
```

```ts
Page({
  data: {
    value: [2, 4],
    transferData: [
      { key: 1, label: 'تفاحة' },
      { key: 2, label: 'موزة' },
      { key: 3, label: 'عنب', disabled: true },
      { key: 4, label: 'مانجو' },
    ],
  },
  onTransferInput(event) {
    this.setData({ value: event.detail?.value ?? [] })
  },
  onTransferChange(event) {
    const d = event.detail ?? {}
    console.log('transfer change', d.value, d.direction)
  },
})
```

عند تمرير مصفوفة في `value` يصبح مُتحكَمًا فيه (مكافئ لـ modelValue في الأطراف
الأخرى)، ويجب على الطرف الخارجي إعادة كتابة قيمة حدث `input`؛ وعند عدم تمرير
`value` يعمل المكوّن بحالته الداخلية. التحديد مجرد مسودة، ولا يتم النقل إلا
بالضغط على الزر الأوسط مما يطلق `input` / `change` (`direction` إما
`left-to-right` / `right-to-left`).

## عناوين اللوحتين المخصصة والتعطيل

```xml
<lh-transfer data="{{transferData}}" left-title="فواكه غير مختارة" right-title="فواكه مختارة"></lh-transfer>
<lh-transfer data="{{transferData}}" disabled></lh-transfer>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| value | مجموعة مفاتيح لوحة المصدر؛ تمرير مصفوفة يجعلها مُتحكَمًا فيها، وإلا فحالة داخلية | array | — |
| data | البيانات الكاملة (تُوزَّع على الجانبين حسب key؛ ويمكن تعطيل العنصر عبر disabled) | array | `[]` |
| left-title | عنوان لوحة المصدر (إذا لم يُمرَّر يؤخذ من حزمة اللغات) | string | حزمة اللغات `transfer.sourceTitle` |
| right-title | عنوان لوحة الهدف (إذا لم يُمرَّر يؤخذ من حزمة اللغات) | string | حزمة اللغات `transfer.targetTitle` |
| disabled | هل يكون معطّلاً | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onInput | مزامنة القيمة (دلالات v-model، يتطلب إعادة كتابة value في الوضع المُتحكَم) | `{ value }` |
| onChange | يُطلَق بعد النقل | `{ value, direction }` |
