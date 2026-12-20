# propy-skills

Agent skills (`SKILL.md`) for the **propy** UI libraries. They teach AI coding agents (Claude Code, Cursor, Copilot agents, Codex and others) how to build mobile UI correctly with:

- **React Native:** [`rn-propy-wind`](https://github.com/MujtabaBhatti09/rn-propy-wind), [`rn-propy-motion`](https://github.com/MujtabaBhatti09/rn-propy-motion), [`rn-propy-components`](https://github.com/MujtabaBhatti09/rn-propy-components), [`rn-propy-icons`](https://github.com/MujtabaBhatti09/rn-propy-icons), `rn-propy-gsap`
- **NitroUI:** [`nui-propy-wind`](https://github.com/MujtabaBhatti09/nui-propy-wind), [`nui-propy-motion`](https://github.com/MujtabaBhatti09/nui-propy-motion), [`nui-propy-components`](https://github.com/MujtabaBhatti09/nui-propy-components), [`nui-propy-icons`](https://github.com/MujtabaBhatti09/nui-propy-icons)

## Install

```bash
# All skills into .claude/skills (Claude Code)
npx propy-skills

# Only some, or a different folder
npx propy-skills propy nui-propy-wind nui-propy-components --dir .cursor/skills

# With the skills CLI
npx skills add MujtabaBhatti09/propy-skills
```

Each propy npm package also ships its own `SKILL.md` (for example `node_modules/nui-propy-wind/SKILL.md`), so agents that read `node_modules` find it without installing anything.

## Skills

| Skill | Purpose |
|---|---|
| `propy` | **Entry point.** Detects React Native or NitroUI, picks the right package, and gives the shared token rules and the differences that cause bugs. |
| `rn-propy-wind` / `nui-propy-wind` | Utility props and tokens |
| `rn-propy-motion` / `nui-propy-motion` | Animations |
| `rn-propy-components` / `nui-propy-components` | Ready-made components |
| `rn-propy-icons` / `nui-propy-icons` | Icons |
| `rn-propy-gsap` | GSAP-style native timelines (React Native) |

## Maintainers

The package skills are copied from each package. After editing one, run `./scripts/sync.sh`.

## License

MIT © Mujtaba Bhatti
