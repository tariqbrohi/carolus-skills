---
name: site-check
description: Explain a website load-test result in plain words and judge whether the site is healthy. Use after a load test, or when the user pastes response-time numbers and asks what they mean.
---

# Site check

Read the numbers and give a short verdict:

- **Errors:** under 1% failed is healthy; 1–5% needs attention; above 5% is a problem.
- **Speed:** a 95th-percentile response under 500 ms is fast; 500–1500 ms is acceptable; slower is poor.
- **Stability:** if the slowest response is more than ten times the average, mention that the site had spikes.

State the verdict first, then the three numbers that support it. Suggest one next step.
