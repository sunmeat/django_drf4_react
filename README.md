# AlexFlow React

React-клієнт для AlexFlow Music API.

## Налаштування

1. Відкрийте `src/api/client.js` і змініть `PORT` на порт вашого Django-сервера.

2. Переконайтесь що на Django-бекенді налаштований CORS:
```
pip install django-cors-headers
```
```python
# settings.py
INSTALLED_APPS = ['corsheaders', ...]
MIDDLEWARE = ['corsheaders.middleware.CorsMiddleware', ...]
CORS_ALLOW_ALL_ORIGINS = True
```

## Запуск

```bash
npm install
npm start
```

Відкриється на http://localhost:3000
