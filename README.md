# gel-e2e

Sandbox for the end-to-end check of GEL and Cilytics. Its main branch carries planted defects on purpose,
so every GEL run on main reports them and https://cilytics.flisk.si shows them for this repo:

- `.github/workflows/planted.yml` uses an action by tag (pinned-actions) and has no `permissions` (workflow-permissions).
- This link points to a file that is not in the repo (dead-links): [missing page](docs/missing.md).

- `src/ask.js` is planted for `llm-surface`: a prompt with no safety block, user text with no fence, and a model answer that reaches `computer.run` with no confirm and goes to the user with no scrub. It shows once the pinned GEL release includes that guard.

Do not fix them. The check in flisk-sh/cilytics fails when they stop showing up.
