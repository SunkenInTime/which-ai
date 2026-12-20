# Shared settings for the Gemini Helium gallery runs in Antigravity on t3os (headless, over ACP).
# Sourced by setup.sh and run.sh. Same starter, skill files, browser and npm cache as the Gemini 4 Neon runs
# (~/Code/bench-neon-agy), through symlinks and copies.
B=/home/dara/Code/bench-helium
MODEL=gemini-helium
THINKING=xhigh
AGY_RELEASE=30b9f46b8d3574f6b264ea4599d98ef026e32b46e0bcb1605221d8e2796968ad
AGY_VERSION=1.6.1
AGY_DIR=/home/dara/.t3/tools/antigravity-acp/linux-x64/versions/$AGY_RELEASE
AGY_BIN=$AGY_DIR/antigravity
NODE_BIN=/home/dara/.local/share/vite-plus/js_runtime/node/26.13.1/bin/node
NODE_DIR=$(dirname "$NODE_BIN")
PW_BROWSERS=$B/ms-playwright
CHROME=$PW_BROWSERS/chromium-1247/chrome-linux64/chrome
STARTER_LOCK_SHA=ce550054f4cc7927b16ae799d6108b8e122542ea0f17dd57142fbbd4ec1cb915
# The Antigravity sign-in T3 keeps for this box (Google OAuth tokens, file storage).
REAL_TOKEN_DIR=/home/dara/.t3/userdata/providers/antigravity/ac0a3dfd6dddb20962cecff6ee5fe65e19d3923be20e52c5ab52ff877f7e4c32/antigravity-acp

skill_for() {
  case "$1" in
    frontend-design | preflight*) echo frontend-design ;;
    no-skills | probe) echo "" ;;
    *) echo "unknown slug: $1" >&2; return 1 ;;
  esac
}
