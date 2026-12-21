#!/bin/sh
set -eu
cd "$(dirname "$0")"
exec node server.js "${1:-8000}"
