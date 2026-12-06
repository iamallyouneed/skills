> **Note:** This repository contains Necessity's implementation of skills for Claude. For information about the Agent Skills standard, see [agentskills.io](http://agentskills.io).

# Skills

Skills are folders of instructions, scripts, and resources that Claude loads dynamically to improve performance on specialized tasks. Skills teach Claude how to complete specific tasks in a repeatable way, whether that's creating documents with your company's brand guidelines, analyzing data using your organization's specific workflows, or automating personal tasks.

For more information, check out:
- [What are skills?](https://support.claude.com/en/articles/12512176-what-are-skills)
- [Using skills in Claude](https://support.claude.com/en/articles/12512180-using-skills-in-claude)
- [How to create custom skills](https://support.claude.com/en/articles/12512198-creating-custom-skills)
- [Equipping agents for the real world with Agent Skills](https://anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)

# About This Repository

Skills in this repo live under `./skills`, each self-contained in its own folder with a `SKILL.md` file (Claude instructions) and a `README.md` file (human-facing overview).
Unstable work lives under `./skills/experimental/<skill-name>/` with the same `SKILL.md` + `README.md` layout.

# Skill Sets
- [Essential Frontend](./skills/essential-frontend) — Frontend development, visual refinement, and UX audits with component research and browser checks.
- [./skills](./skills): Necessity skills (each skill: `SKILL.md` + `README.md`)
- [./skills/experimental](./skills/experimental): Experimental staging area
- [./spec](./spec): The Agent Skills specification
- [./template](./template): Skill template (`SKILL.md` + `README.md`)

# Try in Claude Code, Claude.ai, and the API

## Claude Code
You can register this repository as a Claude Code Plugin marketplace by running the following command in Claude Code:
```
/plugin marketplace add iamallyouneed/skills
```

Then, to install a specific set of skills:
1. Select `Browse and install plugins`
2. Select `necessity-agent-skills`
3. Select `example-skills`
4. Select `Install now`

Alternatively, directly install the Plugin via:
```
/plugin install example-skills@necessity-agent-skills
```

Install Essential Frontend on its own:
```
/plugin install essential-frontend@necessity-agent-skills
```

## Claude.ai
To use any skill from this repository or upload custom skills, follow the instructions in [Using skills in Claude](https://support.claude.com/en/articles/12512180-using-skills-in-claude#h_a4222fa77b).

## Claude API
You can upload custom skills via the Claude API. See the [Skills API Quickstart](https://docs.claude.com/en/api/skills-guide#creating-a-skill) for more.

# Creating a Basic Skill

Skills are simple to create — just a folder with a `SKILL.md` file containing YAML frontmatter and instructions. You can use the **template-skill** in this repository as a starting point:

```
---
name: my-skill-name
description: A clear description of what this skill does and when to use it
---

# My Skill Name

[Add your instructions here that Claude will follow when this skill is active]

## Examples
- Example usage 1
- Example usage 2

## Guidelines
- Guideline 1
- Guideline 2
```

The frontmatter requires only two fields:

- `name` — A unique identifier for your skill (lowercase, hyphens for spaces)

- `description` — A complete description of what the skill does and when to use it

The markdown content below contains the instructions, examples, and guidelines that Claude will follow. For more details, see [How to create custom skills](https://support.claude.com/en/articles/12512198-creating-custom-skills).
