# Coding Guidelines

Adapted from [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) (MIT), based on [Andrej Karpathy's observations](https://x.com/karpathy/status/2015883857489522876) on LLM coding pitfalls.

Load when: writing, reviewing or refactoring any code, UI or not.

Pair with: `workflow/project-memory.md`, `anti-patterns.md`.

These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think before coding
**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them; don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

| Request | Ask or state first |
|---|---|
| "Make the header nicer" | What is wrong now, and which preset from `aesthetics/` applies |
| "Add dark mode" | Follow the system, a manual toggle, or both; where the toggle lives |
| "Make the page faster" | Load time, interaction lag or layout shift; which page and device |
| "Add a login page" | Which auth provider and which flows (see `layouts/auth-and-onboarding.md`) |

## 2. Simplicity first
**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

| Overbuilt | Enough |
|---|---|
| `<Card>` with 10 variant/size/elevation props for one use | Plain markup with Tailwind classes; extract a component on the third repeat |
| Global state library for one form | Local `useState` / form library already in the project |
| Theme engine with runtime config for one brand | Tokens in `@theme` (`foundations/color-systems.md`) |
| Animation library for one hover effect | `transition-colors duration-150` |
| Generic `<DataView>` handling every data shape | Component for the one list on screen, with its four fetch states |

## 3. Surgical changes
**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it; don't delete it.

When your changes create orphans:
- Remove imports, variables and functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: every changed line should trace directly to the user's request.

| Asked | Don't also |
|---|---|
| Fix a button's color | Reorder Tailwind classes or reformat the file |
| Add a field to a form | Rename components or restyle other fields |
| Fix a mobile layout bug | Swap the icon pack, fonts or preset |
| Add a page | Upgrade dependencies or change shared tokens |
| Any edit | Delete comments or code you don't understand; mention unrelated dead code instead |

- Match the existing class order, naming, file layout and import style even if you would choose differently.

## 4. Goal-driven execution
**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:

| Vague | Verifiable |
|---|---|
| "Add validation" | Write tests for invalid inputs, then make them pass |
| "Fix the bug" | Write a test that reproduces it, then make it pass |
| "Refactor X" | Ensure tests pass before and after |
| "Make it responsive" | No horizontal scroll and no overlap at 375, 768 and 1440px |
| "Fix the layout shift" | Images sized, fonts with `display=swap`; CLS measured before and after |
| "Make it accessible" | Keyboard reaches every control with a visible focus ring; contrast meets `index.md` rule 5 |
| "Polish the UI" | Every item in the `anti-patterns.md` final self-review answers yes |

For multi-step tasks, state a brief plan:

~~~
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
~~~

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

## Signs it's working
Fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions before implementation rather than after mistakes.
