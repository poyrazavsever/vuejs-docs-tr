# D - Dikkatli Kullanılacak {#priority-d-rules-use-with-caution}

Vue'nun bazı özellikleri, nadir görülen uç durumları desteklemek veya eski bir kod tabanından geçişi kolaylaştırmak için tasarlanmıştır. Ancak aşırı kullanıldıklarında kodunuzun bakımını zorlaştırabilir, hatta hata kaynağı hâline gelebilirler. Bu kurallar riskli olabilecek özelliklere ışık tutar, bunlardan ne zaman ve neden kaçınılması gerektiğini açıklar.

## `scoped` ile element seçicileri {#element-selectors-with-scoped}

**`scoped` ile element seçicilerini (element selector) kullanmaktan kaçınmalısınız.**

`scoped` stillerde element seçicileri yerine sınıf seçicilerini (class selector) tercih edin. Çok sayıda element seçicisi kullanmak performansı düşürür.

::: details Ayrıntılı Açıklama
Vue, stillerin kapsamını bileşenle sınırlamak için bileşenin elementlerine `data-v-f3f3eg9` gibi benzersiz bir nitelik ekler. Ardından seçicileri, yalnızca bu niteliğe de sahip olan elementlerle eşleşecek şekilde değiştirir (örneğin `button[data-v-f3f3eg9]`).

Çok sayıda seçici kullandığınızda nitelik seçicisiyle birleştirilen element seçicileri (örneğin `button[data-v-f3f3eg9]`), aynı şekilde birleştirilen sınıf seçicilerinden (örneğin `.btn-close[data-v-f3f3eg9]`) çok daha yavaş çalışır. Bu nedenle mümkün olduğunda sınıf seçicilerini tercih etmelisiniz.
:::

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```vue-html
<template>
  <button>×</button>
</template>

<style scoped>
button {
  background-color: red;
}
</style>
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```vue-html
<template>
  <button class="btn btn-close">×</button>
</template>

<style scoped>
.btn-close {
  background-color: red;
}
</style>
```

</div>

## Üst ve alt bileşen arasında örtük iletişim {#implicit-parent-child-communication}

**Üst ve alt bileşen arasındaki iletişimde `this.$parent` kullanmak veya prop'ları değiştirmek yerine prop'ları ve olayları tercih etmelisiniz.**

İdeal bir Vue uygulamasında prop'lar aşağı, olaylar yukarı akar. Bu kurala bağlı kalmak bileşenlerinizi çok daha anlaşılır kılar. Ancak bazı uç durumlarda bir prop'u değiştirmek veya `this.$parent` kullanmak, zaten birbirine sıkı sıkıya bağlı iki bileşeni sadeleştirebilir.

Sorun şu ki bu yaklaşımlar birçok _basit_ durumda da kolaylık sağlayabilir. Dikkatli olun. Kısa vadede daha az kod yazmak cazip gelse de bunun uğruna sadelikten, yani durumun (state) akışını anlayabilmekten vazgeçmeyin.

<div class="options-api">

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```js
app.component('TodoItem', {
  props: {
    todo: {
      type: Object,
      required: true
    }
  },

  template: '<input v-model="todo.text">'
})
```

```js
app.component('TodoItem', {
  props: {
    todo: {
      type: Object,
      required: true
    }
  },

  methods: {
    removeTodo() {
      this.$parent.todos = this.$parent.todos.filter(
        (todo) => todo.id !== vm.todo.id
      )
    }
  },

  template: `
    <span>
      {{ todo.text }}
      <button @click="removeTodo">
        ×
      </button>
    </span>
  `
})
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```js
app.component('TodoItem', {
  props: {
    todo: {
      type: Object,
      required: true
    }
  },

  emits: ['input'],

  template: `
    <input
      :value="todo.text"
      @input="$emit('input', $event.target.value)"
    >
  `
})
```

```js
app.component('TodoItem', {
  props: {
    todo: {
      type: Object,
      required: true
    }
  },

  emits: ['delete'],

  template: `
    <span>
      {{ todo.text }}
      <button @click="$emit('delete')">
        ×
      </button>
    </span>
  `
})
```

</div>

</div>

<div class="composition-api">

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```vue
<script setup>
defineProps({
  todo: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <input v-model="todo.text" />
</template>
```

```vue
<script setup>
const props = defineProps({
  todo: {
    type: Object,
    required: true
  }
})

function renameTodo() {
  // Üst bileşenin tepkisel nesnesini prop üzerinden değiştirir
  // Yani alt bileşen, üst bileşene ait duruma erişip onu değiştirir.
  props.todo.text = 'alt bileşen yeniden adlandırdı'
}
</script>

<template>
  <span>
    {{ todo.text }}
    <button @click="renameTodo">yeniden adlandır</button>
  </span>
</template>
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```vue
<script setup>
defineProps({
  todo: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['input'])
</script>

<template>
  <input :value="todo.text" @input="emit('input', $event.target.value)" />
</template>
```

```vue
<script setup>
const props = defineProps({
  todo: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update:todo'])

function renameTodo() {
  // Yeni bir nesne emit edin, güncelleme üst bileşenin sorumluluğundadır.
  emit('update:todo', { ...props.todo, text: 'üst bileşen yeniden adlandırdı' })
}
</script>

<template>
  <span>
    {{ todo.text }}
    <button @click="renameTodo">yeniden adlandır</button>
  </span>
</template>
```

</div>

</div>
