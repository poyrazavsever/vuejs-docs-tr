# Olay Emit Etme {#emits}

Bir alt bileşen prop almanın yanı sıra üst bileşene olay da emit edebilir:

<div class="composition-api">
<div class="sfc">

```vue
<script setup>
// Emit edilen olayları bildirin
const emit = defineEmits(['response'])

// Olayı bir argümanla emit edin
emit('response', 'alt bileşenden merhaba')
</script>
```

</div>

<div class="html">

```js
export default {
  // Emit edilen olayları bildirin
  emits: ['response'],
  setup(props, { emit }) {
    // Olayı bir argümanla emit edin
    emit('response', 'alt bileşenden merhaba')
  }
}
```

</div>

</div>

<div class="options-api">

```js
export default {
  // Emit edilen olayları bildirin
  emits: ['response'],
  created() {
    // Olayı bir argümanla emit edin
    this.$emit('response', 'alt bileşenden merhaba')
  }
}
```

</div>

Olay adı, <span class="options-api">`this.$emit()`</span><span class="composition-api">`emit()`</span> çağrısının ilk argümanıdır. Varsa ek argümanlar olay dinleyicisine iletilir.

Üst bileşen, alt bileşenin emit ettiği olayları `v-on` ile dinleyebilir. Bu örnekte olay işleyicisi, alt bileşenin emit çağrısındaki ek argümanı alıp yerel duruma (state) atar:

<div class="sfc">

```vue-html
<ChildComp @response="(msg) => childMsg = msg" />
```

</div>
<div class="html">

```vue-html
<child-comp @response="(msg) => childMsg = msg"></child-comp>
```

</div>

Şimdi bunu düzenleyicide kendiniz deneyin.
