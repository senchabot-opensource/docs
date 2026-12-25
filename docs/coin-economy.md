---
title: "Coin Economy: Loyalty Points for Twitch and Kick"
description: "Senchabot's coin economy gives Twitch and Kick viewers loyalty points for chatting, with !coin, a shop, quests and stream milestones. Free, set up from chat."
faqSection: Frequently asked questions
---

# Coin Economy (Loyalty Points)

Senchabot's **coin economy** is a free loyalty points system for **Twitch** and **Kick**. Viewers earn coins just by chatting. They check their balance with `!coin`, send coins to each other, buy items from your shop and spend coins to send you quests. Stream milestones drop bonus coins to the whole chat.

It works the same on both platforms, and Senchabot answers in your channel's language.

## Turn it on

The coin economy is off until you turn it on.

- **From chat:** type `!coin` in your own chat. `!coin disable` turns it off again and `!coin enable` back on.
- **From the Dashboard:** **Dashboard → Twitch** or **Kick → `<channel>` → Settings**, the **Gamified Coin/Point Economy (Loyalty Points)** switch.

## How viewers earn coins

- A viewer's first chat message opens their balance with 1 coin. Nobody has to join anything.
- After that, each chat message earns a coin, at most once per cooldown. The cooldown is 5 seconds unless you change it.
- When your stream reaches a milestone, everyone who chatted during that stream gets a bonus: a **community drop**.

Your own messages earn nothing. You earn coins from stream milestones.

## Viewer commands

| Command | What it does |
| --- | --- |
| `!coin` | Shows your balance |
| `!coin @username` | Shows someone else's balance |
| `!coin give @username <amount>` | Sends some of your coins to another viewer |
| `!coin shop` | Lists the shop's items and prices |
| `!coin buy <item> [quantity]` | Buys an item from the shop |
| `!quest <job>` | Pays the quest price to send the streamer a quest |
| `!coin milestone` | Lists the channel's stream milestones |

## Streamer and moderator commands

| Command | What it does |
| --- | --- |
| `!coin cooldown <seconds>` | Sets how often a chat message can earn a coin |
| `!coin shop add <item> <price>` | Adds an item to the shop. The name is one word |
| `!coin shop del <item>` | Removes an item |
| `!coin quest price <amount>` | Sets what a quest costs. It starts at 50 |
| `!coin quest block @username` | Stops a viewer from sending quests. `unblock` allows it again |
| `!coin milestone set <type> <threshold> <coins> [community coins]` | Adds or changes a milestone |
| `!coin milestone del <type> <threshold>` | Removes a milestone |
| `!coin milestone reset` | Goes back to the milestones below |
| `!coin enable`, `!coin disable` | Turns the coin economy on or off |

## The shop

Add what your viewers can buy, each with a price: `!coin shop add hydrate 100`. Viewers see the list with `!coin shop` and buy with `!coin buy hydrate`. Senchabot takes the coins and announces the purchase in chat, and you do what was bought.

## Quests

A quest is a job a viewer pays you coins to do: `!quest play one round with pistols only`. The quest price goes from the viewer's balance to yours, and Senchabot announces it in chat. With the [IRL HUD Overlay](/extensions) opened from the Dashboard, a paid quest also lands in the HUD's quest log on stream.

## Stream milestones

When a stream reaches a milestone, you earn coins and every viewer who chatted during that stream gets the community drop. These are the milestones a channel starts with:

| Type | Reached at | You earn | Community drop |
| --- | --- | --- | --- |
| `uptime` | 30 minutes, 1, 2, 3, 5 and 8 hours live | 50 to 1,000 | 5 to 100 |
| `chat` | 100, 500, 1,000, 2,500 and 5,000 messages | 25 to 1,000 | 5 to 100 |
| `follow` | 5, 10 and 25 new followers | 50 to 250 | 10 to 50 |
| `sub` | 1, 5 and 10 subs | 50 to 500 | 10 to 50 |
| `raid` | An incoming raid | 50 | 10 |

Change them from chat: `!coin milestone set uptime 60 200 20` gives you 200 coins and everyone else 20 once you've been live for 60 minutes.

## Name your coins

In the channel's settings, under the coin economy switch, **Coin Name** sets what your coins are called in chat, up to 20 characters. With the name "leaves", Senchabot says "you have 25 leaves". Leave it empty to keep the bot's own word.

## Frequently asked questions

### Does Senchabot have loyalty points for Twitch and Kick?

Yes. Turn on the coin economy and viewers earn coins just by chatting. They check balances with `!coin`, send coins to each other with `!coin give`, buy items with `!coin shop` and `!coin buy`, and spend coins to send you quests with `!quest`.

### Do viewers have to join or sign up?

No. A viewer's first chat message opens their balance. They never sign in anywhere.

### How fast do viewers earn coins?

One coin per chat message, at most once every 5 seconds per viewer. You or a moderator change that with `!coin cooldown`. Stream milestones add a bonus for everyone who chatted.

### What can viewers spend coins on?

Items in your shop, which you add with `!coin shop add`, and quests they send you with `!quest`. They can also give coins to each other with `!coin give`.

### Can I rename the coins?

Yes. Set a Coin Name in the channel's settings, such as "leaves" or "gold", and Senchabot uses it in chat.

### Is the coin economy free?

Yes. It is part of Senchabot's free plan on Twitch and Kick.

## Related

- [Twitch commands](/twitch-bot/commands) and [Kick commands](/kick-bot/commands)
- [Stream Manager](/stream-manager): Twitch, Kick, YouTube and TikTok LIVE chat in one window.
- [Extensions](/extensions): free OBS overlays and tools.
