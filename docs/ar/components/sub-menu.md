# SubMenu (القائمة الفرعية)

قائمة فرعية للتنقُّل (عنوان + سهم + لوحة داخلية عمودية)، تُستخدم مع حاوية
lh-menu المدفوعة بالبيانات أو تُجمَّع بحرية.

> تكيف هذا الطرف: السياق في wxapp (mode / collapse / openeds) تبثه الحاوية
> عبر relations، بشكلَين: لوحة داخلية عمودية / لوحة منبثقة أفقية مطوية
> (root-portal + popper)؛ حاوية طرف Alipay مكوّن مفرد مدفوع بالبيانات items
> (بلا واجهة لتسجيل relations)، ولا يسلَّم هذا المكوّن سوى **الشكل الداخلي
> العمودي** (خصائص تصريحية expanded / active، ويطلق النقر على العنوان حدث
> toggle ليعيد المستخدم كتابته)؛ بينما تتحمل اللوحة المنبثقة في الوضع الأفقي
> / المطوي حاوية lh-menu عبر لوحة popper مدفوعة بالبيانات. القوائم الفرعية
> المتداخلة غير مدعومة (كما هو مؤجَّل في wxapp).

<div class="sim-frame">
  <div class="lh-menu">
    <div class="lh-sub-menu lh-sub-menu--opened">
      <div class="lh-sub-menu__title">إدارة المنتجات <span class="lh-sub-menu__arrow">▾</span></div>
      <div class="lh-sub-menu__inline">
        <div class="lh-sub-menu__inline-content">
          <div class="lh-menu-item">قائمة المنتجات</div>
          <div class="lh-menu-item">إضافة منتج</div>
        </div>
      </div>
    </div>
    <div class="lh-sub-menu lh-sub-menu--disabled">
      <div class="lh-sub-menu__title">إدارة الطلبات (معطّل) <span class="lh-sub-menu__arrow">▾</span></div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-sub-menu index="goods" title="إدارة المنتجات" expanded="{{expanded}}" onToggle="onToggle">
  <lh-menu-item index="goods-list" onClick="onItemSelect">قائمة المنتجات</lh-menu-item>
</lh-sub-menu>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| index | معرّف فريد (معامل استدعاء toggle) | string | `''` |
| title | العنوان | string | `''` |
| disabled | معطّل | boolean | `false` |
| active | الحالة النشطة (يُمرِّرها المستخدم عند تنشيط عنصر فرعي) | boolean | `false` |
| expanded | حالة التوسيع (مُتحكَّم بها، يطلق النقر على العنوان حدث toggle ليعيد المستخدم كتابته) | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onToggle | النقر على العنوان | `{ index, opened }` |
