<script lang="ts">
const shuffleMembers = (
  members: Member[],
  pinTheFirstMember = false
): void => {
  let offset = pinTheFirstMember ? 1 : 0
  // `i` is between `1` and `length - offset`
  // `j` is between `0` and `length - offset - 1`
  // `offset + i - 1` is between `offset` and `length - 1`
  // `offset + j` is between `offset` and `length - 1`
  let i = members.length - offset
  while (i > 0) {
    const j = Math.floor(Math.random() * i)
    ;[members[offset + i - 1], members[offset + j]] = [
      members[offset + j],
      members[offset + i - 1]
    ]
    i--
  }
}
</script>

<script setup lang="ts">
import { VTLink } from '@vue/theme'
import membersCoreData from './members-core.json'
import membersEmeritiData from './members-emeriti.json'
import membersPartnerData from './members-partner.json'
import TeamHero from './TeamHero.vue'
import TeamList from './TeamList.vue'
import type { Member } from './Member'
shuffleMembers(membersCoreData as Member[], true)
shuffleMembers(membersEmeritiData as Member[])
shuffleMembers(membersPartnerData as Member[])
</script>

<template>
  <div class="TeamPage">
    <TeamHero>
      <template #title>Ekiple Tanışın</template>
      <template #lead>
        Uluslararası bir ekip, Vue'nun ve ekosisteminin gelişimine yön verir.
        Ekibin burada yer almayı seçen üyelerini
        <span class="nowrap">aşağıda görebilirsiniz.</span>
      </template>

      <template #action>
        <VTLink
          href="https://github.com/vuejs/governance/blob/master/Team-Charter.md"
        >
          Ekipler hakkında bilgi alın
        </VTLink>
      </template>
    </TeamHero>

    <TeamList :members="(membersCoreData as Member[])">
      <template #title>Çekirdek Ekip Üyeleri</template>
      <template #lead>
        Çekirdek ekip üyeleri, bir veya daha fazla çekirdek projenin bakımında
        etkin rol alır. Vue ekosistemine önemli katkılarda bulunmuşlardır.
        Hem projenin hem de kullanıcılarının başarısını uzun vadede desteklerler.
      </template>
    </TeamList>

    <TeamList :members="(membersEmeritiData as Member[])">
      <template #title>Çekirdek Ekibin Onursal Üyeleri</template>
      <template #lead>
        Geçmişte değerli katkılarda bulunan ve artık etkin görev almayan
        bazı çekirdek ekip üyelerini burada onurlandırıyoruz.
      </template>
    </TeamList>

    <TeamList :members="(membersPartnerData as Member[])">
      <template #title>Topluluk Partnerleri</template>
      <template #lead>
        Vue topluluğunu katkılarıyla zenginleştiren bazı üyeler özel olarak
        anılmayı hak ediyor. Bu önemli partnerlerle yakın ilişkiler kurduk ve
        yakında sunulacak özellikler ve haberler konusunda sık sık birlikte çalışıyoruz.
      </template>
    </TeamList>
  </div>
</template>

<style scoped>
.TeamPage {
  padding-bottom: 16px;
}

@media (min-width: 768px) {
  .TeamPage {
    padding-bottom: 96px;
  }
}

.TeamList + .TeamList {
  padding-top: 64px;
}
</style>
