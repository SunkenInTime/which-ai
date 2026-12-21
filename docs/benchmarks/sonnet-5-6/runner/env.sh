# Shared settings for the Sonnet 5.6 gallery runs in headless Claude Code on t3os. Sourced by setup.sh and run.sh.
# Same starter, frontend-design SKILL.md, browser and isolation as the earlier gallery runs on this box.
B=/home/dara/Code/bench-sonnet-5-6
MODEL=claude-sonnet-5-6
EFFORT=xhigh
NODE_BIN=/home/dara/.local/share/vite-plus/js_runtime/node/26.13.1/bin/node
NODE_DIR=$(dirname "$NODE_BIN")
PW_BROWSERS=$B/ms-playwright
CHROME=$PW_BROWSERS/chromium-1247/chrome-linux64/chrome
PWMCP=$B/tools/pwmcp/node_modules/@playwright/mcp/cli.js
STARTER_LOCK_SHA=ce550054f4cc7927b16ae799d6108b8e122542ea0f17dd57142fbbd4ec1cb915
CLAUDE_BIN=$(readlink -f /home/dara/.local/bin/claude)
# Through the CLIProxyAPI hub on this box (Anthropic Messages API, Claude subscriptions), as in the Fable 5.2
# Gemini-skill run: the box's own Claude login has ended.
PROXY_URL=http://127.0.0.1:8317
PROXY_KEY_FILE=/home/dara/cliproxyapi/client-key

skill_for() {
  case "$1" in
    frontend-design | preflight*) echo frontend-design ;;
    design-taste) echo design-taste-frontend ;;
    no-skills) echo "" ;;
    *) echo "unknown slug: $1" >&2; return 1 ;;
  esac
}
