# ESTET AUTOPLUS — Premium Body Restoration Center

Полностью переработанный сайт кузовного центра «ЭстетАвтоПлюс» в эстетике premium motorsport / racing engineering center.

## Состав проекта

- `frontend/` — Next.js 15 App Router + TypeScript;
- `backend/` — PHP 8.4 API для заявок и загрузки фотографий;
- `backend/schema.sql` — MySQL-схема;
- `infra/nginx/` — единая точка входа и проксирование `/api`;
- `docker-compose.yml` — локальный запуск всего стека.

## Быстрый запуск через Docker

Требования: Docker и Docker Compose.

```bash
docker compose up --build
```

Сайт: `http://localhost:8080`  
API health: `http://localhost:8080/api/health`

## Локальная разработка frontend

```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
```

Production-проверка:

```bash
npm run typecheck
npm run build
npm start
```

## Форма предварительной оценки

`POST /api/estimate`, формат `multipart/form-data`:

- `contact` — обязательный телефон или мессенджер;
- `name`, `vehicle`, `comment` — необязательные поля;
- `photos[]` — 1–8 изображений, до 8 МБ каждое;
- `consent=1` — обязательное согласие;
- `website` — honeypot, должен быть пустым;
- `utm_*` — метки источника обращения.

API проверяет MIME файлов, ограничивает частоту запросов, сохраняет заявку и фотографии транзакционно и не публикует загруженные файлы напрямую.

## Перед публичным запуском

1. Заменить пароли MySQL и `IP_HASH_SECRET`.
2. Ограничить CORS реальным доменом.
3. Настроить резервное копирование БД и каталога uploads.
4. Подключить уведомления в официальный канал компании: CRM, e-mail или Telegram.
5. Проверить юридический текст согласия и политику обработки персональных данных для Беларуси.
6. Подключить домен, TLS, аналитику и события формы.
7. Подтвердить права на все фотографии из исходного архива и при необходимости заменить их в `frontend/public/images`.
8. Проверить актуальные график, контакты, условия гарантии и точку въезда перед публикацией.

## Контент

Основные данные и карточки редактируются в `frontend/content/site.ts`. Структура главной страницы находится в `frontend/app/page.tsx`, визуальная система — в `frontend/app/globals.css`.
