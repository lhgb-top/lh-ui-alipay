# MenuItem (عنصر القائمة)

عنصر قائمة تنقُّل مستقل (بتعديلات active / disabled)، يعمل بالاقتران مع
حاوية lh-menu المدفوعة بالبيانات أو يُجمَّع بحرية.

> تكيف هذا الطرف: في wxapp تُبَثّ حالة النشاط من الحاوية عبر relations
> الأصل، ويُرفَع النقر عبر relations على هيئة `{ index, indexPath }`؛
> أمَّا حاوية هذا الطرف فهي مكوّن واحد مدفوع بالبيانات عبر items (بلا واجهة
> تسجيل relations)، لذا تحوَّل هذا المكوّن إلى **مكوّن إعلاني مستقل**:
> يُمرَّر active مباشرةً من المُستخدِم (عندما يساوي index قيمة active
> الخاصة بالحاوية)، ويُطلِق النقر مباشرةً الحدث click مع `{ index }`؛ أما
> سلسلة indexPath للأجداد فلا يمكن جمعها على هذا الطرف، ولذلك لا تُسلَّم.

<div class="sim-frame">
  <div class="lh-menu">
    <div class="lh-menu-item lh-menu-item--active">الرئيسية</div>
    <div class="lh-menu-item">الطلبات</div>
    <div class="lh-menu-item lh-menu-item--disabled">المستخدم (معطَّل)</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-menu-item index="home" active="{{active === 'home'}}" onClick="onItemSelect">الرئيسية</lh-menu-item>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| index | المعرّف الفريد (معامل رد click؛ السلسلة الفارغة غير قابلة للنقر) | string | `''` |
| disabled | تعطيل | boolean | `false` |
| active | حالة النشاط (يُمرِّرها المُستخدِم عندما يكون index مساويًا لـ active الخاصة بالحاوية) | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onClick | النقر | `{ index }` |
