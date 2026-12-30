# Slot'lar {#slots}

Üst bileşen, alt bileşene prop'larla veri aktarabildiği gibi **slot'larla** şablon parçaları da aktarabilir:

<div class="sfc">

```vue-html
<ChildComp>
  This is some slot content!
</ChildComp>
```

</div>
<div class="html">

```vue-html
<child-comp>
  This is some slot content!
</child-comp>
```

</div>

Alt bileşen, `<slot>` elementini slot çıkış noktası (slot outlet) olarak kullanıp üst bileşenden gelen slot içeriğini render edebilir:

<div class="sfc">

```vue-html
<!-- alt bileşenin şablonunda -->
<slot/>
```

</div>
<div class="html">

```vue-html
<!-- alt bileşenin şablonunda -->
<slot></slot>
```

</div>

`<slot>` etiketleri arasına yazılanlar "yedek içerik" olarak kullanılır. Üst bileşen herhangi bir slot içeriği aktarmadığında bu içerik gösterilir:

```vue-html
<slot>Fallback content</slot>
```

Şu anda `<ChildComp>` bileşenine herhangi bir slot içeriği aktarmıyoruz, bu yüzden yedek içeriği görmeniz gerekir. Üst bileşenin `msg` durumunu (state) kullanarak alt bileşene slot içeriği sağlayalım.
