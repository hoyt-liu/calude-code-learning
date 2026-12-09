# Hooks

Put hook scripts here and register them in `.claude/settings.json` under `"hooks"`.

Example (run typecheck after every edit):

```json
"hooks": {
  "PostToolUse": [
    {
      "matcher": "Edit|Write",
      "hooks": [{ "type": "command", "command": "npm run typecheck --silent" }]
    }
  ]
}
```
