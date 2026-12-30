# Props {#props}

Bir alt bileşen, **prop'lar** aracılığıyla üst bileşenden veri alabilir. Bunun için önce kabul ettiği prop'ları tanımlaması gerekir:

<div class="composition-api">
<div class="sfc">

```vue [ChildComp.vue]
<script setup>
const props = defineProps({
  msg: String
})
</script>
```

`defineProps()` bir derleme zamanı makrosudur (compile-time macro). Bu makroyu içe aktarmanız gerekmez. `msg` prop'unu tanımladıktan sonra alt bileşenin şablonunda kullanabilirsiniz. JavaScript'te de `defineProps()` çağrısının döndürdüğü nesne üzerinden bu prop'a erişebilirsiniz.

</div>

<div class="html">

```js
// alt bileşende
export default {
  props: {
    msg: String
  },
  setup(props) {
    // props.msg değerine erişin
  }
}
```

Tanımladığınız `msg` prop'u `this` üzerinden dışa açılır ve alt bileşenin şablonunda kullanılabilir. Alınan prop'lar `setup()` fonksiyonuna ilk argüman olarak aktarılır.

</div>

</div>

<div class="options-api">

```js
// alt bileşende
export default {
  props: {
    msg: String
  }
}
```

Tanımladığınız `msg` prop'u `this` üzerinden dışa açılır ve alt bileşenin şablonunda kullanılabilir.

</div>

Üst bileşen, alt bileşene bir prop'u tıpkı bir nitelik gibi aktarabilir. Dinamik bir değer aktarmak için `v-bind` söz dizimini de kullanabiliriz:

<div class="sfc">

```vue-html
<ChildComp :msg="greeting" />
```

</div>
<div class="html">

```vue-html
<child-comp :msg="greeting"></child-comp>
```

</div>

Şimdi bunu düzenleyicide kendiniz deneyin.
