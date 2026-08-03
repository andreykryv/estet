<?php
declare(strict_types=1);

namespace EstetAutoplus;

use DateTimeImmutable;
use PDO;

final class RateLimiter
{
    public function __construct(private readonly PDO $pdo) {}

    public function assertAllowed(string $key, int $limit, int $windowSeconds): void
    {
        $windowStart = (new DateTimeImmutable())->setTimestamp((int) (floor(time() / $windowSeconds) * $windowSeconds));
        $this->pdo->beginTransaction();
        try {
            $select = $this->pdo->prepare('SELECT request_count FROM lead_rate_limits WHERE limiter_key = :key AND window_start = :window FOR UPDATE');
            $select->execute(['key' => $key, 'window' => $windowStart->format('Y-m-d H:i:s')]);
            $row = $select->fetch();

            if ($row && (int) $row['request_count'] >= $limit) {
                $this->pdo->rollBack();
                throw new ValidationException('Слишком много отправок. Повторите попытку позже.', 429);
            }

            if ($row) {
                $update = $this->pdo->prepare('UPDATE lead_rate_limits SET request_count = request_count + 1, updated_at = CURRENT_TIMESTAMP WHERE limiter_key = :key AND window_start = :window');
                $update->execute(['key' => $key, 'window' => $windowStart->format('Y-m-d H:i:s')]);
            } else {
                $insert = $this->pdo->prepare('INSERT INTO lead_rate_limits (limiter_key, window_start, request_count) VALUES (:key, :window, 1)');
                $insert->execute(['key' => $key, 'window' => $windowStart->format('Y-m-d H:i:s')]);
            }
            $this->pdo->commit();
        } catch (\Throwable $exception) {
            if ($this->pdo->inTransaction()) $this->pdo->rollBack();
            throw $exception;
        }
    }
}
