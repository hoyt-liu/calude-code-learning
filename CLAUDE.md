# Claude Code Course

A TypeScript/Node practice project for learning Claude Code.

## Commands
- `npm install` — install dependencies
- `npm start [-- <city>]` — run `src/index.ts` via tsx (default city: ottawa)
- `npm run typecheck` — type-check without emitting

## Conventions
- Source lives in `src/`; lesson notes live in `notes/`
- Strict TypeScript, ES modules (import paths end in `.js`)
- Cities are defined in `src/weather.ts` (`CITIES`), each with a timezone

## Claude Code layout
- `CLAUDE.md` — this file: project memory loaded every session
- `CLAUDE.local.md` — personal notes, git-ignored
- `.claude/settings.json` — shared permissions and hooks
- `.claude/settings.local.json` — personal settings, git-ignored
- `.claude/agents/` — project subagents (`code-explainer`)
- `.claude/skills/` — project skills (`weather-check`)
- `.claude/commands/` — custom slash commands
- `.claude/hooks/` — hook scripts, registered in settings.json
- `.mcp.json` — project MCP servers
