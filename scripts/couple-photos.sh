#!/bin/sh
# Builds the couple photos of the site from the originals in raw-pictures/ (kept out of the repo).
# Each photo is cropped to a square around both faces, then scaled down.
# The hat spots in src/lib/photos.ts are measured on these crops: move them along when a crop changes.
set -eu

cd "$(dirname "$0")/.."
out=src/lib/assets/couples
mkdir -p "$out"

# name, crop size, offset from the top, offset from the left (in pixels of the original)
# sips scales before it crops when given both at once, hence a lossless crop first.
tmp=$(mktemp -d)
trap 'rm -r "$tmp"' EXIT
while read -r name size top left; do
	sips -c "$size" "$size" --cropOffset "$top" "$left" -s format png "raw-pictures/$name.jpeg" --out "$tmp/$name.png" >/dev/null
	sips -Z 400 -s format avif -s formatOptions 60 "$tmp/$name.png" --out "$out/$name.avif" >/dev/null
done <<'LIST'
carole-1 911 0 158
carole-2 911 0 0
coline-2 607 20 0
coline-1 911 0 243
melissa-2 600 40 260
melissa-1 700 150 190
bunny-1 911 0 200
bunny-3 911 0 170
bunny-2 911 0 146
LIST
