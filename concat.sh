#!/bin/bash
# Concatenates intro + screen recording + outro into one final video.
# Run AFTER rendering both Remotion compositions.
#
# Usage:
#   npm run build -- --composition=PiHomeLabIntro --output=out/intro.mp4
#   npm run build -- --composition=PiHomeLabOutro --output=out/outro.mp4
#   ./concat.sh

set -e

INTRO="out/intro.mp4"
SCREEN="public/screen-recording.mp4"
OUTRO="out/outro.mp4"
OUTPUT="out/final.mp4"

# Verify all inputs exist
for f in "$INTRO" "$SCREEN" "$OUTRO"; do
  if [ ! -f "$f" ]; then
    echo "Missing: $f"
    exit 1
  fi
done

# Write concat list
cat > /tmp/concat_list.txt <<EOF
file '$(pwd)/$INTRO'
file '$(pwd)/$SCREEN'
file '$(pwd)/$OUTRO'
EOF

# Concatenate — re-encodes to ensure consistent codec/framerate across all parts
ffmpeg -y \
  -f concat -safe 0 -i /tmp/concat_list.txt \
  -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" \
  -c:v libx264 -preset fast -crf 18 \
  -c:a aac -b:a 192k \
  -movflags +faststart \
  "$OUTPUT"

echo "Done → $OUTPUT"
