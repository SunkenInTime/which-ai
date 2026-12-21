#!/usr/bin/env bash
# setup.sh <no-skills|frontend-design|design-taste|preflight>
# Creates $B/<slug>/{work,home,tmp}: starter eeeb008 + npm ci, the condition's skill (if any) in
# work/.claude/skills, a baseline commit, and an isolated HOME whose Claude settings only turn off account sync
# and name the key helper, plus an MCP config with the browser.
set -euo pipefail
. "$(dirname "$0")/env.sh"
SLUG=${1:?slug}
SKILL=$(skill_for "$SLUG")
R=$B/$SLUG
[ -e "$R" ] && { echo "exists: $R" >&2; exit 1; }
mkdir -p "$R/work" "$R/home/.claude" "$R/tmp"
chmod 700 "$R/home/.claude"
tar -xf "$B/inputs/starter-eeeb008.tar" -C "$R/work"
lock=$(sha256sum "$R/work/package-lock.json" | cut -d' ' -f1)
[ "$lock" = "$STARTER_LOCK_SHA" ] || { echo "lockfile sha mismatch: $lock" >&2; exit 1; }
(cd "$R/work" && PATH="$NODE_DIR:/usr/bin:/bin" npm_config_cache="$B/npm-cache" npm ci --no-audit --no-fund --loglevel=error >"$R/npm-ci.log" 2>&1)
msg="Benchmark starter eeeb008"
if [ -n "$SKILL" ]; then
  mkdir -p "$R/work/.claude/skills"
  cp -r "$B/inputs/skills/$SKILL" "$R/work/.claude/skills/$SKILL"
  msg="$msg + $SKILL skill"
fi
git -C "$R/work" init -q
git -C "$R/work" add -A
git -C "$R/work" -c user.name=bench -c user.email=bench@localhost commit -qm "$msg"
git -C "$R/work" rev-parse HEAD >"$R/baseline-commit.txt"
printf '{"hasCompletedOnboarding":true}\n' >"$R/home/.claude.json"
printf '{"syncClaudeAiSkills":false,"syncClaudeAiPlugins":false,"apiKeyHelper":"cat %s"}\n' "$PROXY_KEY_FILE" >"$R/home/.claude/settings.json"
cat >"$R/mcp.json" <<EOF
{ "mcpServers": {
  "browser": { "command": "$NODE_BIN", "args": ["$PWMCP", "--browser", "chromium", "--isolated", "--headless", "--viewport-size", "1440x960", "--image-responses", "allow"], "env": { "PLAYWRIGHT_BROWSERS_PATH": "$PW_BROWSERS" } }
} }
EOF
echo "ok $R lock=$lock baseline=$(cat "$R/baseline-commit.txt") skill=${SKILL:-none}"
