# Carolus skills

Sample skills for Carolus AI. Each folder is one skill:

- `SKILL.md` — name, description (when to use it) and the instructions the model reads.
- `carolus.json` — optional run settings: `entrypoint`, `network` (`none` or `target`) and `timeout_seconds`.

A skill runs inside a sealed, throwaway container. It reads its input from `/job/input.json`, writes its
result to `/out/result.json`, and may print progress to standard output.

| Skill | What it does |
|---|---|
| `load-test` | Sends steady traffic to one website for a short time and reports response times and errors. |
| `hello` | A tiny test task with no network: echoes a message back. |
| `http-check` | Makes one request to a website and reports status and response time. |
| `site-check` | Instructions only: how to review a website's basic health from a load-test result. |

Only test websites you are authorized to test.
