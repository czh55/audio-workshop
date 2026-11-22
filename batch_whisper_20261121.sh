#!/bin/bash
# Sequential openai-whisper transcription for 2026-11-21 batch
set -u
export PATH="$PATH:/Users/chenzhiheng/Library/Python/3.9/bin"
export PYTHONUNBUFFERED=1
ROOT="/Users/chenzhiheng/Projects/audio-workshop"
LOGDIR="$ROOT/batch_logs_20261121"
mkdir -p "$LOGDIR"
cd "$ROOT"

# county already started separately as PID 12303 — wait for it if still running
wait_pid_if_alive() {
  local pid="$1"
  if kill -0 "$pid" 2>/dev/null; then
    echo "[$(date +%H:%M:%S)] waiting existing pid $pid"
    while kill -0 "$pid" 2>/dev/null; do sleep 30; done
    echo "[$(date +%H:%M:%S)] pid $pid finished"
  fi
}

# If county whisper already running, wait; else run it
if pgrep -f "whisper county_consumption_atlas.m4a" >/dev/null 2>&1; then
  echo "[$(date +%H:%M:%S)] county already running, waiting..."
  while pgrep -f "whisper county_consumption_atlas.m4a" >/dev/null 2>&1; do sleep 30; done
  echo "[$(date +%H:%M:%S)] county done"
elif [[ ! -s "$ROOT/county_consumption_atlas.txt" ]]; then
  echo "[$(date +%H:%M:%S)] START county_consumption_atlas"
  whisper county_consumption_atlas.m4a --model small --language Chinese --output_dir . \
    >"$LOGDIR/county_consumption_atlas.log" 2>&1
  echo "[$(date +%H:%M:%S)] DONE county_consumption_atlas exit=$?"
else
  echo "[$(date +%H:%M:%S)] SKIP county_consumption_atlas (txt exists)"
fi

SLUGS=(
  qianjing_35plus_relationships
  demography_low_fertility_li_ting
  anthropic_trillion_ipo
  japan_alcohol_food_guide
)

for slug in "${SLUGS[@]}"; do
  if [[ -s "$ROOT/${slug}.txt" ]]; then
    echo "[$(date +%H:%M:%S)] SKIP $slug (txt exists)"
    continue
  fi
  if [[ ! -f "$ROOT/${slug}.m4a" ]]; then
    echo "[$(date +%H:%M:%S)] MISS $slug.m4a"
    continue
  fi
  echo "[$(date +%H:%M:%S)] START $slug"
  whisper "${slug}.m4a" --model small --language Chinese --output_dir . \
    >"$LOGDIR/${slug}.log" 2>&1
  echo "[$(date +%H:%M:%S)] DONE $slug exit=$?"
done

echo "[$(date +%H:%M:%S)] ALL_DONE"
echo ALL_DONE >>"$LOGDIR/batch.log"
