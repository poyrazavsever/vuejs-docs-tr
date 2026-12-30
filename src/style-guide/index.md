---
outline: deep
---

# Stil Rehberi {#style-guide}

Bu, Vue'ya özgü kodlar için resmî stil rehberidir. Bir projede Vue kullanıyorsanız bu rehber hatalardan, önemsiz ayrıntılarla ilgili gereksiz tartışmalardan ve anti-pattern'lerden kaçınmak için çok iyi bir başvuru kaynağıdır. Ancak tek bir stil rehberinin tüm ekipler veya projeler için ideal olabileceğine inanmıyoruz. Bu nedenle geçmiş deneyimlerinizi, kullandığınız diğer teknolojileri ve kişisel değerlerinizi göz önünde bulundurarak yeri geldiğinde rehberdeki önerilerin dışına bilinçli olarak çıkmanızı teşvik ederiz.

JavaScript veya HTML hakkında genel önerilerde bulunmaktan da çoğunlukla kaçınırız. Noktalı virgül kullanıp kullanmamanız ya da son öğeden sonra virgül (trailing comma) koyup koymamanız bizim için fark etmez. HTML'de nitelik değerleri için tek tırnak mı çift tırnak mı kullandığınız da fark etmez. Ancak belirli bir kalıbın Vue'da yararlı olduğunu gördüğümüz durumlarda bu yaklaşımın dışına çıkarız.

Son olarak, kuralları dört kategoriye ayırdık:

## Kural Kategorileri {#rule-categories}

### Öncelik A: Zorunlu (Hata Önleme) {#priority-a-essential-error-prevention}

Bu kurallar hataları önlemeye yardımcı olur. Bu nedenle kuralları öğrenin ve ne olursa olsun onlara uyun. İstisnalar olabilir, ancak bunlar çok nadir olmalıdır. Yalnızca hem JavaScript hem de Vue konusunda uzman kişiler istisna yapmalıdır.

- [A - Zorunlu kategorisindeki tüm kuralları görün](./rules-essential)

### Öncelik B: Şiddetle Önerilen {#priority-b-strongly-recommended}

Bu kuralların çoğu projede okunabilirliği ve/veya geliştirici deneyimini iyileştirdiği görülmüştür. Bunları ihlal etseniz de kodunuz çalışır, ancak ihlaller nadir olmalı ve sağlam bir gerekçeye dayanmalıdır.

- [B - Şiddetle Önerilen kategorisindeki tüm kuralları görün](./rules-strongly-recommended)

### Öncelik C: Önerilen {#priority-c-recommended}

Eşit derecede iyi birden fazla seçenek olduğunda, tutarlılığı sağlamak için bunlardan herhangi biri seçilebilir. Bu kurallarda kabul edilebilir her seçeneği açıklıyor ve varsayılan bir tercih öneriyoruz. Yani tutarlı olduğunuz ve iyi bir nedeniniz bulunduğu sürece kendi kod tabanınızda farklı bir tercih yapabilirsiniz. Ama lütfen gerçekten iyi bir nedeniniz olsun! Topluluk standardına uyum sağladığınızda:

1. Toplulukta karşılaştığınız kodların çoğunu zamanla daha rahat okuyup anlarsınız
2. Topluluğun paylaştığı kod örneklerinin çoğunu değiştirmeden kopyalayıp yapıştırabilirsiniz
3. Yeni işe alınanların, en azından Vue söz konusu olduğunda, tercih ettiğiniz kodlama stiline çoğu zaman zaten alışkın olduğunu görürsünüz

- [C - Önerilen kategorisindeki tüm kuralları görün](./rules-recommended)

### Öncelik D: Dikkatli Kullanılacak {#priority-d-use-with-caution}

Vue'nun bazı özellikleri, nadiren karşılaşılan uç durumları ele almak veya eski bir kod tabanından geçişi kolaylaştırmak için vardır. Ancak aşırı kullanıldıklarında kodunuzun bakımını zorlaştırabilir, hatta hata kaynağı hâline gelebilirler. Bu kurallar riskli olabilecek özelliklere dikkat çeker ve bunları kullanmaktan ne zaman ve neden kaçınmanız gerektiğini açıklar.

- [D - Dikkatli Kullanılacak kategorisindeki tüm kuralları görün](./rules-use-with-caution)
