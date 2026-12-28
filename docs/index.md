---
title: Guides for the chat bot, alerts and overlays
description: "How to use Senchabot on Twitch, Kick, Discord, Telegram, YouTube and TikTok: chat commands, timers, live alerts, coins, the Stream Manager and overlays."
---

# Introduction

Senchabot is a multi-purpose bot for content creators. It brings your communities on several platforms together in one [dashboard](https://senchabot.com):

- **Twitch and Kick**: system and custom commands, timers, moderation, song requests, a [coin economy](/coin-economy) with loyalty points, and the [Stream Manager](/stream-manager).
- **Discord**: live stream announcements for Twitch, Kick, YouTube and TikTok, commands and reminders.
- **YouTube**: announcements in Discord for your videos, Shorts and live streams. Your YouTube chat shows in the Chat Box overlay and in the [Stream Manager](/stream-manager), where you also send messages and moderate. The [Dynamic Overlay](/dynamic-overlay) plays YouTube videos, Shorts and live streams on your stream. Full YouTube chat commands are coming.
- **TikTok LIVE**: your chat, gifts, subs, follows and shares on Senchabot overlays. The [Stream Manager](/stream-manager) shows your TikTok LIVE chat, viewer count, follows and gifts, the [Dynamic Overlay](/dynamic-overlay) has portrait canvases for vertical streams, and your lives are announced in Discord and Telegram. Chat commands are coming.
- **Telegram** (beta): Twitch, Kick and TikTok live announcements and built-in chat commands in your groups. See the [Telegram bot](https://senchabot.com/telegram-bot).
- **[Stream Manager](/stream-manager)**: Twitch, Kick, YouTube and TikTok LIVE chat in one window, with or without a login.
- **[Dynamic Overlay](/dynamic-overlay)**: one OBS browser source that you and your mods fill live with videos, images, texts and widgets.
- **[Coin economy](/coin-economy)**: loyalty points for Twitch and Kick, with a shop, quests and stream milestones.
- **[Extensions](/extensions)**: 40 free OBS overlays and tools for Twitch, Kick and TikTok LIVE.

<style src="@theme/custom.css" scoped></style>
<div>
  <a class="content-ref-s" href="/twitch-bot/getting-started">
    <span class="ref-details-s">
      <span class="content-ref-page-title-s">Twitch Bot / Getting Started</span>
    </span>
    <svg style="width:32px;height:32px;" viewBox="0 0 20 20" class="content-ref-svg" aria-hidden="true"><path fill="currentColor" d="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z"></path></svg>
  </a>
</div>

<style src="@theme/custom.css" scoped></style>
<div>
  <a class="content-ref-s" href="/discord-bot/getting-started">
    <span class="ref-details-s">
      <span class="content-ref-page-title-s">Discord Bot / Getting Started</span>
    </span>
    <svg style="width:32px;height:32px;" viewBox="0 0 20 20" class="content-ref-svg" aria-hidden="true"><path fill="currentColor" d="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z"></path></svg>
  </a>
</div>

<style src="@theme/custom.css" scoped></style>
<div>
  <a class="content-ref-s" href="/kick-bot/getting-started">
    <span class="ref-details-s">
      <span class="content-ref-page-title-s">Kick Bot / Getting Started</span>
    </span>
    <svg style="width:32px;height:32px;" viewBox="0 0 20 20" class="content-ref-svg" aria-hidden="true"><path fill="currentColor" d="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z"></path></svg>
  </a>
</div>

<style src="@theme/custom.css" scoped></style>
<div>
  <a class="content-ref-s" href="/extensions">
    <span class="ref-details-s">
      <span class="content-ref-page-title-s">Extensions / Free OBS Widgets</span>
    </span>
    <svg style="width:32px;height:32px;" viewBox="0 0 20 20" class="content-ref-svg" aria-hidden="true"><path fill="currentColor" d="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z"></path></svg>
  </a>
</div>

<style src="@theme/custom.css" scoped></style>
<div>
  <a class="content-ref-s" href="/multistream-tools">
    <span class="ref-details-s">
      <span class="content-ref-page-title-s">Multistream Tools / Free for OBS &amp; Streamlabs</span>
    </span>
    <svg style="width:32px;height:32px;" viewBox="0 0 20 20" class="content-ref-svg" aria-hidden="true"><path fill="currentColor" d="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z"></path></svg>
  </a>
</div>

<style src="@theme/custom.css" scoped></style>
<div>
  <a class="content-ref-s" href="/stream-manager">
    <span class="ref-details-s">
      <span class="content-ref-page-title-s">Stream Manager / Twitch, Kick, YouTube &amp; TikTok LIVE</span>
    </span>
    <svg style="width:32px;height:32px;" viewBox="0 0 20 20" class="content-ref-svg" aria-hidden="true"><path fill="currentColor" d="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z"></path></svg>
  </a>
</div>

<style src="@theme/custom.css" scoped></style>
<div>
  <a class="content-ref-s" href="/dynamic-overlay">
    <span class="ref-details-s">
      <span class="content-ref-page-title-s">Dynamic Overlay / One OBS Source You Change Live</span>
    </span>
    <svg style="width:32px;height:32px;" viewBox="0 0 20 20" class="content-ref-svg" aria-hidden="true"><path fill="currentColor" d="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z"></path></svg>
  </a>
</div>

<style src="@theme/custom.css" scoped></style>
<div>
  <a class="content-ref-s" href="/coin-economy">
    <span class="ref-details-s">
      <span class="content-ref-page-title-s">Coin Economy / Loyalty Points for Twitch &amp; Kick</span>
    </span>
    <svg style="width:32px;height:32px;" viewBox="0 0 20 20" class="content-ref-svg" aria-hidden="true"><path fill="currentColor" d="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z"></path></svg>
  </a>
</div>
