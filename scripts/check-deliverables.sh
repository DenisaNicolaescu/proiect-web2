#!/usr/bin/env bash
# Fails when a required file is missing or empty, .env is tracked, or a Markdown file
# has a local link. Reads the files git tracks, so names must match exactly, capitals included.
set -euo pipefail
cd "$(dirname "$0")/.."

required=(
  README.md
  SUBMISSION.md
  AI_LOG.md
  INTERVIEW.md
  WEEK.md
  docs/REQUIREMENTS.md
  docs/agents/DECISIONS.md
  .env.example
)
tracked=$(git ls-files)
failed=0

fail() {
  echo "✗ $1"
  failed=1
}

for file in "${required[@]}"; do
  if ! grep -qxF -- "$file" <<<"$tracked"; then
    fail "$file is missing (exact name, tracked by git)"
  elif [[ ! -s $file ]]; then
    fail "$file is empty"
  fi
done

if env_files=$(grep -E '(^|/)\.env$' <<<"$tracked"); then
  fail ".env is tracked by git: $env_files"
fi

# These four describe the rule, so they contain the text. git grep: 0 found, 1 not found, 2+ error.
status=0
links=$(git grep -n 'file:///' -- '*.md' \
  ':!docs/REVIEW-P1.md' ':!docs/LESSONS-P1.md' ':!docs/lab2.md' ':!docs/catalog-rules.md') || status=$?
if ((status == 0)); then
  fail "local links in Markdown:"$'\n'"$links"
elif ((status > 1)); then
  fail "git grep failed with status $status"
fi

((failed == 0)) && echo "✓ deliverables ok"
exit "$failed"
