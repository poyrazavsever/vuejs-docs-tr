<script setup lang="ts">
import PageHero from '@theme/components/PageHero.vue'

defineProps<{ title?: string }>()
</script>

<template>
  <PageHero>
    <template #title>{{ title || 'Vue Partnerleri' }}</template>
    <template #lead>
      <p>
        Vue Partnerleri, Vue ekibinin onayladığı ve üst düzey Vue danışmanlığı
        ve geliştirme hizmetleri sunan ajanslardır. Şirketinizin partnerler
        arasında yer almasını istiyorsanız
        <a class="link" href="https://airtable.com/shrCQhat57SApJI2l" target="_blank"
          >başvuru formunu doldurun</a
        >.
      </p>
    </template>
  </PageHero>
</template>
