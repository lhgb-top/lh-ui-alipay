# RootPortal (بوابة)

بنية أساسية لحمل الطبقات المنبثقة: تُثبَّت محتويات الطبقة المنبثقة على مستوى طبقة
إطار العرض، لحل مشكلة تغطية الطبقة المنبثقة بسبب z-index للعنصر الأصل (مواءمة مع
lh-root-portal في uniapp / wxapp).

> تكيف المنصة: Mini Program في Alipay **لا يملك وسم root-portal أصلياً**
> (في wxapp تعتمد المكتبة الأساسية ≥ 2.25.2 على وسم `<root-portal>` الأصلي
> للخروج من شجرة الصفحة): يبقى هذا الطرف دائماً في شكل **احتياطي عبارة عن view
> ثابت داخل الصفحة**، دون الخروج من شجرة عقد الصفحة، ويُدار الترتيب عبر توزيع
> وحدات z-index (يتزايد من 2000، ويُوزَّع تلقائياً عند عدم تمرير z-index prop)؛
> أما حالات القطع بواسطة overflow للعنصر الأصل فلا حلّ لها على هذا الطرف، وعلى
> المستخدم ضمان خلو سلسلة الأسلاف من قص overflow. تثبّت الحاوية على
> pointer-events: none لتنفذ النقرات إلى الصفحة؛ وتُستعيد كل طبقة منبثقة
> pointer-events: auto عند عقدتها. تأتي أنماط الحاوية بالكامل عبر style مضمّن
> في طبقة logic (لا يوجد مصدر أنماط root-portal في share، والعناصر الهيكلية لا
> تخلق أصنافاً خاصة بها)، ولا يوجد لهذا المكوّن ناتج acss.

<div class="sim-frame">
  <div style="position: relative; height: 120px; background: var(--lh-bg-color-page, #F5F0EB); border-radius: 8px;">
    <div style="padding: 12px;">المحتوى المضيف</div>
    <div style="position: absolute; right: 12px; bottom: 12px; background: #2B4C7C; color: #FFF8F0; padding: 8px 16px; border-radius: 6px;">عنصر عائم محمول</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي على الجهاز · تعتمد النتيجة الحقيقية على المعاينة في أدوات المطوّر</p>

## الاستخدام الأساسي

```xml
<lh-root-portal>
  <view style="position: absolute; left: 24px; bottom: 24px; pointer-events: auto;">
    محتوى عائم
  </view>
</lh-root-portal>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| z-index | مستوى الطبقة (0 / عند عدم التمرير يُوزَّع تزايدياً من 2000 بواسطة وحدة overlay) | number | `0` |
