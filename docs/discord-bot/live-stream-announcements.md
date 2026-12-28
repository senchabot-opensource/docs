---
outline: [2, 4]
title: Twitch, Kick and TikTok live alerts in Discord
description: Post an alert in your Discord server when a Twitch, Kick or TikTok streamer goes live. Choose the channel, write your own message and filter by category.
---

# Discord Bot — Live Stream Announcements <Badge type="warning" text="NEW"/>

## Twitch Live Stream and Broadcaster Custom Settings

### Adding a Streamer
<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-twitch streamer"
    optionPillKey="twitch-username-or-url"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Example Usage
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

::: info Information

When adding a Twitch streamer, you must have previously added a default announcement channel with the `/set-twitch announcement default-channel`, or you can specify the channel name optionally.
:::

### Customizing the Announcement Channel

You can assign a custom announcement channel to streamers.
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-twitch streamer"
    optionPillKey="twitch-username-or-url"
    optionPillValue="                 "
    optionPillKey2="channel"
    optionPillValue2="                "
    >
</ApplicationCommands>

::: details Example Usage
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
        Live stream announcements for the Twitch user `senchabot` have been activated for the channel `twitch-streams`.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

::: info Information

If you don't specify the `channel` option when adding a streamer, the streamer's announcements will be sent to [the default announcement channel](#default-announcement-channel).
:::

### Custom Announcement Messages

<br/>

#### Adding an Announcement Message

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

::: details Example Usage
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

#### Removing an Announcement Message

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-twitch announcement custom-content"
    optionPillKey="twitch-username-or-url"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Example Usage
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

### Deleting a Streamer

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-twitch streamer"
    optionPillKey="twitch-username-or-url"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Example Usage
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
            The Twitch streamer `senchabot` has been deleted from the database.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

## Default Announcement Channel

When adding Twitch streamers without specifying the `channel` option, their announcements are made in the default announcement channel.

### Adding a Channel
<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-twitch announcement default-channel"
    optionPillKey="channel"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Example Usage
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
            The channel `twitch-streams` has been set-twitch as the default announcement channel.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

### Removing the Channel
<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-twitch announcement default-channel"
    >
</ApplicationCommands>

::: details Example Usage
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
            The default Twitch live stream announcement channel setting has been removed.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

## Default Announcement Message

### Adding an Announcement Message

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-twitch announcement default-content"
    optionPillKey="announcement-content"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Example Usage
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
            Varsayılan yayın duyuru mesajı içeriği ayarlandı: `{twitch.username}, {stream.category} yayınına başladı! {stream.title} -> {twitch.url}`
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

### Removing the Announcement Message

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-twitch announcement default-content"
    >
</ApplicationCommands>

::: details Example Usage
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

## Category Filters <Badge type="warning" text="NEW"/>

Filter livestream announcements by stream category for each announcement channel. You can set up to **2 category filters per server**.

### Adding a Category Filter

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

**Parameters:**
- `channel` — **(Required)** The Discord text channel where announcements are posted.
- `filter-regex` — **(Required)** A regex pattern matching the stream category name(s). Use `|` to match multiple categories (e.g., `Just Chatting|IRL`).
- `condition` — **(Required)** Choose **matches** (only announce if category matches) or **does not match** (skip if category matches).

::: details Example Usage
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-twitch announcement game-category-filter"
    optionPillKey="channel"
    optionPillValue="twitch-streams"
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
            The category filter for Twitch stream announcements to be sent to the `twitch-streams` text channel has been set to `Just Chatting` `matches`.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>

*Only Twitch streams in the "Just Chatting" category will be announced to `#twitch-streams`.*
:::

::: details Example Usage (Does Not Match)
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-twitch announcement game-category-filter"
    optionPillKey="channel"
    optionPillValue="twitch-streams"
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
            The category filter for Twitch stream announcements to be sent to the `twitch-streams` text channel has been set to `Just Chatting` `does not match`.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>

*Twitch streams in the "Just Chatting" category will be skipped; all other categories will be announced to `#twitch-streams`.*
:::

::: tip Multiple Categories
Use the `|` (pipe) character to match multiple categories in a single filter, e.g., `Just Chatting|IRL|Art`.
:::

### Removing a Category Filter

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-twitch announcement game-category-filter"
    optionPillKey="channel"
    optionPillValue="               "
    >
</ApplicationCommands>

::: details Example Usage
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-twitch announcement game-category-filter"
    optionPillKey="channel"
    optionPillValue="twitch-streams"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true" profile="user" :command="true">del-twitch announcement game-category-filter</DiscordInteraction>
        </template>
        <DiscordMarkdown>
            For the text channel named `twitch-streams`, Twitch stream announcement category filtering removed.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

## Kick Live Stream and Broadcaster Custom Settings

### Adding a Streamer
<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-kick streamer"
    optionPillKey="kick-username-or-url"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Example Usage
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
        Live stream announcements for the Kick user `xqc` have been activated for the channel `kick-streams`.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

::: info Information

When adding a Kick streamer, you must have previously added a default announcement channel with the `/set-kick announcement default-channel`, or you can specify the channel name optionally.
:::

### Customizing the Announcement Channel

You can assign a custom announcement channel to streamers.
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-kick streamer"
    optionPillKey="kick-username-or-url"
    optionPillValue="                 "
    optionPillKey2="channel"
    optionPillValue2="                "
    >
</ApplicationCommands>

::: details Example Usage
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
        Live stream announcements for the Kick user `xqc` have been activated for the channel `kick-streams`.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

::: info Information

If you don't specify the `channel` option when adding a streamer, the streamer's announcements will be sent to [the default announcement channel](#default-announcement-channel-1).
:::

### Custom Announcement Messages

<br/>

#### Adding an Announcement Message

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

::: details Example Usage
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
            senchabot kullanıcı adlı Kick yayıncısı için duyuru mesajı içeriği ayarlandı: `{kick.username}, {stream.category} yayınına başladı! {stream.title} → {kick.url}`
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

#### Removing an Announcement Message

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-kick announcement custom-content"
    optionPillKey="kick-username-or-url"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Example Usage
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
            senchabot kullanıcı adlı Kick yayıncısına özgü yayın duyuru mesajı silindi.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

### Deleting a Streamer

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-kick streamer"
    optionPillKey="kick-username-or-url"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Example Usage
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
            The Kick streamer `xqc` has been deleted from the database.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

## Default Announcement Channel {#default-announcement-channel-1}

When adding Kick streamers without specifying the `channel` option, their announcements are made in the default announcement channel.

### Adding a Channel
<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-kick announcement default-channel"
    optionPillKey="channel"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Example Usage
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
            The channel `kick-streams` has been set-kick as the default announcement channel.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

### Removing the Channel
<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-kick announcement default-channel"
    >
</ApplicationCommands>

::: details Example Usage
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
            The default Kick live stream announcement channel setting has been removed.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

## Default Announcement Message

### Adding an Announcement Message

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-kick announcement default-content"
    optionPillKey="announcement-content"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Example Usage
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

### Removing the Announcement Message

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-kick announcement default-content"
    >
</ApplicationCommands>

::: details Example Usage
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

## Category Filters <Badge type="warning" text="NEW"/>

Filter livestream announcements by stream category for each announcement channel. You can set up to **2 category filters per server**.

### Adding a Category Filter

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

**Parameters:**
- `channel` — **(Required)** The Discord text channel where announcements are posted.
- `filter-regex` — **(Required)** A regex pattern matching the stream category name(s). Use `|` to match multiple categories (e.g., `Just Chatting|IRL`).
- `condition` — **(Required)** Choose **matches** (only announce if category matches) or **does not match** (skip if category matches).

::: details Example Usage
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
            The category filter for Kick stream announcements to be sent to the `kick-streams` text channel has been set to `Just Chatting` `matches`.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>

*Only Kick streams in the "Just Chatting" category will be announced to `#kick-streams`.*
:::

::: details Example Usage (Does Not Match)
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
            The category filter for Kick stream announcements to be sent to the `kick-streams` text channel has been set to `Just Chatting` `does not match`.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>

*Kick streams in the "Just Chatting" category will be skipped; all other categories will be announced to `#kick-streams`.*
:::

::: tip Multiple Categories
Use the `|` (pipe) character to match multiple categories in a single filter, e.g., `Just Chatting|IRL|Art`.
:::

### Removing a Category Filter

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-kick announcement game-category-filter"
    optionPillKey="channel"
    optionPillValue="               "
    >
</ApplicationCommands>

::: details Example Usage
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
            For the text channel named `kick-streams`, Kick stream announcement category filtering removed.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

## TikTok Live Stream Announcements <Badge type="warning" text="NEW"/> {#tiktok-live-stream-announcements}

Senchabot posts in your Discord channel when a TikTok channel goes live. Only TikTok channels **linked to Senchabot** can be announced, so the channel's owner links it once before you add it.

### Linking the TikTok Channel {#tiktok-linking}

The owner of the TikTok channel does this once, from their own Senchabot account. No TikTok login is needed.

1. Sign in to Senchabot and open [Link your TikTok channel](https://senchabot.com/dashboard/link-tiktok).
2. Enter the TikTok username and select **Get code**.
3. Paste the code anywhere in the TikTok bio and save. A code works for 30 minutes.
4. Keep the page open until it shows the channel as linked. The code can then be removed from the bio.

### Adding a Streamer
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

**Parameters:**
- `tiktok-username` — **(Required)** The TikTok channel: `@username`, `username` or a link to its TikTok profile.
- `channel` — **(Required)** The Discord text or announcement channel where the streams are announced.

::: details Example Usage
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-tiktok live"
    optionPillKey="tiktok-username"
    optionPillValue="@senchabot"
    optionPillKey2="channel"
    optionPillValue2="tiktok-streams"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true" profile="user" :command="true">set-tiktok live</DiscordInteraction>
        </template>
        <DiscordMarkdown>
            TikTok creator `@senchabot` will be announced in `tiktok-streams`.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

::: details Example Usage (Channel Not Linked)
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="set-tiktok live"
    optionPillKey="tiktok-username"
    optionPillValue="@senchabot"
    optionPillKey2="channel"
    optionPillValue2="tiktok-streams"
    >
</ApplicationCommands>
<br>
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        <template #interactions>
            <DiscordInteraction :ephemeral="true" profile="user" :command="true">set-tiktok live</DiscordInteraction>
        </template>
        <DiscordMarkdown>
            TikTok account `@senchabot` isn't linked to Senchabot yet. Its owner can link it at https://senchabot.com/dashboard/link-tiktok, then try again.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

::: info Information

- Senchabot needs the **Send Messages** and **Embed Links** permissions in the announcement channel.
- To move a streamer to another channel, run the command again with the new channel.
- You can also add TikTok streamers from your server's **Announcements** page in the [Senchabot Dashboard](https://senchabot.com/dashboard).
:::

### Deleting a Streamer

<br>
<ApplicationCommands
    appCmd-icon="https://cdn.discordapp.com/avatars/1039550209274945587/026fae6fce576363a3ea9c6ebba467bb.webp"
    appCmd-name="del-tiktok live"
    optionPillKey="tiktok-username"
    optionPillValue="                 "
    >
</ApplicationCommands>

::: details Example Usage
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
            TikTok creator `@senchabot` has been removed from announcements.
        </DiscordMarkdown>
    </DiscordMessage>
</DiscordMessages>
:::

### Announcement Message {#tiktok-announcement-message}

Without a message of your own, Senchabot announces a TikTok stream with `{username} is now live on TikTok! {url}`, in the language set with `/set-lang`.

::: details Example Announcement
<DiscordMessages>
    <DiscordMessage profile="bot" role-color="#1fab89">
        Senchabot is now live on TikTok! https://www.tiktok.com/@senchabot/live
        <template #embeds>
            <DiscordEmbed
                embed-title="Senchabot - TikTok Live"
                url="https://www.tiktok.com/@senchabot/live"
                border-color="#010101"
            >
                Building overlays live
                <template #footer>tiktok</template>
            </DiscordEmbed>
        </template>
    </DiscordMessage>
</DiscordMessages>
:::

TikTok announcement messages are changed in the [Senchabot Dashboard](https://senchabot.com/dashboard), not with a Discord command:

- **For one streamer:** open your server's **Announcements** page and fill in **Custom Message** for the TikTok streamer.
- **For the whole server:** open your server's **Settings**, go to the **Live Stream Announcements** tab and fill in **Default TikTok Announcement Message**.

A streamer's own message comes first, then the server's default, then the built-in message. These variables work in both:

| Variable | Description |
| :-- | :-- |
| `{username}` | The name the streamer shows on TikTok. |
| `{url}` | The link to the streamer's TikTok LIVE. |
| `{title}` | The stream's title. |
| `{viewers}` | The number of viewers when the announcement is posted. |

### Differences from Twitch and Kick

- There is no default announcement channel for TikTok: `channel` is always required.
- There are no category filters, because TikTok LIVE has no categories.
- `/streamer-list` doesn't show TikTok streamers. You can see them on your server's **Announcements** page in the Dashboard.
- Each stream is announced once. The **Stream Announcement Cooldown** setting, 5 minutes unless you change it, applies to TikTok too.
