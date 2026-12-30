<script setup lang="ts">
import ThemeHero from './ThemeHero.vue'
import ThemeList from './ThemeList.vue'
import ThemeContact from './ThemeContact.vue'
</script>

<template>
  <div class="ThemePage">
    <ThemeHero>
      <template #title>Temalar</template>
      <template #lead>Temaları, arayüz kitlerini ve plugin'leri inceleyin. Partnerlerimizin Vue ile gerçek bir uygulamayı nasıl geliştirdiğini görebilirsiniz.</template>
    </ThemeHero>

    <ThemeList />

    <ThemeContact>
      Temalarınızı burada sergilemek ister misiniz? <a class="link" href="mailto:evan@vuejs.org?subject=Theme+affiliation">Bize ulaşın!</a>
    </ThemeContact>
  </div>
</template>
