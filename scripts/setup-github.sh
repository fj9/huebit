#!/usr/bin/env bash
# One-off setup for a new app repo: labels, Pages, and the project board.
# Needs: gh (logged in; for the board run `gh auth refresh -s project`).
# Usage: scripts/setup-github.sh [owner/repo]
set -euo pipefail
cd "$(dirname "$0")/.."
REPO="${1:-$(gh repo view --json nameWithOwner --jq .nameWithOwner)}"
OWNER="${REPO%%/*}"

while IFS='|' read -r name color desc; do
  gh label create "$name" --repo "$REPO" --color "$color" --description "$desc" --force
done < .github/labels.txt

# Pages from GitHub Actions (ignore if already set)
gh api -X POST "repos/$REPO/pages" -f build_type=workflow >/dev/null 2>&1 || true

# Board. Statuses are the factory's (ADR-0003): Idea, Spec, Plan, Build, Review, Launch, Maintain.
# GitHub's API cannot rename a board's status options, so this prints the one manual step.
TITLE="${REPO#*/}"
URL=$(gh project create --owner "$OWNER" --title "$TITLE" --format json --jq .url 2>/dev/null || true)
if [ -n "$URL" ]; then
  NUM=$(gh project list --owner "$OWNER" --format json --jq ".projects[]|select(.title==\"$TITLE\")|.number" | head -1)
  gh project link "$NUM" --owner "$OWNER" --repo "$REPO" || true
  echo "Board: $URL"
else
  echo "Could not create the board (needs the 'project' scope). Create it in the GitHub UI."
fi
cat <<'MSG'

Manual, once per board (Settings of the project):
  1. Status field: set the options to Idea, Spec, Plan, Build, Review, Launch, Maintain.
  2. Workflows: turn on "Item added to project" -> Idea, "Item closed" -> Maintain,
     and "Auto-add to project" for this repo.
MSG
