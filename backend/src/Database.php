<?php
declare(strict_types=1);

namespace EstetAutoplus;

use PDO;
use PDOException;
use RuntimeException;

final class Database
{
    private ?PDO $pdo = null;

    public function connection(): PDO
    {
        if ($this->pdo instanceof PDO) {
            return $this->pdo;
        }

        $host = Config::get('DB_HOST', 'mysql');
        $port = Config::get('DB_PORT', '3306');
        $name = Config::get('DB_NAME', 'estet_autoplus');
        $user = Config::get('DB_USER', 'estet');
        $password = Config::get('DB_PASSWORD', 'change-me');
        $dsn = "mysql:host={$host};port={$port};dbname={$name};charset=utf8mb4";

        try {
            $this->pdo = new PDO($dsn, $user, $password, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ]);
        } catch (PDOException $exception) {
            throw new RuntimeException('Database connection failed.', 0, $exception);
        }

        return $this->pdo;
    }
}
