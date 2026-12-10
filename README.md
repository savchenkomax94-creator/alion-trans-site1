# АЛІОН-ТРАНС — корпоративний сайт
React + TypeScript + Vite + Tailwind + Framer Motion + Lucide.

## Запуск
    npm install
    npm run dev      # локально
    npm run build    # збірка у dist/

## Що замінити
- Контакти, Telegram/WhatsApp, логотип, фото Hero — `src/config/site.ts` (файли кладіть у `public/`).
- Послуги, бігуча строка, кроки, країни/маршрути, галерея, партнери, відгуки — `src/data/content.ts`.
- `index.html`, `public/robots.txt`, `public/sitemap.xml` — замініть YOUR-DOMAIN.

## Форма (реальна відправка)
1. Створіть форму на Formspree/Web3Forms, вкажіть email для заявок.
2. `.env.example` → `.env`, вставте адресу в `VITE_FORM_ENDPOINT` (на Vercel — у Environment Variables).
3. Перезберіть сайт. Секретних ключів у frontend немає.

## Публікація
Vercel/Netlify: build `npm run build`, output `dist`. Далі підключіть домен.
