<?php
declare(strict_types=1);

use EstetAutoplus\Config;
use EstetAutoplus\Database;
use EstetAutoplus\EstimateController;
use EstetAutoplus\JsonResponse;
use EstetAutoplus\RateLimiter;
use EstetAutoplus\UploadService;
use EstetAutoplus\ValidationException;

require dirname(__DIR__) . '/src/Config.php';
require dirname(__DIR__) . '/src/Database.php';
require dirname(__DIR__) . '/src/JsonResponse.php';
require dirname(__DIR__) . '/src/ValidationException.php';
require dirname(__DIR__) . '/src/RateLimiter.php';
require dirname(__DIR__) . '/src/UploadService.php';
require dirname(__DIR__) . '/src/EstimateController.php';

$allowedOrigins = Config::csv('CORS_ALLOWED_ORIGINS', 'http://localhost:3000,http://localhost:8080');
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && in_array($origin, $allowedOrigins, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
    header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
}
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

try {
    if ($method === 'GET' && ($path === '/health' || $path === '/api/health')) {
        JsonResponse::send(['ok' => true, 'service' => 'estet-autoplus-api']);
    }

    if ($method === 'POST' && ($path === '/api/estimate' || $path === '/estimate')) {
        $pdo = (new Database())->connection();
        (new EstimateController($pdo, new UploadService(), new RateLimiter($pdo)))->create();
    }

    JsonResponse::send(['ok' => false, 'message' => 'Маршрут не найден.'], 404);
} catch (ValidationException $exception) {
    JsonResponse::send(['ok' => false, 'message' => $exception->getMessage()], $exception->status);
} catch (Throwable $exception) {
    error_log((string) $exception);
    JsonResponse::send(['ok' => false, 'message' => 'Внутренняя ошибка сервера.'], 500);
}
