---
outline: deep
---

<script setup>
import { ref, onMounted } from 'vue'

const version = ref()

onMounted(async () => {
  const res = await fetch('https://api.github.com/repos/vuejs/core/releases/latest')
  version.value = (await res.json()).name
})
</script>

# Sürümler {#releases}

<p v-if="version">
Vue'nun en son kararlı sürümü: <strong>{{ version }}</strong>.
</p>
<p v-else>
En son sürüm denetleniyor...
</p>

Geçmiş sürümlerin tam değişiklik günlüğünü (changelog) [GitHub](https://github.com/vuejs/core/blob/main/CHANGELOG.md)'da bulabilirsiniz.

## Sürüm Döngüsü {#release-cycle}

Vue'nun sabit bir sürüm döngüsü yoktur.

- Yama sürümleri gerektikçe yayımlanır.

- Minör sürümler her zaman yeni özellikler içerir ve genellikle 3 ila 6 ay arayla yayımlanır. Her minör sürümün bir beta ön sürüm (pre-release) aşaması vardır.

- Majör sürümler önceden duyurulur. Önce tartışmaya açılır, ardından alfa ve beta ön sürüm aşamalarından geçer.

## Anlamsal Sürümlemedeki Uç Durumlar {#semantic-versioning-edge-cases}

Vue sürümleri, birkaç uç durum dışında [Anlamsal Sürümleme](https://semver.org/) (semantic versioning) kurallarına uyar.

### TypeScript Tanımları {#typescript-definitions}

**Minör** sürümler arasında TypeScript tanımlarında geriye dönük uyumluluğu bozan değişiklikler yapabiliriz. Bunun nedenleri şunlardır:

1. TypeScript'in minör sürümleri arasında da bazen geriye dönük uyumluluğu bozan değişiklikler olur. Bu yüzden TypeScript'in yeni sürümlerini desteklemek için türleri uyarlamamız gerekebilir.

2. Bazen yalnızca TypeScript'in daha yeni bir sürümünde bulunan özellikleri kullanmamız gerekebilir. Bu da gereken en düşük TypeScript sürümünü yükseltir.

TypeScript kullanıyorsanız mevcut minör sürümü sabitleyen bir semver aralığı kullanabilir ve Vue'nun yeni bir minör sürümü yayımlandığında bu sürüme elle geçebilirsiniz.

### Derlenmiş Kodun Eski Çalışma Zamanıyla Uyumluluğu {#compiled-code-compatibility-with-older-runtime}

Vue derleyicisinin daha yeni bir **minör** sürümü, daha eski bir minör sürümdeki Vue çalışma zamanıyla uyumlu olmayan kod üretebilir. Örneğin Vue 3.2 derleyicisinin ürettiği kod, Vue 3.1'in çalışma zamanıyla kullanıldığında tam uyumlu olmayabilir.

Bu durum yalnızca kütüphane yazarlarını ilgilendirir çünkü uygulamalarda derleyici sürümü ile çalışma zamanı sürümü her zaman aynıdır. Sürüm uyuşmazlığı ancak Vue bileşenlerinin önceden derlenmiş kodunu paket olarak yayımlarsanız ve bir kullanıcı bu paketi Vue'nun daha eski bir sürümüyle çalışan bir projede kullanırsa ortaya çıkabilir. Bu nedenle paketinizde Vue'nun gereken en düşük minör sürümünü açıkça belirtmeniz gerekebilir.

## Ön Sürümler {#pre-releases}

Minör ve majör sürümler genellikle bir dizi ön sürüm aşamasından geçer: **alfa**, **beta** ve **sürüm adayı (RC)**. Ön sürümlerin sayısı ve türü, değişikliklerin kapsamına bağlıdır. Örneğin sınırlı güncellemeler içeren bir minör sürümün yalnızca beta aşaması olabilir. Majör bir sürüm ise kapsamlı test yapılabilmesi ve topluluktan geri bildirim alınabilmesi için genellikle üç aşamayı da içerir.

En son ön sürümleri `npx install-vue@alpha`, `npx install-vue@beta` veya `npx install-vue@rc` komutlarıyla npm'den kurabilirsiniz. Sürekli yayımlama (continuous release) kapsamında [vuejs/core](https://github.com/vuejs/core) deposuna yapılan her commit geçici bir önizleme sürümü olarak yayımlanır. Böylece henüz etiketlenmiş bir ön sürümde yer almayan değişiklikleri test edebilirsiniz. Bu önizlemeyi `npx install-vue@edge` ile kurabilirsiniz.

Ön sürümler, entegrasyon ve kararlılık testleri için yayımlanır. Ayrıca kullanıcıların henüz kararlı olmayan özellikleri erkenden deneyip geri bildirim vermesine olanak tanır. Ön sürümleri üretim ortamında (production) kullanmayın. Tüm ön sürümler kararsız kabul edilir ve bir ön sürümden diğerine geçerken uyumluluğu bozan değişikliklerle karşılaşabilirsiniz. Bu nedenle ön sürüm kullanırken Vue bağımlılığını her zaman tam sürüm numarasına sabitleyin.

## Kullanımdan Kaldırmalar {#deprecations}

Zaman zaman minör sürümlerde, yeni ve daha iyi alternatifleri olan özellikleri “kullanımdan kaldırılacak” olarak işaretleyebiliriz. Bu özellikler çalışmaya devam eder ve işaretlendikten sonraki ilk majör sürümde kaldırılır.

## RFC'ler {#rfcs}

Geniş bir API sunan yeni özellikler ve Vue'daki büyük değişiklikler **Yorum Talebi** (RFC) sürecinden geçer. RFC süreci, yeni özelliklerin framework'e eklenmesi için tutarlı ve denetimli bir yol sunmayı ve kullanıcılara tasarım sürecine katılıp geri bildirim verme fırsatı tanımayı amaçlar.

RFC süreci, GitHub'daki [vuejs/rfcs](https://github.com/vuejs/rfcs) deposunda yürütülür.

## Deneysel Özellikler {#experimental-features}

Bazı özellikler Vue'nun kararlı bir sürümünde yayımlanır ve belgelenir, ancak deneysel olarak işaretlenir. Genellikle bu özellikler için bir RFC tartışması açılmış ve tasarım sorunlarının çoğu kâğıt üzerinde çözülmüştür. Ancak bu özelliklerin gerçek projelerde kullanımına ilişkin henüz yeterli geri bildirim alınmamıştır.

Deneysel özelliklerin amacı, kullanıcıların Vue'nun kararsız bir sürümünü kullanmak zorunda kalmadan bu özellikleri üretim ortamında test edip geri bildirim verebilmesini sağlamaktır. Deneysel özelliklerin kendisi kararsız kabul edilir. Bu özellikleri yalnızca kontrollü bir şekilde kullanmalı ve sürüm türü ne olursa olsun her yeni sürümde değişebileceklerini göz önünde bulundurmalısınız.
