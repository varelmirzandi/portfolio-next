#!/usr/bin/env bash
set -euo pipefail

SRC_DIR="/home/bmbngsh/github-portfolio/portfolio-next"
GH_PAGES_DIR="/home/bmbngsh/github-portfolio/varelmirzandi.github.io"
NGINX_DIR="/var/www/html"

cd "$SRC_DIR"
echo "==> [1/3] Building portfolio-next..."
npm run build

echo "==> [2/3] Syncing out/ -> Nginx ($NGINX_DIR)..."
rsync -av --delete "$SRC_DIR/out/" "$NGINX_DIR/"

echo "==> [3/3] Syncing out/ -> GitHub Pages ($GH_PAGES_DIR)..."
rsync -av --delete --exclude='.git' --exclude='.nojekyll' "$SRC_DIR/out/" "$GH_PAGES_DIR/"

echo "==> Done! Nginx (portfolio.local) dan varelmirzandi.github.io sudah sinkron."
