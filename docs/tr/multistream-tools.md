---
title: "Ücretsiz Multistream Araçları: OBS, Streamlabs ve Daha Fazlası"
description: Twitch, Kick ve TikTok LIVE için ücretsiz multistream araçları. Tek sohbet kutusu, uyarılar, hedefler ve anketler; OBS, Streamlabs ve her tarayıcı kaynağında.
faqSection: Sıkça sorulan sorular
extensionsSchema: true
---

# Ücretsiz Multistream Araçları: OBS, Streamlabs ve Daha Fazlası

**[Senchabot Extensions](https://extensions.senchabot.com/tr)**, **Twitch, Kick ve TikTok LIVE** için 40 ücretsiz multistream overlay'i ve aracıdır. Her biri tek bir tarayıcı kaynağı URL'sidir ve bütün sohbetlerini aynı anda dinler. Böylece tek bir sohbet kutusu, tek bir uyarı kutusu ya da tek bir anket yayın yaptığın her platformu kapsar. **OBS Studio, Streamlabs Desktop, XSplit, vMix, Lightstream, PRISM Live Studio** ve tarayıcı kaynağı olan her yayın programında çalışır. İndirecek bir şey yok, filigran yok ve çoğu giriş istemez.

## Çoklu yayın kurulumunda neler gerekir

Çoklu yayın (multistream), aynı anda birden fazla platformda yayın yapmaktır. Bunun için iki tür araç gerekir:

| İş | Bunu yapan |
| --- | --- |
| Görüntünü her platforma göndermek | Restream ya da Streamlabs Multistream gibi bir yeniden yayın hizmeti veya OBS'e ek çıkış ekleyen bir eklenti |
| Her platformun sohbetini ve desteğini yayınına geri getirmek | **Senchabot Extensions**: tek sohbet kutusu, tek uyarı kutusu, ortak hedefler, anketler ve sohbet oyunları |

Senchabot görüntünü hiçbir yere göndermez. Bu yüzden zaten kullandığın çoklu yayın hizmeti ya da eklentiyle birlikte çalışır.

## OBS, Streamlabs ve diğer programlarda çalışır

Her extension bir web sayfasıdır. Yayında web sayfası gösterebilen her yayın programı onu kullanabilir.

| Yayın programı | URL'nin gittiği yer |
| --- | --- |
| OBS Studio | Tarayıcı Kaynağı; sohbet yuvası ve OBS Bridge için Özel Tarayıcı Yuvası |
| Streamlabs Desktop | Browser Source |
| XSplit, vMix, Lightstream, PRISM Live Studio | Programın tarayıcı ya da web sayfası kaynağı |

1. Extension'ın kurulum sayfasını [extensions.senchabot.com](https://extensions.senchabot.com/tr) üzerinde aç ve Twitch ile Kick kanal adlarını yaz.
2. Bir preset ve istediğin seçenekleri seç. Canlı önizleme yayında ne görüneceğini gösterir.
3. URL'yi kopyala ve tarayıcı kaynağı olarak ekle. Kullanılacak boyut kurulum sayfasında yazar.

Yalnızca OBS Bridge, OBS Studio'nun kendisini ister: sahneleri ve kaynakları OBS Studio 28 ve sonrasında yerleşik gelen obs-websocket üzerinden değiştirir.

## Bütün sohbetler tek overlay'de

- **Twitch ve Kick** doğrudan herkese açık sohbetinden okunur. Kanal adlarını yazman yeter, bağlanacak bir hesap yok.
- **TikTok LIVE**, Senchabot'un TikTok botu üzerinden gelir, çünkü tarayıcılar TikTok LIVE'ı okuyamaz. TikTok kanalını [Senchabot Dashboard](https://senchabot.com) üzerinden bağla ve extension'ı oradaki Araçlar sayfasından aç. TikTok hediyeleri coin değerleriyle Bits ve Kicks gibi sayılır, TikTok aboneliği de Twitch aboneliği gibi sayılır.
- **YouTube**: Sohbet Kutusu YouTube sohbetini şimdiden gösteriyor. Diğer extension'lar için YouTube desteği planlanıyor.
- `!join`, `!spin`, `!tug` ya da `!atla` gibi sohbet komutları, izleyicilerin ve modların hangi sohbetteyse oradan çalışır.

## Araçlar

40'ının hepsi Twitch ve Kick ile çalışır, 32'si TikTok LIVE ile de.

### Sohbet

| Extension | Ne yapar | TikTok LIVE |
| --- | --- | --- |
| [Sohbet Kutusu](https://extensions.senchabot.com/tr/setup/chat-widget) | Twitch, Kick, TikTok LIVE ve YouTube sohbeti tek kutuda, 7TV, BTTV ve FFZ emote'larıyla | Evet |
| [Emote Duvarı](https://extensions.senchabot.com/tr/setup/emote-wall) | Sadece emote'tan oluşan mesajlar ekranında uçuşur | Hayır |
| [Emote Kombosu](https://extensions.senchabot.com/tr/setup/emote-combo) | Sohbet aynı emote'u art arda atınca bir kombo sayacı çıkar | Hayır |
| [İlk Mesaj Karşılama](https://extensions.senchabot.com/tr/setup/first-chatter) | Sohbete ilk kez yazan her izleyiciyi adıyla karşılar | Evet |
| [Ban Çekici](https://extensions.senchabot.com/tr/setup/ban-hammer) | Bir mod birini banlayınca ya da susturunca yayında bir çekiç iner | Hayır |
| [Öne Çıkan Mesaj](https://extensions.senchabot.com/tr/setup/featured-message) | Bir izleyicinin mesajını ya da sorusunu ekrana çıkarır | Evet |

### Uyarılar ve destek

| Extension | Ne yapar | TikTok LIVE |
| --- | --- | --- |
| [Yayın Uyarıları](https://extensions.senchabot.com/tr/setup/stream-alerts) | Her abonelik, hediye, cheer, Kicks, TikTok hediyesi ve raid için sesli, animasyonlu bir uyarı | Evet |
| [Etkinlik Listesi](https://extensions.senchabot.com/tr/setup/event-list) | Bütün sohbetlerinden gelen son destekler tek listede | Evet |
| [Destekçi Sıralaması](https://extensions.senchabot.com/tr/setup/top-supporters) | Platformlar arasında en çok hediye ve cheer gönderenler | Evet |
| [Kapanış Jeneriği](https://extensions.senchabot.com/tr/setup/end-credits) | Destek veren ve sohbet eden herkes için film tarzı bir jenerik | Evet |
| [Hype Ölçer](https://extensions.senchabot.com/tr/setup/hype-meter) | Destekler, hype sürdükçe seviye atlayan bir barı doldurur | Evet |
| [Sub Sprout](https://extensions.senchabot.com/tr/setup/sub-growing-plant) | Her yeni abonelikle büyüyen bir bitki | Evet |
| [Hediye Menüsü](https://extensions.senchabot.com/tr/setup/gift-menu) | Hediye aboneliklerin karşılığını gösteren menün, hediye edenin adıyla yanar | Hayır |

### Hedefler ve zamanlayıcılar

| Extension | Ne yapar | TikTok LIVE |
| --- | --- | --- |
| [Abone Hedefi](https://extensions.senchabot.com/tr/setup/sub-goal) | Abonelik ve hediye aboneliklerle dolan bir hedef barı | Evet |
| [Takipçi Hedefi](https://extensions.senchabot.com/tr/setup/follower-goal) | Yeni takiplerle dolan bir hedef barı; Senchabot Dashboard'dan açılır | Evet |
| [Bits & Kicks Hedefi](https://extensions.senchabot.com/tr/setup/bits-goal) | Bits, Kicks ve TikTok hediyeleriyle dolan bir hedef barı | Evet |
| [Destek Hedefi](https://extensions.senchabot.com/tr/setup/support-goal) | Aboneliklerin, Bits'in ve Kicks'in birlikte doldurduğu tek bir hedef barı | Evet |
| [Hedef Listesi](https://extensions.senchabot.com/tr/setup/goal-list) | Modlarının sohbetten işaretlediği birkaç hedef | Evet |
| [Subathon Timer](https://extensions.senchabot.com/tr/setup/subathon-timer) | Destek geldikçe uzayan bir geri sayım | Evet |
| [Sayaç](https://extensions.senchabot.com/tr/setup/counter) | Galibiyetler, mağlubiyetler ya da istediğin her sayı; sohbetten değişir | Evet |
| [Yayın Geri Sayımı](https://extensions.senchabot.com/tr/setup/stream-countdown) | Başlangıç, mola ve bitiş sahnelerin için bir geri sayım | Evet |
| [Pomodoro Sayacı](https://extensions.senchabot.com/tr/setup/pomodoro) | Ders ve co-working yayınları için sırayla gelen odak turları ve molalar | Evet |

### Sohbet oyunları ve izleyici araçları

| Extension | Ne yapar | TikTok LIVE |
| --- | --- | --- |
| [Sohbet Anketi](https://extensions.senchabot.com/tr/setup/chat-poll) | Sohbet numara yazarak oy verir | Evet |
| [İzleyici Sırası](https://extensions.senchabot.com/tr/setup/viewer-queue) | İzleyiciler seninle oynamak için `!join` yazar, modların `!next` ile çağırır | Evet |
| [Çekiliş](https://extensions.senchabot.com/tr/setup/raffle) | İzleyiciler bir komutla katılır; sen kazananı tek tıkla ya da çarkla seçer, listeyi Excel'e aktarırsın | Evet |
| [Çark](https://extensions.senchabot.com/tr/setup/spin-wheel) | İzleyiciler çarkı `!spin` ile çevirir | Evet |
| [Halat Çekme](https://extensions.senchabot.com/tr/setup/tug-of-war) | İki sohbet, abonelerinle diğer herkes ya da iki takım halat çeker | Evet |
| [Paraşüt Atlayışı](https://extensions.senchabot.com/tr/setup/parachute-jump) | `!atla` komutuyla oynanan oyun: izleyiciler paraşütle hareketli platforma iner, `!jump` da çalışır | Evet |
| [Görev Listesi](https://extensions.senchabot.com/tr/setup/task-list) | Sohbetin `!task` ile doldurduğu bir co-working görev listesi | Evet |
| [Klip Tekrarı](https://extensions.senchabot.com/tr/setup/clip-replay) | En iyi kliplerin döngüde, sıradakini sohbet oylar | Evet, oylama için |

### Sahne ve IRL

| Extension | Ne yapar | TikTok LIVE |
| --- | --- | --- |
| [Sosyal Medya](https://extensions.senchabot.com/tr/setup/socials) | Sosyal medya hesaplarını sırayla gösterir | Hayır |
| [Komut Döngüsü](https://extensions.senchabot.com/tr/setup/command-rotator) | Sohbet komutlarını (`!discord` gibi) sırayla gösterir | Hayır |
| [Şimdi Çalıyor](https://extensions.senchabot.com/tr/setup/now-playing) | Dinlediğin şarkı, Last.fm üzerinden | Hayır |
| [Yayın Çerçeveleri](https://extensions.senchabot.com/tr/setup/stream-frames) | Kameran, sohbetin ve ekranın için hazır çerçeveler | Hayır |
| [Alt Bant](https://extensions.senchabot.com/tr/setup/lower-thirds) | Adını ve konuyu gösteren animasyonlu bir bant | Evet |
| [Kar Yağışı](https://extensions.senchabot.com/tr/setup/snowfall) | Yağan, biriken ve eriyen kar, yanında bir yılbaşı ağacıyla | Evet |
| [Evcil Hayvanlar](https://extensions.senchabot.com/tr/setup/pets) | Kamp ateşinin başında, izleyicilerin Bits ve Kicks ile beslediği kediler | Evet |
| [IRL HUD Overlay](https://extensions.senchabot.com/tr/setup/irl-hud) | IRL yayınlar için görevli ve mini haritalı, oyun tarzı bir HUD | Evet |
| [Hava Durumu](https://extensions.senchabot.com/tr/setup/weather) | Seçtiğin her yerin canlı hava durumu | Evet |
| [OBS Bridge](https://extensions.senchabot.com/tr/setup/obs-bridge) | OBS sahnelerini ve kaynaklarını sohbetten değiştir | Evet |

## Bütün yayını tek yerden yönet

Overlay'ler çoklu yayın kurulumunun bir yarısı. Gerisini de Senchabot tek bir ücretsiz hesapla karşılar:

- **[Yayın Yöneticisi](/tr/stream-manager).** Twitch, Kick, YouTube ve TikTok LIVE chat'i tek pencerede. Tek bir mesajı Twitch, Kick ve YouTube'a birlikte gönder, üçünde de moderasyon yap, Twitch ve Kick başlığını birlikte değiştir; TikTok LIVE chat'ini, izleyicilerini, takiplerini ve hediyelerini de takip et.
- **[Dinamik Overlay](/tr/dynamic-overlay).** Her tuval için tek bir OBS tarayıcı kaynağı; sen ve modların canlı doldurursunuz: YouTube videoları, Kick klipleri, görseller, yazılar ve bu widget'lar. Twitch, Kick ve YouTube için yatay, TikTok LIVE ve YouTube Shorts için dikey tuval var; yatay ve dikey yayın aynı anda yürür.
- **[Coin ekonomisi](/tr/coin-economy).** Twitch ve Kick chat'lerin için sadakat puanları: izleyiciler chat'e yazdıkça coin kazanır, mağazanda ya da görevlerde harcar.

## Ücretsiz, kurulacak bir şey yok

- **Ücretsiz, filigran yok.** Önizlemede ne görüyorsan yayında da o çıkar.
- **İndirecek bir şey yok.** Her extension bir web sayfasıdır, ayarları da URL'sinde durur.
- **Başlamak için hesap gerekmez.** Twitch ve Kick için kanal adların yeter. Ücretsiz bir Senchabot hesabı yalnızca takipler, YouTube sohbeti, TikTok LIVE ve Klip Tekrarı'ndaki Twitch klipleri için gerekir.

## Sıkça sorulan sorular

### OBS için en iyi ücretsiz multistream araçları hangileri?

Çoklu yayın kurulumunda iki şey gerekir: görüntünü her platforma gönderen bir yol, örneğin bir yeniden yayın hizmeti ya da OBS'e ek çıkış ekleyen bir eklenti, bir de her platformun sohbetini okuyan overlay'ler. Senchabot Extensions ikinci kısmı ücretsiz karşılar: Twitch, Kick ve TikTok LIVE için her biri tek bir tarayıcı kaynağı URL'siyle çalışan 40 overlay ve araç.

### Senchabot Extensions Streamlabs Desktop'ta çalışır mı?

Evet. Extension'ın URL'sini Streamlabs Desktop'a, OBS Studio'daki gibi Browser Source olarak ekle. Tek istisna OBS Bridge: OBS Studio'yu obs-websocket üzerinden yönetir.

### Twitch, Kick ve TikTok LIVE sohbetini tek overlay'de gösterebilir miyim?

Evet. Sohbet Kutusu Twitch, Kick, TikTok LIVE ve YouTube sohbetini 7TV, BTTV ve FFZ emote'larıyla birlikte gösterir. Twitch ve Kick için kanal adların yeter. TikTok LIVE için TikTok kanalını Senchabot Dashboard üzerinden bağlaman gerekir.

### Uyarılar ve hedefler her platformdan gelen desteği sayar mı?

Evet. Abonelikler, hediye abonelikler, Bits, Kicks ve TikTok hediyeleri Yayın Uyarıları'nda, hedeflerde, Subathon Timer'da ve Hype Ölçer'de sayılır. TikTok hediyeleri coin değerleriyle Bits ve Kicks gibi sayılır, TikTok aboneliği de Twitch aboneliği gibi sayılır.

### YouTube desteği var mı?

Sohbet Kutusu YouTube sohbetini bugün de gösteriyor. Diğer extension'lar için YouTube desteği planlanıyor.

### Gerçekten ücretsiz mi?

Evet. Ücret yok, filigran yok, indirecek bir şey yok. Twitch ve Kick için kanal adların yeter; ücretsiz bir Senchabot hesabı yalnızca takipler, YouTube sohbeti, TikTok LIVE ve Klip Tekrarı'ndaki Twitch klipleri için gerekir.

### Modlarım araçları her sohbetten yönetebilir mi?

Evet. Modların İzleyici Sırası'nda `!next` ya da Halat Çekme'de `!tug` gibi komutları Twitch, Kick ya da TikTok LIVE sohbetinden çalıştırır. OBS Bridge ise yalnızca listene eklediğin kişilerin komutlarını alır, TikTok LIVE'dan da yalnızca seninkileri.

## İlgili sayfalar

- [Ücretsiz multistream araçları: extensions sitesindeki adım adım rehber](https://extensions.senchabot.com/tr/guides/multistream-tools)
- [Bütün Senchabot Extensions](/tr/extensions)
- [TikTok LIVE overlay rehberi](https://extensions.senchabot.com/tr/guides/tiktok-live-overlays)
- [OBS'e tarayıcı kaynağı ekleme](https://extensions.senchabot.com/tr/guides/obs-browser-source)
- [Twitch ve Kick sohbeti tek overlay'de](https://extensions.senchabot.com/tr/guides/twitch-kick-chat-overlay)
