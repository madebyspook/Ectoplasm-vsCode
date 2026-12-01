#!/usr/bin/env bash
set -eu

# Format one label per card.
print_label() {
  local name="$1"
  printf 'Theme: %s\n' "$name"
}

cards=("Ectoplasm" "Glow")
for card in "${cards[@]}"; do
  if [[ "$card" != "Glow" ]]; then
    print_label "$card"
  fi
done
