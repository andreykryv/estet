<?php
declare(strict_types=1);

namespace EstetAutoplus;

use RuntimeException;

final class UploadService
{
    /** @var array<string,string> */
    private array $mimeExtensions = [
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/webp' => 'webp',
        'image/heic' => 'heic',
        'image/heif' => 'heif',
    ];

    /** @return list<array{storagePath:string,originalName:string,mimeType:string,sizeBytes:int,sha256:string}> */
    public function store(array $files): array
    {
        $normalized = $this->normalize($files);
        $maxFiles = Config::int('UPLOAD_MAX_FILES', 8);
        $maxBytes = Config::int('UPLOAD_MAX_BYTES', 8 * 1024 * 1024);

        if (count($normalized) < 1) {
            throw new ValidationException('Добавьте хотя бы одну фотографию.');
        }
        if (count($normalized) > $maxFiles) {
            throw new ValidationException("Можно загрузить не более {$maxFiles} фотографий.");
        }

        $root = rtrim(Config::get('UPLOAD_DIR', dirname(__DIR__) . '/storage/uploads') ?? '', '/');
        $relativeDir = date('Y/m/d');
        $absoluteDir = $root . '/' . $relativeDir;
        if (!is_dir($absoluteDir) && !mkdir($absoluteDir, 0750, true) && !is_dir($absoluteDir)) {
            throw new RuntimeException('Unable to create upload directory.');
        }

        $stored = [];
        try {
            foreach ($normalized as $file) {
                if ($file['error'] !== UPLOAD_ERR_OK) {
                    throw new ValidationException('Один из файлов загрузился с ошибкой.');
                }
                if ($file['size'] <= 0 || $file['size'] > $maxBytes) {
                    throw new ValidationException('Размер каждого изображения должен быть не более 8 МБ.');
                }

                $finfo = new \finfo(FILEINFO_MIME_TYPE);
                $mime = (string) $finfo->file($file['tmp_name']);
                if (!isset($this->mimeExtensions[$mime])) {
                    throw new ValidationException('Разрешены JPG, PNG, WebP, HEIC и HEIF.');
                }

                $filename = bin2hex(random_bytes(18)) . '.' . $this->mimeExtensions[$mime];
                $absolutePath = $absoluteDir . '/' . $filename;
                if (!move_uploaded_file($file['tmp_name'], $absolutePath)) {
                    throw new RuntimeException('Unable to persist uploaded file.');
                }
                chmod($absolutePath, 0640);

                $stored[] = [
                    'storagePath' => $relativeDir . '/' . $filename,
                    'originalName' => mb_substr((string) $file['name'], 0, 255),
                    'mimeType' => $mime,
                    'sizeBytes' => (int) $file['size'],
                    'sha256' => hash_file('sha256', $absolutePath),
                ];
            }
        } catch (\Throwable $exception) {
            foreach ($stored as $item) {
                @unlink($root . '/' . $item['storagePath']);
            }
            throw $exception;
        }

        return $stored;
    }

    /** @return list<array{name:string,type:string,tmp_name:string,error:int,size:int}> */
    private function normalize(array $files): array
    {
        if (!isset($files['name'])) return [];
        if (!is_array($files['name'])) {
            return [[
                'name' => (string) $files['name'],
                'type' => (string) ($files['type'] ?? ''),
                'tmp_name' => (string) ($files['tmp_name'] ?? ''),
                'error' => (int) ($files['error'] ?? UPLOAD_ERR_NO_FILE),
                'size' => (int) ($files['size'] ?? 0),
            ]];
        }

        $result = [];
        foreach ($files['name'] as $index => $name) {
            $result[] = [
                'name' => (string) $name,
                'type' => (string) ($files['type'][$index] ?? ''),
                'tmp_name' => (string) ($files['tmp_name'][$index] ?? ''),
                'error' => (int) ($files['error'][$index] ?? UPLOAD_ERR_NO_FILE),
                'size' => (int) ($files['size'][$index] ?? 0),
            ];
        }
        return $result;
    }
}
