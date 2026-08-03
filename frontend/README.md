# ESTET AUTOPLUS frontend

Next.js 15 / React 19 / TypeScript.

## Запуск

```bash
npm install
npm run dev
```

Production-проверка:

```bash
npm run typecheck
npm run build
npm start
```

По умолчанию сайт доступен на `http://localhost:3000`.

## API заявок

Форма отправляет `multipart/form-data` в `POST /api/estimate`. Адрес можно переопределить переменной:

```bash
NEXT_PUBLIC_API_URL=https://example.com/api
```

## Ключевые файлы

- `app/page.tsx` — структура главной страницы;
- `app/globals.css` — вся визуальная система и адаптивность;
- `content/site.ts` — контакты, услуги, этапы и кейсы;
- `components/HeroBeforeAfter.tsx` — главный экран с двумя боксами;
- `components/PhotoEstimate.tsx` — форма загрузки фотографий;
- `public/images/` — изображения проекта.
