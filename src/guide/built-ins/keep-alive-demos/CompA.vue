<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>

<template>
  <p>Geçerli bileşen: A</p>
  <span style="margin-right: 20px">Sayaç: {{ count }}</span>
  <button @click="count++">+</button>
</template>
