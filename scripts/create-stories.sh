#!/usr/bin/env bash
# create-stories.sh [--check] <issue number> <stories file>
#
# Turns an approved stories file (docs/plans/issue-<n>-stories.md) into one Story issue
# per story, linked to issue <n>. Run by the "Create stories" workflow after a stories PR
# merges, and by `pdlc plan-finish` with --check to validate the file before the PR.
# No model calls, no secrets: it needs only `gh` and a token that can write issues.
# Stories whose title already exists as an issue are skipped, so a re-run is safe.
set -euo pipefail

die() { echo "create-stories: $*" >&2; exit 1; }

check=0
if [ "${1:-}" = "--check" ]; then check=1; shift; fi
n="${1:-}"; file="${2:-}"
[[ "$n" =~ ^[0-9]+$ ]] || die "expected an issue number, got '$n'"
[ -s "$file" ] || die "stories file '$file' is missing or empty"
grep -q '{{' "$file" && die "$file still has {{placeholders}}"

dir="$(mktemp -d)"; trap 'rm -rf "$dir"' EXIT
awk -v d="$dir" 'BEGIN{n=0} /^## Story: /{n++; f=sprintf("%s/%02d.md", d, n)} n>0{print > f}' "$file"
count="$(ls "$dir" | wc -l | tr -d ' ')"
{ [ "$count" -ge 1 ] && [ "$count" -le 12 ]; } || die "expected 1 to 12 stories, found $count"

for f in "$dir"/*.md; do
  title="$(head -n 1 "$f" | sed 's/^## Story: *//')"
  label="$(grep -m1 '^Label:' "$f" | sed 's/^Label: *//' | tr -d '[:space:]')"
  [ -n "$title" ] || die "a story has no title"
  case "$label" in feature|content|marketing|bug) ;; *) die "story '$title': Label must be feature, content, marketing or bug (got '$label')";; esac
  grep -q '^- \[ \]' "$f" || die "story '$title' has no acceptance criteria"
done

if [ "$check" -eq 1 ]; then
  echo "create-stories: OK, $count stories:"
  for f in "$dir"/*.md; do echo "  - $(head -n 1 "$f" | sed 's/^## Story: *//')"; done
  exit 0
fi

command -v gh >/dev/null 2>&1 || die "gh is required"
existing="$(gh issue list --state all --limit 300 --json title --jq '.[].title')"
created=()
for f in "$dir"/*.md; do
  title="$(head -n 1 "$f" | sed 's/^## Story: *//')"
  label="$(grep -m1 '^Label:' "$f" | sed 's/^Label: *//' | tr -d '[:space:]')"
  if printf '%s\n' "$existing" | grep -qxF "$title"; then echo "skipped (already exists): $title"; continue; fi
  body="$dir/body.txt"
  {
    printf 'Epic: #%s\n\nStories file: `%s`\n\n' "$n" "$file"
    tail -n +2 "$f" | grep -v '^Label:'
    printf '\n---\nBuilt one story at a time, one pull request per story, with `Closes #<this issue>`.\n'
  } > "$body"
  url="$(gh issue create --title "$title" --label "$label" --body-file "$body")"
  created+=("$url"); echo "created $url"
done

if [ "${#created[@]}" -gt 0 ]; then
  gh issue comment "$n" --body "Stories created from the approved stories PR:
$(printf -- '- %s\n' "${created[@]}")"
fi
echo "done: ${#created[@]} created"
