# زر Button

زر العمليات الشائع، مع إبقاء وسم `<button>` الأصلي على إرسال النماذج وقدرات
Alipay المفتوحة.

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
    <button class="lh-button lh-button--primary lh-button--medium">الزر الرئيسي</button>
    <button class="lh-button lh-button--success lh-button--medium">نجاح</button>
    <button class="lh-button lh-button--warning lh-button--medium">تحذير</button>
    <button class="lh-button lh-button--danger lh-button--medium">خطر</button>
    <button class="lh-button lh-button--default lh-button--medium">زر افتراضي</button>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-button type="primary">الزر الرئيسي</lh-button>
<lh-button type="success">نجاح</lh-button>
<lh-button type="warning">تحذير</lh-button>
<lh-button type="danger">خطر</lh-button>
```

## التعطيل والتحميل

```xml
<lh-button disabled>معطّل</lh-button>
<lh-button loading>جاري التحميل</lh-button>
```

## كتلة / زوايا دائرية / دائري / بسيط

```xml
<lh-button block>زر كتل</lh-button>
<lh-button round>زوايا دائرية</lh-button>
<lh-button circle>دائري</lh-button>
<lh-button plain>بسيط</lh-button>
```

## قدرات Alipay المفتوحة

`open-type` يُمرَّر إلى وسم `<button>` المدمج (getAuthorize / share وغيرها من
قدرات Alipay المفتوحة، ولا يشترك مع getUserInfo / getPhoneNumber الخاص بمنصة
WeChat)، وتُستلم تفاصيل التفويض الأصلية عبر `onOpentypeevent`:

```xml
<lh-button open-type="getAuthorize" onOpentypeevent="onOpenType">الحصول على تفويض</lh-button>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| type | النوع (default / primary / success / warning / danger / info) | string | `default` |
| size | الحجم (mini / small / medium / large / x-large) | string | التكوين العام أو `medium` |
| plain | زر بسيط | boolean | `false` |
| block | تخطيط كتلي | boolean | `false` |
| round | زوايا دائرية | boolean | `false` |
| circle | دائري | boolean | `false` |
| loading | جاري التحميل | boolean | `false` |
| disabled | معطّل | boolean | `false` |
| open-type | قدرات Alipay المفتوحة (تُمرَّر إلى button المدمج) | string | — |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | نص الزر |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onClick | النقر (لا يُطلق عند التعطيل / التحميل) | — |
| onOpentypeevent | استدعاء قدرات Alipay المفتوحة | detail حدث أصلي |
