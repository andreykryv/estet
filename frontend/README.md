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

## Ссылки блока записи

В блоке удалённой оценки отображаются ровно три действия: выбор фотографий, Telegram и Viber. Ссылки на мессенджеры задаются через переменные окружения:

```bash
NEXT_PUBLIC_TELEGRAM_URL=https://t.me/your_account
NEXT_PUBLIC_VIBER_URL=viber://pa?chatURI=your_account
```

В архиве реальные адреса аккаунтов не указаны, поэтому до заполнения переменных кнопки мессенджеров визуально отображаются, но не переходят по фиктивным ссылкам.

Кнопка «Отправить фото» открывает системный выбор файлов. На устройствах с Web Share API после выбора открывается стандартное меню отправки; на остальных устройствах пользователь может перейти в Telegram или Viber и прикрепить выбранные фотографии.

## Ключевые файлы

- `app/page.tsx` — структура главной страницы;
- `app/globals.css` — визуальная система и адаптивность;
- `content/site.ts` — контакты, услуги, этапы и кейсы;
- `components/HeroBeforeAfter.tsx` — главный экран с двумя боксами;
- `components/PhotoEstimate.tsx` — блок записи с тремя CTA и телефоном;
- `public/images/` — изображения проекта.
