#!/usr/bin/env bash
# Builds the CV PDFs, one per site language:
#   cv/cv.md    -> public/cv/Leonardo_Chiaramonti_CV.pdf    (Italian)
#   cv/cv.en.md -> public/cv/Leonardo_Chiaramonti_CV_EN.pdf (English)
# Requires: pandoc + Google Chrome.
#
# Notes: legacy headless mode produces blank pages on macOS, so we use
# --headless=new. That mode may not exit after printing, so we run Chrome
# in the background, wait for the PDF to appear, then kill it.
set -euo pipefail

cd "$(dirname "$0")/.."

CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

cleanup() {
  if [ -n "${CHROME_PID:-}" ]; then
    kill "$CHROME_PID" 2>/dev/null || true
    wait "$CHROME_PID" 2>/dev/null || true
    CHROME_PID=""
  fi
  rm -rf "${TMP_HTML:-}" "${PROFILE_DIR:-}" 2>/dev/null || true
}
trap cleanup EXIT

# build_cv <source.md> <output.pdf> <lang>
build_cv() {
  local src="$1" out="$2" lang="$3"
  TMP_HTML="$(mktemp -t cv).html"
  PROFILE_DIR="$(mktemp -d -t cvchrome)"

  pandoc "$src" \
    --standalone \
    --metadata pagetitle="Leonardo Chiaramonti — CV" \
    --metadata lang="$lang" \
    --css cv/cv.css \
    --embed-resources \
    -o "$TMP_HTML"

  mkdir -p "$(dirname "$out")"
  rm -f "$out"

  "$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
    --user-data-dir="$PROFILE_DIR" \
    --print-to-pdf="$out" "file://$TMP_HTML" >/dev/null 2>&1 &
  CHROME_PID=$!

  for _ in $(seq 1 60); do
    if [ -s "$out" ]; then
      sleep 1 # let Chrome finish flushing the file
      break
    fi
    sleep 0.5
  done

  if [ ! -s "$out" ]; then
    echo "ERROR: Chrome did not produce $out" >&2
    exit 1
  fi

  cleanup
  echo "Wrote $out"
}

build_cv cv/cv.md public/cv/Leonardo_Chiaramonti_CV.pdf it
build_cv cv/cv.en.md public/cv/Leonardo_Chiaramonti_CV_EN.pdf en
