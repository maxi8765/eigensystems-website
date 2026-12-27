#!/usr/bin/env bash
# Prepares the built site for GitHub Pages. Source files are not touched.
# Usage: prepare-pages.sh <build dir> <base path, e.g. "/" or "/eigensystems-website/">
set -euo pipefail
dir="$1"; base="$2"
if [ "$base" != "/" ]; then
  # Vite does not rewrite root-relative paths written as plain strings in components.
  find "$dir/assets" -name '*.js' -print0 | xargs -0 sed -i -E \
    "s~([\"'\`])/(hero-bg\.|quokka-commercial\.|quokka-product-brief\.|cryptobox-product-brief\.|#about)~\1${base}\2~g"
  sed -i -E "s~: \"/~: \"${base}~g" "$dir/manifest.json"
fi
# Lets client-side routes such as /about load on Pages.
cp "$dir/index.html" "$dir/404.html"
