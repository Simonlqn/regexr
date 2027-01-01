#!/bin/bash
set -e

CONFIG=/var/www/html/server/Config.php

# 首次启动时从环境变量生成 Config.php
if [ ! -f "$CONFIG" ]; then
  cat > "$CONFIG" <<EOF
<?php
define('DB_HOST', '${DB_HOST:-db}');
define('DB_PORT', '${DB_PORT:-3306}');
define('DB_SOCK', null);
define('DB_USER_NAME', '${DB_USER_NAME:-regexr}');
define('DB_PASSWORD', '${DB_PASSWORD:-regexr}');
define('DB_NAME', '${DB_NAME:-regexr}');
define('CACHE_PATH', '/tmp/regexr-cache/');
define('DEBUG', false);
define('SESSION_NAME', 'session');

define('GOOGLE_ID', '--');
define('GOOGLE_SECRET', '--');
define('GITHUB_ID', '--');
define('GITHUB_SECRET', '--');
define('FACEBOOK_ID', '--');
define('FACEBOOK_SECRET', '--');
EOF
  chown www-data:www-data "$CONFIG"
  echo "[entrypoint] Config.php generated from environment."
fi

# 缓存目录每次启动都确保存在（/tmp 重启后可能被清空）
mkdir -p /tmp/regexr-cache
chown -R www-data:www-data /tmp/regexr-cache

exec "$@"
