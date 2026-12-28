---
title: Sohbet botu, uyarılar ve overlay'ler için rehber
description: "Senchabot'u Twitch, Kick, Discord, Telegram, YouTube ve TikTok'ta kullanmayı öğren: komutlar, zamanlayıcılar, yayın uyarıları, coinler ve overlay'ler."
---

# Giriş

Senchabot, içerik üreticileri için çok amaçlı bir bottur. Farklı platformlardaki topluluklarını tek bir [panelde](https://senchabot.com) toplar:

- **Twitch ve Kick**: sistem ve özel komutlar, zamanlayıcılar, moderasyon, şarkı istekleri, sadakat puanlı [coin ekonomisi](/tr/coin-economy) ve [Yayın Yöneticisi](/tr/stream-manager).
- **Discord**: Twitch, Kick, YouTube ve TikTok için yayın duyuruları, komutlar ve hatırlatıcılar.
- **YouTube**: videoların, Shorts'ların ve canlı yayınların için Discord duyuruları. YouTube chat'in Sohbet Kutusu overlay'inde ve [Yayın Yöneticisi](/tr/stream-manager)'nde görünür; orada mesaj da gönderir, moderasyon da yaparsın. [Dinamik Overlay](/tr/dynamic-overlay) YouTube videolarını, Shorts'ları ve canlı yayınları yayınında oynatır. YouTube sohbet komutlarının tamamı yakında geliyor.
- **TikTok LIVE**: sohbetin, hediyelerin, aboneliklerin, takiplerin ve paylaşımların Senchabot overlay'lerinde. [Yayın Yöneticisi](/tr/stream-manager) TikTok LIVE chat'ini, izleyici sayısını, takipleri ve hediyeleri gösterir; [Dinamik Overlay](/tr/dynamic-overlay)'de dikey yayınlar için dikey tuvaller var; canlı yayınların da Discord ve Telegram'da duyurulur. Sohbet komutları yakında geliyor.
- **Telegram** (beta): gruplarında Twitch, Kick ve TikTok yayın duyuruları ve yerleşik sohbet komutları. Ayrıntılar için [Telegram botu](https://senchabot.com/telegram-bot).
- **[Yayın Yöneticisi](/tr/stream-manager)**: Twitch, Kick, YouTube ve TikTok LIVE chat'i tek pencerede; giriş yaparak ya da yapmadan.
- **[Dinamik Overlay](/tr/dynamic-overlay)**: senin ve modlarının video, görsel, yazı ve widget'larla canlı doldurduğu tek bir OBS tarayıcı kaynağı.
- **[Coin ekonomisi](/tr/coin-economy)**: Twitch ve Kick için sadakat puanları; mağaza, görevler ve yayın hedefleriyle.
- **[Extensions](/tr/extensions)**: Twitch, Kick ve TikTok LIVE için 40 ücretsiz OBS overlay'i ve aracı.

Ücretsiz OBS widget'ları ve araçları — sohbet yer paylaşımı, geri sayımlar, hedefler, anketler ve daha fazlası — [Senchabot Extensions](https://extensions.senchabot.com/tr) adresinde. Giriş gerekmez; bir widget seç, tarayıcı kaynağı URL'sini OBS'e kopyala ve Twitch ya da Kick sohbetinden kontrol et.

<style src="@theme/custom.css" scoped></style>
<div>
  <a class="content-ref-s" href="/tr/extensions">
    <span class="ref-details-s">
      <span class="content-ref-page-title-s">Extensions / Ücretsiz OBS Widget'ları</span>
    </span>
    <svg style="width:32px;height:32px;" viewBox="0 0 20 20" class="content-ref-svg" aria-hidden="true"><path fill="currentColor" d="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z"></path></svg>
  </a>
</div>

<style src="@theme/custom.css" scoped></style>
<div>
  <a class="content-ref-s" href="/twitch-bot/getting-started">
    <span class="ref-details-s">
      <span class="content-ref-page-title-s">Twitch / Başlamadan Önce</span>
    </span>
    <svg style="width:32px;height:32px;" viewBox="0 0 20 20" class="content-ref-svg" aria-hidden="true"><path fill="currentColor" d="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z"></path></svg>
  </a>
</div>

<style src="@theme/custom.css" scoped></style>
<div>
  <a class="content-ref-s" href="/discord-bot/getting-started">
    <span class="ref-details-s">
      <span class="content-ref-page-title-s">Discord / Başlamadan Önce</span>
    </span>
    <svg style="width:32px;height:32px;" viewBox="0 0 20 20" class="content-ref-svg" aria-hidden="true"><path fill="currentColor" d="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z"></path></svg>
  </a>
</div>

<style src="@theme/custom.css" scoped></style>
<div>
  <a class="content-ref-s" href="/kick-bot/getting-started">
    <span class="ref-details-s">
      <span class="content-ref-page-title-s">Kick / Başlamadan Önce</span>
    </span>
    <svg style="width:32px;height:32px;" viewBox="0 0 20 20" class="content-ref-svg" aria-hidden="true"><path fill="currentColor" d="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z"></path></svg>
  </a>
</div>

<style src="@theme/custom.css" scoped></style>
<div>
  <a class="content-ref-s" href="/tr/multistream-tools">
    <span class="ref-details-s">
      <span class="content-ref-page-title-s">Multistream Araçları / OBS ve Streamlabs İçin Ücretsiz</span>
    </span>
    <svg style="width:32px;height:32px;" viewBox="0 0 20 20" class="content-ref-svg" aria-hidden="true"><path fill="currentColor" d="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z"></path></svg>
  </a>
</div>

<style src="@theme/custom.css" scoped></style>
<div>
  <a class="content-ref-s" href="/tr/stream-manager">
    <span class="ref-details-s">
      <span class="content-ref-page-title-s">Yayın Yöneticisi / Twitch, Kick, YouTube ve TikTok LIVE</span>
    </span>
    <svg style="width:32px;height:32px;" viewBox="0 0 20 20" class="content-ref-svg" aria-hidden="true"><path fill="currentColor" d="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z"></path></svg>
  </a>
</div>

<style src="@theme/custom.css" scoped></style>
<div>
  <a class="content-ref-s" href="/tr/dynamic-overlay">
    <span class="ref-details-s">
      <span class="content-ref-page-title-s">Dinamik Overlay / Canlı Değiştirdiğin OBS Kaynağı</span>
    </span>
    <svg style="width:32px;height:32px;" viewBox="0 0 20 20" class="content-ref-svg" aria-hidden="true"><path fill="currentColor" d="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z"></path></svg>
  </a>
</div>

<style src="@theme/custom.css" scoped></style>
<div>
  <a class="content-ref-s" href="/tr/coin-economy">
    <span class="ref-details-s">
      <span class="content-ref-page-title-s">Coin Ekonomisi / Twitch ve Kick için Sadakat Puanları</span>
    </span>
    <svg style="width:32px;height:32px;" viewBox="0 0 20 20" class="content-ref-svg" aria-hidden="true"><path fill="currentColor" d="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z"></path></svg>
  </a>
</div>
