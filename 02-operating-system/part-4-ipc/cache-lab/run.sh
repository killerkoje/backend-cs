#!/bin/bash
set -eu
cd "$(dirname "$0")"
dir=$(mktemp -d /tmp/cache-lab.XXXXXXXX)
cleanup() {
  if [ -n "${redis_pid:-}" ]; then
    kill "$redis_pid" 2>/dev/null || true
    wait "$redis_pid" || true
  fi
  if [ -f "$dir/db/postmaster.pid" ]; then
    pg_ctl -D "$dir/db" -m fast -w stop || return
  fi
  rm -rf "$dir"
}
trap cleanup EXIT
initdb -U lab -D "$dir/db" -A trust --no-locale -E UTF8 >/dev/null
pg_ctl -D "$dir/db" -l "$dir/db.log" -o "-k $dir -c listen_addresses=''" -w start
redis-server --port 0 --unixsocket "$dir/redis.sock" --dir "$dir" --save "" --appendonly no >"$dir/redis.log" &
redis_pid=$!
for i in {1..100}; do
  [ -S "$dir/redis.sock" ] && break
  sleep 0.05
done
node lab.js "$dir"
