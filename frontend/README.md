# ESTET AUTOPLUS frontend

Next.js 15 / React 19 / TypeScript.

## Запуск

```bash
npm install
npm run dev
```

Сайт будет доступен на `http://localhost:3000`.

## Основные файлы

- `components/Header.tsx` — навигация и поведение шапки;
- `components/HeroBeforeAfter.tsx` — кодовая разметка первого экрана;
- `app/globals.css` — размеры, прозрачность и адаптивная композиция;
- `public/images/hero/garage-cars-reference.webp` — единственное растровое изображение первого экрана;
- `content/site.ts` — контакты, услуги, этапы и кейсы;
- `qa/` — контрольные снимки и результаты браузерных проверок.

## Production-проверка

```bash
npm run typecheck
npm run build
npm start
```
