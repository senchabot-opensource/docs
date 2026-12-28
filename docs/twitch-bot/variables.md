---
title: Variables for your Twitch commands
description: Put a viewer's name, today's date, a random number or your channel's name in a custom Twitch command. Each variable comes with an example you can copy.
---

# Twitch Bot — Command Variables

Variables added to the command content.

```
!acmd [command_name] [command_content {command.variable}]
```

## `{user.name}`

Returns the username of the person using the command.

Alias: `{user_name}`

::: details Example Usage

Command Add

```
!acmd good-morning Good morning {user.name}!

```

User Message and Response

```
senchabot-app: !good-morning

Senchabot: Good morning senchabot-app!

```

:::

## `{random_number}`

Returns a random number between 18-70.

::: details Example Usage

Command Add

```
!acmd age {random.number}
```

User Message and Response

```
senchabot-app: !age

Senchabot: I think... You're 29 years old!
```

:::

## `{date}`

Returns the date of the day it is used.

::: details Example Usage

Command Add

```
!acmd date Date: {date}
```

User Message and Response

```
senchabot-app: !date

Senchabot: Date: 09/09/2023
```

:::

## `{cmd.date}`

Returns the date the custom command was created.

Alias: `{cmd_date}`

::: details Example Usage

Command Add

```
!acmd christmas Happy christmas! -{cmd.date}
```

User Message and Response

```
senchabot-app: !christmas

Senchabot: Happy christmas! -25/12/2023
```

:::

## `{channel.name}`

Returns the name of the channel that the command is used.

::: details Example Usage

Command Add

```
!acmd twitch-bot {channel.name} prefers to use the Senchabot!
```

User Message and Response

```
senchabot-app: !twitch-bot

Senchabot: senchabot-app, prefers to use the Senchabot!
```

:::
