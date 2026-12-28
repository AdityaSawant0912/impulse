# 0001: The agent edits only `docs/`

Date: 2026-12-28 · Status: accepted

**Decision.** Claude Code can read the whole project, but its edit tools work only inside `docs/`. A hook in `.claude/hooks/docs-only.js` blocks every other path. Shell commands ask Aditya first.

**Why.** Aditya writes all code, stubs and tests himself. Blocking the edit is more reliable than asking the agent to remember.

**Rejected.** Listing source, tests and Cargo files as blocked paths: any path missing from the list would be editable.

**Known limit.** The hook does not inspect shell commands, so an approved command could still write elsewhere.
