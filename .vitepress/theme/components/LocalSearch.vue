<script setup>
// Temanın Algolia aramasının yerine geçer (bkz. config.ts içindeki alias).
// Arama kutusu ve dizin VitePress'in yerleşik yerel aramasından gelir.
import 'vitepress/dist/client/theme-default/styles/icons.css'
import { defineAsyncComponent, onMounted, onUnmounted, ref } from 'vue'

const VPLocalSearchBox = defineAsyncComponent(
  () => import('#VPLocalSearchBox')
)

const open = ref(false)
const metaKey = ref('Ctrl')

function onKeydown(e) {
  const target = e.target
  const typing =
    target.isContentEditable ||
    /^(INPUT|SELECT|TEXTAREA)$/.test(target.tagName)
  if (
    (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) ||
    (e.key === '/' && !typing)
  ) {
    e.preventDefault()
    open.value = true
  }
}

onMounted(() => {
  if (/(Mac|iPhone|iPod|iPad)/i.test(navigator.platform)) metaKey.value = '⌘'
  window.addEventListener('keydown', onKeydown)
})
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="LocalSearch">
    <VPLocalSearchBox v-if="open" @close="open = false" />
    <button type="button" aria-label="Ara" @click="open = true">
      <span class="vpi-search icon" aria-hidden="true" />
      <span class="text">Ara</span>
      <span class="keys" aria-hidden="true">
        <kbd>{{ metaKey }}</kbd>
        <kbd>K</kbd>
      </span>
    </button>
  </div>
</template>

<style scoped>
.LocalSearch {
  display: flex;
  align-items: center;
  padding-left: 16px;
}

button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 55px;
  color: var(--vt-c-text-2);
  font-size: 13px;
  font-weight: 500;
  transition: color 0.5s;
}

button:hover {
  color: var(--vt-c-text-1);
}

.icon {
  width: 18px;
  height: 18px;
}

.text,
.keys {
  display: none;
}

.keys {
  gap: 2px;
  height: 22px;
  padding: 0 6px;
  border: 1px solid var(--vt-c-text-3);
  border-radius: 4px;
  color: var(--vt-c-text-3);
  font-size: 12px;
  line-height: 20px;
}

kbd {
  font-family: inherit;
}

@media (min-width: 768px) {
  .LocalSearch {
    flex-grow: 1;
  }
  button {
    justify-content: flex-start;
    width: 100%;
  }
  .icon {
    width: 15px;
    height: 15px;
    margin-right: 10px;
  }
  .keys {
    display: flex;
  }
}

@media (min-width: 960px) {
  .text {
    display: inline-block;
    padding-right: 10px;
  }
}
</style>

<style>
/* Arama kutusunun beklediği varsayılan tema değişkenleri */
.VPLocalSearchBox {
  --vp-backdrop-bg-color: rgba(0, 0, 0, 0.6);
  --vp-c-brand-1: var(--vt-c-brand);
  --vp-c-divider: var(--vt-c-divider);
  --vp-local-search-bg: var(--vt-c-bg);
  --vp-local-search-result-bg: var(--vt-c-bg);
  --vp-local-search-result-border: var(--vt-c-divider);
  --vp-local-search-result-selected-bg: var(--vt-c-bg-soft);
  --vp-local-search-result-selected-border: var(--vt-c-brand);
  --vp-local-search-highlight-bg: var(--vt-c-brand);
  --vp-local-search-highlight-text: var(--vt-c-white);
}
</style>
