#!/usr/bin/env bash
# launch.sh <slug>: starts run.sh as a transient user service, so the session survives this terminal and T3 restarts.
set -euo pipefail
SLUG=${1:?slug}
systemd-run --user --unit "sonnet56-$SLUG" --collect --property=KillMode=mixed \
  /bin/bash "$(dirname "$(readlink -f "$0")")/run.sh" "$SLUG"
