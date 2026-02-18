#!/bin/bash
set -e
ROOT="/mnt/data/drug-guardian-bot/drug-guardian-bot-main"
echo "Installing frontend dependencies..."
cd "$ROOT"
if [ -f package-lock.json ] || [ -f yarn.lock ]; then
  npm install || true
else
  echo "No lockfile found; running npm install..."
  npm install || true
fi

echo "Installing backend dependencies..."
cd "$ROOT/backend"
npm install

echo "Installing electron (dev) dependencies..."
cd "$ROOT/electron"
npm install

echo "Done. To start services:"
echo " - Frontend (dev): cd $ROOT && npm run dev"
echo " - Backend: cd $ROOT/backend && npm start"
echo " - Electron (dev): ELECTRON_DEV=1 cd $ROOT/electron && npm start"
echo "Or run with docker-compose: cd $ROOT && docker-compose up --build"
