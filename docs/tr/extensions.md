---
title: Extensions
description: OBS için ücretsiz Senchabot Extensions — sohbet yer paylaşımları, uyarılar, geri sayımlar, hedefler, anketler ve yayın araçları; Twitch, Kick ve TikTok LIVE için, her biri kendi kurulum sayfasıyla.
---

# Extensions

[Senchabot Extensions](https://extensions.senchabot.com/tr), yayınların için ücretsiz widget'lar ve araçlardır. Her biri kendi sayfasında kurulur ve OBS'e tarayıcı kaynağı olarak eklenir — çoğu giriş istemez ve birçoğu Twitch, Kick ya da TikTok LIVE sohbetinden kontrol edilir.

Aynı anda birden fazla platformda mı yayın yapıyorsun? [Ücretsiz multistream araçları](/tr/multistream-tools) sayfası, bunların OBS, Streamlabs ve diğer yayın programlarında bir çoklu yayın kurulumuna nasıl oturduğunu anlatır.

## Platformlar

Her extension **Twitch** ve **Kick** ile çalışır, çoğu **TikTok LIVE** ile de. Sekizi yalnızca Twitch ve Kick içindir: Emote Duvarı, Emote Kombosu, Ban Çekici, Hediye Menüsü, Sosyal Medya, Komut Döngüsü, Şimdi Çalıyor ve Yayın Çerçeveleri.

### TikTok LIVE

Tarayıcılar TikTok LIVE'ı okuyamaz; onu Senchabot'un TikTok botu okur ve aktarır. TikTok kanalını [Senchabot Dashboard](https://senchabot.com) üzerinden bağla ve extension'ı oradaki Araçlar sayfasından aç. Kurulum sayfası TikTok kanalını kendisi doldurur.

- TikTok sohbeti Sohbet Kutusu'nda görünür. TikTok hediyeleri, abonelikleri, takipleri ve paylaşımları da Yayın Uyarıları ve Etkinlik Listesi'nde çıkar.
- Hedeflerde, Subathon Timer'da, Destekçi Sıralaması'nda, Kapanış Jeneriği'nde, Hype Ölçer'de ve IRL HUD'da TikTok hediyeleri coin değerleriyle Bits ve Kicks gibi sayılır. TikTok aboneliği de Twitch aboneliği gibi sayılır.
- Sohbet araçları TikTok sohbetini ve TikTok modlarının komutlarını da alır. OBS Bridge'de TikTok'tan yalnızca sen, yani yayıncı komut çalıştırırsın.

Adım adım kurulum: [TikTok LIVE overlay rehberi](https://extensions.senchabot.com/tr/guides/tiktok-live-overlays).

Dikey TikTok LIVE yayınları için [Dinamik Overlay](/tr/dynamic-overlay)'de bu widget'ları koyabileceğin dikey tuvaller (1080 × 1920) var. [Yayın Yöneticisi](/tr/stream-manager) de TikTok LIVE chat'ini, izleyici sayısını, takipleri ve hediyeleri Twitch ve Kick'in yanında gösterir.

### YouTube

Sohbet Kutusu YouTube sohbetini şimdiden gösteriyor. Diğer extension'lar için YouTube desteği planlanıyor.

Senchabot, extension'ların dışında YouTube ile daha fazlasını yapar: [Yayın Yöneticisi](/tr/stream-manager) YouTube chat'ini okur, mesajlarını gönderir ve moderasyon yapar; [Dinamik Overlay](/tr/dynamic-overlay) de YouTube videolarını, Shorts'ları ve canlı yayınları yayınında oynatır.

## Overlay'ler

- **[Sohbet Kutusu](https://extensions.senchabot.com/tr/setup/chat-widget)** — Twitch, Kick, TikTok LIVE ve YouTube sohbeti tek bir overlay'de, 7TV, BTTV ve FFZ emote'larıyla birlikte.
- **[Etkinlik Listesi](https://extensions.senchabot.com/tr/setup/event-list)** — Bütün sohbetlerinden gelen son abonelikler, hediye abonelikler, Bits, Kicks, TikTok hediyeleri ve raid'ler tek bir listede.
- **[Emote Duvarı](https://extensions.senchabot.com/tr/setup/emote-wall)** — Sadece emote'tan oluşan sohbet mesajları ekranında uçuşur.
- **[Emote Kombosu](https://extensions.senchabot.com/tr/setup/emote-combo)** — Sohbet aynı emote'u art arda atınca, büyük bir kombo sayacı kaç kişinin katıldığını gösterir.
- **[Ban Çekici](https://extensions.senchabot.com/tr/setup/ban-hammer)** — Bir mod Twitch ya da Kick sohbetinde birini banladığında ya da susturduğunda, yayında adının üstüne bir çekiç iner.
- **[İlk Mesaj Karşılama](https://extensions.senchabot.com/tr/setup/first-chatter)** — Yayın sırasında sohbete ilk kez yazan her izleyiciyi ekranda adı ve mesajıyla karşılar.
- **[Hediye Menüsü](https://extensions.senchabot.com/tr/setup/gift-menu)** — Hediye aboneliklerin karşılığında ne yapacağını gösteren menün, örneğin 5 hediyeye 10 şınav. Her hediye ulaştığı satırı hediye edenin adıyla yakar ve borç listesine girer; modların yapılanları !menu ile listeden çıkarır.
- **[Hype Ölçer](https://extensions.senchabot.com/tr/setup/hype-meter)** — Abonelikler, hediye abonelikler, Bits, Kicks ve raid'ler, hype sürdükçe seviye atlayan bir barı doldurur.
- **[Halat Çekme](https://extensions.senchabot.com/tr/setup/tug-of-war)** — İki sohbetin (Twitch, Kick ya da TikTok LIVE), abonelerinle diğer herkes ya da iki izleyici takımı yayında birbirine karşı halat çeker; her turun sonucu skora yazılır.
- **[Paraşüt Atlayışı](https://extensions.senchabot.com/tr/setup/parachute-jump)** — `!atla` komutuyla oynanan sohbet oyunu (`!jump` da çalışır): izleyiciler komutu Twitch, Kick ya da TikTok LIVE sohbetine yazar, paraşütle iner ve hareketli platforma konmaya çalışır. İniş 1 ile 100 arası puan alır, en iyileri ekrandaki listeye girer.
- **[Sub Sprout](https://extensions.senchabot.com/tr/setup/sub-growing-plant)** — Her yeni abonelikle biraz daha büyüyen bir yayın bitkisi.
- **[Takipçi Hedefi](https://extensions.senchabot.com/tr/setup/follower-goal)** — Her yeni takipçiyle gerçek zamanlı dolan bir bar, hedefe ulaşınca üstüne kupa iner. Kurulum sayfasını [Senchabot Dashboard](https://senchabot.com) üzerinden açarsın.
- **[Bits & Kicks Hedefi](https://extensions.senchabot.com/tr/setup/bits-goal)** — Her Bits cheer'ı, Kicks hediyesi ve TikTok hediyesiyle dolan, sonunda kupa inen hedef barı.
- **[Destek Hedefi](https://extensions.senchabot.com/tr/setup/support-goal)** — Aboneliklerin, Bits'in ve Kicks'in birlikte doldurduğu tek bir hedef barı. Neyin ne kadar sayılacağını sen belirlersin.
- **[Destekçi Sıralaması](https://extensions.senchabot.com/tr/setup/top-supporters)** — Twitch, Kick ve TikTok LIVE'da en çok hediye ve cheer gönderenler ya da son gelen abonelik, hediye, cheer ve raid.
- **[Yayın Uyarıları](https://extensions.senchabot.com/tr/setup/stream-alerts)** — Her abonelik, hediye abonelik, Bits, Kicks, TikTok hediyesi ve raid için sesli, animasyonlu bir uyarı; Senchabot ile her takip için de.
- **[Kapanış Jeneriği](https://extensions.senchabot.com/tr/setup/end-credits)** — Twitch, Kick ve TikTok LIVE'da abone olan, Bits, Kicks ya da TikTok hediyesi gönderen, raid atan ve sohbet eden herkes için film tarzı bir jenerik.
- **[Sosyal Medya](https://extensions.senchabot.com/tr/setup/socials)** — Sosyal medya hesaplarını şık bir animasyonla ekranda sırayla göster.
- **[Komut Döngüsü](https://extensions.senchabot.com/tr/setup/command-rotator)** — Sohbet komutlarını (!discord, !lurk gibi) şık bir animasyonla, ne işe yaradıklarıyla birlikte ekranda sırayla göster.
- **[Abone Hedefi](https://extensions.senchabot.com/tr/setup/sub-goal)** — Her abonelik ve hediye abonelikle dolan bir bar, hedefe ulaşınca üstüne kupa iner.
- **[Şimdi Çalıyor](https://extensions.senchabot.com/tr/setup/now-playing)** — Dinlediğin şarkı, kapak görseliyle; Last.fm üzerinden.
- **[Yayın Çerçeveleri](https://extensions.senchabot.com/tr/setup/stream-frames)** — Kameran, sohbetin ve yayın ekranın için preset'e göre çizilmiş hazır çerçeveler.
- **[Alt Bant](https://extensions.senchabot.com/tr/setup/lower-thirds)** — Yayınının köşesinde adını ve konuyu gösteren, satırları sırayla değişen animasyonlu bir bant.
- **[Kar Yağışı](https://extensions.senchabot.com/tr/setup/snowfall)** — Yağan, biriken, eriyen ve buza dönüşen kar, yanında bir yılbaşı ağacıyla.
- **[Evcil Hayvanlar](https://extensions.senchabot.com/tr/setup/pets)** — Kamp ateşinin başında acıkan kediler; izleyicilerin onları Bits ve Kicks ile besler.
- **[IRL HUD Overlay](https://extensions.senchabot.com/tr/setup/irl-hud)** — IRL yayınlar için oyun tarzı HUD: abonelik, hediye, cheer ve raid'ler para ekler; görevler ve mini harita da var.
- **[Hava Durumu](https://extensions.senchabot.com/tr/setup/weather)** — IRL yayınında seçtiğin her yerin canlı hava durumu: simge, sıcaklık ve tahmin.

## Araçlar

- **[Sohbet Anketi](https://extensions.senchabot.com/tr/setup/chat-poll)** — Sohbet numara yazarak oy verir, barlar canlı dolar, sonunda kazanan çıkar.
- **[İzleyici Sırası](https://extensions.senchabot.com/tr/setup/viewer-queue)** — İzleyiciler seninle oynamak için !join yazarak sıraya girer, modların da onları !next ile oyuna çağırır.
- **[Öne Çıkan Mesaj](https://extensions.senchabot.com/tr/setup/featured-message)** — Twitch, Kick ya da TikTok LIVE sohbetinden bir izleyicinin mesajını ya da sorusunu ekrana çıkar.
- **[Çekiliş](https://extensions.senchabot.com/tr/setup/raffle)** — İzleyiciler !join yazarak katılır; sen kazananı tek tıkla ya da çarkı çevirerek seçer, listeyi Excel'e aktarırsın.
- **[Subathon Timer](https://extensions.senchabot.com/tr/setup/subathon-timer)** — Abonelik, hediye abonelik, Bits, Kicks ve TikTok hediyeleri geldikçe uzayan bir geri sayım. Can barı, saat ya da halka.
- **[Sayaç](https://extensions.senchabot.com/tr/setup/counter)** — Yayınında galibiyetler, mağlubiyetler ya da istediğin her sayı. Modların sohbetten değiştirir.
- **[Hedef Listesi](https://extensions.senchabot.com/tr/setup/goal-list)** — Modlarının sohbetten tamamlandı diye işaretlediği abone, Bits, Kicks ve takipçi hedefleri.
- **[OBS Bridge](https://extensions.senchabot.com/tr/setup/obs-bridge)** — OBS sahnelerini değiştir, kaynakları göster, gizle ve sessize al, IRL yayınını chatten yönet. İndirme ve giriş gerektirmez.
- **[Çark](https://extensions.senchabot.com/tr/setup/spin-wheel)** — İzleyiciler çarkı sohbetten !spin ile çevirir. Giriş gerekmez.
- **[Görev Listesi](https://extensions.senchabot.com/tr/setup/task-list)** — Co-working yayınları için görev listesi: sohbetin !task ile ekler, !done ile tamamlar.
- **[Yayın Geri Sayımı](https://extensions.senchabot.com/tr/setup/stream-countdown)** — Başlangıç, mola ve bitiş sahnelerin için süreye ya da saate göre bir geri sayım.
- **[Pomodoro Sayacı](https://extensions.senchabot.com/tr/setup/pomodoro)** — Ders ve co-working yayınları için kendiliğinden sırayla gelen odak turları ve molalar. Modların sohbetten !pomo ile duraklatır, sıradakine geçer ve baştan başlatır.
- **[Klip Tekrarı](https://extensions.senchabot.com/tr/setup/clip-replay)** — En iyi kliplerin döngüde: sohbet üç klipten sıradakini seçer. Kick klipleri giriş istemez. Twitch klipleri için Dashboard'dan Senchabot girişi gerekir. TikTok'ta klip yok ama TikTok LIVE izleyicilerin de oy verir.
