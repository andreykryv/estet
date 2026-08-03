<?php
declare(strict_types=1);

namespace EstetAutoplus;

final class Config
{
    public static function get(string $key, ?string $default = null): ?string
    {
        $value = getenv($key);
        return $value === false ? $default : $value;
    }

    public static function int(string $key, int $default): int
    {
        $value = self::get($key);
        return $value === null ? $default : max(0, (int) $value);
    }

    /** @return list<string> */
    public static function csv(string $key, string $default = ''): array
    {
        $value = self::get($key, $default) ?? '';
        return array_values(array_filter(array_map('trim', explode(',', $value))));
    }
}
