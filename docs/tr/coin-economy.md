---
title: "Coin Ekonomisi: Twitch ve Kick Sadakat Puanları"
description: "Senchabot'un coin ekonomisi, Twitch ve Kick izleyicilerine chat'e yazdıkça sadakat puanı kazandırır: !coin, mağaza, görevler ve yayın hedefleri. Ücretsiz."
faqSection: Sıkça sorulan sorular
---

# Coin Ekonomisi (Sadakat Puanları)

Senchabot'un **coin ekonomisi**, **Twitch** ve **Kick** için ücretsiz bir sadakat puanı sistemidir. İzleyiciler yalnızca chat'e yazarak coin kazanır. Bakiyelerini `!coin` ile görür, birbirlerine coin gönderir, mağazandan eşya alır ve coin harcayıp sana görev gönderirler. Yayın hedefleri de bütün chat'e bonus coin dağıtır.

İki platformda da aynı şekilde çalışır; Senchabot kanalının dilinde yanıt verir.

## Nasıl açılır

Coin ekonomisi sen açana kadar kapalıdır.

- **Chat'ten:** kendi chat'ine `!coin` yaz. `!coin disable` kapatır, `!coin enable` yeniden açar.
- **Panelden:** **Panel → Twitch** ya da **Kick → `<kanal>` → Ayarlar**, **Oyunlaştırılmış Coin/Puan Ekonomisi (Sadakat Puanları)** anahtarı.

## İzleyiciler nasıl coin kazanır

- Bir izleyicinin ilk chat mesajı bakiyesini 1 coin ile açar. Kimsenin bir şeye katılması gerekmez.
- Sonraki her chat mesajı bir coin kazandırır; bekleme süresi dolmadan yenisi eklenmez. Sen değiştirmedikçe bekleme süresi 5 saniyedir.
- Yayının bir hedefe ulaştığında, o yayında chat'e yazan herkes bir bonus alır: **topluluk hediyesi**.

Kendi mesajların coin kazandırmaz. Sen coin'i yayın hedeflerinden kazanırsın.

## İzleyici komutları

| Komut | Ne yapar |
| --- | --- |
| `!coin` | Bakiyeni gösterir |
| `!coin @kullanıcı` | Başka birinin bakiyesini gösterir |
| `!coin give @kullanıcı <miktar>` | Coin'lerinin bir kısmını başka bir izleyiciye gönderir |
| `!coin shop` | Mağazadaki eşyaları ve fiyatlarını listeler |
| `!coin buy <eşya> [adet]` | Mağazadan eşya alır |
| `!quest <görev>` | Görev ücretini ödeyip yayıncıya bir görev gönderir |
| `!coin milestone` | Kanalın yayın hedeflerini listeler |

## Yayıncı ve moderatör komutları

| Komut | Ne yapar |
| --- | --- |
| `!coin cooldown <saniye>` | Bir chat mesajının ne sıklıkla coin kazandıracağını ayarlar |
| `!coin shop add <eşya> <fiyat>` | Mağazaya eşya ekler. Eşya adı tek kelimedir |
| `!coin shop del <eşya>` | Bir eşyayı kaldırır |
| `!coin quest price <miktar>` | Bir görevin ücretini belirler. Başlangıçta 50'dir |
| `!coin quest block @kullanıcı` | Bir izleyicinin görev göndermesini engeller. `unblock` yeniden izin verir |
| `!coin milestone set <tür> <eşik> <coin> [topluluk coin'i]` | Bir yayın hedefi ekler ya da değiştirir |
| `!coin milestone del <tür> <eşik>` | Bir yayın hedefini kaldırır |
| `!coin milestone reset` | Aşağıdaki hedeflere geri döner |
| `!coin enable`, `!coin disable` | Coin ekonomisini açar ya da kapatır |

## Mağaza

İzleyicilerinin alabileceği şeyleri fiyatlarıyla ekle: `!coin shop add su 100`. İzleyiciler listeyi `!coin shop` ile görür, `!coin buy su` ile alır. Senchabot coin'leri düşer ve satın almayı chat'te duyurur; alınan şeyi sen yaparsın.

## Görevler

Görev, bir izleyicinin coin ödeyerek senden istediği bir iştir: `!quest bir eli sadece tabancayla oyna`. Görev ücreti izleyicinin bakiyesinden seninkine geçer ve Senchabot bunu chat'te duyurur. [IRL HUD Overlay](/tr/extensions) panelden açıldıysa, ücreti ödenen görev yayındaki HUD'un görev listesine de düşer.

## Yayın hedefleri

Yayın bir hedefe ulaştığında sen coin kazanırsın, o yayında chat'e yazan her izleyici de topluluk hediyesini alır. Bir kanal şu hedeflerle başlar:

| Tür | Ne zaman | Senin kazancın | Topluluk hediyesi |
| --- | --- | --- | --- |
| `uptime` | Yayında 30 dakika, 1, 2, 3, 5 ve 8 saat | 50 ile 1.000 arası | 5 ile 100 arası |
| `chat` | 100, 500, 1.000, 2.500 ve 5.000 mesaj | 25 ile 1.000 arası | 5 ile 100 arası |
| `follow` | 5, 10 ve 25 yeni takipçi | 50 ile 250 arası | 10 ile 50 arası |
| `sub` | 1, 5 ve 10 abonelik | 50 ile 500 arası | 10 ile 50 arası |
| `raid` | Gelen bir raid | 50 | 10 |

Hedefleri chat'ten değiştirirsin: `!coin milestone set uptime 60 200 20`, yayında 60 dakikayı doldurduğunda sana 200, diğer herkese 20 coin verir.

## Coin'lerine ad ver

Kanal ayarlarında, coin ekonomisi anahtarının altındaki **Coin Adı**, coin'lerinin chat'teki adını belirler; en fazla 20 karakter. Ad olarak "yaprak" yazarsan Senchabot "bakiyen: 25 yaprak" der. Boş bırakırsan botun kendi kelimesi kalır.

## Sıkça sorulan sorular

### Senchabot'ta Twitch ve Kick için sadakat puanı sistemi var mı?

Evet. Coin ekonomisini açtığında izleyiciler yalnızca chat'e yazarak coin kazanır. Bakiyelerini `!coin` ile görür, `!coin give` ile birbirlerine coin gönderir, `!coin shop` ve `!coin buy` ile eşya alır, `!quest` ile coin harcayıp sana görev gönderirler.

### İzleyicilerin katılması ya da kaydolması gerekiyor mu?

Hayır. Bir izleyicinin ilk chat mesajı bakiyesini açar. Hiçbir yere giriş yapmazlar.

### İzleyiciler ne kadar hızlı coin kazanır?

Her chat mesajı bir coin kazandırır; izleyici başına en fazla 5 saniyede bir. Bunu sen ya da bir moderatör `!coin cooldown` ile değiştirir. Yayın hedefleri de chat'e yazan herkese bonus ekler.

### İzleyiciler coin'lerini neye harcayabilir?

`!coin shop add` ile eklediğin mağaza eşyalarına ve `!quest` ile sana gönderdikleri görevlere. `!coin give` ile birbirlerine de coin verebilirler.

### Coin'lerin adını değiştirebilir miyim?

Evet. Kanal ayarlarında "yaprak" ya da "altın" gibi bir Coin Adı belirle; Senchabot chat'te onu kullanır.

### Coin ekonomisi ücretsiz mi?

Evet. Twitch ve Kick'te Senchabot'un ücretsiz planına dahildir.

## İlgili sayfalar

- [Twitch komutları](/tr/twitch-bot/commands) ve [Kick komutları](/tr/kick-bot/commands)
- [Yayın Yöneticisi](/tr/stream-manager): Twitch, Kick, YouTube ve TikTok LIVE chat'i tek pencerede.
- [Extensions](/tr/extensions): ücretsiz OBS overlay'leri ve araçları.
