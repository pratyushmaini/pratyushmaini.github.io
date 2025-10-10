#!/usr/bin/env bash
set -euo pipefail

URL="http://localhost:8080"

has_cmd() { command -v "$1" >/dev/null 2>&1; }

dcompose() {
  if has_cmd docker; then
    if docker compose version >/dev/null 2>&1; then
      docker compose "$@"
    elif has_cmd docker-compose; then
      docker-compose "$@"
    else
      echo "Docker is installed, but compose is missing." >&2
      exit 1
    fi
  else
    echo "Docker is not installed. Falling back to Bundler." >&2
    return 127
  fi
}

open_url() {
  local url="$1"
  case "$(uname -s)" in
    Darwin)
      if osascript -e 'id of app "Google Chrome"' >/dev/null 2>&1; then
        open -a "Google Chrome" "$url"
      else
        open "$url"
      fi
      ;;
    Linux)
      if has_cmd xdg-open; then xdg-open "$url"; else echo "Open $url"; fi
      ;;
    *)
      echo "Open $url"
      ;;
  esac
}

wait_ready() {
  local url="$1"
  echo "Waiting for $url to respond..."
  for i in {1..120}; do
    if curl -s -I "$url" | head -n1 | grep -qE 'HTTP/.* (200|30[12378])'; then
      echo "Ready: $url"
      return 0
    fi
    sleep 1
  done
  echo "Timed out waiting for $url" >&2
  return 1
}

# Prefer slim compose file if present
COMPOSE_FILE="docker-compose-slim.yml"
[[ -f "$COMPOSE_FILE" ]] || COMPOSE_FILE="docker-compose.yml"

if dcompose -f "$COMPOSE_FILE" up -d; then
  echo "Docker services started (\"$COMPOSE_FILE\")."
  wait_ready "$URL" || true
  open_url "$URL"
  echo "Follow logs with: docker compose -f $COMPOSE_FILE logs -f"
  echo "Stop with: docker compose -f $COMPOSE_FILE down -v"
  exit 0
fi

# Fallback: Bundler
if ! has_cmd bundle; then
  echo "Bundler not found. Install with: gem install bundler:2.5.7" >&2
  exit 1
fi

if ! has_cmd jekyll; then
  echo "Jekyll not found. After bundle install, it will be available via bundler." >&2
fi

echo "Starting Jekyll via Bundler..."
(bundle install >/dev/null 2>&1 || true)
bundle exec jekyll serve --livereload --config _config.yml,_config-dev.yml &
JEKYLL_PID=$!
trap 'kill $JEKYLL_PID 2>/dev/null || true' EXIT
wait_ready "http://127.0.0.1:4000" || true
open_url "http://127.0.0.1:4000"
wait "$JEKYLL_PID"
