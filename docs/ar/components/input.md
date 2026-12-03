# حقل إدخال Input

حقل إدخال مع label عائم (تفاعل مطابق لـ Material 3 floating label،
وسلوك موحَّد عبر الأطراف).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 20px;">
    <div class="lh-input">
      <span class="lh-input__label lh-input__label--float">اسم المستخدم</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="أدخل اسم المستخدم">
    </div>
    <div class="lh-input lh-input--disabled">
      <span class="lh-input__label">ملاحظات</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="حالة التعطيل" disabled>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-input label="اسم المستخدم" placeholder="أدخل اسم المستخدم" value="{{value}}" onInput="onInput"></lh-input>
```

استخدام مُتحكَم به: أعد كتابة value داخل رد onInput (نفس دلالة v-model
في vue3):

```ts
Page({
  data: { value: '' },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## موضع label

```xml
<lh-input label="البريد الإلكتروني" label-position="top"></lh-input>
<lh-input label="رمز التحقق" label-position="left"></lh-input>
```

يدعم `float` (الافتراضي، عائم) / `top` / `left` / `right` / `bottom`.

## عدّ الأحرف

```xml
<lh-input label="ملاحظات" maxlength="{{20}}" show-word-limit></lh-input>
```

## قابل للمسح / معطَّل / كلمة المرور

```xml
<lh-input label="بحث" clearable></lh-input>
<lh-input label="كلمة المرور" password></lh-input>
<lh-input label="للقراءة فقط" value="غير قابل للتحرير" disabled></lh-input>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| value | قيمة الإدخال (مُتحكَم بها) | string | `''` |
| type | نوع input الأصلي (text/number/idcard/digit) | string | `text` |
| size | الحجم (mini / small / medium / large / x-large) | string | التكوين العام أو `medium` |
| label | نص label | string | — |
| label-position | موضع label | string | `float` |
| placeholder | نص العنصر النائب | string | — |
| password | وضع كلمة المرور | boolean | `false` |
| disabled | تعطيل | boolean | `false` |
| clearable | قابل للمسح | boolean | `false` |
| show-word-limit | إظهار عدّ الأحرف | boolean | `false` |
| maxlength | الحد الأقصى للطول (-1 يعني بلا حد) | number | — |
| minlength | الحد الأدنى للطول (للعرض داخل العدّ) | number | — |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onInput | الإدخال | `{ value }` |
| onChange | تغيُّر القيمة (نفس input) | `{ value }` |
| onFocus | التركيز | — |
| onBlur | فقدان التركيز | — |
| onClear | النقر على زر المسح | — |
