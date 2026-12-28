---
outline: [2, 4]
title: Discord'da Twitch, Kick ve TikTok yayın duyurusu
description: Bir Twitch, Kick veya TikTok yayıncısı yayına girince Discord sunucunuzda duyurun. Kanalı seçin, kendi mesajınızı yazın ve kategoriye göre filtreleyin.
---

# Discord Botu — Canlı Yayın Duyuruları <Badge type="warning" text="NEW"/>

## Twitch Yayın ve Yayıncı Özel Ayarları

### Yayıncı Ekleme
<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-twitch streamer"
    optionPillKey="twitch-username-or-url"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-twitch streamer"
    optionPillKey="twitch-username-or-url"
    optionPillValue="senchabot"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true"  profile="user" :command="true">set-twitch streamer
            </DiscordInteraction>
        </template>
        <DiscordMarkdown>
        `senchabot` kullanıcı adlı Twitch yayıncısının yayın duyuruları `twitch-streams` isimli yazı kanalı için aktif edildi.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

::: info Bilgilendirme

Twitch yayıncısı eklerken daha önce `/set-twitch announcement default-channel` komutuyla varsayılan duyuru kanalı eklemiş olmalı veya isteğe bağlı kanal adını belirtmelisiniz.
:::

### Duyuru Kanalı Özelleştirme

Yayıncılara özel duyuru kanalı atayabilirsininiz.
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-twitch streamer"
    optionPillKey="twitch-username-or-url"
    optionPillValue="                 "
    optionPillKey2="channel"
    optionPillValue2="                "
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-twitch streamer"
    optionPillKey="twitch-username-or-url"
    optionPillValue="senchabot"
    optionPillKey2="channel"
    optionPillValue2="twitch-streams"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true"  profile="user" :command="true">set-twitch streamer
            </DiscordInteraction>
        </template>
        <DiscordMarkdown>
        `senchabot` kullanıcı adlı Twitch yayıncısının yayın duyuruları `twitch-yayınları` isimli kanal için aktif edildi.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

::: info Bilgilendirme

Yayıncı eklenirken `channel` opsiyonu yazılmazsa yayıncının duyuru mesajları [varsayılan duyuru kanalına](#varsayılan-duyuru-kanalı) gönderilir.
:::

### Özelleştirilmiş Duyuru Mesajı
<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-twitch announcement custom-content"
    optionPillKey="twitch-username-or-url"
    optionPillValue="            "
    optionPillKey2="announcement-content"
    optionPillValue2="            "
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-twitch announcement custom-content"
    optionPillKey="twitch-username-or-url"
    optionPillValue="senchabot"
    optionPillKey2="announcement-content"
    optionPillValue2="{twitch.username}, {stream.category} yayınına başladı! {stream.title} → {twitch.url}"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true"  profile="user" :command="true">set-twitch announcement custom-content
            </DiscordInteraction>
        </template>
        <DiscordMarkdown>
            senchabot kullanıcı adlı Twitch yayıncısı için duyuru mesajı içeriği ayarlandı: `{twitch.username}, {stream.category} yayınına başladı! {stream.title} → {twitch.url}`
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

#### Duyuru Mesajını Kaldırma

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-twitch announcement custom-content"
    optionPillKey="twitch-username-or-url"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-twitch announcement custom-content"
    optionPillKey="twitch-username-or-url"
    optionPillValue="senchabot"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true"  profile="user" :command="true">del-twitch announcement custom-content
            </DiscordInteraction>
        </template>
        <DiscordMarkdown>
            senchabot kullanıcı adlı Twitch yayıncısına özgü yayın duyuru mesajı silindi.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

### Yayıncı Silme

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-twitch streamer"
    optionPillKey="twitch-username-or-url"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-twitch streamer"
    optionPillKey="twitch-username-or-url"
    optionPillValue="senchabot"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true"  profile="user" :command="true">del-twitch streamer
            </DiscordInteraction>
        </template>
        <DiscordMarkdown>
            `senchabot` kullanıcı adlı Twitch streamer veritabanından silindi.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

## Varsayılan Duyuru Kanalı

Twitch yayıncıları eklenirken `channel` opsiyonu girilmediğinde yayıncıların duyuruları varsayılan duyuru kanalında yapılır.

### Kanal Ekleme
<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-twitch announcement default-channel"
    optionPillKey="channel"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-twitch announcement default-channel"
    optionPillKey="channel"
    optionPillValue="twitch-streams"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true"  profile="user" :command="true">set-twitch announcement default-channel
            </DiscordInteraction>
        </template>
        <DiscordMarkdown>
            `twitch-yayınları` isimli kanal varsayılan duyuru kanalı olarak ayarlandı.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

### Kanalı Kaldırma
<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-twitch announcement default-channel"
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-twitch announcement default-channel"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true"  profile="user" :command="true">del-twitch announcement default-channel
            </DiscordInteraction>
        </template>
        <DiscordMarkdown>
            Varsayılan Twitch canlı yayın duyuru kanalı ayarı kaldırıldı.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

## Varsayılan Duyuru Mesajı

### Duyuru Mesajı Ekleme

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-twitch announcement default-content"
    optionPillKey="announcement-content"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-twitch announcement default-content"
    optionPillKey="announcement-content"
    optionPillValue="{twitch.username}, {stream.category} yayınına başladı! {stream.title} → {twitch.url}"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true"  profile="user" :command="true">set-twitch announcement default-content
            </DiscordInteraction>
        </template>
        <DiscordMarkdown>
            Yayın duyuru mesajı içeriği ayarlandı: `{twitch.username}, {stream.category} yayınına başladı! {stream.title} -> {twitch.url}`
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

### Duyuru Mesajını Kaldırma

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-twitch announcement default-content"
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-twitch announcement default-content"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true"  profile="user" :command="true">del-twitch announcement default-content
            </DiscordInteraction>
        </template>
        <DiscordMarkdown>
            Varsayılan yayın duyuru mesajı içeriği kaldırıldı. Özelleştirilmiş duyuru mesajı olmayan yayıncıların duyuruları belirtilen formatta gönderilecektir. `{twitch.username}, {stream.category} yayınına başladı! {stream.title}: {twitch.url}`
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

## Kategori Filtreleri <Badge type="warning" text="NEW"/>

Her duyuru kanalı için yayın kategorisine göre canlı yayın duyurularını filtreleyin. Sunucu başına en fazla **2 kategori filtresi** ayarlayabilirsiniz.

### Kategori Filtresi Ekleme

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-twitch announcement game-category-filter"
    optionPillKey="channel"
    optionPillValue="               "
    optionPillKey2="filter-regex"
    optionPillValue2="               "
    optionPillKey3="condition"
    optionPillValue3="               "
    >
</ApplicationCommands>

**Parametreler:**
- `channel` — **(Zorunlu)** Duyuruların gönderileceği Discord yazı kanalı.
- `filter-regex` — **(Zorunlu)** Yayın kategorisi adı(lar)ıyla eşleşen bir regex deseni. Birden fazla kategori eşleştirmek için `|` kullanın (örn. `Just Chatting|IRL`).
- `condition` — **(Zorunlu)** **matches** (kategori eşleşirse duyur) veya **does not match** (kategori eşleşirse atla) seçeneklerinden birini seçin.

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-twitch announcement game-category-filter"
    optionPillKey="channel"
    optionPillValue="twitch-yayınları"
    optionPillKey2="filter-regex"
    optionPillValue2="Just Chatting"
    optionPillKey3="condition"
    optionPillValue3="matches"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true" profile="user" :command="true">set-twitch announcement game-category-filter</DiscordInteraction>
        </template>
        <DiscordMarkdown>
            `twitch-yayınları` isimli duyuru kanalına atılacak Twitch yayın duyurularının kategori filtresi `Just Chatting` şekilde `matches` olarak ayarlandı.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>

*Yalnızca "Just Chatting" kategorisindeki Twitch yayınları `#twitch-yayınları` kanalında duyurulacaktır.*
:::

::: details Örnek Kullanım (Eşleşmezse)
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-twitch announcement game-category-filter"
    optionPillKey="channel"
    optionPillValue="twitch-yayınları"
    optionPillKey2="filter-regex"
    optionPillValue2="Just Chatting"
    optionPillKey3="condition"
    optionPillValue3="does not match"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true" profile="user" :command="true">set-twitch announcement game-category-filter</DiscordInteraction>
        </template>
        <DiscordMarkdown>
            `twitch-yayınları` isimli duyuru kanalına atılacak Twitch yayın duyurularının kategori filtresi `Just Chatting` şekilde `does not match` olarak ayarlandı.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>

*"Just Chatting" kategorisindeki Twitch yayınları atlanacak; diğer tüm kategoriler `#twitch-yayınları` kanalında duyurulacaktır.*
:::

::: tip Birden Fazla Kategori
Tek bir filtreye `|` (pipe) karakteri kullanarak birden fazla kategori ekleyebilirsiniz, örn. `Just Chatting|IRL|Art`.
:::

### Kategori Filtresini Kaldırma

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-twitch announcement game-category-filter"
    optionPillKey="channel"
    optionPillValue="               "
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-twitch announcement game-category-filter"
    optionPillKey="channel"
    optionPillValue="twitch-yayınları"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true" profile="user" :command="true">del-twitch announcement game-category-filter</DiscordInteraction>
        </template>
        <DiscordMarkdown>
            `twitch-yayınları` isimli yazı kanalı için Twitch yayın duyuru kategori filtrelemesi kaldırıldı.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

## Kick Yayın ve Yayıncı Özel Ayarları

### Yayıncı Ekleme
<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-kick streamer"
    optionPillKey="kick-username-or-url"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-kick streamer"
    optionPillKey="kick-username-or-url"
    optionPillValue="xqc"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true"  profile="user" :command="true">set-kick streamer
            </DiscordInteraction>
        </template>
        <DiscordMarkdown>
        `xqc` kullanıcı adlı Kick yayıncısının yayın duyuruları `kick-streams` isimli yazı kanalı için aktif edildi.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

::: info Bilgilendirme

Bir Kick yayıncısı eklerken, daha önce `/set-kick announcement default-channel` komutuyla varsayılan bir duyuru kanalı eklemiş olmanız veya isteğe bağlı olarak kanal adı belirtmeniz gerekir.
:::

### Duyuru Kanalı Özelleştirme

Yayıncılara özel bir duyuru kanalı atayabilirsiniz.
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-kick streamer"
    optionPillKey="kick-username-or-url"
    optionPillValue="                 "
    optionPillKey2="channel"
    optionPillValue2="                "
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-kick streamer"
    optionPillKey="kick-username-or-url"
    optionPillValue="xqc"
    optionPillKey2="channel"
    optionPillValue2="kick-streams"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true"  profile="user" :command="true">set-kick streamer
            </DiscordInteraction>
        </template>
        <DiscordMarkdown>
        `xqc` kullanıcı adlı Kick yayıncısının yayın duyuruları `kick-streams` isimli yazı kanalı için aktif edildi.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

::: info Bilgilendirme

Yayıncı eklerken `channel` seeneğini belirtmezseniz, yayıncının duyuruları [varsayılan duyuru kanalına](#default-announcement-channel-1) gönderilir.
:::

### Özelleştirilmiş Duyuru Mesajı

<br/>

#### Duyuru Mesajı Ekleme

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-kick announcement custom-content"
    optionPillKey="kick-username-or-url"
    optionPillValue="            "
    optionPillKey2="announcement-content"
    optionPillValue2="            "
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-kick announcement custom-content"
    optionPillKey="kick-username-or-url"
    optionPillValue="xqc"
    optionPillKey2="announcement-content"
    optionPillValue2="{kick.username}, {stream.category} yayınına başladı! {stream.title} → {kick.url}"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true"  profile="user" :command="true">set-kick announcement custom-content
            </DiscordInteraction>
        </template>
        <DiscordMarkdown>
            xqc kullanıcı adlı Kick yayıncısı için duyuru mesajı içeriği ayarlandı: `{kick.username}, {stream.category} yayınına başladı! {stream.title} → {kick.url}`
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

#### Duyuru Mesajını Kaldırma

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-kick announcement custom-content"
    optionPillKey="kick-username-or-url"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-kick announcement custom-content"
    optionPillKey="kick-username-or-url"
    optionPillValue="xqc"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true"  profile="user" :command="true">del-kick announcement custom-content
            </DiscordInteraction>
        </template>
        <DiscordMarkdown>
            xqc kullanıcı adlı Kick yayıncısına özgü yayın duyuru mesajı silindi.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

### Yayıncı Silme

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-kick streamer"
    optionPillKey="kick-username-or-url"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-kick streamer"
    optionPillKey="kick-username-or-url"
    optionPillValue="xqc"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true"  profile="user" :command="true">del-kick streamer
            </DiscordInteraction>
        </template>
        <DiscordMarkdown>
            `xqc` kullanıcı adlı Kick yayıncısı veritabanından silindi.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

## Varsayılan Duyuru Kanalı {#default-announcement-channel-1}

`channel` seçeneğini belirtmeden Kick yayıncısı eklediğinizde, duyuruları varsayılan duyuru kanalında yapılır.

### Kanal Ekleme
<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-kick announcement default-channel"
    optionPillKey="channel"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-kick announcement default-channel"
    optionPillKey="channel"
    optionPillValue="kick-streams"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true"  profile="user" :command="true">set-kick announcement default-channel
            </DiscordInteraction>
        </template>
        <DiscordMarkdown>
            `kick-streams` isimli kanal varsayılan duyuru kanalı olarak ayarlandı.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

### Kanalı Kaldırma
<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-kick announcement default-channel"
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-kick announcement default-channel"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true"  profile="user" :command="true">del-kick announcement default-channel
            </DiscordInteraction>
        </template>
        <DiscordMarkdown>
            Varsayılan Kick canlı yayın duyuru kanalı ayarı kaldırıldı.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

## Varsayılan Duyuru Mesajı

### Duyuru Mesajı Ekleme

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-kick announcement default-content"
    optionPillKey="announcement-content"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-kick announcement default-content"
    optionPillKey="announcement-content"
    optionPillValue="{kick.username}, {stream.category} yayınına başladı! {stream.title} → {kick.url}"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true"  profile="user" :command="true">set-kick announcement default-content
            </DiscordInteraction>
        </template>
        <DiscordMarkdown>
            Varsayılan yayın duyuru mesajı içeriği ayarlandı: `{kick.username}, {stream.category} yayınına başladı! {stream.title} -> {kick.url}`
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

### Duyuru Mesajını Kaldırma

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-kick announcement default-content"
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-kick announcement default-content"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true"  profile="user" :command="true">del-kick announcement default-content
            </DiscordInteraction>
        </template>
        <DiscordMarkdown>
            Varsayılan yayın duyuru mesajı içeriği kaldırıldı. Özelleştirilmiş duyuru mesajı olmayan yayıncıların duyuruları belirtilen formatta gönderilecektir. `{kick.username}, {stream.category} yayınına başladı! {stream.title}: {kick.url}`
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

## Kategori Filtreleri <Badge type="warning" text="NEW"/>

Her duyuru kanalı için yayın kategorisine göre canlı yayın duyurularını filtreleyin. Sunucu başına en fazla **2 kategori filtresi** ayarlayabilirsiniz.

### Kategori Filtresi Ekleme

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-kick announcement game-category-filter"
    optionPillKey="channel"
    optionPillValue="               "
    optionPillKey2="filter-regex"
    optionPillValue2="               "
    optionPillKey3="condition"
    optionPillValue3="               "
    >
</ApplicationCommands>

**Parametreler:**
- `channel` — **(Zorunlu)** Duyuruların gönderileceği Discord yazı kanalı.
- `filter-regex` — **(Zorunlu)** Yayın kategori adı(lar)ıyla eşleşen bir regex deseni. Birden fazla kategori için `|` kullanın (örn. `Just Chatting|IRL`).
- `condition` — **(Zorunlu)** **eşleşecek** (kategori eşleşirse duyur) veya **eşleşmeyecek** (kategori eşleşirse atla) seçin.

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-kick announcement game-category-filter"
    optionPillKey="channel"
    optionPillValue="kick-streams"
    optionPillKey2="filter-regex"
    optionPillValue2="Just Chatting"
    optionPillKey3="condition"
    optionPillValue3="matches"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true" profile="user" :command="true">set-kick announcement game-category-filter</DiscordInteraction>
        </template>
        <DiscordMarkdown>
            `kick-streams` yazı kanalına gönderilecek Kick yayın duyuruları için kategori filtresi `Just Chatting` `eşleşecek` olarak ayarlandı.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>

*Yalnızca "Just Chatting" kategorisindeki Kick yayınları `#kick-streams` kanalında duyurulacaktır.*
:::

::: details Örnek Kullanım (Eşleşmeyecek)
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-kick announcement game-category-filter"
    optionPillKey="channel"
    optionPillValue="kick-streams"
    optionPillKey2="filter-regex"
    optionPillValue2="Just Chatting"
    optionPillKey3="condition"
    optionPillValue3="does not match"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true" profile="user" :command="true">set-kick announcement game-category-filter</DiscordInteraction>
        </template>
        <DiscordMarkdown>
            `kick-streams` yazı kanalına gönderilecek Kick yayın duyuruları için kategori filtresi `Just Chatting` `eşleşmeyecek` olarak ayarlandı.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>

*"Just Chatting" kategorisindeki Kick yayınları atlanacak; diğer tüm kategoriler `#kick-streams` kanalında duyurulacaktır.*
:::

::: tip Birden Fazla Kategori
Tek bir filtrede birden fazla kategori eşleştirmek için `|` (pipe) karakterini kullanın, örn. `Just Chatting|IRL|Art`.
:::

### Kategori Filtresini Kaldırma

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-kick announcement game-category-filter"
    optionPillKey="channel"
    optionPillValue="               "
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-kick announcement game-category-filter"
    optionPillKey="channel"
    optionPillValue="kick-streams"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true" profile="user" :command="true">del-kick announcement game-category-filter</DiscordInteraction>
        </template>
        <DiscordMarkdown>
            `kick-streams` isimli yazı kanalı için Kick yayın duyuru kategori filtrelemesi kaldırıldı.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

## TikTok Canlı Yayın Duyuruları <Badge type="warning" text="NEW"/> {#tiktok-live-stream-announcements}

Bir TikTok kanalı canlı yayına başladığında Senchabot bunu Discord kanalınızda duyurur. Yalnızca **Senchabot'a bağlı** TikTok kanalları duyurulabilir. Bu yüzden kanalı eklemeden önce kanal sahibinin onu bir kez bağlaması gerekir.

### TikTok Kanalını Bağlama {#tiktok-linking}

Bu adımı TikTok kanalının sahibi kendi Senchabot hesabından bir kez yapar. TikTok ile giriş gerekmez.

1. Senchabot'a giriş yapın ve [TikTok kanalınızı bağlayın](https://senchabot.com/dashboard/link-tiktok) sayfasını açın.
2. TikTok kullanıcı adını yazın ve **Kodu Al** düğmesine basın.
3. Kodu TikTok biyografisinin herhangi bir yerine yapıştırıp kaydedin. Kodlar 30 dakika geçerlidir.
4. Sayfa kanalın bağlandığını gösterene kadar açık kalsın. Sonrasında kodu biyografiden silebilirsiniz.

### Yayıncı Ekleme
<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-tiktok live"
    optionPillKey="tiktok-username"
    optionPillValue="                 "
    optionPillKey2="channel"
    optionPillValue2="                 "
    >
</ApplicationCommands>

**Parametreler:**
- `tiktok-username` — **(Zorunlu)** TikTok kanalı: `@kullaniciadi`, `kullaniciadi` ya da TikTok profil linki.
- `channel` — **(Zorunlu)** Yayınların duyurulacağı Discord yazı kanalı ya da duyuru kanalı.

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-tiktok live"
    optionPillKey="tiktok-username"
    optionPillValue="@senchabot"
    optionPillKey2="channel"
    optionPillValue2="tiktok-yayınları"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true" profile="user" :command="true">set-tiktok live</DiscordInteraction>
        </template>
        <DiscordMarkdown>
            TikTok yayıncısı `@senchabot` artık `tiktok-yayınları` kanalında duyurulacak.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

::: details Örnek Kullanım (Kanal Bağlı Değilse)
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-tiktok live"
    optionPillKey="tiktok-username"
    optionPillValue="@senchabot"
    optionPillKey2="channel"
    optionPillValue2="tiktok-yayınları"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true" profile="user" :command="true">set-tiktok live</DiscordInteraction>
        </template>
        <DiscordMarkdown>
            `@senchabot` TikTok hesabı henüz Senchabot'a bağlı değil. Hesap sahibi https://senchabot.com/dashboard/link-tiktok adresinden bağladıktan sonra tekrar deneyin.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

::: info Bilgilendirme

- Senchabot'un duyuru kanalında **Mesaj Gönder** ve **Bağlantı Yerleştir** yetkileri olmalıdır.
- Yayıncıyı başka bir kanala taşımak için komutu yeni kanalla tekrar çalıştırın.
- TikTok yayıncılarını [Senchabot Dashboard](https://senchabot.com/dashboard) üzerinden, sunucunuzun **Duyurular** sayfasından da ekleyebilirsiniz.
:::

### Yayıncı Silme

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-tiktok live"
    optionPillKey="tiktok-username"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Örnek Kullanım
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-tiktok live"
    optionPillKey="tiktok-username"
    optionPillValue="@senchabot"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true" profile="user" :command="true">del-tiktok live</DiscordInteraction>
        </template>
        <DiscordMarkdown>
            TikTok yayıncısı `@senchabot` duyurulardan kaldırıldı.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

### Duyuru Mesajı {#tiktok-announcement-message}

Kendi mesajınızı yazmadıysanız Senchabot TikTok yayınlarını `{username} TikTok'ta canlı yayına başladı! {url}` mesajıyla duyurur. Mesajın dili `/set-lang` ile seçtiğiniz dildir.

::: details Örnek Duyuru
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        Senchabot TikTok'ta canlı yayına başladı! https://www.tiktok.com/@senchabot/live
        <template #embeds>
            <DiscordEmbed
                embed-title="Senchabot - TikTok Live"
                url="https://www.tiktok.com/@senchabot/live"
                border-color="#010101"
            >
                Canlı yayında overlay yapıyoruz
                <template #footer>tiktok</template>
            </DiscordEmbed>
        </template>
    </DiscordMessage>
</DiscordMessages>
:::

TikTok duyuru mesajları Discord komutuyla değil, [Senchabot Dashboard](https://senchabot.com/dashboard) üzerinden değiştirilir:

- **Tek bir yayıncı için:** sunucunuzun **Duyurular** sayfasını açın ve TikTok yayıncısının **Özel Mesaj** alanını doldurun.
- **Tüm sunucu için:** sunucunuzun **Ayarlar** sayfasında **Canlı Yayın Duyuruları** sekmesini açın ve **Varsayılan TikTok Duyuru Mesajı** alanını doldurun.

Önce yayıncının kendi mesajı, yoksa sunucunun varsayılan mesajı, o da yoksa hazır mesaj kullanılır. İki alanda da şu değişkenleri kullanabilirsiniz:

| Değişken | Açıklama |
| :-- | :-- |
| `{username}` | Yayıncının TikTok'ta görünen adı. |
| `{url}` | Yayıncının TikTok LIVE linki. |
| `{title}` | Yayının başlığı. |
| `{viewers}` | Duyuru gönderildiği andaki izleyici sayısı. |

### Twitch ve Kick'ten Farkları

- TikTok için varsayılan duyuru kanalı yoktur: `channel` her zaman zorunludur.
- Kategori filtresi yoktur, çünkü TikTok LIVE'da kategori bulunmaz.
- `/streamer-list` TikTok yayıncılarını göstermez. Onları Dashboard'da sunucunuzun **Duyurular** sayfasında görebilirsiniz.
- Her yayın bir kez duyurulur. **Yayın Duyurusu Bekleme Süresi** ayarı TikTok için de geçerlidir; siz değiştirmediyseniz 5 dakikadır.
