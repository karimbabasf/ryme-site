#!/bin/bash
# This repo is public. Fails when something in it does not belong in public: a kind of file the site does not use, a
# key, an email address that is not the site's own, or a path from somebody's computer.
cd "$(dirname "$0")/.." || exit 1
bad=0
say() { echo "$1"; echo "$2" | sed 's/^/  /'; bad=1; }

strange=$(git ls-files | grep -vE '\.(html|css|js|svg|png|webp|woff2)$|^(README\.md|robots\.txt|vercel\.json|\.gitignore|\.vercelignore|fonts/OFL-[a-z]+\.txt|tools/check-public\.sh|\.github/workflows/check\.yml)$')
[ -n "$strange" ] && say "Files this site does not use. If one belongs here, add it to tools/check-public.sh:" "$strange"

# Only the file and line, so the log does not repeat what it found.
mail=$(git grep -nIE '[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.[A-Za-z]{2,}' -- . ':!fonts/OFL-*' | grep -vE '@rymewallet\.com' | cut -d: -f1,2)
[ -n "$mail" ] && say "Email addresses that are not the site's own:" "$mail"

paths=$(git grep -nIE '/(Users|home)/[a-z]' -- . ':!tools/check-public.sh' | cut -d: -f1,2)
[ -n "$paths" ] && say "Paths from somebody's computer:" "$paths"

keys=$(git grep -nIE 'BEGIN [A-Z ]*PRIVATE KEY|(secret|token|password|api_?key)["'"'"' ]*[:=]["'"'"' ]*[A-Za-z0-9_/+-]{12,}' -- . ':!tools/check-public.sh' | cut -d: -f1,2)
[ -n "$keys" ] && say "Looks like a key or a password:" "$keys"

[ $bad = 0 ] && echo "Nothing private in here."
exit $bad
