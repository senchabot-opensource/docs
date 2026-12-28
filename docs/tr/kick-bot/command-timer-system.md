---
title: Kick sohbeti için komut zamanlayıcı kurun
description: Senchabot, Discord bağlantınız gibi bir komutu Kick sohbetinize belirlediğiniz aralıkla yazsın. Zamanlayıcıyı panelden kurarsınız, ikisi ücretsizdir.
---

# Kick Botu — Komut Zamanlayıcı Sistemi <Badge type="warning" text="NEW" />

Komut zamanlayıcı, seçtiğiniz bir [özel komutu](/tr/kick-bot/custom-commands) belirlediğiniz aralıkla sohbete tekrar tekrar yazar. Kick'te zamanlayıcılar sohbet komutlarıyla değil, panelden kurulur.

## Komut Zamanlayıcı Ekleme

1. [Panelde](https://senchabot.com/dashboard) Kick kanalınızı açıp **Zamanlayıcılar** sayfasına gidiniz.
2. **Oluştur** düğmesine tıklayınız.
3. **Komut Adı** alanına komutu yazınız, örneğin `su-ic`.
4. **Aralık** alanına ne sıklıkla çalışacağını yazınız, örneğin `30m` veya `1h`.
5. **Etkin** seçeneğini açık bırakıp **Gönder** düğmesine tıklayınız.

Bu komut henüz yoksa **Komut İçeriği** alanı açılır. Komutun metnini oraya yazıp **Komut ve Zamanlayıcı Oluştur** düğmesine tıklayınız.

::: details Örnek Sonuç

```
Senchabot (08:00 AM): Su içmeyi unutma!
Senchabot (08:30 AM): Su içmeyi unutma!
Senchabot (09:00 AM): Su içmeyi unutma!
Senchabot (09:30 AM): Su içmeyi unutma!
```
:::

::: info Bilgilendirme

- Ücretsiz olarak en fazla **2 komut zamanlayıcısı** oluşturabilirsiniz. Başka yayıncıları Senchabot'a davet ettikçe bu sınır yükselir.
- Aralık **1 dakika** ile **24 saat** arasında olabilir.
- Zamanlayıcı yalnızca son çalışmasından bu yana sohbete en az **10 mesaj** yazıldıysa çalışır, böylece boş sohbete yazmaz.
:::

## Komut Zamanlayıcı Silme

**Zamanlayıcılar** sayfasında zamanlayıcının yanındaki **Sil** düğmesine tıklayınız. Zamanlayıcıyı silmeden durdurmak için **Durum** anahtarını kapatınız.

## Zamanlayıcı Komutlarına Erişim

**Zamanlayıcılar** sayfası tüm zamanlayıcılarınızı durumu, adı, aralığı ve platformlarıyla listeler.
