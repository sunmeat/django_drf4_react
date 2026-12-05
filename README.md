# AlexFlow — React 19 + Vite 8

React-клієнт для AlexFlow Music API (Django REST Framework).

## Стек

- React 19.3.0, React DOM 19.3.0
- Vite 8.4.1
- CSS Modules (збережено всі наявні компоненти та стилі)
- Django REST API `/api/v1`

Create React App та `react-scripts` не використовуються.

## Вимоги

Node.js **20.19+ або 22.12+** (рекомендується актуальна LTS-версія), npm.

## Запуск фронтенда

```bash
npm install
npm run dev
```

Відкрийте http://localhost:5173.

Для production-збірки:

```bash
npm run build
npm run preview
```

Готові файли збірки з'являться в `dist/`.

**Важливо після переходу з CRA:** старий `package-lock.json` видалено; `npm install` створить новий lockfile для Vite. Перед `npm install` за необхідності видаліть стару локальну папку `node_modules`. Після генерації lockfile закомітьте його, щоб мати можливість використовувати `npm ci`.

## Django API

За замовчуванням клієнт звертається до `http://localhost:64811/api/v1` (значення з попередньої версії проєкту).

Можна вказати адресу Django-сервера у файлі `.env.local` в корені фронтенда:

```dotenv
VITE_DJANGO_ORIGIN=http://localhost:64811
```

Клієнт використовує `VITE_DJANGO_ORIGIN` для запитів API й медіафайлів. Якщо змінюєте змінні середовища, перезапустіть Vite. Не зберігайте секрети в `VITE_*` — вони доступні у браузері.

Якщо Django запущений на іншому порту, замініть його в `.env.local`. На Django-бекенді дозвольте origin `http://localhost:5173` через `django-cors-headers` (або налаштуйте інший коректний CORS-механізм):

```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
]
```

У Django `corsheaders` має бути в `INSTALLED_APPS`, а `corsheaders.middleware.CorsMiddleware` — у `MIDDLEWARE` перед `django.middleware.common.CommonMiddleware`.

Перенесено лише фронтенд: API, маршрути та Django-бекенд не змінювалися.
