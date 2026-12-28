---
title: Repeat a command on a timer in Kick chat
description: Let Senchabot post a command in your Kick chat every few minutes, such as your Discord link. You set the timer up on the dashboard, and two are free.
---

# Kick Bot — Command Timer System <Badge type="warning" text="NEW" />

A command timer posts one of your [custom commands](/kick-bot/custom-commands) in your chat again and again, at the interval you choose. On Kick, you set timers up on the dashboard, not with chat commands.

## Add Command Timer

1. Open your Kick channel on the [dashboard](https://senchabot.com/dashboard) and go to **Timers**.
2. Click **Create**.
3. Type the command in **Command Name**, such as `drink-water`.
4. Type how often it runs in **Interval**, such as `30m` or `1h`.
5. Leave **Enabled** on and click **Submit**.

If you don't have that command yet, a **Command Content** field appears. Write the command's text there and click **Create Command And Timer**.

::: details Example Result

```
Senchabot (08:00 AM): Do not forget to drink water!
Senchabot (08:30 AM): Do not forget to drink water!
Senchabot (09:00 AM): Do not forget to drink water!
Senchabot (09:30 AM): Do not forget to drink water!
```
:::

::: info Information

- You can create up to **2 command timers** for free. Inviting other streamers to Senchabot raises the limit.
- The interval can be anything from **1 minute** to **24 hours**.
- A timer only posts if at least **10 chat messages** were sent since it last ran, so it doesn't talk to an empty chat.
:::

## Delete Command Timer

On the **Timers** page, click **Delete** next to the timer. To pause a timer and keep it for later, switch off its **Status** instead.

## Access to Command Timers

The **Timers** page lists all your timers with their status, name, interval and platforms.
