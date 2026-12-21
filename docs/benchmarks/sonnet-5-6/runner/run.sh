#!/usr/bin/env bash
# run.sh <slug>
# One headless Claude Code session in $B/<slug>/work with an isolated home and a minimal environment. Writes
# <slug>/<slug>.started / .jsonl / .stderr / .exitcode / .finished (UTC ISO, ms) and .invocation.json.
# Start it with launch.sh so it outlives the terminal.
set -euo pipefail
. "$(dirname "$0")/env.sh"
SLUG=${1:?slug}
PROMPT_FILE=$B/prompts/$SLUG.txt
R=$B/$SLUG
for p in "$R/work" "$PROMPT_FILE" "$CHROME" "$PWMCP" "$CLAUDE_BIN" "$PROXY_KEY_FILE"; do
  [ -e "$p" ] || { echo "missing: $p" >&2; exit 1; }
done
[ -e "$R/$SLUG.started" ] && { echo "already started: $R/$SLUG.started" >&2; exit 1; }
stamp() { date -u +%Y-%m-%dT%H:%M:%S.%3NZ; }
ENVV=(
  HOME="$R/home"
  TMPDIR="$R/tmp"
  PATH="$NODE_DIR:/usr/local/bin:/usr/bin:/bin"
  SHELL=/bin/bash
  LANG=C.UTF-8
  TERM=dumb
  USER=dara
  CHROME_PATH="$CHROME"
  PLAYWRIGHT_BROWSERS_PATH="$PW_BROWSERS"
  npm_config_cache="$B/npm-cache"
  CLAUDE_CODE_DISABLE_BUNDLED_SKILLS=1
  CLAUDE_CODE_SYNC_SKILLS=0
  CLAUDE_CODE_SYNC_PLUGINS=0
  CLAUDE_CODE_DISABLE_POLICY_SKILLS=1
  DISABLE_AUTOUPDATER=1
  CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1
  ANTHROPIC_BASE_URL="$PROXY_URL"
)
ARGV=(-p --model "$MODEL" --effort "$EFFORT" --strict-mcp-config --mcp-config "$R/mcp.json"
  --dangerously-skip-permissions --output-format stream-json --verbose)
"$NODE_BIN" -e '
  const [file, exe, version, model, effort, prompt, sha, ...rest] = process.argv.slice(1);
  const i = rest.indexOf("--");
  require("fs").writeFileSync(file, JSON.stringify({
    exe, version, model, effort,
    wrapper: "sudo unshare --mount; mount --bind empty-etc over /etc/codex and /etc/claude-code; read-only empty folder over /home/dara/.claude, .agents and .gemini; mount --bind <run>/tmp /tmp; setpriv --reuid=dara --regid=dara --init-groups; env -i",
    argv: rest.slice(0, i), promptFile: prompt, promptSha256: sha, env: rest.slice(i + 1),
  }, null, 2) + "\n");
' "$R/$SLUG.invocation.json" "$CLAUDE_BIN" "$("$CLAUDE_BIN" --version)" "$MODEL" "$EFFORT" "$PROMPT_FILE" \
  "$(sha256sum "$PROMPT_FILE" | cut -d' ' -f1)" "${ARGV[@]}" -- "${ENVV[@]}"
stamp >"$R/$SLUG.started"
set +e
# A private mount namespace hides the box's and Dara's agent instructions and the shared /tmp; the session then
# runs as dara with only the environment above. Context isolation, not a filesystem jail.
sudo -n unshare --mount --propagation private -- /bin/sh -c '
  mount --bind "$1" /etc/codex && mount --bind "$1" /etc/claude-code && mount --bind "$2" /tmp &&
  mount -o bind,ro "$4" /home/dara/.claude && mount -o bind,ro "$4" /home/dara/.agents && mount -o bind,ro "$4" /home/dara/.gemini &&
  cd "$3" && shift 4 &&
  exec setpriv --reuid=dara --regid=dara --init-groups -- "$@"
' sh "$B/empty-etc" "$R/tmp" "$R/work" "$B/empty-user" env -i "${ENVV[@]}" "$CLAUDE_BIN" "${ARGV[@]}" <"$PROMPT_FILE" >"$R/$SLUG.jsonl" 2>"$R/$SLUG.stderr"
code=$?
set -e
stamp >"$R/$SLUG.finished"
echo "$code" >"$R/$SLUG.exitcode"
exit "$code"
