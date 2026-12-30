<script setup>
import { ref } from 'vue'
const msg = ref('')
</script>

<template>
  <p>Geçerli bileşen: B</p>
  <span style="margin-right: 20px">Mesaj: {{ msg }}</span>
  <input v-model="msg">
</template>
