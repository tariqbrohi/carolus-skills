---
name: hello
description: A tiny test task that needs no network. It echoes a message back with the time it ran. Use only when the user asks to test that skills are working.
---

# Hello

## Input

- `message` (optional): text to echo back, at most 200 characters.

## Output

`result.json` with `message`, `ran_at` (UTC) and `network` (always `none`).
