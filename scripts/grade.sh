#!/bin/sh
# Editorial frames: aubergine duotone, so mixed stock reads as one shoot and the
# colour world stays away from titan's cold steel and the reference sites' warm neutrals.
# The eight pieces get the same aubergine duotone as the editorial frames: eight
# photographs from eight shoots, and one grade is what makes them read as one.
set -e
M=/opt/instinct/media/bin/magick
cd "$(dirname "$0")/.."

for f in hero-a hero-b hero-c atelier-1 atelier-2 atelier-3 atelier-4 edit-1 edit-2 edit-3 edit-4 store-1 store-2 detail-1 detail-2 fabric-1 fabric-2; do
  $M "public/img/$f.jpg" -resize 1800x1800\> -colorspace gray -level 3%,97% \
    +level-colors '#1d0a26','#f7eaef' -brightness-contrast -4x10 -strip -interlace Plane -quality 84 "public/img/$f.jpg"
done

for f in piece-1 piece-2 piece-3 piece-4 piece-5 piece-6 piece-7 piece-8; do
  $M "public/img/$f.jpg" -resize 1100x1400^ -gravity center -extent 1100x1400 \
    -colorspace gray -level 3%,97% +level-colors '#1d0a26','#f7eaef' \
    -brightness-contrast -4x10 -strip -interlace Plane -quality 84 "public/img/$f.jpg"
done
echo graded
