<?php
declare(strict_types=1);

namespace EstetAutoplus;

use PDO;

final class EstimateController
{
    public function __construct(
        private readonly PDO $pdo,
        private readonly UploadService $uploads,
        private readonly RateLimiter $rateLimiter,
    ) {}

    public function create(): never
    {
        if (trim((string) ($_POST['website'] ?? '')) !== '') {
            JsonResponse::send(['ok' => true, 'message' => 'Обращение принято.'], 201);
        }

        $contact = $this->string('contact', true, 120);
        $name = $this->string('name', false, 120);
        $vehicle = $this->string('vehicle', false, 160);
        $comment = $this->string('comment', false, 2000);
        $source = $this->string('source', false, 80) ?: 'website';
        $consent = filter_var($_POST['consent'] ?? false, FILTER_VALIDATE_BOOLEAN);
        if (!$consent) throw new ValidationException('Необходимо согласие на обработку контактных данных.');

        $ip = $this->clientIp();
        $ipHash = hash_hmac('sha256', $ip, Config::get('IP_HASH_SECRET', 'replace-this-secret') ?? 'replace-this-secret');
        $this->rateLimiter->assertAllowed($ipHash, Config::int('RATE_LIMIT_PER_HOUR', 5), 3600);

        $photos = $this->uploads->store($_FILES['photos'] ?? []);
        $publicId = $this->uuidV4();

        $this->pdo->beginTransaction();
        try {
            $lead = $this->pdo->prepare(
                'INSERT INTO leads (public_id, name, contact, vehicle, comment, source, utm_source, utm_medium, utm_campaign, utm_content, utm_term, ip_hash, user_agent) VALUES (:public_id, :name, :contact, :vehicle, :comment, :source, :utm_source, :utm_medium, :utm_campaign, :utm_content, :utm_term, :ip_hash, :user_agent)'
            );
            $lead->execute([
                'public_id' => $publicId,
                'name' => $name ?: null,
                'contact' => $contact,
                'vehicle' => $vehicle ?: null,
                'comment' => $comment ?: null,
                'source' => $source,
                'utm_source' => $this->string('utm_source', false, 160) ?: null,
                'utm_medium' => $this->string('utm_medium', false, 160) ?: null,
                'utm_campaign' => $this->string('utm_campaign', false, 160) ?: null,
                'utm_content' => $this->string('utm_content', false, 160) ?: null,
                'utm_term' => $this->string('utm_term', false, 160) ?: null,
                'ip_hash' => $ipHash,
                'user_agent' => mb_substr((string) ($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 512),
            ]);
            $leadId = (int) $this->pdo->lastInsertId();

            $photoStatement = $this->pdo->prepare(
                'INSERT INTO lead_photos (lead_id, storage_path, original_name, mime_type, size_bytes, sha256) VALUES (:lead_id, :storage_path, :original_name, :mime_type, :size_bytes, :sha256)'
            );
            foreach ($photos as $photo) {
                $photoStatement->execute([
                    'lead_id' => $leadId,
                    'storage_path' => $photo['storagePath'],
                    'original_name' => $photo['originalName'],
                    'mime_type' => $photo['mimeType'],
                    'size_bytes' => $photo['sizeBytes'],
                    'sha256' => $photo['sha256'],
                ]);
            }
            $this->pdo->commit();
        } catch (\Throwable $exception) {
            if ($this->pdo->inTransaction()) $this->pdo->rollBack();
            $root = rtrim(Config::get('UPLOAD_DIR', dirname(__DIR__) . '/storage/uploads') ?? '', '/');
            foreach ($photos as $photo) @unlink($root . '/' . $photo['storagePath']);
            throw $exception;
        }

        JsonResponse::send([
            'ok' => true,
            'leadId' => $publicId,
            'message' => 'Фотографии получены. Специалист центра свяжется по указанному контакту.',
        ], 201);
    }

    private function string(string $key, bool $required, int $maxLength): string
    {
        $value = trim((string) ($_POST[$key] ?? ''));
        if ($required && $value === '') throw new ValidationException('Заполните обязательные поля.');
        if (mb_strlen($value) > $maxLength) throw new ValidationException('Одно из полей превышает допустимую длину.');
        return $value;
    }

    private function clientIp(): string
    {
        $trustedProxy = Config::get('TRUST_PROXY', '0') === '1';
        if ($trustedProxy && isset($_SERVER['HTTP_X_FORWARDED_FOR'])) {
            return trim(explode(',', (string) $_SERVER['HTTP_X_FORWARDED_FOR'])[0]);
        }
        return (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
    }

    private function uuidV4(): string
    {
        $data = random_bytes(16);
        $data[6] = chr((ord($data[6]) & 0x0f) | 0x40);
        $data[8] = chr((ord($data[8]) & 0x3f) | 0x80);
        return vsprintf('%s%s-%s-%s-%s-%s%s%s', str_split(bin2hex($data), 4));
    }
}
