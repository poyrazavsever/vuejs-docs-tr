<script setup>
import { ref, onMounted } from 'vue'
import { data } from './errors.data.ts'
import ErrorsTable from './ErrorsTable.vue'

const highlight = ref()
onMounted(() => {
  highlight.value = location.hash.slice(1)
})
</script>

# Üretim Hata Kodu Referansı {#error-reference}

## Çalışma Zamanı Hataları {#runtime-errors}

Üretim derlemelerinde, aşağıdaki hata işleyici API'lerine aktarılan 3. argüman tam bilgi metni yerine kısa bir kod olur:

- [`app.config.errorHandler`](/api/application#app-config-errorhandler)
- [`onErrorCaptured`](/api/composition-api-lifecycle#onerrorcaptured) (Composition API)
- [`errorCaptured`](/api/options-lifecycle#errorcaptured) (Options API)

Aşağıdaki tablo, kodların hangi tam bilgi metnine karşılık geldiğini gösterir.

<ErrorsTable kind="runtime" :errors="data.runtime" :highlight="highlight" />

## Derleyici Hataları {#compiler-errors}

Aşağıdaki tablo, üretimdeki derleyici hata kodlarının hangi özgün mesaja karşılık geldiğini gösterir.

<ErrorsTable kind="compiler" :errors="data.compiler" :highlight="highlight" />
