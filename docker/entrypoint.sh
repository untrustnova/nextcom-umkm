#!/bin/sh
set -eu

cd /var/www/html

mkdir -p \
    storage/app/public \
    storage/framework/cache/data \
    storage/framework/sessions \
    storage/framework/views \
    storage/logs \
    bootstrap/cache \
    database

# Ensure SQLite database file and parent directory exist when SQLite is configured.
if [ "${DB_CONNECTION:-sqlite}" = "sqlite" ]; then
    DB_PATH="${DB_DATABASE:-/var/www/html/database/database.sqlite}"
    if [ "${DB_PATH}" != ":memory:" ]; then
        mkdir -p "$(dirname "${DB_PATH}")"
        if [ ! -f "${DB_PATH}" ]; then
            touch "${DB_PATH}"
        fi
    fi
fi

# Ensure public storage symlink exists for uploaded hero photos.
if [ ! -L public/storage ] && [ ! -e public/storage ]; then
    php artisan storage:link --no-interaction || true
fi

chown -R www-data:www-data storage bootstrap/cache database

if [ "${RUN_MIGRATIONS:-false}" = "true" ]; then
    php artisan migrate --force --no-interaction
fi

if [ "${APP_ENV:-production}" = "production" ] && [ -n "${APP_KEY:-}" ]; then
    php artisan config:cache --no-interaction
    php artisan route:cache --no-interaction
    php artisan view:cache --no-interaction
fi

exec "$@"
