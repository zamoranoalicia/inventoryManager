#!/usr/bin/env bash
set -euo pipefail
cd /var/www/farmactivabo/releases
release=$1
[[ $release =~ ^release-[0-9]+-[0-9]+-[a-f0-9]{40}$ ]]
test -s "$release/index.html"
grep -qF https://api.farmactivabo.com "$release"/assets/*.js
chmod -R u=rwX,go=rX "$release"
previous=$(readlink current)
switch_to() {
  ln -s "$1" "next-$$"
  mv -Tf "next-$$" current
}
verify() {
  curl --fail --silent --show-error --max-time 15 "https://farmactivabo.com/$1" |
    cmp - "$release/$2"
}
trap 'switch_to "$previous"; echo "Restored $previous" >&2' EXIT
switch_to "$release"
verify inventory index.html
for asset in "$release"/assets/*.{js,css}; do
  path=${asset#*/}
  verify "$path" "$path"
done
trap - EXIT
echo "Published $release"
# Keep five recent releases plus the previous and active targets.
ls -1dt release-*/ | tail -n +6 | while read -r old; do
  [[ ${old%/} != "$release" && ${old%/} != "$previous" ]] || continue
  [[ $old =~ ^release-[0-9]+-[0-9]+-[a-f0-9]{40}/$ ]] || continue
  rm -rf -- "$old"
done
