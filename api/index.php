<?php

// Ensure writable /tmp directories exist on Vercel's read-only serverless filesystem.
foreach ([
    '/tmp/storage/app/public',
    '/tmp/storage/framework/cache/data',
    '/tmp/storage/framework/sessions',
    '/tmp/storage/framework/views',
    '/tmp/storage/logs',
    '/tmp/bootstrap/cache',
] as $directory) {
    if (! is_dir($directory)) {
        mkdir($directory, 0775, true);
    }
}

// Forward Vercel serverless requests to Laravel's public entry point.
require __DIR__.'/../public/index.php';
