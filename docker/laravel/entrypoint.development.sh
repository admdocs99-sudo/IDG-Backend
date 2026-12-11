#!/bin/bash
set -e

# The application directory is bind-mounted over the image, so the vendor
# directory from the image build is not available at runtime. Install (or
# refresh) PHP dependencies before booting Laravel.
if [ ! -d /var/www/html/vendor ]; then
    echo "Installing PHP dependencies..."
    composer install --no-interaction --prefer-dist
fi

# Only create an application key when one does not exist yet. Regenerating it
# on every container start would invalidate signed URLs, sessions and tokens.
if ! grep -q '^APP_KEY=base64:' /var/www/html/.env 2>/dev/null; then
    php artisan key:generate --force
fi

php artisan migrate --force

php artisan serve --host=0.0.0.0 --port=8000 &

php artisan queue:work --tries=3 --timeout=60
