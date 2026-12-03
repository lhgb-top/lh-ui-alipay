# قائمة التنقل Menu

قائمة تنقُّل عمودية / أفقية (بنفس فئة TDesign Menu).

> تكيف هذا الطرف (مُسجَّل في التعليقات التمهيدية): بنية مدفوعة بالبيانات
> عبر `items` (label / key / disabled / children، بديلةً عن المكوّنات
> الفرعية للفتحات)؛ لا يوجد hover — الوضع العمودي المضمَّن هو **توسُّع
> على نمط الأكورديون** (مدفوع بالمنطق الصرف `toggleMenuOpen` في share، مع
> فتح أحادي عبر unique-opened)، ويعيد الوضعان الأفقي / المطوي استخدام
> الطبقة العائمة (`.lh-sub-menu__popper` + طبقة اعتراض inline fixed خارج
> الطبقة، والموضع تقريبي مُحدَّد مسبقًا في CSS)؛ تُسطَّح الشجرة بأكملها إلى
> عرض صفوف (لا توجد قوالب عودية في AXML)، ويُعوَّض المسح البادئ بمقدار
> `padding-left` مضمَّن على مستوى الصف؛ التنقُّل بلوحة المفاتيح غير مطبَّق
> (لا توجد أحداث للوحة المفاتيح في Mini Program). ودالة `moveMenuFocus` في
> share (غلاف tabIndex في DOM، وهي @deprecated) مهجورة دون استيراد.

<div class="sim-frame">
  <div class="lh-menu" style="width: 180px;">
    <div class="lh-sub-menu">
      <div class="lh-sub-menu__title" style="font-size: 13px; padding: 8px 12px;">سطح العمل ▾</div>
      <div class="lh-menu-item" style="font-size: 13px; padding: 8px 12px 8px 28px;">نظرة عامة</div>
      <div class="lh-menu-item lh-menu-item--active" style="font-size: 13px; padding: 8px 12px 8px 28px;">التحليلات</div>
    </div>
    <div class="lh-menu-item" style="font-size: 13px; padding: 8px 12px;">إعدادات النظام</div>
    <div class="lh-menu-item lh-menu-item--disabled" style="font-size: 13px; padding: 8px 12px;">تسجيل الخروج</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-menu active="{{active}}" items="{{items}}" onSelect="onSelect"></lh-menu>
```

```ts
Page({
  data: {
    active: '1-1',
    items: [
      { key: '1', label: 'سطح العمل', children: [{ key: '1-1', label: 'نظرة عامة' }] },
      { key: '2', label: 'إعدادات النظام' },
    ],
  },
  onSelect(e) { this.setData({ active: e.detail.key }) },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| items | عناصر القائمة (key / label / disabled / children) | array | `[]` |
| mode | الوضع (vertical / horizontal) | string | `vertical` |
| collapse | الطي (vertical فقط، شريط ضيِّق + قائمة فرعية عائمة) | boolean | `false` |
| active | مفتاح التفعيل الحالي (مُتحكَم به) | string / number | — |
| open-keys | مفاتيح القوائم الفرعية الموسَّعة (مُتحكَم بها؛ تُدار ذاتيًا عند عدم التمرير) | array | — |
| unique-opened | التوسُّع الحصري للقوائم الفرعية | boolean | `false` |
| z-index | مستوى الطبقة العائمة (عند عدم التحديد يذهب إلى التكوين العام) | number | التكوين العام |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| onSelect | النقر على عنصر القائمة | `{ key, item, path }` |
| onOpenChange | توسيع / طي القائمة الفرعية | `{ openKeys, key, opened }` |
