# Essential Frontend

Build and refine product-specific web interfaces, audit existing flows, and check UI decisions against component research and real browser behavior.

The skill has workflows for implementation, visual refinement, audits, and research. Its 15 component guides cover patterns such as navigation, forms, filters, dialogs, and checkout. The guides link to original research and standards, including work from Nielsen Norman Group and Baymard.

## Install

**Codex**

```sh
npx skills add iamallyouneed/skills --skill essential-frontend -a codex
```

Use `$essential-frontend` to invoke it explicitly.

**Claude Code**

```text
/plugin marketplace add iamallyouneed/skills
/plugin install essential-frontend@necessity-agent-skills
```

## Example prompts

- Build a booking form that works on mobile and with a keyboard. Verify completion and error recovery in the browser.
- Audit the search and filter flow. Show how to reproduce each issue and link to the evidence behind the proposed fix.

Start with [SKILL.md](SKILL.md) or browse the [component guides](references/components/index.md). See [Third-party notices](THIRD_PARTY.md) for Hallmark and Unslop attribution and licenses.
